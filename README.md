# Project Atlas

**AlphaSignal AI** — Event intelligence platform for traders.

> **Workspace folder:** This repository should live at `Project Atlas`. If your folder is still named `StockMarketAI`, close the IDE and rename it to `Project Atlas`.

## Sprint 2 — News Foundation

- FastAPI backend in `api/` — news ingestion pipeline
- PostgreSQL + Alembic migrations
- Mock provider (default) + Benzinga adapter
- Background worker (APScheduler)
- Internal dashboard at `/app/news`

See [docs/sprint-2-news-foundation.md](docs/sprint-2-news-foundation.md) and [api/README.md](api/README.md).

## Getting Started

### Frontend

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

### Backend (requires Python 3.12+ and Docker)

```bash
docker compose up -d
cd api
cp .env.example .env
python -m venv .venv && .venv\Scripts\activate
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

Open [http://localhost:3000/app/news](http://localhost:3000/app/news) with both servers running.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run format` | Prettier write |

## Project Structure

```
src/
├── app/
│   ├── (marketing)/     # Public pages
│   ├── (auth)/            # Login / Signup shells
│   └── (dashboard)/       # App shell + placeholder routes
├── components/
│   ├── ui/                # Design system primitives
│   ├── layout/            # Shell, nav, footer
│   ├── marketing/         # Landing sections
│   ├── motion/            # Framer Motion wrappers
│   └── brand/             # Logo
├── lib/                   # Utilities
└── styles/                # Design tokens
```

## Design Decisions

See [docs/sprint-1-decisions.md](docs/sprint-1-decisions.md).

## License

Private — AlphaSignal AI
