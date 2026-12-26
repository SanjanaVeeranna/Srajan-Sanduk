import pytest
from fastapi.testclient import TestClient

from app.config import Settings
from app.limiter import limiter
from app.main import create_app

ADMIN = {"X-API-Key": "test-admin-key"}


def make_settings(tmp_path, **over) -> Settings:
    base = dict(env="development", database_url=f"sqlite:///{tmp_path / 'test.db'}",
                frontend_origin="http://localhost:5173", admin_api_key="test-admin-key",
                rate_limit_enabled=False)
    base.update(over)
    return Settings(_env_file=None, **base)


@pytest.fixture
def make_client(tmp_path):
    clients = []

    def _make(**over):
        limiter.reset()
        client = TestClient(create_app(make_settings(tmp_path, **over)))
        client.__enter__()  # runs lifespan: create tables + seed products
        clients.append(client)
        return client

    yield _make
    for c in clients:
        c.__exit__(None, None, None)
    limiter.reset()


@pytest.fixture
def client(make_client):
    return make_client()
