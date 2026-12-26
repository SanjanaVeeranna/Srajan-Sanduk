# Srajan-Sanduk API

FastAPI + SQLAlchemy 2 + Pydantic v2. SQLite locally, Postgres in production.

## Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows   (macOS/Linux: source .venv/bin/activate)
pip install -r requirements-dev.txt
copy .env.example .env          # macOS/Linux: cp .env.example .env
uvicorn app.main:app --reload
```

API runs at http://localhost:8000 (interactive docs at `/docs` outside production).
Tables are created and the starter products in `app/seed_products.json` are loaded on first start
(any starter product whose id is missing is inserted on start; existing rows are never overwritten). Seeded prices are 0 (prices are not shown on the site).

## Tests

```bash
pytest
```

Each test uses a fresh temporary SQLite database. Rate limiting is off in tests except the ones that check it.

## Environment variables

| Variable | Purpose |
|---|---|
| `ENV` | `development` or `production`. Production turns on HSTS and hides `/docs`. |
| `DATABASE_URL` | `sqlite:///./sanduk.db` locally; Supabase Postgres in production. `postgres://` and `postgresql://` are converted to the psycopg driver automatically. |
| `FRONTEND_ORIGIN` | Allowed CORS origin(s), comma separated.  |
| `ADMIN_API_KEY` | Enables `/api/admin/*`. If empty, admin routes return 503. |

Generate a key: `python -c "import secrets; print(secrets.token_urlsafe(32))"`

## Endpoints (all under `/api`)

- `GET /health`
- `GET /products?category=&occasion=&min_price=&max_price=`, `GET /products/{id}`
- `POST /enquiries` (5/min per IP; hidden `website` honeypot field must stay empty)
- Admin (header `X-API-Key`): products CRUD and enquiries list/update

## Admin examples

```bash
KEY=your-admin-key
curl -H "X-API-Key: $KEY" http://localhost:8000/api/admin/enquiries?status=new
curl -X PATCH -H "X-API-Key: $KEY" -H "Content-Type: application/json" \
     -d '{"status":"contacted"}' http://localhost:8000/api/admin/enquiries/1
curl -X POST -H "X-API-Key: $KEY" -H "Content-Type: application/json" \
     -d '{"id":"puja-aasan-gold","name":"Gold Border Puja Aasan","category":"aasan","price":400,"makingTime":"2 days"}' \
     http://localhost:8000/api/admin/products
curl -X PUT -H "X-API-Key: $KEY" -H "Content-Type: application/json" \
     -d '{"price":450,"active":true}' http://localhost:8000/api/admin/products/puja-aasan-gold
curl -X DELETE -H "X-API-Key: $KEY" http://localhost:8000/api/admin/products/puja-aasan-gold
```

## Supabase

This API uses Supabase **only as the managed Postgres database**, through the connection string in `DATABASE_URL`.
There are no user accounts: the site has no login.

1. Create a Supabase project. Open Project Settings > Database and copy the connection string (the pooler one works well on Render).
2. Set `DATABASE_URL=postgresql+psycopg://postgres.<ref>:<password>@<host>:6543/postgres`.
3. Start the API once. Tables are created automatically (`create_all`; there are no migrations).

## Deploy to Render

1. Push the repo to GitHub. In Render choose New > Blueprint and point it at the repo (it reads `backend/render.yaml`),
   or create a Web Service with root directory `backend`.
2. Build command `pip install -r requirements.txt`. Start command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
3. Set the environment variables: `ENV=production`, `DATABASE_URL`, `FRONTEND_ORIGIN` (your Vercel URL, no trailing slash),
   and `ADMIN_API_KEY`.
4. Health check path is `/api/health`.
5. Make sure `FRONTEND_ORIGIN` exactly matches the frontend URL (CORS).
