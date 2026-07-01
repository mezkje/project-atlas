# Visual QA Pass — Pre Sprint 2

**Date:** July 1, 2026  
**Scope:** Polish only — no new features, no functionality changes

## Summary of Improvements

### Design system
- Refined radial gradient (subtler, less generic fintech glow)
- Added subtle `surface-noise` texture on hero/auth panels
- Text selection styling, scroll-padding for fixed nav, font feature settings
- Card `elevated` variant with proper shadow for pricing emphasis
- Featured cards use importance-colored left border (not generic blue)

### Typography & hierarchy
- Consistent `SectionHeading` with eyebrow labels across marketing
- `PageHeader` component for all app screens
- Improved line-height (`1.625` prose), letter-spacing on headlines
- Semantic `<dl>` / `<dt>` / `<dd>` on demo metrics and FAQ

### Spacing
- Marketing sections: `py-20 lg:py-28` (Design Bible rhythm)
- Hero: increased top padding, clearer column balance
- App content: refined vertical rhythm (`py-7` / `py-10`)

### Components
- `ImpactMeter` — proper bidirectional bar (replaces broken CSS hack)
- `EmptyState` — dashed border, icon well, `role="status"`
- Demo card — structured metrics, elevation shadow, accessible expand

### Motion
- Mobile nav: `AnimatePresence` height animation
- App sidebar drawer: slide + backdrop fade
- Staggered scroll reveals with consistent easing `[0.25, 0.1, 0.25, 1]`
- Body scroll lock when mobile menus open

### Accessibility
- Skip to content links on all layouts
- `aria-current="page"` on active nav items
- `aria-expanded` on demo expand, mobile menu
- 44px minimum touch targets on mobile nav
- Focus rings on all interactive elements
- Disabled search button (not misleading click target)
- Form fields `aria-describedby` on auth pages
- Settings sections with `aria-labelledby`

### Removed generic/dev feel
- Removed "Sprint 1 / Sprint 2" badges from app UI
- Replaced raw `<a>` CTAs with `Link` + `buttonVariants`
- Removed duplicate hero gradient on demo card
- Footer uses MicroLabel column headers
- Auth copy: "future release" instead of "Sprint 2"

## Screenshots

Regenerated in `docs/screenshots/` after this pass.

## Folder rename

Target folder name: **`Project Atlas`**  
Rename blocked while Cursor workspace is open — close IDE and run:

```powershell
Rename-Item "d:\dev\projects\StockMarketAI" "Project Atlas"
```
