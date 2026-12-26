from tests.conftest import ADMIN

NEW = {"id": "diya-set", "name": "Diya Set", "category": "aasan", "price": 120, "makingTime": "1 day", "tag": "New"}


def test_admin_requires_key(client):
    assert client.get("/api/admin/products").status_code == 401
    assert client.get("/api/admin/products", headers={"X-API-Key": "wrong"}).status_code == 401
    assert client.get("/api/admin/enquiries").status_code == 401
    assert client.get("/api/admin/products", headers=ADMIN).status_code == 200


def test_admin_disabled_without_key(make_client):
    c = make_client(admin_api_key="")
    assert c.get("/api/admin/products", headers={"X-API-Key": "anything"}).status_code == 503


def test_product_crud(client):
    r = client.post("/api/admin/products", json=NEW, headers=ADMIN)
    assert r.status_code == 201 and r.json()["makingTime"] == "1 day"
    assert client.post("/api/admin/products", json=NEW, headers=ADMIN).status_code == 409
    assert client.post("/api/admin/products", json={**NEW, "id": "Bad Id!"}, headers=ADMIN).status_code == 422
    assert client.post("/api/admin/products", json={**NEW, "id": "x2", "price": -5}, headers=ADMIN).status_code == 422

    r = client.put("/api/admin/products/diya-set", json={"price": 150, "active": False}, headers=ADMIN)
    assert r.status_code == 200 and r.json()["price"] == 150 and r.json()["active"] is False
    # inactive: hidden publicly, visible to admin
    assert client.get("/api/products/diya-set").status_code == 404
    assert "diya-set" not in [p["id"] for p in client.get("/api/products").json()]
    assert "diya-set" in [p["id"] for p in client.get("/api/admin/products", headers=ADMIN).json()]
    assert client.put("/api/admin/products/nope", json={"price": 1}, headers=ADMIN).status_code == 404

    assert client.delete("/api/admin/products/diya-set", headers=ADMIN).status_code == 204
    assert client.delete("/api/admin/products/diya-set", headers=ADMIN).status_code == 404


def test_enquiry_list_filter_and_status_update(client):
    for n in ("A", "B"):
        client.post("/api/enquiries", json={"name": n, "phone": "9876543210", "message": "hello"})
    rows = client.get("/api/admin/enquiries", headers=ADMIN).json()
    assert [r["name"] for r in rows] == ["B", "A"]  # newest first
    eid = rows[0]["id"]

    r = client.patch(f"/api/admin/enquiries/{eid}", json={"status": "contacted"}, headers=ADMIN)
    assert r.status_code == 200 and r.json()["status"] == "contacted"
    assert client.patch(f"/api/admin/enquiries/{eid}", json={"status": "weird"}, headers=ADMIN).status_code == 422
    assert client.patch("/api/admin/enquiries/9999", json={"status": "done"}, headers=ADMIN).status_code == 404

    assert len(client.get("/api/admin/enquiries?status=new", headers=ADMIN).json()) == 1
    assert len(client.get("/api/admin/enquiries?status=contacted", headers=ADMIN).json()) == 1
    assert len(client.get("/api/admin/enquiries?limit=1&offset=1", headers=ADMIN).json()) == 1
    assert client.get("/api/admin/enquiries?status=bogus", headers=ADMIN).status_code == 422
