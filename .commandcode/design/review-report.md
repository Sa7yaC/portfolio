# Review Report — Satya's Portfolio

**Mode:** `/design review`
**Project:** Satya's Portfolio (React + Vite + Tailwind)
**Date:** 2026-11-30
**Score:** 27/50
**Verdict:** Block

---

## TL;DR

A calm, competent, single-column portfolio that reads as a personal document rather than a
template — until the type and the status markers give it away. The narrative order is right
and the red-on-paper lane is a defensible identity. What holds it back is that the intended
typeface never loads, the detail interaction is mouse-only, the accent has no contrast
budget, and every section repeats the same bordered-card rhythm.

**Primary next move:** `deslop` (structural/decoration/type) with an `a11y` pass on the
card and modal.

---

## First Impression

Arriving, I see the name, a compact avatar, a status dot, and a tight editorial column. The
tone is quiet and confident. I remember **red on white** and **monospace micro-labels**.
Where do I act first? The email copy chip and the socials — clear. 

The impression drops when the body type is recognized as a stock sans and every project
image is a broken-image icon. The promise ("I build production systems") is undercut by
four 404s above the fold-level of the Projects section.

## The Primary Flow

1. **Arrive** — profile + availability. Works.
2. **Scan stack** — filters work, logos render (SVG components, not the broken <img> ones).
3. **Read experience** — clear, but each role is an identical card.
4. **Open a project** — mouse: modal with rich detail. Keyboard: dead end.
5. **Contact** — copy email, socials, footer CTA. Works.

The story breaks at step 4 for a third of visitors.

---

## Lenses

| Lens | Score | Read |
|---|---|---|
| First impression | 6/10 | Calm, personal, memorable red; dampened by stock type and broken images |
| Hierarchy | 7/10 | Clear vertical order and heading rhythm; equal cards flatten pacing |
| Color voice | 5/10 | Grayscale + true red is distinctive, but red has no text-contrast budget |
| Type voice | 4/10 | Ghost "Artific" → Plus Jakarta fallback; flat scale, low weight contrast |
| Interaction feel | 5/10 | Hover/sound polish is nice; keyboard path, modal focus, targets incomplete |
| **Total** | **27/50** | |

---

## Findings (severity-ranked)

| # | Severity | Discipline | Location | Before | After | Why |
|---|---|---|---|---|---|---|
| 1 | HIGH | Accessibility | `Projects.tsx:66` | `<article onClick={() => openModal(project)}>` | Real `<button>` to open details + separate links | Detail content is keyboard-unreachable |
| 2 | HIGH | Interaction | `ProjectModal.tsx:18-41` | Escape-only, no focus move/trap/restore | Move focus in, trap Tab, restore on close, `inert` background | Dialog ignores keyboard users |
| 3 | HIGH | Color | `tailwind.config.js:17` | `.text-highlight` = `#ff0000` on white (3.998:1) | Darker ink red for small text; `#ff0000` for fills only | AA failure on labels and CGPA |
| 4 | HIGH | Media | `src/data/portfolioData.ts` | 4 non-existent image paths | Map to `public/projects/*.svg` | Broken images in cards + modal |
| 5 | MEDIUM | Type | `index.html:12` | Plus Jakarta Sans reflex fallback | Ship a deliberate typeface | No type voice |
| 6 | MEDIUM | Layout / Decoration | 6 section headings | Red accent rail `span` | Numbered editorial marker | Decoration instead of structure |
| 7 | MEDIUM | Layout | Experience / Education / Hobbies | Identical bordered card per row | Timeline + hairline dividers; vary weight | Flattened narrative |
| 8 | MEDIUM | Depth | `FloatingDock.tsx:63` | `backdrop-blur` glass dock | Opaque surface + border | Blur with no depth system |
| 9 | LOW | Type/Readability | multiple | `text-[10px]/[11px]`, `shadow-xs` | `text-xs` min; valid utilities; tokens | Assembly tells |

---

## Smells Called Out

- **Default type** — the declared face is never fetched; the real face is a reflex.
- **Accent rail** — a red pill before every heading.
- **Unearned blur** — glass on the dock for no depth reason.
- **Untokenized values** — raw neutrals, arbitrary px, an invalid `shadow-xs`.
- **Broken media** — four 404 project images.

(No tech gradient, no blue-purple hue, no bounce, no stat monument. Center column is
brief-mandated and not treated as a smell.)

---

## Top Improvements (in impact order)

1. **Make project detail keyboard-reachable** and fix modal focus (`a11y` / `deslop`).
2. **Fix the four broken project images** — cannot ship 404s.
3. **Give red a text-contrast budget** — darker ink red for small text.
4. **Replace the reflex type** with a deliberate, shipped face.
5. **Flatten card-per-row repetition** into a timeline; kill accent rails.
6. **Remove dock glass**; raise dock hit targets to ≥44px.

---

## Considered but Rejected

| Location | Candidate | Rejected because |
|---|---|---|
| `App.tsx:19` | Break the centered column | Brief mandates centered content with side gutters |
| `TechStack.tsx` | Cut the filter pills | They aid scanning; not filler |
| `sound.ts` | Remove audio | Opt-in, off by default, adds character |
| `ProjectModal.tsx` | Remove modal | Legitimate detail pattern; fix access, don't cut |

---

## Verdict

**Block** — four HIGH findings stand: keyboard-inaccessible project detail, unmanaged modal
focus, sub-AA red text, and broken project media. Nothing here is merely aesthetic.

---

*Generated with CommandCode — 2026-11-30*
