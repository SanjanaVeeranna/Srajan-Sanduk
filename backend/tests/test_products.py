def test_health(client):
    r = client.get("/api/health")
    assert r.status_code == 200 and r.json() == {"status": "ok"}
    assert r.headers["x-content-type-options"] == "nosniff"


def test_list_seeded_products_camel_case(client):
    items = client.get("/api/products").json()
    assert len(items) == 6
    first = items[0]
    assert "makingTime" in first and "making_time" not in first
    assert {"id", "name", "category", "price", "image", "alt", "materials", "size", "care", "active"} <= set(first)


def test_filters(client):
    from tests.conftest import ADMIN
    for pid, price in [("tulsi-skirt-red", 550), ("chowki-cover-blue", 450), ("thali-posh-red", 350), ("kalash-poshak", 400)]:
        assert client.put(f"/api/admin/products/{pid}", json={"price": price}, headers=ADMIN).status_code == 200
    assert [p["id"] for p in client.get("/api/products?category=tulsi").json()] == ["tulsi-skirt-red"]
    assert len(client.get("/api/products?min_price=400").json()) == 3
    assert len(client.get("/api/products?max_price=350").json()) == 3
    assert len(client.get("/api/products?min_price=400&max_price=450").json()) == 2
    assert client.get("/api/products?occasion=Daily%20Puja").json()[0]["id"] == "thali-posh-red"
    assert client.get("/api/products?category=nope").json() == []


def test_detail_and_404(client):
    r = client.get("/api/products/kalash-poshak")
    assert r.status_code == 200 and r.json()["id"] == "kalash-poshak"
    assert client.get("/api/products/does-not-exist").status_code == 404


def test_invalid_price_filter(client):
    assert client.get("/api/products?min_price=-1").status_code == 422


def test_new_seed_products_present(client):
    ids = {p["id"] for p in client.get("/api/products").json()}
    assert {"thali-posh-orange", "shagun-lifafa"} <= ids


def test_seed_inserts_missing_without_overwriting(client):
    from tests.conftest import ADMIN
    from app.main import seed_products

    client.put("/api/admin/products/kalash-poshak", json={"price": 999}, headers=ADMIN)
    db = client.app.state.db
    with db.session_factory() as s:
        from app.models import Product
        s.delete(s.get(Product, "shagun-lifafa"))
        s.commit()
    seed_products(db)
    assert client.get("/api/products/shagun-lifafa").status_code == 200   # re-inserted
    assert client.get("/api/products/kalash-poshak").json()["price"] == 999  # edit kept
