from functools import lru_cache
from typing import Literal

from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Read backend/.env locally, or process environment variables in containers."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")
    environment: Literal["development", "production", "test"] = "development"
    database_url: str = "sqlite:///./portfolio.db"
    allowed_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]
    rate_limit_secret: str = "local-development-only-change-before-deployment"
    contact_limit: int = Field(default=5, ge=1, le=100)
    rate_window_seconds: int = Field(default=900, ge=1)
    max_request_bytes: int = Field(default=32768, ge=1024)
    message_retention_days: int = Field(default=90, ge=1, le=365)

    @model_validator(mode="after")
    def production_requirements(self):
        if self.environment == "production":
            if len(self.rate_limit_secret) < 32 or self.rate_limit_secret.startswith("local-development"):
                raise ValueError("Production requires a random RATE_LIMIT_SECRET of at least 32 characters.")
            if not self.database_url.startswith("postgresql+psycopg://"):
                raise ValueError("Production requires a PostgreSQL psycopg connection URL.")
            if not self.allowed_origins or any(not origin.startswith("https://") for origin in self.allowed_origins):
                raise ValueError("Production ALLOWED_ORIGINS must contain explicit HTTPS origins.")
        return self


@lru_cache
def get_settings() -> Settings:
    return Settings()
