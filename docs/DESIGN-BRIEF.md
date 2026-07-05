# Design Brief — "The Plot"

This is a **starting direction**, not a cage. It's deliberately specific so Claude Code has
something real to build against instead of defaulting. If you (the human) want a different
mood, rewrite this file first — everything downstream reads from it.

## Concept

The portfolio treats the page like an analyst's **working plotting surface**. A faint
coordinate grid sits under the content; tick marks live in the margins; key numbers render
in monospace like real readouts; and data motifs **draw themselves in** as you scroll — a
regression line completing, points plotting one by one. It nods to graph paper, annotated
data-journalism charts, and lab notebooks — *without* becoming a dashboard.

The feeling: **rigorous but human.** Precise like a good chart, warm enough to feel made by
a person.

## The single subject job

One job for the page: convince a hiring manager or client that this person turns messy data
into decisions worth acting on — shown through **case studies**, not adjectives.

## Palette (4–6 named values)

Chosen to avoid the three AI-default looks (cream+terracotta, black+acid-green, broadsheet
hairlines). Cool graph-paper base, graphite ink, one deep "plotted-line" blue, one warm
"annotation" amber used sparingly.

| Token         | Hex        | Role |
|---------------|------------|------|
| `--paper`     | `#F5F6F3`  | Page background — cool, barely-there paper |
| `--ink`       | `#16191F`  | Primary text / headlines — near-black with a graphite undertone |
| `--graphite`  | `#5B6470`  | Secondary text, axis labels, captions |
| `--grid`      | `#E3E6E1`  | Coordinate gridlines, hairlines, dividers |
| `--plot`      | `#22417F`  | The plotted line / links / primary accent (deep blueprint blue) |
| `--signal`    | `#E6A417`  | Highlighted data point, annotation marker, hover state (amber) — use RARELY |

Dark mode (optional, phase 7): invert to `--ink` background `#12151B`, `--paper` text,
same `--plot`/`--signal` at slightly higher luminance. Don't build it until the light theme
is excellent.

## Type (3 roles)

Primary trio — an elegant serif in tension with technical sans + data mono:

- **Display:** `Instrument Serif` — high-contrast, characterful, used *large and sparingly*
  for the hero line and section titles only.
- **Body/UI:** `IBM Plex Sans` — a subtly technical grotesque (IBM data lineage suits an
  analyst). All paragraph text, nav, buttons.
- **Data/caption:** `IBM Plex Mono` — every number, metric, axis label, code-ish detail, and
  small caption. Monospaced numerals make the data feel *real*.

Alternate trio if you want less "fashion", more "engineering": Display `Spectral` 500 /
Body `Public Sans` / Mono `JetBrains Mono`. Swap the `--font-*` vars in `tokens.css` and the
`<link>` in `index.html` — nothing else changes.

Type scale: set a clear modular scale (≈1.25 ratio). Hero display very large (clamp to
mobile). Don't let more than 2 sizes fight on one screen.

## Layout

Not centered-single-column. Use an **asymmetric two-track grid**: a narrow left margin that
carries axis ticks / section numbers / eyebrow labels, and a wider content track. Content
aligns to an implied coordinate system.

```
| ·          |                                                  |
| y3 —  01   |  INSTRUMENT SERIF HERO LINE                       |
| ·          |  short mono subhead · coordinates ticking         |
| y2 —       |                                                  |
| ·          |  [ signature: crosshair follows cursor here ]     |
| y1 —  02   |  ── selected work ─────────────────────────       |
| ·          |  case study card — annotated chart draws in       |
|  x1  x2 x3 |                                                  |
```

Generous whitespace. Hairline `--grid` dividers instead of boxes. Cards, if any, are defined
by rules and spacing, not uniform drop shadows.

## Signature element (the one memorable thing)

**The plotting grid + draw-in data.** Specifically:
- A cursor-following **crosshair** on the hero that reads out coordinates in mono (like
  hovering a chart). Reduced-motion: static crosshair, no follow.
- In each case study, **one real annotated chart** whose line/points animate in on scroll
  (motion path-length + staggered points), with a hand-placed annotation callout in
  `--signal`.
- Section numbers presented as **axis tick values**, not decorative `01/02`.

Spend the boldness here. Everything else stays quiet.

## Motion principles

- Orchestrated page-load reveal on the hero (stagger, spring), then calm.
- Scroll-triggered draw-ins for charts and section entrances — subtle, once.
- Hover micro-interactions on links/case-studies (underline draws, point pulses in `--signal`).
- **Everything** has a `prefers-reduced-motion` fallback. When in doubt, less motion.
- Optional: `lenis` for gentle smooth-scroll. Keep it light; don't hijack the scroll feel.

## Sections (order)

1. **Hero** — name, one-line positioning (real, specific), crosshair signature.
2. **Selected work** — 2–4 case studies, each: problem → approach → the chart → outcome
   (real numbers). This is the heart; give it the most craft.
3. **Approach / how I work** — short, concrete methodology (not buzzwords).
4. **Toolbelt** — tools shown as a considered list/plot, not a logo soup.
5. **About** — brief, human, first person.
6. **Contact** — one clear action. No fake form success; wire a real mailto or form endpoint.

## Anti-checklist (revisit before shipping)

- [ ] No purple, no gradient hero, no cream+terracotta, no emoji headings.
- [ ] Numbers are in mono and are real.
- [ ] The signature lands and nothing else competes with it.
- [ ] Works and looks intentional at 390px.
- [ ] Reduced-motion version is calm and complete.
- [ ] Removed one thing that didn't earn its place.
