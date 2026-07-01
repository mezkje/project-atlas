# Sprint 3 — AI Analysis V1

**Goal:** Validate whether AI-generated market intelligence is genuinely useful to traders.

## What shipped

### Backend (`api/`)

| Component | Path | Purpose |
|-----------|------|---------|
| AI contract | `app/ai/base.py` | 10-question structured output with reasoning on every field |
| Provider interface | `app/ai/protocol.py` | Swap GPT / Claude / mock without touching business logic |
| OpenAI provider | `app/ai/openai_provider.py` | Structured JSON via `gpt-4o-mini` (configurable) |
| Mock provider | `app/ai/mock_provider.py` | High-quality sample analyses for local UX validation |
| Analysis service | `app/services/analysis_service.py` | Generate + persist one analysis per article |
| DB table | `article_analyses` | Migration `002_create_article_analyses.py` |
| Ingest hook | `IngestService.run()` | After each fetch, analyze articles missing completed analysis |

### API

- `GET /news` and `GET /news/{id}` now include nested `analysis` object
- `GET /health` reports `ai_provider` and `ai_enabled`

### Frontend

- `/app/news` → **Intelligence feed** — headline + scannable AI cards below each article
- `/app/news/[id]` → Full article + complete analysis panel
- `src/components/intelligence/analysis-panel.tsx` — premium card layout

## The 10 questions (every answer includes reasoning)

1. What happened?
2. Why does it matter?
3. Expected or unexpected?
4. Which companies benefit?
5. Which companies are negatively affected?
6. Overall sentiment (Bullish / Bearish / Neutral) + why
7. Confidence (Low / Medium / High) + why
8. Biggest uncertainty or risk
9. What should traders monitor next?
10. One sentence takeaway

## Configuration

Copy `api/.env.example` → `api/.env`:

```env
AI_PROVIDER=mock          # mock | openai
AI_MODEL=gpt-4o-mini
OPENAI_API_KEY=             # required when AI_PROVIDER=openai
AI_ENABLED=true
AI_BATCH_SIZE=20
```

Use `mock` for local development without API keys. Switch to `openai` for real LLM output.

## Run locally

```bash
# Terminal 1 — database
docker compose up -d

# Terminal 2 — API
cd api
python -m venv .venv
.venv\Scripts\activate        # Windows
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload

# Terminal 3 — frontend
npm run dev
```

Open [http://localhost:3000/app/news](http://localhost:3000/app/news).

The worker ingests mock news every 5 minutes and runs AI analysis automatically on new articles.

## Explicitly NOT built (Sprint 3 scope)

- Prediction models
- Historical analogs
- Confidence calibration
- Learning loops
- Event graphs
- Authentication

## Success criteria

> If a trader opened this page every morning, would they think this analysis is genuinely useful?

Quality of analysis copy and scanability matter more than engineering elegance.
