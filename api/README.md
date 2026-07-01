# AlphaSignal API — Intelligence Engine (Sprint 2)

FastAPI backend for news ingestion. See [docs/sprint-2-news-foundation.md](../docs/sprint-2-news-foundation.md).

## Quick start

```bash
# 1. Start PostgreSQL
docker compose up -d

# 2. Configure environment
cp .env.example .env

# 3. Install dependencies
python -m venv .venv
.venv\Scripts\activate   # Windows
pip install -r requirements.txt

# 4. Run migrations
alembic upgrade head

# 5. Start API (includes background ingest worker)
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API docs: http://localhost:8000/docs

## Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | local postgres | Async SQLAlchemy URL |
| `NEWS_PROVIDER` | `mock` | `mock` or `benzinga` |
| `NEWS_FETCH_INTERVAL_MINUTES` | `5` | Background fetch interval |
| `NEWS_FETCH_ON_STARTUP` | `true` | Ingest on API startup |
| `BENZINGA_API_KEY` | — | Required for `benzinga` provider |
| `CORS_ORIGINS` | localhost:3000 | Comma-separated origins |

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | API + database health |
| GET | `/news` | List articles (`limit`, `offset`, `source`) |
| GET | `/news/{id}` | Single article by UUID |

## Project layout

```
api/
├── app/
│   ├── main.py              # FastAPI app + lifespan
│   ├── config.py            # Settings
│   ├── database.py          # SQLAlchemy async session
│   ├── models/              # ORM models
│   ├── schemas/             # Pydantic response models
│   ├── providers/           # News source adapters
│   ├── services/            # Business logic
│   ├── routers/             # HTTP routes
│   └── worker/              # APScheduler ingest job
├── alembic/                 # Database migrations
└── requirements.txt
```
