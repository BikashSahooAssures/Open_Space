"""Local owner-only inbox tools. Run from backend/; requires DB credentials."""
import argparse
import json
from datetime import datetime, timedelta, timezone
from sqlalchemy import delete, select
from app.core.config import get_settings
from app.db.session import SessionLocal
from app.models.contact import ContactMessage, RateLimitBucket


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("list", help="List up to 50 recent message summaries.")
    for command in ("read", "delete"):
        sub = commands.add_parser(command)
        sub.add_argument("id", type=int)
    commands.add_parser("purge", help="Delete expired messages and old rate-limit counters.")
    args = parser.parse_args()
    with SessionLocal() as session:
        if args.command == "list":
            messages = session.scalars(select(ContactMessage).order_by(ContactMessage.id.desc()).limit(50))
            for message in messages:
                # JSON escapes terminal control characters from untrusted input.
                print(json.dumps({"id": message.id, "name": message.sender_name, "subject": message.subject,
                                  "created_at": message.created_at.isoformat(), "status": message.processing_status}))
        elif args.command in {"read", "delete"}:
            message = session.get(ContactMessage, args.id)
            if message is None:
                parser.exit(1, "Message not found.\n")
            if args.command == "delete":
                session.delete(message)
                print(f"Deleted message {args.id}.")
            else:
                print(json.dumps({"id": message.id, "name": message.sender_name, "email": message.sender_email,
                                  "subject": message.subject, "message": message.message}, indent=2))
                message.processing_status = "read"
            session.commit()
        else:
            now = datetime.now(timezone.utc)
            cutoff = now - timedelta(days=get_settings().message_retention_days)
            result = session.execute(delete(ContactMessage).where(ContactMessage.created_at < cutoff))
            session.execute(delete(RateLimitBucket).where(
                RateLimitBucket.window_start < int(now.timestamp()) - get_settings().rate_window_seconds))
            session.commit()
            print(f"Deleted {result.rowcount} expired messages and cleared old rate-limit counters.")


if __name__ == "__main__":
    main()
