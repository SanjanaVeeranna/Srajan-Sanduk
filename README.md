# Srajan-Sanduk

A handmade-puja-essentials website. React + Vite frontend, FastAPI backend.
Visitors browse, then order through WhatsApp (product details pre-filled) or the enquiry form. No online payment yet.

```
frontend/   React, Vite, React Router, Tailwind CSS v4, Framer Motion
backend/    FastAPI, SQLAlchemy, Pydantic, pytest  (see backend/README.md)
```

## Edit your content in one place

Open `frontend/src/data/site.js`. It holds the contact details, categories, products, FAQs and testimonials.
Before you go live, review:

- Contact details (`SITE.whatsapp` is digits only, with country code; also `phone`, `location`)
- Product names and descriptions
- Testimonials: the "Kind words" section stays hidden until you add real customer words to `TESTIMONIALS`
- The founder story on `/story` (`frontend/src/pages/Story.jsx`)

Product photos live in `frontend/public/products/`. Replace a file (same name) or change the `image` path.
The logo is `frontend/public/logo.jpg`; the "Made by hand" banner is `frontend/public/made-by-hand.jpg`.

## Run locally

Two terminals.

```bash
# 1. Backend  (http://localhost:8000, docs at /docs)
cd backend
python -m venv .venv && .venv\Scripts\activate      # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
copy .env.example .env                               # macOS/Linux: cp .env.example .env
uvicorn app.main:app --reload

# 2. Frontend (http://localhost:5173)
cd frontend
copy .env.example .env
npm install
npm run dev
```

In dev, Vite proxies `/api` to the backend, so no extra setup is needed.
The site works without the backend too: browsing and WhatsApp ordering are static, and the enquiry form falls back to WhatsApp if the API is unreachable. Production builds call the backend set in `frontend/.env.production` (`VITE_API_URL`).

## Pages

`/` Home · `/shop` · `/product/:id` · `/collections` (Celebrations: festive, wedding, bulk) · `/story` · `/contact`

## Deploy

**Backend on Render:** see `backend/README.md` and `backend/render.yaml`. Set `ENV=production`, `FRONTEND_ORIGIN` (your Vercel URL), `DATABASE_URL` (Supabase Postgres connection string) and `ADMIN_API_KEY`.

**Frontend on Vercel:** import the repo, set the root directory to `frontend`, framework Vite, and add `VITE_API_URL` = your Render URL. `frontend/vercel.json` already rewrites all routes to `index.html`.


## Notes

- Supabase is used as the managed Postgres database (via the connection string). There are no user accounts: visitors browse and order through WhatsApp or the enquiry form.
- The pooja-thali illustration is a visual guide; finished pieces are made by hand.
