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
| `site.yaml` | name, role label, page-title line, roles pursued, positioning, narrative, contact copy, email, LinkedIn |
| `roles/*.yaml` | one employer per file; positions, descriptor, scope, outcomes, more, résumé bullets; `concurrent: true` only for part-time roles held alongside a main job |
| `results.yaml` | Proof at a glance; `span: short-cycle` limits Zeta to one |
| `work/*.md` | case studies with four steps (Situation, Decision, Action, Result) |
| `evidence/zeta.json` | every Zeta figure, as text, exactly as supplied |
| `principles.yaml`, `expertise.yaml`, `credentials.yaml`, `endorsements.yaml`, `circle.yaml`, `glossary.yaml` | the rest of the home page |
| `writing/*.md` | Lead Learner Letter issues (`privacyChecked: true` required) |
| `src/data/leadership-philosophy.md` | Morris's leadership philosophy essay, shown at /leadership-philosophy/ |

Flags: `draft` (left out of the build), `featured`, `order`. Empty sections don't render.

## Pages
`/` is a hero plus an Explore index (`src/pages/index.astro`); keep it short. Section pages: `/work/`, `/about/`, `/experience/`, `/leadership/`, `/contact/`, each with `PageHead` at the top and `PageNext` at the foot (`src/components/page/`). The order of the Next links lives in `PageNext.astro`; the header links in `NAV` in `Base.astro`.

## Zeta fidelity
`scripts/evidence-check.mjs` compares every figure three ways (supplied, data file, rendered) and fails the build on a mismatch. Rendered figures carry `data-fig`. Keep it that way when editing `src/components/Exhibit.astro`.

## Security headers
`netlify.toml` sets a strict CSP. The one inline script in `Base.astro` (adds the `js` class) is allowed by its hash; if you change that script, update the hash (see README).

## Astryx (installed, not used on the public site)
Astryx was installed at Morris's request and reviewed on 2026-12-10 (see DECISIONS.md). The public site does not use it: it is Astro with plain CSS and no React, and its own design rules above win. Do not import Astryx components or stylesheets into the public site, and ignore the Astryx block below when editing it. The block applies only to a separate React tool, if one is built.

<!-- ASTRYX:START -->
Astryx v0.7.22 · 178 components
CLI: run every command as `npx astryx <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.
Before you deliver a build, run `astryx doctor --built <dir>`; don't deliver it if it fails.
When asked to share a page as one file, run `astryx experimental export <page.tsx>`: the file opens anywhere and its controls work; `--reverse` gets the source back.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then tokens (var(--color-*|--spacing-*|--radius-*)). No raw hex/px. No StyleX/Tailwind compiler here — don't use xstyle/utility classes directly. Some templates use StyleX and need a compiler plugin; see `astryx docs styling-overview`.
- Palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app, never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page. Run `astryx theme add <slug>` to import; in code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any raw <div>/<span>, imported .css/@apply, or hardcoded #hex/px with the component or a token.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.
<!-- ASTRYX:END -->
