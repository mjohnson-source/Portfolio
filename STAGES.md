# Stages

This file works with PROJECT-BRIEF and EVIDENCE-ZETA (in `source-materials/`). The project runs in eight stages, one per session. In any session, only the stage Morris asks for is carried out. Each stage ends with screenshots reviewed as a skeptical design director would, a short report, and a request for approval. The next stage begins only when Morris asks for it. Silence is not a yes, and approval of one stage is not approval of the next.

No site code is written before Stage 2 is approved.


## Expedited plan (adopted 2026-12-08, at Morris's request)

Stage 1 is complete. The remaining six stages run as three rounds, each ending in one review. Questions are batched into a single list per round instead of asked one at a time. Nothing in the stage content below is dropped; it is grouped.

| Round | Covers | Morris reviews |
|---|---|---|
| 1. Design | Stage 2 | One review page: palette, two type pairings, accent or no accent, storyboards, widening circle sketch, moments of delight, stack, shot list. All choices made in one reply. **Gate: no site code before this is approved.** |
| 2. Build | Stages 3, 4, 5 and 6 | A preview link of the whole site: foundation, résumé page and PDF, home page, the four case studies, and the Zeta chapter with its Evidence and method page. `evidence-check.md` is delivered with it and signed off before the Zeta chapter goes live. Images are due at the start of this round. |
| 3. Launch | Stages 7 and 8 | Polish, measured accessibility and performance, domain connected, content guide, and the five-minute update test. |

Images: send the headshot, photos and any newsletter issues once Round 1 is approved, at the start of Round 2. Late swaps are welcome until Round 3.

## Images at a glance

| When | What Morris provides | What happens |
|---|---|---|
| Stage 1 | A list of what exists. No uploads needed yet | I record each item in GAPS.md and ask about permissions |
| End of Stage 2 | Nothing yet | I deliver a shot list: every image each page and sequence needs, its shape and minimum size, and what it must not show |
| Before Stage 4 starts | Portrait, plus any photographs for the home page and the "How I lead" principles | Built into the home page in the site's single photo treatment (for example a navy duotone) |
| Before Stage 5 starts | Photographs and documents for each confirmed case study, with confidential details removed or marked for me to remove | Built into the case study walkthroughs as framed artifacts |
| Up to Stage 7 | Any late replacements or additions | Swapped in during polish. After Stage 7, new images go in through the content guide like any other update |

Nothing waits on a photograph. Where an image hasn't arrived, the page gets a designed typographic or diagram alternative and the gap is logged in GAPS.md.

**Rules for every image:** the original file at the largest size available (phone photos are fine, any format; I convert and compress). No identifiable students, no student names or records, no teacher names, no employer logos, and no internal documents unless redacted. Send by uploading in the session, or by adding to `source-materials/images/` in the project repository with a one-line note on what each shows.

---

## Stage 1. Discovery and facts

**Goal:** every fact the site needs is confirmed, and every gap is known.

- Ask the open questions from the brief and EVIDENCE-ZETA, one at a time, each answer shaping the next:
  - present situation and availability, and how to describe it
  - the month the Brilla role ended; which name is correct for Brilla
  - the missing figures for the results table (counts, rates, time spans, percent vs percentage points)
  - budget, grants, fundraising and board experience
  - licenses, certifications, awards, publications, speaking
  - references or endorsements that may be quoted
  - consulting work that can be named
  - how prominently to state having aged out of foster care
  - which email to publish
  - permission to publish the Zeta evidence, and the rest of its verification checklist
  - whether comparable evidence exists from Immaculate Conception or Brilla
  - the final set of case studies
  - glossary wording for school terms (IEP, Title I, MAP Growth, and the others)
- **Image inventory:** what photographs, portrait, documents and frameworks exist, and which can be shared.
- Draft the positioning sentence three ways for Morris to choose from.
- Choose domain and hosting (recommendation given if asked).

**Deliverables:** `GAPS.md` (open items with owners), `DECISIONS.md` (started), confirmed facts list, image inventory, chosen positioning sentence.

## Stage 2. Design direction

**Goal:** an approved look and storyboard, so building can start without guesswork.

- A written design brief: how the navy/cream/persimmon system, grid, rhythm of statement screens, evidence sequences and reference blocks will work, and any refinements to the starting palette with reasons. Every colour pairing's contrast recomputed.
- Type specimens of the top two font pairings, set with Morris's name and chosen positioning sentence, on a throwaway specimen page. Licences confirmed for self-hosting. Morris chooses one.
- The accent question: the palette shown with and without persimmon.
- Storyboards: home page, one case study, and the Zeta chapter (in evidence-hierarchy order, and chronologically if that looks stronger). For each scroll sequence, the sentence "This shows a hiring reader that I can ___."
- A sketch of the widening circle with its seven stages.
- The three or four moments of delight chosen.
- The stack confirmed (Astro, content collections, plain CSS) or an alternative argued for.
- **The shot list** (see Images at a glance).

