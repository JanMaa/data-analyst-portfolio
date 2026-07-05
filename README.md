# Data Analyst Portfolio — Claude Code starter kit

A Vite + React starter designed to produce a portfolio that looks **human-designed** —
distinctive, interactive, smoothly animated — and *not* vibe-coded. The trick isn't the
code in here; it's the **guardrails and process** that keep Claude Code from sprinting to a
generic result.

## What's in the box

```
data-analyst-portfolio-starter/
├── CLAUDE.md                 ← the guardrails Claude Code reads automatically (the key file)
├── docs/
│   ├── DESIGN-BRIEF.md       ← opinionated, non-generic design direction ("The Plot")
│   ├── PROMPTS.md            ← phased prompt script — feed these one at a time
│   └── CONTENT.md            ← YOUR real content (fill this in first)
├── .claude/skills/
│   └── design-review/SKILL.md ← a repeatable "does this look AI-made?" critique pass
├── .mcp.json                 ← optional: gives Claude Code a browser to screenshot & self-review
├── src/                      ← minimal running scaffold (tokens, fonts, plot grid)
├── package.json · vite.config.js · index.html · .gitignore
```

## Setup (5 minutes)

1. **Install Claude Code** (needs Node.js 18+):
   ```bash
   npm install -g @anthropic-ai/claude-code
   ```
   Docs: https://docs.claude.com/en/docs/claude-code/overview

2. **Get the project running:**
   ```bash
   cd data-analyst-portfolio-starter
   npm install
   npm run dev        # confirm the scaffold loads at localhost:5173
   ```

3. **Fill in `docs/CONTENT.md`** with your real name, positioning line, and case studies.
   This is the single most important thing you do — real content is what stops the site
   feeling templated. Claude Code is told never to invent it.

4. **Open Claude Code in the folder** and work through `docs/PROMPTS.md` **one phase at a
   time**. Review each phase before moving on.
   ```bash
   claude
   ```

## The build plan (phases in docs/PROMPTS.md)

0. Orient — read the docs, run the scaffold, no code yet
1. Lock the design system + a `/styleguide` page (approve before building)
2. Skeleton + accessibility + motion primitives
3. Hero (the signature crosshair moment)
4. Case-study template + the signature draw-in chart (the heart — most craft here)
5. Populate remaining case studies + About / Approach / Toolbelt / Contact
6. Motion & polish pass (orchestrate, then cut one thing)
7. Responsive + a11y + Lighthouse audit (perf ≥95, a11y 100)
8. Deploy (you run the irreversible steps)

## Why this won't look vibe-coded

- **`CLAUDE.md`** bans the specific AI-design tells (purple gradients, cream+terracotta,
  stat-trio heroes, emoji headings, uniform drop shadows) and forces a two-pass
  brainstorm-then-critique before any section.
- **`DESIGN-BRIEF.md`** commits to one specific, on-subject concept ("The Plot") with a
  real palette, a three-role type system, and a single signature element — so choices are
  made *for this brief*, not defaulted.
- **The visual review loop** (design-review skill + browser MCP) makes Claude actually
  *look* at its output and critique it like an art director, then fix and re-check.
- **Real content** from `CONTENT.md` replaces the lorem-ipsum / fake-metric smell.

Want a different look? Rewrite `DESIGN-BRIEF.md` and swap the tokens in
`src/styles/tokens.css` + the font `<link>` in `index.html`. Everything downstream follows.

## The stack

- **Vite + React (JSX).** `@` aliases to `src/`.
- **`motion`** (Framer Motion's successor) — `import { motion } from "motion/react"` — for
  spring reveals and scroll-linked draw-ins.
- **`d3-scale` / `d3-shape` / `d3-array`** — math for hand-built SVG charts (so charts match
  the design instead of looking like a default Recharts widget).
- **`lenis`** — optional gentle smooth-scroll.
- Fonts via Google Fonts `<link>` (Instrument Serif · IBM Plex Sans · IBM Plex Mono).
  Swap to self-hosted `@fontsource/*` later for a small perf win.

## Recommended Claude Code plugins & skills

Claude Code plugins bundle skills, agents, hooks, and MCP servers. The official marketplace
(`claude-plugins-official`) is available by default. Inside Claude Code:

```
/plugin                       # open the plugin manager (Discover / Installed / Marketplaces)
```

Worth installing for this project:
- **commit-commands** — clean commit / push / PR workflow, so your git history looks
  deliberate: `/plugin install commit-commands@claude-plugins-official`
- **security-guidance** — reviews each change for common issues (useful once you add a
  contact form/endpoint).
- Browse **Discover** for a frontend/lint or accessibility plugin if one fits — the manager
  shows each plugin's context cost and exactly what it installs before you commit.

Community marketplaces (optional, vetted screening) add more:
```
/plugin marketplace add anthropics/claude-plugins-community
```
Only install what you'll use — every plugin adds tokens to your context each turn.

**Project skills** (already included here): `.claude/skills/design-review/` — invoke by
saying "run a design review". You can add more skills under `.claude/skills/<name>/SKILL.md`
and they load automatically for this repo.

## Recommended MCP (do add this one)

The highest-leverage add for a *good-looking* result is a browser, so Claude Code can open
the site, screenshot it, and critique its own output instead of building blind. `.mcp.json`
in this kit wires up **Playwright MCP** (`npx @playwright/mcp`). Claude Code will ask to
enable it on first run. Alternatives: Chrome DevTools MCP (adds Lighthouse). See
https://docs.claude.com/en/docs/claude-code/mcp for how MCP works and how to manage servers.

## Safety notes

- The deploy phase hands *you* the irreversible commands — Claude Code won't push to a
  remote, deploy, or change account settings on its own. Keep it that way.
- Don't commit secrets; `.env*` is gitignored. Put any form endpoint key in `.env`.
