# Design Language — Locked 2026-07-06

**Basis:** the original 4-screen mobile mockup board is the source of truth for screens, content, and hierarchy. Variant D (`demos/variant-d-airbnb-skeleton.html`) is the source of truth for interaction geometry — Airbnb's flows, layouts, and button types. Where they conflict, the mockup board wins on *what's on the screen*; Airbnb wins on *how it behaves and how tappable things look*.

Reference demos: keep `variant-d-airbnb-skeleton.html` around; variants A/B/C/E are superseded.

## Theme (final — warmed 2026-07-06)

No bright white anywhere. The ground is a very light warm tan; "white" surfaces are warm cream.

| Token | Value | Role |
|---|---|---|
| `--black` | #0B0B0C | Text, primary CTAs, active icons |
| `--tan` | #F0E9DC | App background (light warm tan — NOT bright white, NOT #FFF) |
| `--cream` | #FAF6EE | Cards, sheets, inputs (warm off-white, sits softly on the tan) |
| `--gold` | #D4B98A | Stars, verified badge, selected states, deltas, chart line, hairlines |
| `--taupe` | #A89A8B | Secondary text, inactive icons |

- Pure #FFFFFF is banned. If a surface needs to pop above `--cream`, use elevation (shadow), not a whiter fill.
- Gold is jewelry, not paint: never large fills, never body text.
- Primary CTA: matte black, rounded (10–12px / pill for wide bars), white text; uppercase letterspaced label OK for "CONFIRM & PAY"-style moments (per board).
- Cards: white, ~12–16px radius, soft low shadows. Chips: outlined pills.
- Serif (Playfair Display; Inter for everything else): wordmark, screen titles, creator names, dashboard greeting. All functional UI is sans.

## Screens (board = content authority)

### 1. Discover
- Header: centered TALENT COMPOUNDS serif wordmark, bell + menu icons right (board) — not a plain search-first header.
- Pill search bar: "Search nail creators, styles, or studios" + filter icon.
- "Featured Creators" section: bold header + "See all" link (gold), horizontal card carousel — rounded image, heart overlay, name, city, ★ rating (Airbnb card anatomy).
- "Top Nail Creators": vertical rows — avatar, name, city, ★ rating.
- Bottom nav: Discover / Bookings / Messages / Saved / Profile; active state gold.

### 2. Creator Profile
- Back / share / overflow floating buttons; circular avatar (board uses avatar-hero, not full-bleed hero).
- Serif name + gold verified check; role + location; ★ 4.9 (128) · 2.3K followers.
- Bio; uppercase tag chips (3D ART, HAND PAINTED, LUXURY GEL, FRENCH).
- Portfolio grid (2×3) + "See all".
- Creator Assets: two product cards ($65 press-ons / $129 course).
- Sticky bottom bar: "from $120 · 60 min" left, black "BOOK NOW" right (Airbnb reserve-bar pattern).

### 3. Book & Pay — "BOOK YOUR APPOINTMENT" sheet
- Full-screen sheet, title + X close (board), 4-step stepper: Service → Studio → Payment → Confirm; completed step = gold check circle, current = outlined, future = numbered.
- Studio selection: radio cards (Luna Nguyen Studio / The Compound Studio / Haus of Beauty), selected = gold check + gold border.
- Service Summary card: thumbnail, "3D Artistry Set · 60 min", price.
- Transparent Payment card: Service Price $180.00 / Platform Fee $18.00 / Total $198.00 (v0 numbers; drop the board's inconsistent 80/20 row from the client receipt — creator economics belong in the dashboard).
- Black pill "🔒 CONFIRM & PAY" + "Secure payments. Fair by design." footnote.
- Date/time selection (Service step) may borrow Airbnb's calendar card + segmented toggle from variant D.
- Success state: gold check, "Booked! Luna will confirm shortly."

### 4. Creator Dashboard
- "Welcome back," + serif name, avatar right.
- Tabs: Overview / Analytics / Payouts / Tools (active = black underline).
- Date-range dropdown (May 1 – May 31, 2024 style).
- 2×2 stat cards: Total Earnings $8,642 / Followers 2,341 / Design Sales $2,310 / Teaching Revenue $3,120 — each with gold ▲ delta vs prior month.
- Earnings Overview: gold line chart on white card, faint grid.
- Recent Activity rows: thumbnail, "Design Sale — Gold Veil Set", +$65.00, source.
- Creator-side bottom nav: Home / Bookings / Clients / Sales / Menu.

## Imagery (image-heavy, like the references)

The app should feel photographic — Airbnb sells homes with photos, we sell artistry with photos. Photography does the persuading; the UI stays quiet around it.

- **Where photos go:** Featured Creator cards (large, ~4:3), Top Creator avatars, profile avatar, full portfolio grid (square tiles), service-row thumbnails, creator-asset product cards, booking service summary, dashboard activity rows. Every creator card and every service row carries an image — no text-only cards on client-facing screens.
- **Treatment:** rounded corners per card spec; photos sit directly on the tan/cream ground with no borders. Text over photos only with a subtle bottom scrim. Hearts/badges overlay top corners (Airbnb card anatomy).
- **Sourcing for v0:** curated free-license stock (Unsplash/Pexels) — nail art close-ups, manicure details, studio shots, artist portraits. Downloaded into `src/assets/photos/` and bundled (no hotlinking). Consistent warm/neutral grade to match the palette; avoid cool blue-lit shots.
- **Fallback:** if a slot has no photo, use the champagne-gradient + TC monogram placeholder — but in v0 every visible slot should have a real photo.
- **Later:** replaced by creators' actual portfolio uploads; the mock-data schema should carry image URLs per creator/service/product from day one.

## Interaction rules (Airbnb DNA)

- Everything tappable looks tappable: full-row tap targets, chevrons on list rows, pressed states.
- Hearts toggle (outline → gold fill). Sheets slide up; back/close always present and functional.
- Sticky bottom bars for primary actions on scrollable screens.
- Screen transitions: simple and fast; no decorative animation beyond sheet slide + subtle presses. Respect `prefers-reduced-motion`.
