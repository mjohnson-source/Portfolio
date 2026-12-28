# Decisions

Routine choices made along the way, recorded so Morris can see them.

- **2026-12-08** Repository: `mjohnson-source/portfolio`, private. Work is saved on a branch and moved to `main` once approved.
- **2026-12-08** STAGES.md drafted from the brief and approved by Morris.
- **2026-12-08** The phone number on the résumé is never published on the site or in the downloadable résumé (per the brief).
- **2026-12-08** The earlier single-page draft (green and yellow) is retired. The brief calls for a wholly new design, and nothing from it carries over.
- **2026-12-08** Lead Learner Newsletter is published on the site as content files (one file per issue), not through an outside platform. No AI service or paid account is involved in updating it.
- **2026-12-08** Stage 1 facts are recorded in FACTS.md, with Morris's own words kept where he gave them. Where a figure is approximate, the site says "about."
- **2026-12-08** No figure is derived from another (for example, 80% of students is never converted into a count, and the discipline result is never paired with counts).
- **2026-12-08** Hosting recommendation: Netlify free plan. Domain to be registered by Morris before Stage 8.
- **2026-12-08** Round 1 (design) approved, all recommendations taken:
  1. Type: pairing A. Instrument Serif (display, with its italic), Geist (reading and firm headlines), Geist Mono (small labels, dates). All SIL Open Font License, self-hosted.
  2. Persimmon accent kept: once per screen at most. Persimmon Deep on cream.
  3. Zeta chapter in evidence-first order, as the spec gives it.
  4. Moments of delight: Ctrl/Cmd K jump menu, one-minute version switch, reading progress line on case studies, dry humour on the 404 page and copy-email confirmation.
  5. No other changes. Palette kept as given; Royal never used for text or meaningful lines on Midnight or Navy (1.69:1 on Midnight).
- **2026-12-08** Stack: Astro with content collections, plain CSS on custom properties, static output, Netlify free plan. Résumé PDF and the Zeta exhibits PDF generated at build from the same content. No contact form at launch.
- **2026-12-08** Domain: Morris registered **morrisajohnson.com**. It is the canonical address in the build (`astro.config.mjs`). Connecting it to Netlify (DNS, HTTPS, redirect from mjohnson.netlify.app) happens in Round 3.
- **2026-12-08** Round 2 build choices:
  - Content model: one YAML file per role; case studies as Markdown with four typed steps; every Zeta figure stored as text in `src/content/evidence/zeta.json` so "89.0" never becomes "89".
  - Charts are HTML and CSS (bars, columns, diverging bars, nested squares, unit grid) rather than SVG, so labels stay readable at every width. Only the widening circle is SVG.
  - Sequences: a sticky stage plus steps; the stage only appears on wide screens with motion allowed and JS on. Otherwise each step shows its own finished visual (stacked).
  - The narrative is the opening step of the widening-circle sequence, with all seven rings drawn faintly from the start, so the circle reads as one picture and lights ring by ring.
  - Draft pages are left out of the production build. `SHOW_DRAFTS=1` builds a private preview with a banner.
  - PDFs (résumé, Zeta exhibits), the share image and icons are rendered by Playwright from the built pages after `astro build`.
  - `evidence-check.md` is regenerated on every build and fails the build on any mismatch.
  - Fonts: only the Latin subsets are self-hosted (about 92 KB in all); the @fontsource packages were removed after copying.
  - Security: strict CSP. The one inline script is allowed by hash; the email address is assembled by script, with a "[at]" text fallback.
  - Locations shown only where the résumé gives them.
- **2026-12-08** Morris signed off the Zeta chapter in conversation: "Figures checked, intro approved, chapter wording approved." Recorded in `src/content/evidence/signoff.json`; the chapter's `draft` flag is now false. The build fails if the chapter is published without a figures sign-off. Pre-launch re-check still to come (Round 3).
- **2026-12-08** Morris approved all drafted wording in REVIEW-ROUND-2.md as written ("Approved"). Locations, the KIPP figure and the December letter stay as they are; ring 6 stays without a figure.

## 2026-12-10 · Photographs
- Morris chose the photos from his Drive folder "Professional Portfolio Images".
- **Brief change, from Morris:** photos of Morris with students may be used; he confirmed photo-use permissions have been given. Still no student names (captions, cards, name tags) and no photos beside the Zeta chapter.
- Hero portrait: the graduation photo in the suit, cropped to Morris alone, shown large (his request).
- Story: balloons selfie. Experience: the "ICS Forever" gym photo as a full-width band (his pick), then a strip of four (classroom birthday, church celebration, ivy selfie, community event close-up).
- No captions. Location data is stripped from every photo.

