from typing import Iterator

from fastapi import Header, HTTPException, Request, status
from sqlalchemy.orm import Session

from .config import Settings
from .security import safe_equal


def get_settings_dep(request: Request) -> Settings:
    return request.app.state.settings


def get_db(request: Request) -> Iterator[Session]:
    db = request.app.state.db.session_factory()
    try:
        yield db
    finally:
        db.close()


def require_admin(request: Request, x_api_key: str | None = Header(default=None)) -> None:
    key = request.app.state.settings.admin_api_key
    if not key:
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE, "Admin API is not configured")
    if not x_api_key or not safe_equal(x_api_key, key):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid API key")