**Gate:** Morris approves the direction. Only then is site code written.

## Stage 3. Foundation and résumé

**Goal:** the skeleton every page stands on, proved by one finished page.

- Project setup: Astro, design tokens in one place, self-hosted subsetted fonts, base layout, skip link, slim sticky header (name, up to five destinations, résumé action), full-screen phone menu, footer with automatic "last updated" date.
- Content model: roles, case studies, credentials, writing, endorsements, results and the Zeta data file, each checked against a schema so a mistake stops the build with a readable message. Draft, featured and order flags.
- All résumé content entered from the résumé (phone number excluded).
- The résumé page: still, typographic, on cream, with a print stylesheet producing one or two pages that applicant tracking systems can read, and the downloadable PDF generated from the same content.
- A preview deployment.

**Deliverables:** working preview with the résumé page and PDF, `README.md`, early `CLAUDE.md`.

## Stage 4. Home page

**Goal:** the page a stranger on a phone judges in fifteen seconds.

- **Images due before this stage starts:** portrait and home-page photographs, if any.
- All eleven sections in order. Sections with no content don't render.
- Opening statement screen with the composed load reveal.
- Proof at a glance: three or four results with self-drawing SVG graphics generated from the content files; at most one Zeta figure, labelled as a short-cycle result.
- First-person narrative, 150 to 200 words, with the widening circle sequence.
- Case study index filterable by the nine capabilities.
- Experience (expandable roles), How I lead, Expertise, Credentials, and Contact, which welcomes both hiring and consulting conversations.
- Reduced-motion and phone layouts designed on purpose, checked at 360, 768, 1280 and 1920 pixels.
- Every drafted claim flagged for Morris to verify.

## Stage 5. Case studies

**Goal:** proof shown through decisions and outcomes.

- **Images due before this stage starts:** photographs and documents for each confirmed case study.
- The case study template: title screen stating the result, the scroll walkthrough (situation, decision, action, result), reflection on what transfers beyond schools, link to the next study.
- The confirmed studies built (likely culture, achievement, the school transition, foster care services coordination, training the adults). Each tagged with its capabilities.
- A stress test with a very long title and twice the content.

## Stage 6. The Architecture of Improvement

**Goal:** the evidence chapter, built exactly to EVIDENCE-ZETA.

- Every figure transcribed into one data file; `evidence-check.md` produced, listing each figure, its exhibit, the data file value and the rendered value. **Morris signs this off before the chapter is built.**
- The chapter: title screen and introduction used nearly as written, timeline, sequence one (what changed), benchmarking, sequence two (how the work was built), diagnostic rigour, what transfers.
- All 16 exhibits redrawn in the site's style, with every value, sample size, date, limit and source carried over, declines given equal weight, and gaps shown as gaps.
- The Evidence and method page and its downloadable PDF, generated from the same data file.
- The chapter keeps its draft flag, and stays out of the published build, until Morris confirms permission to publish.

## Stage 7. Delight, polish and measurement

**Goal:** the finish that makes it look studio-made, proven by numbers.

- The chosen moments of delight (for example the Ctrl/Cmd K jump menu, a reading-progress line, a 404 page with dry humour).
- **Last call for image replacements.**
- Accessibility to WCAG 2.2 AA: contrast, keyboard, focus never hidden under the header, target sizes, landmarks, headings, alt text.
- Performance: Core Web Vitals in the "good" range and Lighthouse 95+ on mobile in all four categories, with the measurements shown to Morris.
- Discoverability: unique titles and descriptions, a share image designed in the site's style, Person structured data, sitemap, canonical URLs, full favicon set.
- Privacy and security: no trackers, email protected from harvesting, security headers.
- A final skeptical review: could any screen be mistaken for a template? What can be removed?

## Stage 8. Launch and handover

**Goal:** live, and easy for Morris to keep current for years.

- Hosting and domain connected; HTTPS; redirects from the old site's addresses.
- Final sign-off of `evidence-check.md` if the Zeta chapter is launching.
- `CONTENT-GUIDE.md` in plain language with worked examples of the six most common updates (add a role, add a result, add a credential, add writing, add a case study, swap an image).
- `CLAUDE.md` finalised with the design system, its rules, the content model and the commands.
- A timed test: adding a new role takes under five minutes without opening a component, and the résumé PDF updates with it.
- `GAPS.md` reviewed: what's still open and how to add it later.
