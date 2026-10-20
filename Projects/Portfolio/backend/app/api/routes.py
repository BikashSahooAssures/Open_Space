import logging
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session
from app.core.config import Settings, get_settings
from app.db.session import get_session
from app.models.contact import ContactMessage
from app.schemas.contact import ContactCreate, ContactResult
from app.services.contact import consume_rate_limit, save_message

logger = logging.getLogger(__name__)
router = APIRouter()
SessionDependency = Annotated[Session, Depends(get_session)]
SettingsDependency = Annotated[Settings, Depends(get_settings)]
SUCCESS = "Thanks for reaching out. Your message has been saved for Bikash to review."


@router.get("/health", tags=["health"])
def health():
    return {"status": "ok"}


@router.get("/health/ready", tags=["health"])
def ready(session: SessionDependency):
    try:
        # Checks schema readiness as well as connectivity. No private data returned.
        session.execute(select(ContactMessage.id).limit(1))
    except SQLAlchemyError:
        raise HTTPException(503, "Database is not ready.") from None
    return {"status": "ready"}


@router.post("/api/contact", response_model=ContactResult, status_code=201, tags=["contact"])
def contact(payload: ContactCreate, request: Request, session: SessionDependency, settings: SettingsDependency):
    # Only trust request.client. Uvicorn's proxy trust is configured explicitly.
    address = request.client.host if request.client else "unknown"
    try:
        if not consume_rate_limit(session, address, settings):
            raise HTTPException(429, "Too many messages. Try again later.", headers={"Retry-After": str(settings.rate_window_seconds)})
        if not payload.website:
            save_message(session, payload)
    except SQLAlchemyError:
        session.rollback()
        # Avoid logging SQL parameters, which can include message contents.
        logger.error("Contact storage unavailable")
        raise HTTPException(503, "Contact service temporarily unavailable.") from None
    return ContactResult(message=SUCCESS)
