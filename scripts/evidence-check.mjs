/**
 * Proves the Zeta chapter's fidelity. For every figure it compares three things:
 *   1. the value as supplied (transcribed separately from EVIDENCE-ZETA and the exhibits, below)
 *   2. the value in src/content/evidence/zeta.json
 *   3. the value rendered on the built chapter page (read from data-fig attributes)
 * Writes evidence-check.md for Morris to sign off, and fails the build on any mismatch.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';

// [key, exhibit, what the figure is, value as supplied]
const SIGN = JSON.parse(readFileSync(new URL('../src/content/evidence/signoff.json', import.meta.url), 'utf8'));
const box = (d, t) => (d ? `- [x] ${t} (${d})` : `- [ ] ${t}`);

const SUPPLIED = [
  ['e01.q4.pct', '01', 'Grade 8 full credit, Quiz 4 (%)', '37.2'],
  ['e01.q4.count', '01', 'Grade 8 full credit, Quiz 4, students', '32'],
  ['e01.q4.n', '01', 'Grade 8, Quiz 4, students assessed', '86'],
  ['e01.q6.pct', '01', 'Grade 8 full credit, Quiz 6 (%)', '51.1'],
  ['e01.q6.count', '01', 'Grade 8 full credit, Quiz 6, students', '48'],
  ['e01.q6.n', '01', 'Grade 8, Quiz 6, students assessed', '94'],
  ['e01.change', '01', 'Change, percentage points', '+13.9'],
  ['e02.points.0.pct', '02', 'Grade 6 MC, Quiz 4 (%)', '67.7'],
  ['e02.points.1.pct', '02', 'Grade 6 MC, Quiz 5 (%)', '89.0'],
  ['e02.points.2.pct', '02', 'Grade 6 MC, Quiz 6 (%)', '82.9'],
  ['e02.points.3.pct', '02', 'Grade 6 MC, Nov 6 review (%)', '92.7'],
  ['e02.points.0.n', '02', 'n, Quiz 4', '106'],
  ['e02.points.1.n', '02', 'n, Quiz 5', '77'],
  ['e02.points.2.n', '02', 'n, Quiz 6', '101'],
  ['e02.points.3.n', '02', 'n, Nov 6 review (supplied by Morris 2026-12-10)', '101'],
  ['e02.change', '02', 'Change, Quiz 4 to Nov 6', '+25.0'],
  ['e02.finalInterval', '02', 'Final interval', '+9.8'],
  ['e02.pendingWriting', '02', 'Grade 6 writing scores pending', '63'],
  ['e03.points.0.pct', '03', 'Grade 8 writing, Quiz 4 (%)', '56.4'],
  ['e03.points.2.pct', '03', 'Grade 8 writing, Quiz 6 (%)', '62.8'],
  ['e03.points.3.pct', '03', 'Grade 8 writing, Nov 6 review (%)', '66.1'],
  ['e03.points.0.n', '03', 'n, Quiz 4', '86'],
  ['e03.points.2.n', '03', 'n, Quiz 6', '94'],
  ['e03.change', '03', 'Change, Quiz 4 to Nov 6', '+9.7'],
  ['e03.finalInterval', '03', 'Final interval', '+3.3'],
  ['e04.sectionA.change', '04', 'Section A change (pts)', '+18.5'],
  ['e04.sectionA.n', '04', 'Section A matched students', '27'],
  ['e04.sectionB.change', '04', 'Section B change (pts)', '−8.6'],
  ['e04.sectionB.n', '04', 'Section B matched students', '29'],
  ['e05.subjects.0.school', '05', 'English pass rate, school (%)', '68.0'],
  ['e05.subjects.0.peers', '05', 'English pass rate, available peers (%)', '62.6'],
  ['e05.subjects.0.gap', '05', 'English gap (pts)', '+5.4'],
  ['e05.subjects.1.school', '05', 'Math pass rate, school (%)', '65.0'],
  ['e05.subjects.1.peers', '05', 'Math pass rate, available peers (%)', '60.6'],
  ['e05.subjects.2.school', '05', 'Science pass rate, school (%)', '51.1'],
  ['e05.subjects.2.peers', '05', 'Science pass rate, available peers (%)', '58.8'],
  ['e05.englishVsOnePeer', '05', 'English vs one peer school alone (pts)', '+0.7'],
  ['e06.grades.0.rate', '06', 'Grade 6 English pass rate (%)', '70'],
  ['e06.grades.0.gap', '06', 'Grade 6 gap (pts)', '+12.3'],
  ['e06.grades.1.rate', '06', 'Grade 7 English pass rate (%)', '70'],
  ['e06.grades.1.gap', '06', 'Grade 7 gap (pts)', '+6.0'],
  ['e06.grades.2.rate', '06', 'Grade 8 English pass rate (%)', '64'],
  ['e06.grades.2.gap', '06', 'Grade 8 gap (pts)', '−2.0'],
  ['e07.assessed', '07', 'Students assessed', '309'],
  ['e07.withinFive', '07', 'Within five raw points', '168'],
  ['e07.withinTwo', '07', 'Within one or two raw points', '67'],
  ['e07.baselineAvg', '07', 'Baseline average (%)', '61.4'],
  ['e07.proficient', '07', 'Proficient at baseline, students', '32'],
  ['e07.proficientPct', '07', 'Proficient at baseline (%)', '10.4'],
  ['e08.standards.0.pct', '08', 'Grade 6, compare texts, RI.6.7 (%)', '35.0'],
  ['e08.standards.1.pct', '08', 'Grade 7, explain theme, RL.7.2 (%)', '27.4'],
  ['e08.standards.2.pct', '08', 'Grade 8, text structure, RL.8.5 (%)', '51.1'],
  ['e09.total', '09', 'Coaching session (minutes)', '30'],
  ['e09.steps.0.min', '09', 'Align (minutes)', '5'],
  ['e09.steps.1.min', '09', 'Rehearse (minutes)', '20'],
  ['e09.steps.2.min', '09', 'Commit (minutes)', '5'],
  ['e09.educators', '09', 'Educators coached', '11'],
  ['e10.writing.0.pct', '10', 'Grade 7 writing, Quiz 4 (%)', '56.1'],
  ['e10.writing.1.pct', '10', 'Grade 7 writing, Quiz 6 (%)', '59.2'],
  ['e10.writing.2.pct', '10', 'Grade 7 writing, Nov 6 (%)', '52.2'],
  ['e10.finalInterval', '10', 'Grade 7 writing, final interval (pts)', '−7.0'],
  ['e10.mcNov6', '10', 'Grade 7 MC, Nov 6 (%)', '97.3'],
  ['e10.perfectMissed', '10', 'Perfect MC scorers who missed full writing credit', '60'],
  ['e10.perfectTotal', '10', 'Perfect MC scorers', '84'],
  ['e11.tests', '11', 'Fully graded History tests', '93'],
  ['e11.writingAvg', '11', 'Writing average (%)', '53.8'],
  ['e11.items.0.pct', '11', 'Item 11a (%)', '90.3'],
  ['e11.items.1.pct', '11', 'Item 11d (%)', '16.1'],
  ['e12.milestones.0.date', '12', 'Tenure begins', 'July 7'],
  ['e12.milestones.1.date', '12', 'Midterm', 'September 28'],
  ['e12.milestones.2.date', '12', 'Diagnosis and four-week plan', 'October 6'],
  ['e12.milestones.3.date', '12', 'Tutoring launch scheduled', 'October 26'],
  ['e12.milestones.4.date', '12', 'Quiz evidence and coaching review', 'October 30'],
  ['e12.milestones.5.date', '12', 'Next review', 'November 6'],
];
const METHOD = [
  ['baselineByGrade.0', 'Grade 6 baseline: n, average, proficient, within 1–2, within 5', '110 · 59.3 · 5.5 · 31 · 78'],
  ['baselineByGrade.1', 'Grade 7 baseline', '104 · 56.9 · 1.9 · 15 · 44'],
  ['baselineByGrade.2', 'Grade 8 baseline', '95 · 68.8 · 25.3 · 21 · 46'],
  ['grade8Overall', 'Grade 8 overall, Nov 6 review (%)', '78.7 → 80.8'],
  ['scan', 'First scan of student work', '10 sections, October 6 to 15'],
];

const zeta = JSON.parse(await readFile('src/content/evidence/zeta.json', 'utf8'));
const get = (key) => {
  const [ex, ...path] = key.split('.');
  return path.reduce((o, k) => (o == null ? undefined : o[k]), zeta.exhibits[ex]?.values);
};
const PAGE = 'dist/work/the-architecture-of-improvement/index.html';
const built = existsSync(PAGE);
if (built && !process.env.SHOW_DRAFTS && !SIGN.figures) {
  console.error('evidence-check: the Zeta chapter is in the published build but Morris has not signed off the figures (src/content/evidence/signoff.json).');
  process.exit(1);
}
const rendered = new Map();
if (built) {
  const html = await readFile(PAGE, 'utf8');
  for (const m of html.matchAll(/data-fig="([^"]+)"[^>]*>([^<]*)/g)) {
    const list = rendered.get(m[1]) || [];
    list.push(m[2].trim().replace(/(%| pts)$/, ''));
    rendered.set(m[1], list);
  }
}

let bad = 0;
const rows = SUPPLIED.map(([key, ex, what, supplied]) => {
  const data = String(get(key) ?? '—');
  const shown = built ? [...new Set(rendered.get(key) || [])] : [];
  const dataOk = data === supplied;
  const shownOk = !built || (shown.length > 0 && shown.every((v) => v === data));
  if (!dataOk || !shownOk) bad++;
  return `| ${ex} | ${what} | ${supplied} | ${data} | ${built ? (shown.join(', ') || 'not found') : 'not built'} | ${dataOk && shownOk ? '✓' : '✗ CHECK'} |`;
});
const mget = (p) => p.split('.').reduce((o, k) => o?.[k], zeta.method);
const mrows = METHOD.map(([p, what, supplied]) => {
  const v = mget(p);
  const data = p.startsWith('baseline') ? [v.n, v.avg, v.proficient, v.withinTwo, v.withinFive].join(' · ') : p === 'grade8Overall' ? `${v.from} → ${v.to}` : `${v.sections} sections, ${v.when}`;
  const ok = data === supplied; if (!ok) bad++;
  return `| ${what} | ${supplied} | ${data} | ${ok ? '✓' : '✗ CHECK'} |`;
});

// The one Zeta figure on the home page comes from results.yaml: confirm it matches.
let homeRow = '';
if (existsSync('dist/index.html')) {
  const home = await readFile('dist/index.html', 'utf8');
  const ok = home.includes('37.2%') && home.includes('51.1<span class="unit">%') && home.includes('32 of 86') && home.includes('48 of 94');
  if (!ok && (home.includes('51.1') || home.includes('37.2'))) bad++;
  const shown = home.includes('51.1') || home.includes('37.2');
  homeRow = shown
    ? `| Home page, Proof at a glance | 37.2% → 51.1% (32 of 86 → 48 of 94) | ${ok ? 'found on the built home page' : 'NOT FOUND'} | ${ok ? '✓' : '✗ CHECK'} |`
    : '';
}

const md = `# Evidence check: The Architecture of Improvement

Generated by \`scripts/evidence-check.mjs\` on every build. **Do not edit by hand.**

For each figure: the value as supplied (EVIDENCE-ZETA and the 16 exhibits), the value in
\`src/content/evidence/zeta.json\`, and the value rendered on the built chapter page.
${built ? '' : '\n> The chapter page was not in this build (it is a draft). Run `SHOW_DRAFTS=1 npm run build` to check rendered values.\n'}
**Result: ${bad === 0 ? `all ${SUPPLIED.length + METHOD.length + (homeRow ? 1 : 0)} figures match.` : `${bad} figure(s) need checking.`}**

## Sign-off

${box(SIGN.figures, 'Morris has checked this table against his exhibits (before the chapter is built into the live site)')}
${box(SIGN.prelaunch, 'Morris has checked it again before launch')}
${box(SIGN.intro, 'Introduction wording changes approved (school name removed; "Brilla Charter Schools")')}
${box(SIGN.wording, 'Draft wording on the chapter page approved (step text, "What transfers", measure definitions)')}

Sign-offs are recorded in \`src/content/evidence/signoff.json\` when Morris gives them; this file is regenerated from it.

## Chapter figures

| Exhibit | Figure | Supplied | Data file | Rendered on page | Match |
|---|---|---|---|---|---|
${rows.join('\n')}

## Evidence and method page: additional figures

| Figure | Supplied | Data file | Match |
|---|---|---|---|
${mrows.join('\n')}

## Home page

| Where | Supplied | Check | Match |
|---|---|---|---|
${homeRow || '| Home page | — | no Zeta figure shown on the home page | ✓ |'}

## Rules this chapter follows

- Values exactly as supplied: no rounding, recalculating or new figures; no points between checkpoints.
- Bars start at zero; percentage scales run 0–100. Diverging charts are centred on zero and say so.
- Declines drawn at the same size and weight as gains (Section B, Grade 7 writing, Grade 8 English gap).
- Missing values shown as gaps (Grade 8 writing at Quiz 5) and listed as unavailable.
- Checkpoints labelled by name, never placed on a time axis.
- Direction never shown by colour alone: signs, labels, position and pattern carry it. No red or green.
- Persimmon marks the one value each graphic is about.
- Every graphic has alt text and a data table.
- 51.1% appears with three meanings (exhibits 01, 05, 08) and is never conflated; the Evidence and method page explains it.
- Never used: the "ZET Phase I" figure; effect sizes; percentiles; months of learning; "I caused".
- Peer schools, sections, students and teachers are never named. Sources are described by type and date only.
`;
await writeFile('evidence-check.md', md);
console.log(`evidence-check.md: ${bad === 0 ? 'all figures match' : bad + ' mismatch(es)'}${built ? '' : ' (chapter not in this build)'}`);
if (bad) process.exit(1);
