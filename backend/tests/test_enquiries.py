GOOD = {"name": "  Meera ", "phone": "+91 98765-43210", "message": "Need 20 thali posh", "kind": "bulk",
        "productId": "thali-posh-red", "quantity": 20, "neededBy": "2027-03-01", "email": "m@example.com"}


def test_create_enquiry(client):
    r = client.post("/api/enquiries", json=GOOD)
    assert r.status_code == 201
    body = r.json()
    assert body["status"] == "new" and body["id"] > 0
    saved = client.get("/api/admin/enquiries", headers={"X-API-Key": "test-admin-key"}).json()
    assert saved[0]["name"] == "Meera"  # stripped
    assert saved[0]["quantity"] == 20 and saved[0]["productId"] == "thali-posh-red"


def test_defaults_to_enquiry_kind(client):
    r = client.post("/api/enquiries", json={"name": "A", "phone": "9876543210", "message": "hi"})
    assert r.status_code == 201


def test_validation(client):
    bad = [
        {**GOOD, "name": ""}, {**GOOD, "name": "x" * 81}, {**GOOD, "phone": "abc"}, {**GOOD, "phone": "123"},
        {**GOOD, "email": "not-an-email"}, {**GOOD, "message": ""}, {**GOOD, "message": "x" * 2001},
        {**GOOD, "kind": "hack"}, {**GOOD, "quantity": 0}, {**GOOD, "quantity": 10001}, {**GOOD, "neededBy": "soon"},
        {**GOOD, "name": "   "},
    ]
    for payload in bad:
        r = client.post("/api/enquiries", json=payload)
        assert r.status_code == 422, payload
    assert "errors" in r.json()


def test_honeypot_is_silently_dropped(client):
    r = client.post("/api/enquiries", json={**GOOD, "website": "http://spam.example"})
    assert r.status_code == 201 and r.json()["id"] == 0
    assert client.get("/api/admin/enquiries", headers={"X-API-Key": "test-admin-key"}).json() == []


def test_rate_limit(make_client):
    c = make_client(rate_limit_enabled=True)
    codes = [c.post("/api/enquiries", json=GOOD).status_code for _ in range(6)]
    assert codes[:5] == [201] * 5
    assert codes[5] == 429
