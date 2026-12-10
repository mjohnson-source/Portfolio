/**
 * The content model. Every file in src/content is checked against these schemas
 * when the site builds. A typo or a missing field stops the build with a message
 * naming the file and the field, so a mistake never reaches the live site.
 *
 * Shared flags on most entries:
 *   draft:    true leaves the entry (and its pages and downloads) out of the published site
 *   featured: true lifts it to the top of its list
 *   order:    lower numbers come first; ties fall back to date
 */
import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** The nine capabilities from the résumé. Case studies and expertise use these words only. */
export const CAPABILITIES = [
  'Program design and management',
  'Staff supervision, coaching, and onboarding',
  'Trauma-informed and restorative practices',
  'Youth in foster care and child welfare',
  'Cross-agency service coordination',
  'Data use and program evaluation',
  'Special education and compliance',
  'Family and community partnerships',
  'Curriculum and training design',
] as const;
const capability = z.enum(CAPABILITIES, {
  error: (i) => `"${String(i.input)}" is not one of the nine capabilities. Use one of: ${CAPABILITIES.join('; ')}`,
});

/** Dates are written "2025-07" (year and month) or "2016" (year only). */
const yearMonth = z
  .string()
  .regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'Write dates as "YYYY-MM" (for example "2025-07") or "YYYY".');

const flags = {
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
  order: z.number().default(100),
};

/* ---- Site-wide settings (one entry: "main") ---------------------------- */
const site = defineCollection({
  loader: file('src/content/site.yaml'),
  schema: z.object({
    name: z.string(),
    nameItalic: z.string().describe('The part of the name set in serif italic'),
    headline: z.string(),
    roleLabel: z.string().describe('Short professional label shown above the name'),
    titleLine: z.string().describe('Words after the name in the browser tab and search results'),
    roleFamilies: z.array(z.string()).min(1).describe('The kinds of roles Morris is pursuing'),
    positioning: z.string(),
    positioningSupport: z.string(),
    location: z.string(),
    now: z.string(),
    availability: z.string(),
    email: z.string().email(),
    linkedin: z.string().url(),
    portrait: z.string().optional().describe('Path under /public/images, for example /images/portrait.jpg'),
    portraitAlt: z.string().optional(),
    description: z.string().max(170, 'Keep the site description under 170 characters for search results.'),
    resumeSummary: z.string(),
    strengths: z.array(capability).length(9),
    narrative: z.array(z.string()).min(1),
    contactHeading: z.string(),
    contactLead: z.string(),
  }),
});

/* ---- Experience: one file per employer --------------------------------- */
const roles = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: 'src/content/roles' }),
  schema: z.object({
    org: z.string(),
    orgNote: z.string().optional().describe('A short note after the employer name, for example who founded it'),
    positions: z
      .array(z.object({ title: z.string(), start: yearMonth, end: yearMonth.or(z.literal('present')) }))
      .min(1),
    location: z.string().optional(),
    descriptor: z.string().describe('One plain-language line a reader outside schools understands'),
    scope: z.array(z.string()).default([]),
    outcomes: z.array(z.string()).max(4, 'Show at most four outcomes by default; put the rest under "more".').default([]),
    more: z.array(z.string()).default([]),
    resume: z.array(z.string()).default([]).describe('Bullets for the résumé page and PDF'),
    resumeGroup: z.enum(['main', 'earlier']).default('main'),
    concurrent: z.boolean().default(false).describe('A part-time role held alongside a main job; only these show "Alongside"'),
    caseStudy: reference('work').optional(),
    ...flags,
  }),
});

/* ---- Proof at a glance --------------------------------------------------- */
const results = defineCollection({
  loader: file('src/content/results.yaml'),
  schema: z.object({
    figure: z.string().describe('The large numeral, exactly as stated, e.g. "81"'),
    unit: z.string().default(''),
    headline: z.string(),
    context: z.string().describe('What it measured, where and when'),
    span: z.enum(['multi-year', 'one-year', 'short-cycle']),
    chart: z.discriminatedUnion('type', [
      z.object({ type: z.literal('reduction'), percent: z.number().min(0).max(100), caption: z.string() }),
      z.object({ type: z.literal('before-after'), before: z.number(), after: z.number(), beforeLabel: z.string(), afterLabel: z.string(), max: z.number(), beforeText: z.string(), afterText: z.string() }),
      z.object({ type: z.literal('span'), from: z.string(), to: z.string(), caption: z.string() }),
      z.object({ type: z.literal('share-pair'), before: z.number(), after: z.number(), beforeLabel: z.string(), afterLabel: z.string(), beforeN: z.string(), afterN: z.string() }),
    ]),
    focus: z.boolean().default(false).describe('The one result that gets the accent colour'),
    ...flags,
  }),
});

