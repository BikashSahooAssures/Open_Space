import hashlib
import hmac
import time
from sqlalchemy import delete
from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy.dialects.sqlite import insert as sqlite_insert
from sqlalchemy.orm import Session
from app.core.config import Settings
from app.models.contact import ContactMessage, RateLimitBucket
from app.schemas.contact import ContactCreate


def consume_rate_limit(session: Session, address: str, settings: Settings) -> bool:
    """Atomic upsert prevents concurrent requests from bypassing the counter."""
    now = int(time.time())
    window = now // settings.rate_window_seconds * settings.rate_window_seconds
    # Rotate the identifier each window so it cannot track a visitor over time.
    key = hmac.new(settings.rate_limit_secret.encode(), f"{window}:{address}".encode(), hashlib.sha256).hexdigest()
    insert = pg_insert if session.bind.dialect.name == "postgresql" else sqlite_insert
    statement = insert(RateLimitBucket).values(key=key, window_start=window, attempts=1)
    statement = statement.on_conflict_do_update(
        index_elements=["key", "window_start"],
        set_={"attempts": RateLimitBucket.attempts + 1},
    ).returning(RateLimitBucket.attempts)
    count = session.scalar(statement)
    session.execute(delete(RateLimitBucket).where(RateLimitBucket.window_start < window))
    session.commit()
    return count <= settings.contact_limit


def save_message(session: Session, payload: ContactCreate) -> None:
    session.add(ContactMessage(
        sender_name=payload.name,
        sender_email=str(payload.email),
        subject=payload.subject,
        message=payload.message,
    ))
    session.commit()
