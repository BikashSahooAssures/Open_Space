from datetime import datetime, timezone
from sqlalchemy import CheckConstraint, DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column
from app.db.session import Base


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class ContactMessage(Base):
    __tablename__ = "contact_messages"
    __table_args__ = (
        CheckConstraint("length(sender_name) BETWEEN 2 AND 100", name="valid_name_length"),
        CheckConstraint("length(message) BETWEEN 20 AND 5000", name="valid_message_length"),
        CheckConstraint("processing_status IN ('new', 'read')", name="valid_message_status"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    sender_name: Mapped[str] = mapped_column(String(100))
    sender_email: Mapped[str] = mapped_column(String(254))
    subject: Mapped[str] = mapped_column(String(150))
    message: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utc_now, index=True)
    processing_status: Mapped[str] = mapped_column(String(10), default="new")


class RateLimitBucket(Base):
    """Short-lived counters shared by workers. Never store the original IP."""

    __tablename__ = "rate_limit_buckets"
    key: Mapped[str] = mapped_column(String(64), primary_key=True)
    window_start: Mapped[int] = mapped_column(Integer, primary_key=True)
    attempts: Mapped[int] = mapped_column(Integer, default=1)
