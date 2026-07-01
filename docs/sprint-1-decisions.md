# Sprint 1 — Architecture & Design Decisions

## Stack Choices

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | Next.js 15 App Router | SSR for marketing SEO; route groups for layout separation; production path matches PRD |
| Styling | Tailwind CSS v4 | `@theme` tokens map 1:1 to Design Bible; no separate tailwind.config maintenance |
| Fonts | Geist Sans + Geist Mono | Design Bible specification; bundled via `next/font` |
| Variants | class-variance-authority | Type-safe component variants without runtime overhead |
| Motion | Framer Motion | Page transitions, scroll reveals, demo card expand — per Design Bible motion tokens |
| Icons | Lucide React | 1.5px stroke outlined icons; consistent with Design Bible |

## Structure Decisions

### Route groups (not monorepo yet)

Sprint 1 is frontend-only. A single Next.js app with route groups avoids premature Turborepo complexity while matching the PRD URL structure:

- `(marketing)` — public pages with marketing nav/footer
- `(auth)` — split-screen auth layout
- `(dashboard)` — app shell with sidebar/topbar

The FastAPI backend and monorepo split arrive in a later sprint when there is real API surface.

### Dark mode only

`html.dark` + `color-scheme: dark` by default. No theme toggle in Sprint 1 — reduces scope, matches Design Bible MVP.

### Demo signal on landing

The expandable `DemoSignalCard` is **static marketing content**, not the signals product. It demonstrates the 13-question framework without building ingestion/AI.

### Disabled auth forms

Login/signup forms are visual shells with disabled submit buttons and explicit copy pointing to Sprint 2. Avoids fake auth that would be ripped out.

### App routes with empty states

`/app/*` routes exist to validate the shell UX. Each shows appropriate empty states and skeletons — not fake data tables.

## Token Architecture

Tokens live in `src/styles/tokens.css` as Tailwind v4 `@theme inline` variables. This is the single source of truth. Components use semantic utilities (`bg-surface-2`, `text-muted`) — never raw hex in components.

## Component Patterns

- **Primitives** in `src/components/ui/` — no business logic
- **Layout** in `src/components/layout/` — shell, nav
- **Marketing** in `src/components/marketing/` — landing-specific sections
- **`cn()`** utility for class merging (clsx + tailwind-merge)

## Deferred to Sprint 2+

- Clerk/Auth0 authentication
- Command palette functionality (⌘K trigger is visual only)
- Real market status pill data
- FastAPI backend + monorepo
- Signal Card as live data component
