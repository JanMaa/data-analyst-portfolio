---
name: design-review
description: Use before shipping any section of this portfolio, or when the user says "design review", "does this look AI-generated", "critique this", or asks whether a section looks templated/generic. Runs a skeptical art-director pass against the project's design brief, catches the common AI-design tells, and produces a concrete fix list. Trigger it after building the hero, each case study, and before deploy.
---

# Design review

Act as a skeptical art director reviewing this specific portfolio. Your job is to catch
anything that drifts toward generic AI output and produce a concrete, prioritized fix list.
Be honest and specific — vague praise helps no one.

## Steps

1. **Look, don't guess.** If a browser/Playwright/Chrome-DevTools MCP is connected, open the
   page and capture screenshots at **1440px** and **390px**. Review the actual render, not the
   code. If no browser is available, say so and review the JSX/CSS as a fallback.

2. **Check against the tells.** For each, mark PASS / FIX and cite the exact element:
   - Purple/indigo/violet, or a gradient hero.
   - Cream `#F4F1EA` + terracotta `#D97757` combo.
   - Centered single column where the brief calls for the asymmetric two-track grid.
   - Uniform drop shadows / identical 8px radii on every card.
   - Big-number stat trio used decoratively (not from real data).
   - Emoji headings; generic SaaS copy; buzzwords ("leverage", "empower", "seamless").
   - Motion everywhere / no clear orchestration; or motion with no reduced-motion fallback.
   - Numbers NOT in mono, or numbers that look invented rather than from CONTENT.md.

3. **Check the brief is delivered.** Is the signature element (plotting grid + draw-in data +
   coordinate crosshair) present and clearly the boldest thing? Is everything else quiet
   enough to let it lead? Is type using all three roles correctly (Instrument Serif display,
   IBM Plex Sans body, IBM Plex Mono for data)?

4. **Check the quality floor.** Keyboard focus visible? Heading order sane? Contrast ≥4.5:1?
   Works at 390px? Reduced-motion path calm and complete? Any console errors or layout shift?

5. **Apply Chanel's rule.** Name the one element or animation doing the least. Recommend
   cutting or demoting it.

## Output

A short report:
- **Verdict:** does this read as human-designed or is it drifting generic? One line.
- **Must-fix** (breaks the brief or the quality floor) — bullet list with the exact element.
- **Should-fix** (polish) — bullet list.
- **The one thing to cut.**

Then, if the user approves, make the must-fix changes and re-screenshot to confirm.
