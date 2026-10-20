from concurrent.futures import ThreadPoolExecutor
import os
import pytest
from sqlalchemy import func, select
from sqlalchemy.exc import OperationalError
from app.core.config import Settings
from app.models.contact import ContactMessage, RateLimitBucket
from app.services.contact import consume_rate_limit


def test_contact_saved_and_private(client, session_factory, payload):
    response = client.post("/api/contact", json=payload)
    assert response.status_code == 201
    assert "saved" in response.json()["message"]
    with session_factory() as session:
        message = session.scalar(select(ContactMessage))
        assert message.sender_email == payload["email"]
        assert message.processing_status == "new"
    assert client.get("/api/contact").status_code == 405
    assert client.get("/api/messages").status_code == 404


@pytest.mark.parametrize("field,value", [
    ("name", " "), ("email", "invalid"), ("subject", "x"), ("message", "short"),
    ("message", "x" * 5001), ("extra", "unknown"),
])
def test_validation_does_not_store_or_echo_input(client, session_factory, payload, field, value):
    payload[field] = value
    response = client.post("/api/contact", json=payload)
    assert response.status_code == 422
    assert "input" not in response.json()["detail"][0]
    with session_factory() as session:
        assert session.scalar(select(func.count()).select_from(ContactMessage)) == 0


def test_honeypot_silently_discards_message(client, session_factory, payload):
    payload["website"] = "https://spam.example"
    assert client.post("/api/contact", json=payload).status_code == 201
    with session_factory() as session:
        assert session.scalar(select(func.count()).select_from(ContactMessage)) == 0


def test_rate_limit_is_shared_and_does_not_trust_forged_forwarding(client, session_factory, payload):
    for i in range(5):
        assert client.post("/api/contact", json=payload, headers={"X-Forwarded-For": f"10.0.0.{i}"}).status_code == 201
    response = client.post("/api/contact", json=payload)
    assert response.status_code == 429
    assert response.headers["Retry-After"] == "900"
    with session_factory() as session:
        assert session.scalar(select(func.count()).select_from(ContactMessage)) == 5
        bucket = session.scalar(select(RateLimitBucket))
        assert len(bucket.key) == 64
        assert bucket.attempts == 6


def test_oversized_and_chunked_requests(client):
    assert client.post("/api/contact", content=b"x" * 40000).status_code == 413
    response = client.post("/api/contact", content=iter([b"x" * 20000, b"x" * 20000]))
    assert response.status_code == 413


def test_health_and_cors(client):
    assert client.get("/health").json() == {"status": "ok"}
    assert client.get("/health/ready").status_code == 200
    response = client.options("/api/contact", headers={"Origin": "http://localhost:5173", "Access-Control-Request-Method": "POST"})
    assert response.headers["access-control-allow-origin"] == "http://localhost:5173"
    response = client.options("/api/contact", headers={"Origin": "https://untrusted.example", "Access-Control-Request-Method": "POST"})
    assert "access-control-allow-origin" not in response.headers


def test_storage_failure_is_safe(client, payload, monkeypatch):
    def fail(*args):
        raise OperationalError("secret query", {"private": payload}, Exception("database credentials"))
    monkeypatch.setattr("app.api.routes.save_message", fail)
    response = client.post("/api/contact", json=payload)
    assert response.status_code == 503
    assert payload["email"] not in response.text
    assert "credentials" not in response.text


def test_production_rejects_unsafe_settings():
    with pytest.raises(ValueError):
        Settings(_env_file=None, environment="production")


@pytest.mark.skipif(not os.getenv("TEST_DATABASE_URL"), reason="Concurrent worker check requires PostgreSQL")
def test_concurrent_postgres_rate_limit(session_factory):
    settings = Settings(_env_file=None, environment="test")
    def consume(_):
        with session_factory() as session:
            return consume_rate_limit(session, "concurrent-test", settings)
    with ThreadPoolExecutor(max_workers=10) as pool:
        results = list(pool.map(consume, range(10)))
    assert sum(results) == 5
