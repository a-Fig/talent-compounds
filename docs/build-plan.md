# Build Plan — v0 Clickable Prototype

Decisions locked 2026-07-06:

- **Deliverable:** high-fidelity clickable prototype, mocked data, no backend
- **Brand:** Talent Compounds (EN/US, ivory + gold identity)
- **Platform:** mobile-first responsive web
- **Wedge:** discovery + booking loop (Discover → Creator Profile → Book & Pay), plus Creator Dashboard as a read-only vignette
- **Design language:** see `design-language.md` (authoritative). Original mockup board = content/hierarchy; Airbnb patterns (per `demos/variant-d-airbnb-skeleton.html`) = interaction geometry and button types.

## Purpose

Something pitch-ready and testable: shareable by URL, looks like the boards, walks the full client journey end to end. Not production code — but structured cleanly enough that a real MVP can grow out of it rather than starting over.

## Stack

- **Vite + React + TypeScript** — fast, zero-backend, familiar
- **Tailwind CSS** with brand tokens (colors, type scale) in the config
- **Fonts:** Playfair Display (Google Fonts) for headlines; **Inter** as the free stand-in for Söhne
- **React Router** — real URLs per screen so any state is linkable
- **Mock data module** — typed creators/services/bookings in `src/data/`; no API layer to fake

## Screens (v0)

1. **Discover** — search bar (filters non-functional ok), Featured Creators carousel, Top Nail Creators list, bottom nav
2. **Creator Profile** — hero, rating/followers, tags, portfolio grid, creator assets strip, "from $120 / 60 min" + Book Now
3. **Book & Pay** — 4-step flow (Service → Studio → Payment → Confirm) with working step navigation; payment is simulated; ends on a confirmation screen
4. **Creator Dashboard** — earnings cards, line chart (simple SVG or lightweight lib), recent activity; static data

Out of scope for v0: auth, messaging, saved, design-sales checkout, courses, community, travel bookings, real payments.

## Open items

- **Fee model math** — boards show $180 service, $18 platform fee, and an unrelated 80/20 split. For the prototype, use: client pays service price + 10% platform fee; creator payout display omitted from checkout (it belongs in the creator dashboard, not the client's receipt). Revisit before any real MVP.
- **Portfolio imagery** — RESOLVED: image-heavy UI (see design-language.md → Imagery). v0 uses curated free-license stock (nail art, studios, artist portraits) downloaded into `src/assets/photos/` and bundled; gradient/monogram placeholder only as fallback.

## Definition of done

- All 4 screens navigable on a 375px viewport, matching brand guidelines (colors, type, spacing feel of the boards)
- Full client journey clickable: find creator → view profile → complete booking flow → confirmation
- Desktop doesn't break (centered phone-width column is acceptable)
- Runs with `npm i && npm run dev`; no env vars, no backend
