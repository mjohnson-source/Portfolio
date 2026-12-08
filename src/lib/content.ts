import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';
import { execSync } from 'node:child_process';

/** Drafts are left out of the published site. Set SHOW_DRAFTS=1 for a private preview build. */
export const SHOW_DRAFTS = process.env.SHOW_DRAFTS === '1';

type Flagged = { data: { draft?: boolean; featured?: boolean; order?: number } };

/** Entries that are not drafts (unless previewing), featured first, then by order. */
export async function published<C extends CollectionKey>(name: C): Promise<CollectionEntry<C>[]> {
  const all = (await getCollection(name)) as unknown as (CollectionEntry<C> & Flagged)[];
  return all
    .filter((e) => SHOW_DRAFTS || !e.data.draft)
    .sort((a, b) => Number(b.data.featured ?? false) - Number(a.data.featured ?? false) || (a.data.order ?? 100) - (b.data.order ?? 100));
}

export async function site() {
  const [entry] = await getCollection('site');
  if (!entry) throw new Error('src/content/site.yaml needs one entry called "main".');
  return entry.data;
}

/** Turn *word* into <em>word</em> (the serif italic move). Text is escaped first. */
export function mix(text: string): string {
  return escapeHtml(text).replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
export function plain(text: string): string {
  return text.replace(/\*([^*]+)\*/g, '$1');
}
export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2025-07" → "July 2025"; "2016" → "2016"; "present" → "Present". */
export function ym(v: string, short = false): string {
  if (v === 'present') return 'Present';
  const [y, m] = v.split('-');
  if (!m) return y;
  const name = MONTHS[Number(m) - 1];
  return `${short ? name.slice(0, 3) : name} ${y}`;
}
export function range(start: string, end: string, short = false): string {
  return `${ym(start, short)} – ${ym(end, short)}`;
}
/** Comparable number for sorting and overlap: 2025-07 → 2025.5 */
export function ymNum(v: string, isEnd = false): number {
  if (v === 'present') return 9999;
  const [y, m] = v.split('-');
  return Number(y) + (m ? (Number(m) - 1) / 12 : isEnd ? 0.99 : 0);
}

export function longDate(d: Date): string {
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}
export function monthYear(d: Date): string {
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** The date of the last saved change (git), or today if git is unavailable. */
let cachedUpdated: Date | undefined;
export function lastUpdated(): Date {
  if (cachedUpdated) return cachedUpdated;
  try {
    const iso = execSync('git log -1 --format=%cI', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    cachedUpdated = iso ? new Date(iso) : new Date();
  } catch {
    cachedUpdated = new Date();
  }
  return cachedUpdated;
}
export function updatedLabel(): string {
  const d = lastUpdated();
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/** Path helper, so links stay right if the site moves under a sub-path. */
export const url = (p: string) => p;
