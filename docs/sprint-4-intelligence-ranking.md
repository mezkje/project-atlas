# Sprint 4 — Intelligence Ranking Engine

## Goal

Automatically identify the **most important market events of the day** — ranked by significance, not publication time.

## What shipped

### Importance scoring (`api/app/services/importance_scorer.py`)

Every completed analysis receives an **Importance Score (1–10)** based on:

| Factor | How it's measured |
|--------|-------------------|
| Affected companies | Count of unique tickers (related + AI-identified) |
| Market cap weight | Log-scaled average from static ticker reference |
| Sectors affected | Unique sectors from ticker lookup |
| ETFs affected | Direct ETF mentions + sector ETF mapping |
| Macro vs company | Inferred from categories, headline, ticker breadth |
| AI confidence | Low / medium / high → weighted multiplier |
| Impact duration | Short / medium / long from scope + categories |

Scores and factor breakdowns are stored on `article_analyses`:
- `importance_score` (integer 1–10)
- `importance_factors` (JSONB)

### Ticker reference (`api/app/data/ticker_reference.py`)

Static v1 reference data for mock/dev tickers (SPY, MSFT, NVDA, etc.) — no live market data API yet. Replaceable in a future sprint.

### API

- `GET /news/top-events?limit=5` — today's top events by importance (falls back to last 24h if sparse)
- `GET /news` — now includes `importance_score` on nested analysis

### Dashboard

- **Today's Top Market Events** section at top of `/app/news`
- Each card shows: score, headline, takeaway, sentiment, confidence, affected companies
- Full intelligence feed continues below (sorted by publication time)

### Pipeline

After AI analysis completes → `RankingService.score_analysis_record()` runs automatically. Existing analyses without scores are backfilled on each ingest cycle.

## Migration

```bash
cd api
alembic upgrade head   # applies 003_add_importance_score
```

## Explicitly NOT built

- Historical analogs
- Predictions
- Learning loops
- Authentication
- Live market data APIs

## Success criteria

> Can a trader understand the five most important market events in under 30 seconds?

Ranking quality matters more than algorithm elegance. Tune `WEIGHTS` in `importance_scorer.py` based on trader feedback.
