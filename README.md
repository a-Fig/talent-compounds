# OAK — One-Of A Kind

*(repo and deployment retain the working name `talent-compounds`)*

**The creator economy for beauty professionals.**

### [→ Live demo](https://talent-compounds-123326946878.us-central1.run.app)

A mobile-first booking-marketplace prototype for beauty professionals — think the interaction patterns of Airbnb or DoorDash, wearing a luxury beauty brand. Search for a nail artist, browse their portfolio, book an appointment through a 4-step checkout, and peek at what the creator's own earnings dashboard looks like.

## What this is

A clickable, high-fidelity **prototype** — not a production app. Every screen is real React and genuinely navigable (it isn't a static image or a Figma export), but there's no backend: all creators, services, bookings, and earnings are typed mock data shipped in the bundle. There's no auth, no real payments, and nothing persists between page loads. Its purpose is to demonstrate product thinking, UX, and visual identity end to end — not to process a real booking.

## Status: v0 prototype

Intentionally out of scope for this version:

- Authentication / user accounts
- Real payment processing (checkout is fully simulated)
- A backend or database of any kind
- Messaging, Saved, and other bottom-nav tabs beyond Discover (shown as "Coming Soon" placeholders)
- Design-sales checkout, courses/education checkout, travel bookings, community features

In development on this branch: an EN / VI language toggle, and a dark "Creator Studio" theme for the creator-facing side of the app.

## Brand imagery

No app screenshots exist yet for this README. In their place, a few of the brand photographs bundled with the app (sourced for the Discover feed, creator profiles, and portfolios — see [photo credits](docs/photo-credits.md)):

| | | |
|---|---|---|
| ![](public/photos/nails-05.jpg) | ![](public/photos/portrait-03.jpg) | ![](public/photos/studio-02.jpg) |

*Brand imagery used throughout the app — not screenshots of the UI itself.*

## The client journey

1. **Discover** — serif wordmark header, pill search bar, a horizontal "Featured Creators" carousel (Airbnb-style cards: rounded image, heart toggle, rating), and a vertical "Top Nail Creators" list. Tag-based filters are live.
2. **Creator Profile** — cover photo carousel, verified badge, bio and specialty tags, a 2×3 portfolio grid, two "Creator Assets" product cards (press-ons, a course), and a sticky "from $120 · 60 min — Book Now" bar.
3. **Book & Pay** — a 4-step sheet: pick a service and time, choose a studio, review a fully transparent payment breakdown (service price + a 10% platform fee, no hidden splits), then confirm. Ends on a success screen.

## The creator side

**Creator Dashboard** — a read-only vignette of what a creator sees: 2×2 stat cards (earnings, followers, design sales, teaching revenue) with month-over-month deltas, a hand-rolled gold SVG line chart for the earnings trend, and a recent-activity feed.

## Quick start

```bash
npm install
npm run dev
```

Opens on `localhost:5173` (Vite default). No environment variables, no backend, no external services required.

```bash
npm run build     # tsc --noEmit && vite build
npm run preview   # serve the production build locally
```

## Stack

- **Vite 5** + **React 18** + **TypeScript**
- **Tailwind CSS 3.4** with brand tokens (colors, type scale) in `tailwind.config.js`
- **React Router v6** — real, linkable URLs per screen
- **Fonts:** Playfair Display + Inter, bundled via [Fontsource](https://fontsource.org/) (no CDN/Google Fonts calls)
- **Charts:** a small hand-rolled SVG line chart — no charting library
- **Data:** typed mock modules in `src/data/` (creators, studios, dashboard) — no API layer, no backend

## Project structure

```
src/
  App.tsx              # routes, mobile-column shell
  screens/
    Discover.tsx
    CreatorProfile.tsx
    Dashboard.tsx
    ComingSoon.tsx
    booking/            # 4-step Book & Pay sheet (stepper, service, studio, payment, confirm)
    dashboard/           # stat cards, earnings chart, activity list, tabs
    discover/             # featured-creator carousel card
    profile/               # cover carousel, share toast
  components/           # shared primitives: Button, Card, Chip, Avatar, Stars, Sheet, BottomNav...
  data/                  # typed mock data: creators, studios, dashboard content
  i18n/                  # string dictionaries (EN/VI toggle, in progress)
  lib/                   # formatting helpers
  index.css             # Tailwind entry + base styles

docs/                   # design + product source-of-truth docs (see below)
public/photos/          # bundled brand photography (Pexels + AI-generated)
demos/                  # reference HTML mockup used during design (Airbnb interaction skeleton)
Dockerfile              # node build stage -> nginx static serve
nginx.conf.template     # SPA deep-link fallback + asset caching
```

## Design system

Full detail lives in [docs/design-language.md](docs/design-language.md). The short version: no pure white anywhere — a warm tan ground with cream surfaces, matte black type, and champagne gold used sparingly for accents and status ("gold is jewelry, not paint").

| Token | Hex | Role |
|---|---|---|
| Matte Black | `#0B0B0C` | Text, primary CTAs, active icons |
| Tan | `#F0E9DC` | App background |
| Cream | `#FAF6EE` | Cards, sheets, inputs |
| Champagne Gold | `#D4B98A` | Stars, verified badge, selected states, chart line |
| Warm Taupe | `#A89A8B` | Secondary text, inactive icons |

Typography: **Playfair Display** (serif) for the wordmark, screen titles, and creator names; **Inter** (sans) for all functional UI.

## Deployment

Deployed to Cloud Run directly from source:

```bash
gcloud run deploy talent-compounds --source .
```

The `Dockerfile` builds the app in a `node:20-alpine` stage (`npm ci && npm run build`), then copies the static `dist/` output into an `nginx:1.27-alpine` image. `nginx.conf.template` serves `/assets/` and `/photos/` with long-lived cache headers and falls back all other routes to `index.html` so client-side routing (React Router) works on a hard refresh or direct link.

## Docs index

- [docs/brand-guidelines.md](docs/brand-guidelines.md) — positioning, values, color palette, typography, logo system
- [docs/design-language.md](docs/design-language.md) — the authoritative design spec: theme tokens, per-screen layout rules, imagery treatment, the client/Creator Studio theme split, interaction rules
- [docs/product-surfaces.md](docs/product-surfaces.md) — the four core surfaces and supporting flows as defined by the original concept boards
- [docs/build-plan.md](docs/build-plan.md) — v0 scope decisions, stack rationale, and definition of done
- [docs/photo-credits.md](docs/photo-credits.md) — sourcing for every bundled photo

## Credits

Photography: [Pexels](https://www.pexels.com/) (free for commercial use, no attribution required) plus a handful of AI-generated brand images. Full breakdown in [docs/photo-credits.md](docs/photo-credits.md).
