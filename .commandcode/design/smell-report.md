# Smell Report — Satya's Portfolio

**Mode:** `/design smell`
**Project:** Satya's Portfolio (React + Vite + Tailwind)
**Date:** 2026-11-30
**Score:** 4/10 — STRONG

---

## TL;DR

The surface is clean, restrained, and deliberately centered per the brief — it is not a
purple-gradient SaaS template. But five catalog tells survive: a reflex fallback typeface
the brief never actually ships, an accent rail before every heading, glassmorphism on the
floating dock, repeated raw values instead of tokens, and four project images that 404.
The identity risk is not the palette — the grayscale + red lane is defensible. It is that
the *typography and status markers* were never made real.

**Primary next move:** `deslop` — replace the reflex font with a shipped, deliberate
typeface; kill the accent rails; flatten the card-per-row repetition; tokenize the grays;
fix the broken project images.

---

## Composition Smell

The dominant work pattern is **Learn / Decide** (a reader walks a narrative portfolio and
chooses whether to reach out). A single, centered, 680px editorial column is the correct
answer for that pattern, and the brief explicitly asks for it:

> "make the content should be limited and aligned only in the centre with the gaps in the side"

**Center stack → present but intentional, NOT scored.** This is not the unexamined default;
it is the stated composition. It is left alone.

The real structural tell is **card-ification**: every row in Experience, Education, and
Hobbies is wrapped in an identical `rounded-xl border` card with the same hover shadow.
Equal cards with no priority flatten the narrative instead of pacing it.

---

## Odors Detected

| # | Odor | Status | Location | Evidence | Fix |
|---|---|---|---|---|---|
| 1 | Default type | **Present** | `index.html:12`, `src/index.css:5-11` | "Artific Regular" is declared but only via `local()` — no webfont is loaded, so the page falls back to Plus Jakarta Sans, a listed reflex font | Ship a deliberate face and tune the scale |
| 2 | Accent rail | **Present** | `Profile/TechStack/Experience/Projects/Education/Hobbies.tsx` | `<span class="w-1.5 h-4 bg-highlight rounded-full">` decorates every section heading | Remove; replace with a functional numbered marker |
| 3 | Unearned blur | **Present** | `src/components/FloatingDock.tsx:63` | `bg-white/90 backdrop-blur-md` glass panel | Opaque surface with a real border/elevation |
| 4 | Untokenized values | **Present** | `Projects.tsx`, `Experience.tsx`, `Education.tsx`, `Hobbies.tsx`, `TechStack.tsx` | Raw `bg-neutral-100/50`, `text-[10px]`, `text-[11px]`, invalid `shadow-xs` (no-op in TW3) repeat across files | Consolidate into theme tokens; fix invalid utilities |
| 5 | Broken/fabricated media | **Present** | `src/data/portfolioData.ts` images | `/projects/sharext.svg`, `emojicharades.svg`, `webhook-engine.svg`, `bemyvision.svg` do **not** exist; `public/projects` holds `aurora-ui.svg`, `chronicle.svg`, `nexus-dev.svg`, `synthetix.svg` | Point data at real files |
| 6 | Feature tile grid | Suspicion | `TechStack.tsx` | Uniform logo grid | Not scored — a stack is legitimately a logo grid with filters |
| 7 | Center stack | Intentional | `App.tsx:19` | Centered column | Not scored — brief-mandated |
| 8 | Tech gradient | Absent | — | Grayscale + red, no gradients | — |
| 9 | Generic tech hue | Absent | — | Red accent, not blue-purple | — |
| 10 | Stat monument / bounce / icon topper | Absent | — | — | — |

**Tells found: 5** → score band 3–4/10 (STRONG). Reported at **4/10** because the palette and
composition are genuinely deliberate and the tells are concentrated in type, decoration, and
media rather than the whole system.

---

## Domain Default Trap

The likely default for an engineering portfolio is "dark terminal + monospace" or
"white + blue accent." This surface uses a white canvas with a true-red accent and a
paper-like column. That is already off-default in one dimension (temperature and accent
hue). It is not scored. The identity work needed is *more* commitment to that editorial
lane (real type), not a new direction.

---

## Findings (severity-ranked)

| # | Severity | Discipline | Location | Before | After | Why |
|---|---|---|---|---|---|---|
| 1 | MEDIUM | Type | `index.html:12`, `src/index.css:5` | Plus Jakarta Sans fallback; "Artific" never loads | Ship one deliberate typeface (weight + scale tuned) | The declared face is a ghost; the real face is a reflex |
| 2 | MEDIUM | Layout / Decoration | heading `<span>` in 6 components | Decorative red rail before every `h2` | Numbered editorial marker (`01`–`06`) in red mono | Decoration standing in for structure |
| 3 | MEDIUM | Layout | `Experience.tsx`, `Education.tsx`, `Hobbies.tsx` | Equal bordered `rounded-xl` card per row | Timeline / hairline-divider composition with different weight per entry | Equal cards destroy narrative pace |
| 4 | MEDIUM | Depth | `FloatingDock.tsx:63` | `backdrop-blur-md bg-white/90` | Opaque white surface, border, soft shadow | Blur with no depth system behind it |
| 5 | HIGH | Media | `src/data/portfolioData.ts` | 4 image paths that 404 | Point at existing SVGs | Broken media is a shipped bug |
| 6 | LOW | Color/Type | multiple | `text-[10px]`, `text-[11px]`, `shadow-xs` | `text-xs` minimum, valid shadow utilities, tokenized grays | Tiny text + invalid utilities signal assembly |

---

## Considered but Rejected

| Location | Candidate | Rejected because |
|---|---|---|
| `TechStack.tsx` | Call the logo grid a "feature tile grid" | A tech stack is intrinsically a grid of logos; the filters make it a tool, not filler |
| `App.tsx:19` | Recompose the centered column | Brief explicitly mandates the centered, side-gutter column |
| `Hobbies.tsx` | Cut the section | Brief asks for "just a simple list of hobbies" — the content is required |
| `ProjectModal.tsx` | Remove the modal | The brief implies expandable project detail; modal is a legitimate pattern |

---

## Recommended Modes

- **`deslop`** — primary; addresses all five tells and the structural repetition.
- **`typeset`** — if only the type voice is tackled in isolation.
- **`a11y`** — pairs with deslop for the keyboard/modal/contrast failures.

---

*Generated with CommandCode — 2026-11-30*
