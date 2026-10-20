import os
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from app.core.config import Settings, get_settings
from app.db.session import Base, get_session
from app.main import app


@pytest.fixture
def session_factory():
    # TEST_DATABASE_URL must point to a disposable test DB; these tables are reset.
    url = os.getenv("TEST_DATABASE_URL", "sqlite://")
    options = {"connect_args": {"check_same_thread": False}, "poolclass": StaticPool} if url == "sqlite://" else {}
    engine = create_engine(url, **options)
    Base.metadata.create_all(engine)
    factory = sessionmaker(bind=engine)
    yield factory
    Base.metadata.drop_all(engine)
    engine.dispose()


@pytest.fixture
def client(session_factory):
    def sessions():
        with session_factory() as session:
            yield session
    app.dependency_overrides[get_session] = sessions
    app.dependency_overrides[get_settings] = lambda: Settings(_env_file=None, environment="test")
    with TestClient(app) as client:
        yield client
    app.dependency_overrides.clear()


@pytest.fixture
def payload():
    return {"name": "Test Recruiter", "email": "recruiter@example.com", "subject": "QA engineering opportunity",
            "message": "We would like to discuss a quality engineering role with you.", "website": ""}