## 2026-12-10 · Photo shortlist (Morris's PDF)
- Twelve photos from Morris's "Lead with students" shortlist, framed with its titles and alt text.
- Lead image under the opening: 02 "Principal among students" (the PDF's alternate). His recommended lead, 01, shows students only, no adult, so its title "A principal with his students" would be untrue; 01 sits in the School life section captioned "Students in jackets and ties", with the PDF's alt text minus "a school leader".
- A student's first name on a sign in 02 is blurred.
- School life section (after Experience): "Lead with students" (01, 03, 04), "Show how a school works" (05–08, with the PDF's intro line), "Round out the story" (09–12). No event names or dates, per the PDF.
- Contact background video is built in but only renders when public/media/baltimore.mp4 exists; that folder is git-ignored until the licensed, unwatermarked Artlist file replaces the preview copy.

## 2026-12-10 · Captions and opening quote
- Morris asked for captions that fit the site's flow and tone instead of the shortlist titles. New captions describe only what is visible (e.g. the "Go 8th Graders" signs support "cheering on the graduating class"); no event names or dates.
- School life groups retitled: "The adults who make it work" (intro: "Every adult in the building is part of the system around a child.") and "Milestones and places".
- Abigail Akano's "dependable and dedicated leader" quote moved from "In their words" to the opening, beside the portrait; the other quote stays in "In their words".
- Revised the same day at Morris's request: captions are now short ethos lines in his voice rather than descriptions, drawn from his principles and the Lead Learner Letter ("Build the routine, not the rescue", "Build for becoming"). Set in serif italic.

## 2026-12-10: Data and layout made more compact
- At Morris's request: proof charts removed; the home page shows three headline figures (15%, 81%, 50%) in one row, with no charts. The Zeta short-cycle figure is no longer on the home page (it stays in the chapter); the evidence check now accepts that.
- The concentric "widening circle" visual is removed from the story section and the share image; the career path is a compact dated list beside the narrative.
- "How I lead" is two columns on wide screens, without the repeated figures. Section spacing tightened site-wide.
- Teachers College corrected by Morris: Adjunct Professor for 20 pre-service teachers (student teaching), and led a speaker series serving 26 graduate students. Replaces "seminar curricula" and "12 workshops".
- Same day: "The adults" entry (three places, 2017–2026, four figures) confused Morris. Split into one dated entry per role: Teachers College (2017–2019), Sacred Heart (2021–2023) and Zeta (2026), each with its own figures, in date order.

## 2026-12-10: Contact background video
- Generated on Morris's Artlist account (AI, 12 s, 1080p, no audio, 1,200 credits, approved by Morris): a slow aerial drift over Baltimore rowhouses toward the harbor at blue hour. No people, text or logos. It is an atmospheric backdrop, not a claim about any place Morris worked.
- Made into a 20-second forward-and-back loop (1280px, ~1.7 MB, silent) with a still frame. It plays only while on screen, never under reduced motion or data saver, and is hidden in print. The watermarked stock preview is no longer used; `public/media/` is now committed.

## 2026-12-10: Astryx design system
- Installed @astryxdesign/core, @astryxdesign/theme-neutral, @astryxdesign/cli and @stylexjs/stylex, and ran `astryx init` (wrote AGENTS.md, GEMINI.md and a block in CLAUDE.md), at Morris's request.
- Asked to apply it where it would meaningfully improve the site. Reviewed the two interactive candidates (the ⌘K jump search and the Work filter): both already use native, accessible patterns, and Astryx would add React and a 328 KB stylesheet to a site scoring 98–100 on speed. Not used on the public site.
- Instead, fixed the small gaps natively in the jump search: arrow keys wrap, Ctrl+Home/End jump to the first and last result, and the number of results is announced to screen readers.
- A note above the Astryx block in CLAUDE.md and AGENTS.md says the site's own design rules win.

## 2026-12-10: Unslop pass on the site copy
- Ran the unslop writing guide (jlwin/unslop_ai, v1.8.4) over the home page, four case studies, résumé and 404 page in edit-file mode. No word-list hits. Twelve small edits to copy Claude drafted: cut a saying and a "not X" tail nobody proposed, removed the restated "training lasts when it becomes a routine" from the case study body (the pull quote keeps it), replaced a colon reveal and "by another name" setup, softened one unsupported "Any organization", dropped "plainly" and "honest", rewrote the "Whether you're…" contact opener, and renamed the story heading to "From one classroom to a network of schools." Fixed "Instructor" to "Adjunct Professor" in the training case study.
- Left alone on purpose: Abigail Akano's quotes, Morris's own lines (the Lead Learner Letter and its tagline, "Build the routine, not the rescue", the approved principles and opening), the signed-off Zeta chapter, and the photo captions, which Morris asked to be short ethos lines.

## 2026-12-10: Hallmark audit (Nutlope/hallmark), polish fixes only
- Ran Hallmark's sloplint over the site source and the live page (report only). 90 FAIL, 20 REFLEX, 23 WARN before; 60 FAIL after.
- Applied only fixes that keep the approved design: every translucent and print colour lifted into named tokens in :root; search popup width uses 100% not 100vw; tabular figures on numerals; a 1px press state on buttons; unit-grid gap on the 4px scale; curly apostrophes in three template strings.
- Deliberately not changed (Hallmark's own house style, contradicting the approved system in CLAUDE.md): small mono labels above headings ("eyebrows"), one serif italic word in headlines, arrows on link labels, en dashes in date ranges. Several other FAILs were false positives: focus rings and overflow-x: clip are set globally in global.css, which the linter checks per file; #fff in print is paper; og.astro is a fixed-size capture.

## 2026-12-10: Loom design not adopted
- Morris reviewed the Loom preview (branch claude/loom-preview) and chose to keep the current navy, cream and persimmon design. The branch is kept for reference only; nothing from it was merged.

## 2026-12-10: Executive recruiter's audit (branch claude/recruiter-audit)
- Full report in AUDIT-2026-12-10.md. Score 7.3 → 8.2 (weighted, out of 10).
- Opening: "Program and school leader" label; availability line and buttons moved beside the opening sentence so they sit on the first screen at every size tested.
- Expertise: "Roles I'm pursuing" (role families from the brief) and an "Outside schools" translation for each capability.
- Experience: "Alongside" now shows only for genuinely part-time roles (`concurrent: true`: Teachers College, Goucher).
- How I lead: data habit evidenced by the Zeta method, no figures (removes a third repetition of 15%).
- Title and description broadened; long case-study descriptions trimmed for search.
- Open for Morris: the 81% discrepancy, baselines for 15%, more references, context for short recent roles, board service, headshot, AI example.

## 2026-12-10: 81% counts confirmed
- Morris confirmed from his records that major disciplinary incidents at Immaculate Conception fell from about 35 to about 7 (81%). This supersedes his earlier recollection of 35 to 19.
- Counts now appear beside the 81% on the home page, in the case study and in the Immaculate Conception entry. The résumé bullet and summary keep the 81% alone, as on his own résumé.

## 2026-12-10: Proficiency rates confirmed
- Morris confirmed reading and math proficiency at Immaculate Conception went from 47% to 62% over two years. That is a 15 percentage-point gain (about 32% relative), so the earlier "rose 15%" understated the rates and misnamed the unit.
- Home page shows "+15 pts" with "from 47% to 62%"; case study, Experience and résumé now say "from 47% to 62%".

## 2026-12-10: Leadership philosophy page
- Morris supplied "Leadership Is Love in Action" (docx) and asked for it on the appropriate page. It is published in full at /leadership-philosophy/, linked from the How I lead section, the Jump search and the sitemap. Source text: src/data/leadership-philosophy.md.
- The essay was written for a Care Navigation role at one organization. Five phrases were made general so the page does not name or address a prospective employer: "Care Navigation" → "any work that connects families to support"; "navigator(s)" → "staff member" / "staff"; "supervising Care Navigators" → "supervising staff who work directly with families"; "At Think of Us" → "In any organization I lead". Everything else is his wording, with curly apostrophes.
- The essay mentions his time in foster care in several paragraphs. The brief's rule is "stated once"; this page is his own first-person essay and was added at his request. He published it as written on 2026-12-10, after being told the essay mentions foster care in several paragraphs: this page is an approved exception to the once-only rule.

## 2026-12-10: Zeta Exhibit 02, November 6 sample size
- Morris supplied the Grade 6 count for the November 6 review: 101 students. Added to Exhibit 02 (zeta.json `e02.points.3.n`) and to the evidence check's supplied list, so it is verified three ways like every other figure. The "unavailable" list now says November 6 sample sizes are unknown except Grade 6 multiple choice. No chapter wording changed.

## 2026-12-10: Text fit fixes across the site
- Morris reported figures running outside their boxes and overlapping text on the "Leading a school through change" case study.
- Fixed: case-study label lists (labels like "After school" ran into the text) now size the label column to the longest label; case-study figure cards scale to their card and break long figures at the arrow or plus sign ("47 → 62%" now has spaces); Zeta charts on phones under 34rem put each label above its bar so bars and axis ticks keep the full width; column-chart notes hyphenate on narrow screens; column charts have headroom for the top value label.
- Checked every page at 320, 390, 768, 1024, 1280, 1440 and 1920 wide with a script that flags overlapping text, text outside its box and sideways page scrolling. All clear, except the evidence page's wide exhibit table, which scrolls sideways inside its own box on phones by design.

## 2026-12-28: Hero landing page; home content split into pages
- Morris asked for an impactful, premium hero instead of one long scrolling home page, with options to explore.
- `/` is now: a full-screen hero (name, positioning line, three buttons, portrait, and the three principal results), an Explore index (seven destinations; on desktop the picture beside the list changes with the row you point at or tab to), and the contact band with the Baltimore video.
- The old home sections moved to their own pages, unchanged in wording: /work/ (results and case studies), /about/ (story, career path, school life photos, In their words), /experience/ (roles and credentials), /leadership/ (How I lead, expertise, roles pursued), /contact/.
- Each section page opens with a title band (PageHead) and ends with a "Next" link (PageNext). Header, menu, footer and the Jump search point at the new pages. The one-minute toggle and the home Writing teaser were dropped: the page split does that job.
- Checked: 16 pages load with one h1 and no heading gaps, no broken links or anchors, no console errors, no overlapping text at seven widths, keyboard order and focus, reduced motion, JavaScript off. Lighthouse home: mobile 97/100/100/100, desktop 100 across.

- Published 2026-12-28 at Morris's request ("Put it on the website"); main = 77a09d2.
