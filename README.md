# Project Atlas

**AlphaSignal AI** — Event intelligence platform for traders.

> **Workspace folder:** This repository should live at `Project Atlas`. If your folder is still named `StockMarketAI`, close the IDE and rename it to `Project Atlas`.

## Sprint 1 — Foundation

This sprint delivers the production-ready frontend foundation:

- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
- Complete design system (Design Bible v1.0)
- UI primitives and application shell
- Marketing pages (Landing, Pricing, How It Works)
- Auth page shells (Login, Signup — UI only)
- App shell with placeholder empty states

**Not included yet:** Authentication, backend, AI, signals, charts, payments.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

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
