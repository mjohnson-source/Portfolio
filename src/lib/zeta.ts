/**
 * Loads src/content/evidence/zeta.json and checks it. Any value that is not
 * written as a plain figure (e.g. "89.0", "+13.9", "−8.6") stops the build.
 */
import raw from '../content/evidence/zeta.json';
import { z } from 'astro/zod';

const fig = z.string().regex(/^[+−-]?\d+(\.\d+)?$/, 'Write Zeta values as text exactly as supplied, for example "89.0" or "−8.6".');
const pct = fig;
const exhibit = <V extends z.ZodTypeAny>(values: V) =>
  z.object({ no: z.string(), title: z.string(), measure: z.string(), group: z.string(), dates: z.string(), values, caption: z.string(), alt: z.string(), limit: z.string(), source: z.string(), response: z.string().optional() });

const schema = z.object({
  chapter: z.object({ title: z.string(), subtitle: z.string(), school: z.string(), tenure: z.string(), scope: z.array(z.object({ n: z.string(), what: z.string() })), intro: z.array(z.string()), introOriginal: z.array(z.string()) }),
  exhibits: z.object({
    e01: exhibit(z.object({ q4: z.object({ label: z.string(), pct, count: fig, n: fig }), q6: z.object({ label: z.string(), pct, count: fig, n: fig }), change: fig })),
    e02: exhibit(z.object({ points: z.array(z.object({ label: z.string(), pct, n: fig.nullable() })).length(4), change: fig, finalInterval: fig, pendingWriting: fig })),
    e03: exhibit(z.object({ points: z.array(z.object({ label: z.string(), pct: pct.nullable(), n: fig.nullable() })).length(4), change: fig, finalInterval: fig })),
    e04: exhibit(z.object({ sectionA: z.object({ label: z.string(), change: fig, n: fig }), sectionB: z.object({ label: z.string(), change: fig, n: fig }) })),
    e05: exhibit(z.object({ subjects: z.array(z.object({ label: z.string(), school: pct, peers: pct, gap: fig.nullable() })).length(3), englishVsOnePeer: fig })),
    e06: exhibit(z.object({ grades: z.array(z.object({ label: z.string(), rate: pct, gap: fig, peers: z.string() })).length(3) })),
    e07: exhibit(z.object({ assessed: fig, withinFive: fig, withinTwo: fig, baselineAvg: pct, proficient: fig, proficientPct: pct })),
    e08: exhibit(z.object({ standards: z.array(z.object({ label: z.string(), skill: z.string(), code: z.string(), pct })).length(3), plan: z.array(z.string()) })),
    e09: exhibit(z.object({ total: fig, educators: fig, steps: z.array(z.object({ label: z.string(), min: fig, what: z.string() })).length(3) })),
    e10: exhibit(z.object({ writing: z.array(z.object({ label: z.string(), pct })).length(3), finalInterval: fig, mcNov6: pct, perfectMissed: fig, perfectTotal: fig })),
    e11: exhibit(z.object({ tests: fig, writingAvg: pct, items: z.array(z.object({ label: z.string(), pct })).length(2) })),
    e12: exhibit(z.object({ milestones: z.array(z.object({ date: z.string(), what: z.string() })).length(6) })),
  }),
  method: z.object({
    measures: z.array(z.object({ term: z.string(), plain: z.string(), exhibits: z.string() })),
    fiftyOneOne: z.string(),
    baselineByGrade: z.array(z.object({ grade: z.string(), n: fig, avg: pct, proficient: pct, withinTwo: fig, withinFive: fig })),
    grade8Overall: z.object({ from: pct, to: pct, when: z.string() }),
    scan: z.object({ sections: fig, when: z.string() }),
    tutoringDays: z.string(),
    proposal: z.string(),
    unavailable: z.array(z.string()),
    research: z.array(z.object({ cite: z.string(), finding: z.string(), doi: z.string().url() })),
    researchNote: z.string(),
    sources: z.array(z.object({ type: z.string(), date: z.string() })),
    pdfGroups: z.array(z.object({ title: z.string(), exhibits: z.array(z.string()) })),
  }),
});

const parsed = schema.safeParse(raw);
if (!parsed.success) {
  throw new Error('src/content/evidence/zeta.json has a problem:\n' + parsed.error.issues.map((i) => `  • ${i.path.join('.')}: ${i.message}`).join('\n'));
}
export const zeta = parsed.data;
export type Zeta = typeof zeta;
export type ExhibitId = keyof Zeta['exhibits'];

/** Parse a figure for drawing only. Rendering always uses the original text. */
export const n = (s: string | null | undefined): number => (s == null ? NaN : Number(s.replace('−', '-')));
/** Width/height as a percentage of a 0–100 scale. */
export const w = (s: string) => `${Math.max(0, Math.min(100, n(s)))}%`;
