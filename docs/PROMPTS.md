# Prompt script for Claude Code

Feed these **in order**, one phase per turn. Wait for each to finish and review before the
next. Don't paste all at once — the whole point is to keep Claude on a short leash so it
doesn't sprint to a generic result. `CLAUDE.md` is loaded automatically, so you don't need
to repeat its rules.

---

## Phase 0 — Orient (no code yet)

> Read CLAUDE.md, docs/DESIGN-BRIEF.md, and docs/CONTENT.md. Then confirm the scaffold runs:
> install deps and start the dev server. Don't build any sections yet. Summarize the design
> direction back to me in 5 bullets and flag anything in CONTENT.md that's still a placeholder
> I need to fill in.

## Phase 1 — Lock the design system (still no sections)

> Do the two-pass design brainstorm from CLAUDE.md for the whole site. Produce: the final
> token values in src/styles/tokens.css (colors, the type scale, spacing, radii, motion
> easings/durations), plus one small "kitchen sink" route at /styleguide that renders every
> token — type scale, colors, a sample mono metric, a button, a hairline divider, and a link
> hover. Critique your own tokens against the banned-defaults list and tell me what you
> changed and why. Stop after the styleguide so we can approve the system before building.

*Review the /styleguide page in the browser. If the palette or type feels off, say so now —
it's cheap to change here, expensive later.*

## Phase 2 — Skeleton + a11y + motion primitives

> Build the page skeleton: the asymmetric two-track layout, the coordinate/plotting grid
> background, semantic section landmarks in order, skip-link, and visible focus styles. Set
> up the motion primitives: a reusable reveal-on-scroll wrapper and a global
> prefers-reduced-motion switch, both consuming our motion tokens. No real content yet —
> section placeholders are fine. Show me desktop + mobile screenshots.

## Phase 3 — Hero (the signature)

> Build the hero with real content from CONTENT.md: name, the one-line positioning, and the
> cursor-following crosshair that reads out coordinates in mono. Orchestrate the page-load
> reveal (staggered spring). Full reduced-motion fallback: static crosshair, simple fade.
> Then screenshot desktop + mobile and critique it as a skeptical art director — is the
> signature landing, is anything drifting generic? Fix, re-screenshot, commit.

## Phase 4 — Case study template + the signature chart (the heart)

> Build the "selected work" section using the FIRST real case study from CONTENT.md as the
> template: problem → approach → chart → outcome, with real numbers in mono. Hand-build the
> chart in SVG using d3-scale/d3-shape, animate the line/points drawing in on scroll with
> motion path-length, and place one annotation callout in --signal. Reduced-motion: chart
> renders complete, no draw. Make this the most crafted thing on the page. Screenshot,
> critique, refine, commit.

## Phase 5 — Populate remaining case studies + sections

> Using the Phase-4 template, add the remaining case studies from CONTENT.md (vary them so
> they don't feel copy-pasted — different chart types where the data warrants). Then build
> Approach, Toolbelt, About, and Contact per DESIGN-BRIEF.md with real content. Contact uses
> a real mailto or the form endpoint in CONTENT.md — no fake success states. Screenshot each,
> commit per section.

## Phase 6 — Motion & polish pass

> Whole-site motion review. Orchestrate: hero load → calm → scroll reveals fire once, not on
> every re-entry. Add hover micro-interactions on links and case studies (underline draw,
> point pulse in --signal). Then apply Chanel's rule — find and remove the one animation or
> element that's doing the least. Verify reduced-motion end to end. Show before/after
> screenshots of anything you changed.

## Phase 7 — Responsive, a11y & performance audit

> Full audit. Walk the site at 360 / 390 / 768 / 1440px and fix every layout issue with
> screenshots as proof. Run an accessibility check: heading order, focus order, contrast,
> alt text, keyboard-only navigation. Run Lighthouse and get performance ≥95, a11y = 100 —
> report the scores and what you did to hit them. Fix any console errors or layout shift.

## Phase 8 — Deploy

> Set up deployment (ask me which: Vercel, Netlify, or GitHub Pages). Produce a production
> build, verify it locally, and give me the exact steps/commands to deploy. Do NOT push to a
> remote, deploy, or change any account settings yourself — hand me the commands and I'll run
> the irreversible parts.

---

## Handy mid-build nudges

- **Drifting generic:** "Stop — this is heading toward the banned-defaults list. Redo it as
  a real choice for this brief and tell me what changed."
- **Force a look:** "Open the page, screenshot desktop and mobile, and critique it as a
  skeptical art director before continuing."
- **Too much motion:** "This feels AI-animated. Cut it back to one orchestrated moment here."
- **Reset context between big phases:** run `/clear`, then "Re-read CLAUDE.md and
  DESIGN-BRIEF.md, then continue with Phase N."
- **Kick off the design-review skill:** "Run a design review of the current build."