/* ---- Case studies (Selected work) --------------------------------------- */
const visual = z.discriminatedUnion('type', [
  z.object({ type: z.literal('figures'), items: z.array(z.object({ big: z.string(), cap: z.string(), key: z.boolean().default(false) })) }),
  z.object({ type: z.literal('list'), title: z.string().optional(), items: z.array(z.object({ k: z.string(), b: z.string(), d: z.string().optional() })) }),
  z.object({ type: z.literal('split'), title: z.string(), parts: z.array(z.object({ pct: z.number(), label: z.string(), key: z.boolean().default(false) })), note: z.string().optional() }),
  z.object({ type: z.literal('quote'), text: z.string(), cap: z.string() }),
]);

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/work' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    result: z.string().describe('The result, stated up front on the title screen'),
    summary: z.string().describe('One line for the Selected work index'),
    where: z.string(),
    when: z.string(),
    role: z.string(),
    capabilities: z.array(capability).min(1),
    steps: z
      .array(z.object({
        kind: z.enum(['Situation', 'Decision', 'Action', 'Result']),
        heading: z.string(),
        body: z.string(),
        visual: visual,
      }))
      .length(4, 'A case study walkthrough has exactly four steps: Situation, Decision, Action, Result.')
      .optional(),
    reflection: z.string().optional(),
    transfers: z.string().optional(),
    custom: z.boolean().default(false).describe('Uses its own page layout (The Architecture of Improvement)'),
    ...flags,
  }),
});

/* ---- Credentials --------------------------------------------------------- */
const credentials = defineCollection({
  loader: file('src/content/credentials.yaml'),
  schema: z.object({
    kind: z.enum(['Education', 'Training', 'License', 'Certification', 'Affiliation', 'Award']),
    what: z.string(),
    where: z.string(),
    year: z.string(),
    ...flags,
  }),
});

/* ---- How I lead ---------------------------------------------------------- */
const principles = defineCollection({
  loader: file('src/content/principles.yaml'),
  schema: z.object({
    title: z.string().describe('Wrap the one serif italic word in *asterisks*'),
    body: z.string(),
    exampleLabel: z.string(),
    exampleFigure: z.string().optional(),
    example: z.string(),
    ...flags,
  }),
});

/* ---- Expertise ----------------------------------------------------------- */
const expertise = defineCollection({
  loader: file('src/content/expertise.yaml'),
  schema: z.object({ capability, translation: z.string().optional().describe('The same capability in words used outside schools'), items: z.array(z.string()).min(1), ...flags }),
});

/* ---- The widening circle ------------------------------------------------- */
const circle = defineCollection({
  loader: file('src/content/circle.yaml'),
  schema: z.object({
    ring: z.number().int().min(1).max(9),
    title: z.string(),
    where: z.string(),
    when: z.string(),
    body: z.string(),
    facts: z.array(z.object({ n: z.string(), what: z.string() })).default([]),
    open: z.boolean().default(false),
  }),
});

/* ---- In their words ------------------------------------------------------ */
const endorsements = defineCollection({
  loader: file('src/content/endorsements.yaml'),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    role: z.string(),
    relationship: z.string(),
    permission: z.literal(true, { error: 'Only publish an endorsement once the person has agreed. Set permission: true when they have.' }),
    ...flags,
  }),
});

/* ---- Writing: The Lead Learner Letter ----------------------------------- */
const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/writing' }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    date: z.coerce.date(),
    series: z.string().default('The Lead Learner Letter'),
    privacyChecked: z.literal(true, { error: 'Check each issue for student, teacher and employer names, then set privacyChecked: true.' }),
    ...flags,
  }),
});

/* ---- Glossary ------------------------------------------------------------ */
const glossary = defineCollection({
  loader: file('src/content/glossary.yaml'),
  schema: z.object({ term: z.string(), plain: z.string() }),
});

export const collections = { site, roles, results, work, credentials, principles, expertise, circle, endorsements, writing, glossary };
