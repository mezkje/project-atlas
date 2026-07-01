# Sprint 2 — News Foundation

**Status:** Complete  
**Goal:** First working slice of the Intelligence Engine — ingest and store news.

## What was built

- FastAPI backend (`api/`)
- PostgreSQL schema with `news_articles` table
- Pluggable news provider interface (`mock` + `benzinga`)
- APScheduler background worker (fetch every N minutes)
- REST API: `GET /health`, `GET /news`, `GET /news/{id}`
- Internal dashboard: `/app/news`

## What was NOT built

AI, impact scores, analogs, confidence, auth, Redis, vector DB, event graph.

---

## Folder structure

```
StockMarketAI/
├── api/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── models/
│   │   │   └── news_article.py
│   │   ├── schemas/
│   │   │   ├── news.py
│   │   │   └── health.py
│   │   ├── providers/
│   │   │   ├── base.py          # ProviderArticle dataclass
│   │   │   ├── protocol.py      # NewsProvider ABC
│   │   │   ├── mock.py
│   │   │   ├── benzinga.py
│   │   │   └── factory.py
│   │   ├── services/
│   │   │   └── news_service.py  # IngestService + NewsService
│   │   ├── routers/
│   │   │   ├── health.py
│   │   │   └── news.py
│   │   └── worker/
│   │       └── scheduler.py
│   ├── alembic/
│   │   └── versions/001_create_news_articles.py
│   ├── requirements.txt
│   └── README.md
├── docker-compose.yml
├── src/
│   ├── lib/api/news.ts
│   └── app/(dashboard)/app/news/
└── docs/sprint-2-news-foundation.md
```

---

## Database schema

### Table: `news_articles`

| Column | Type | Notes |
|--------|------|-------|
| `id` | UUID | Primary key, auto-generated |
| `external_id` | VARCHAR(255) | Provider's article ID |
| `source` | VARCHAR(64) | `mock`, `benzinga`, etc. |
| `headline` | TEXT | Required |
| `body` | TEXT | Nullable |
| `url` | TEXT | Nullable |
| `published_at` | TIMESTAMPTZ | When provider says published |
| `received_at` | TIMESTAMPTZ | When we stored/updated |
| `related_tickers` | JSONB | `["AAPL", "MSFT"]` |
| `categories` | JSONB | `["Earnings", "Macro"]` |
| `raw_json` | JSONB | Full provider payload |

**Constraints:**
- `UNIQUE (source, external_id)` — idempotent upsert
- Indexes on `published_at`, `source`, `received_at`

---

## API endpoints

### `GET /health`

```json
{
  "status": "ok",
  "database": "ok",
  "news_provider": "mock",
  "version": "0.1.0"
}
```

### `GET /news`

Query params: `limit` (1–200, default 50), `offset`, `source`

```json
{
  "items": [ { "...article fields..." } ],
  "total": 5,
  "limit": 50,
  "offset": 0
}
```

### `GET /news/{id}`

Returns single article or `404`.

---

## Example stored article

```json
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "external_id": "mock-fed-rates-001",
  "source": "mock",
  "headline": "Fed holds rates at 5.25%, signals potential September cut",
  "body": "The Federal Reserve kept the federal funds rate unchanged...",
  "url": "https://example.com/news/fed-holds-rates",
  "published_at": "2026-07-01T10:00:00+00:00",
  "received_at": "2026-07-01T11:00:00+00:00",
  "related_tickers": ["SPY", "QQQ", "XLF", "TLT"],
  "categories": ["Macro", "Fed"]
}
```

---

## How to add another news provider

1. **Create adapter** in `api/app/providers/your_provider.py`:

```python
from app.providers.base import ProviderArticle
from app.providers.protocol import NewsProvider

class YourProvider(NewsProvider):
    @property
    def name(self) -> str:
        return "your_provider"

    async def fetch_articles(self) -> list[ProviderArticle]:
        # Fetch from API, map each item to ProviderArticle
        ...
```

2. **Register in factory** (`api/app/providers/factory.py`):

```python
if settings.news_provider == "your_provider":
    return YourProvider()
```

3. **Add config** in `api/app/config.py`:

```python
news_provider: Literal["mock", "benzinga", "your_provider"] = "mock"
your_provider_api_key: str = ""
```

4. **Set env** `NEWS_PROVIDER=your_provider` in `api/.env`

No changes to database, services, or routes required.

---

## Switching to Benzinga

```env
NEWS_PROVIDER=benzinga
BENZINGA_API_KEY=your_key_here
```

---

## Sprint 3 recommendation

**Sprint 3 — Event Canonicalization**

1. Deduplication engine (cluster duplicate headlines)
2. `canonical_events` table separate from raw `news_articles`
3. SEC EDGAR connector (second provider)
4. Basic event classification rules (keyword-based)
5. Link articles → canonical events (many-to-one)

This builds toward the blueprint without jumping to AI.

---

## Running locally

```bash
docker compose up -d
cd api && cp .env.example .env
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload --port 8000

# Separate terminal
cp .env.local.example .env.local
npm run dev
```

Visit: http://localhost:3000/app/news
