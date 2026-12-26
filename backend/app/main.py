import json
import logging
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from sqlalchemy import select
from starlette.exceptions import HTTPException as StarletteHTTPException

from .config import Settings, get_settings
from .db import Database
from .limiter import limiter
from .models import Product
from .routers import admin, enquiries, products

log = logging.getLogger("sanduk")
SEED = Path(__file__).parent / "seed_products.json"


def seed_products(db: Database) -> None:
    """Insert any starter product whose id is missing. Existing rows are never overwritten,
    so edits made through the admin API survive restarts."""
    with db.session_factory() as s:
        have = set(s.scalars(select(Product.id)).all())
        for item in json.loads(SEED.read_text(encoding="utf8")):
            if item["id"] in have:
                continue
            s.add(Product(
                id=item["id"], name=item["name"], category=item["category"], price=item["price"],
                occasion=item.get("occasion", ""), tag=item.get("tag", ""), image=item.get("image", ""),
                alt=item.get("alt", ""), materials=item.get("materials", ""), size=item.get("size", ""),
                making_time=item.get("makingTime", ""), care=item.get("care", ""),
                description=item.get("description", ""), active=True))
        s.commit()


def create_app(settings: Settings | None = None) -> FastAPI:
    settings = settings or get_settings()
    database = Database(settings.database_url)

    @asynccontextmanager
    async def lifespan(app: FastAPI):
        database.create_all()
        seed_products(database)
        yield

    app = FastAPI(title="Srajan-Sanduk API", lifespan=lifespan,
                  docs_url=None if settings.is_prod else "/docs", redoc_url=None,
                  openapi_url=None if settings.is_prod else "/openapi.json")
    app.state.settings = settings
    app.state.db = database
    limiter.enabled = settings.rate_limit_enabled
    app.state.limiter = limiter
    app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

    app.add_middleware(CORSMiddleware, allow_origins=settings.origins,
                       allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
                       allow_headers=["Content-Type", "X-API-Key"])

    @app.middleware("http")
    async def security_headers(request: Request, call_next):
        resp = await call_next(request)
        resp.headers.setdefault("X-Content-Type-Options", "nosniff")
        resp.headers.setdefault("X-Frame-Options", "DENY")
        resp.headers.setdefault("Referrer-Policy", "no-referrer")
        resp.headers.setdefault("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        if settings.is_prod:
            resp.headers.setdefault("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
        if request.url.path.startswith("/api/admin"):
            resp.headers.setdefault("Cache-Control", "no-store")
        return resp

    @app.exception_handler(StarletteHTTPException)
    async def http_exc(request: Request, exc: StarletteHTTPException):
        return JSONResponse({"detail": exc.detail}, status_code=exc.status_code,
                            headers=getattr(exc, "headers", None))

    @app.exception_handler(RequestValidationError)
    async def validation_exc(request: Request, exc: RequestValidationError):
        # Field + message only. Never echo submitted values.
        errors = [{"field": ".".join(str(p) for p in e["loc"] if p != "body"), "message": e["msg"]}
                  for e in exc.errors()]
        return JSONResponse({"detail": "Validation failed", "errors": errors}, status_code=422)

    @app.exception_handler(Exception)
    async def unhandled(request: Request, exc: Exception):
        log.exception("Unhandled error on %s", request.url.path)
        return JSONResponse({"detail": "Internal server error"}, status_code=500)

    @app.get("/api/health")
    def health():
        return {"status": "ok"}

    for r in (products.router, enquiries.router, admin.router):
        app.include_router(r)
    return app


app = create_app()
