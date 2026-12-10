# CLAUDE.md: how to work on this site without eroding it

Morris Johnson's portfolio. Astro (static), content collections, plain CSS. Read PROJECT-BRIEF and EVIDENCE-ZETA in `source-materials/` for the why; FACTS.md is the confirmed record; DECISIONS.md logs choices.

## Commands
- `npm run dev`: local preview at http://localhost:4321
- `npm run build`: site + résumé PDF + exhibits PDF (if published) + share image + evidence check
- `SHOW_DRAFTS=1 npm run build`: private preview build that includes drafts (with a banner)
- Netlify runs `npx playwright install chromium && npm run build` and publishes `dist/`

## Ground rules (from the brief, non-negotiable)
- Never invent a fact, figure, date, title, quote or testimonial. If it isn't in FACTS.md or the résumé, ask.
- Never publish the phone number, a home address, student or teacher names, or anything implying an employer endorses the site. Photos of Morris with students are allowed (permissions given, see DECISIONS.md 2026-12-10); never show a student name.
- Aged out of foster care: stated once, as the first line of the narrative (and on the résumé). Nowhere else.
- Zeta: the school is "a South Bronx charter middle school" in the chapter; peers are "available peer schools"; sources by type and date only; never "I caused"; never the ZET Phase I figure; at most one Zeta figure on the home page.

## Design system (tokens live only in `src/styles/global.css`)
- Palette: Midnight #0A1730, Navy #12284A, Royal #1E3E72, Cream #F6EFE0, Crème #EBE1CB, Mist #AAB6C9, Dusk #48546E, Persimmon #F0703F, Persimmon Deep #AE3E16.
- Grounds: use `.g-midnight`, `.g-navy`, `.g-cream`, `.g-creme` on a section; each sets `--ink`, `--ink-2`, `--accent`, `--rule`. Never hard-code colours in components.
- Persimmon: at most once per screen. Never Persimmon on cream (2.6:1); use Persimmon Deep. Royal is never text on navy.
- Type: Instrument Serif (display, italic), Geist (reading, firm headlines), Geist Mono (small labels). Three moves only: one serif italic word in a grotesk headline (write `*word*` in content), oversized numerals, small mono labels.
- Pages move between grounds at most three times. Square corners, hairline rules, no shadows, no gradients, no icon rows.
- Three screen types: statement, evidence sequence (`.seq`), reference (still). Sequences must read fully with JS off, under reduced motion and on phones (stacked). Animate only transform and opacity.

## Content model (`src/content/`, schemas in `src/content.config.ts`)
| File | What |
|---|---|
| `site.yaml` | name, positioning, narrative, contact copy, email, LinkedIn |
| `roles/*.yaml` | one employer per file; positions, descriptor, scope, outcomes, more, résumé bullets |
| `results.yaml` | Proof at a glance; `span: short-cycle` limits Zeta to one |
| `work/*.md` | case studies with four steps (Situation, Decision, Action, Result) |
| `evidence/zeta.json` | every Zeta figure, as text, exactly as supplied |
| `principles.yaml`, `expertise.yaml`, `credentials.yaml`, `endorsements.yaml`, `circle.yaml`, `glossary.yaml` | the rest of the home page |
| `writing/*.md` | Lead Learner Letter issues (`privacyChecked: true` required) |

Flags: `draft` (left out of the build), `featured`, `order`. Empty sections don't render.

## Zeta fidelity
`scripts/evidence-check.mjs` compares every figure three ways (supplied, data file, rendered) and fails the build on a mismatch. Rendered figures carry `data-fig`. Keep it that way when editing `src/components/Exhibit.astro`.

## Security headers
`netlify.toml` sets a strict CSP. The one inline script in `Base.astro` (adds the `js` class) is allowed by its hash; if you change that script, update the hash (see README).
