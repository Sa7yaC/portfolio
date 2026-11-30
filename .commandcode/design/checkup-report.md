# Checkup Report — Satya's Portfolio

**Mode:** `/design checkup`
**Project:** Satya's Portfolio (React + Vite + Tailwind)
**Date:** 2026-11-30
**Score:** 25/60
**Verdict:** Block

---

## TL;DR

The surface is fast, static, and visually calm, but it is **not safe to ship**: project
details cannot be reached by keyboard, the modal steals focus without returning it, the red
accent fails WCAG AA as small text, and all four project images 404. These are HIGH, not
polish.

**Primary next move:** `deslop` alongside `a11y` — fix keyboard access, modal focus, red
contrast, and broken media first, then the type and decoration tells.

---

## Vitals

| # | Vital | Status | Score | Key finding |
|---|---|---|---|---|
| 1 | Intentionality | Watch | 5/10 | Partial tokens; red accent rail decoration; reflex fallback font |
| 2 | Readability | Watch | 5/10 | 10–11px labels; red `#ff0000` small text at 3.998:1 on white |
| 3 | Usability | Critical | 0/10 | Project details unreachable by keyboard; 4 broken project images |
| 4 | Responsiveness | Watch | 5/10 | Layout reflows, but dock targets ≈32px (<44px); no 320px blockers |
| 5 | Speed | Healthy | 10/10 | Static SVG media, no blocking assets, no measurable jank |
| 6 | Accessibility | Critical | 0/10 | Mouse-only card path, modal focus not trapped/restored, red contrast |

**Total: 25/60**

---

## Escalation Triggers Present (HIGH on sight)

1. **Keyboard cannot walk a mouse path** — `src/components/Projects.tsx:66` — the project card is `<article onClick>` with no `role`, `tabIndex`, or key handler. The detail modal (long description, highlights, links) is invisible to keyboard and screen-reader users.
2. **Modal focus not managed** — `src/components/ProjectModal.tsx:18-41` — focus is never moved into the dialog, never trapped, and never returned to the triggering card on close; the page behind is not inert.
3. **Text below contrast** — `tailwind.config.js:17` red `#ff0000` used as small text: `.text-highlight` on `#ffffff` = **3.998:1**, under the 4.5:1 AA floor. Regions: Education CGPA (`Education.tsx`), `hover:text-highlight` in several files, "Copied to clipboard!" (`Profile.tsx`).
4. **Broken media** — `src/data/portfolioData.ts` — `/projects/sharext.svg`, `emojicharades.svg`, `webhook-engine.svg`, `bemyvision.svg` do not exist; the browser renders a broken-image icon in every card and the modal.

---

## Prescriptions

| # | Severity | Path | Fix |
|---|---|---|---|
| 1 | HIGH | `Projects.tsx:66` | Replace article `onClick` with real `<button>` controls for "open details"; keep nested external links separate |
| 2 | HIGH | `ProjectModal.tsx` | Move focus to close button on open, trap Tab, restore focus on close, mark background inert |
| 3 | HIGH | `tailwind.config.js:17`, usages | Move small-text red to a darker ink token that passes 4.5:1; keep `#ff0000` for fills/dots only |
| 4 | HIGH | `src/data/portfolioData.ts` | Point project images at the existing SVGs in `public/projects` |
| 5 | MEDIUM | `FloatingDock.tsx` | Dock buttons ~32px → ≥44px hit area |
| 6 | MEDIUM | global | Replace `text-[10px]/[11px]` with `text-xs`; fix invalid `shadow-xs` |

---

## Evidence

- Read every component, the data layer, `tailwind.config.js`, and `index.css`.
- Confirmed asset mismatch by listing `public/projects` (4 unrelated filenames) against the 4 data paths.
- Computed red-on-white contrast: `#ff0000` = 3.998:1 (below AA for normal text).
- Traced modal open/close effects — no focus management, no key trap beyond Escape.
- Verified no `<form>` inputs on narrow viewports (iOS zoom rule not triggered).

---

## Not Verified

- Live render in a browser (screenshots unavailable this pass). Findings are code-grounded.
- Motion preference handling beyond the `prefers-reduced-motion` gap (one animation set, no media query) — recommend adding a reduced-motion guard.

---

## Considered but Rejected

| Location | Candidate | Rejected because |
|---|---|---|
| `sound.ts` | Flag Web Audio as an a11y issue | Sound is opt-in and off by default; acceptable |
| `Separator.tsx` | Contrast of divider lines | Dividers are decorative, not text — 3:1 non-text threshold met by `accent/40` on white is a watch, not critical |
| `index.css` scrollbar | Style the scrollbar | Cosmetic, no task impact |

---

*Generated with CommandCode — 2026-11-30*
