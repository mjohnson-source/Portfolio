/**
 * All of the site's behaviour, in one small file. Everything here is an
 * enhancement: with JavaScript off, every word and figure is still on the page.
 */
const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---- Email: assembled here so harvesters don't find it in the HTML -------- */
for (const el of document.querySelectorAll<HTMLElement>('[data-email]')) {
  const [u, d] = (el.dataset.email || '').split('|');
  if (!u || !d) continue;
  const addr = `${u}@${d}`;
  if (el instanceof HTMLAnchorElement) el.href = `mailto:${addr}`;
  const label = el.querySelector('[data-email-text]');
  if (label) label.textContent = addr;
}
for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-copy-email]')) {
  btn.hidden = false;
  btn.addEventListener('click', async () => {
    const [u, d] = (btn.dataset.copyEmail || '').split('|');
    const status = document.getElementById(btn.getAttribute('aria-controls') || '');
    try {
      await navigator.clipboard.writeText(`${u}@${d}`);
      if (status) status.textContent = 'Copied. Your clipboard now has better connections than most.';
    } catch {
      if (status) status.textContent = `Your browser said no. It's ${u}@${d}`;
    }
  });
}

/* ---- Phone menu ----------------------------------------------------------- */
const menu = document.getElementById('menu');
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const menuClose = document.querySelector<HTMLButtonElement>('[data-menu-close]');
function setMenu(open: boolean) {
  if (!menu || !menuBtn) return;
  menuBtn.setAttribute('aria-expanded', String(open));
  if (open) { menu.setAttribute('data-open', ''); document.body.style.overflow = 'hidden'; menu.querySelector<HTMLElement>('a')?.focus(); }
  else { menu.removeAttribute('data-open'); document.body.style.overflow = ''; }
}
menuBtn?.addEventListener('click', () => setMenu(true));
menuClose?.addEventListener('click', () => { setMenu(false); menuBtn?.focus(); });
menu?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu?.hasAttribute('data-open')) { setMenu(false); menuBtn?.focus(); } });

/* ---- Active section in the header ---------------------------------------- */
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav a[href*="#"]')];
const sections = navLinks
  .map((a) => document.getElementById(a.hash.slice(1)))
  .filter((s): s is HTMLElement => !!s);
if (sections.length) {
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      for (const a of navLinks) {
        if (a.hash === `#${en.target.id}`) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      }
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((s) => io.observe(s));
}

/* ---- One-minute version --------------------------------------------------- */
const briefBtn = document.querySelector<HTMLButtonElement>('[data-brief-toggle]');
if (briefBtn) {
  briefBtn.hidden = false;
  const sync = () => briefBtn.setAttribute('aria-pressed', String(root.hasAttribute('data-brief')));
  sync();
  briefBtn.addEventListener('click', () => {
    const on = !root.hasAttribute('data-brief');
    root.toggleAttribute('data-brief', on);
    try { on ? sessionStorage.setItem('brief', '1') : sessionStorage.removeItem('brief'); } catch {}
    sync();
    const live = document.getElementById('brief-status');
    if (live) live.textContent = on ? 'Showing the one-minute version.' : 'Showing the full page.';
  });
}

/* ---- Command palette (Ctrl/Cmd K) ---------------------------------------- */
const palette = document.getElementById('palette') as HTMLDialogElement | null;
if (palette) {
  const input = palette.querySelector('input')!;
  const list = palette.querySelector('ul')!;
  const none = palette.querySelector<HTMLElement>('.none')!;
  const items = [...list.querySelectorAll<HTMLLIElement>('li')];
  let active = 0;
  const visible = () => items.filter((li) => !li.hidden);
  const status = palette.querySelector<HTMLElement>('[data-palette-status]');
  const paint = () => {
    const vis = visible();
    active = vis.length ? (active + vis.length) % vis.length : 0;
    items.forEach((li) => li.querySelector('a')!.setAttribute('aria-selected', 'false'));
    const cur = vis[active]?.querySelector('a');
    if (cur) { cur.setAttribute('aria-selected', 'true'); input.setAttribute('aria-activedescendant', cur.id); cur.scrollIntoView({ block: 'nearest' }); }
    none.hidden = vis.length > 0;
    if (status) status.textContent = vis.length ? `${vis.length} ${vis.length === 1 ? 'result' : 'results'}` : 'No results';
  };
  const fold = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const filter = () => {
    const q = fold(input.value.trim());
    for (const li of items) li.hidden = !!q && !fold(li.dataset.search || '').includes(q);
    active = 0; paint();
  };
  const open = () => { input.value = ''; filter(); palette.showModal(); input.focus(); };
  input.addEventListener('input', filter);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { active++; paint(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { active--; paint(); e.preventDefault(); }
    else if (e.key === 'Home' && e.ctrlKey) { active = 0; paint(); e.preventDefault(); }
    else if (e.key === 'End' && e.ctrlKey) { active = -1; paint(); e.preventDefault(); }
    else if (e.key === 'Enter') { visible()[active]?.querySelector('a')?.click(); e.preventDefault(); }
  });
  list.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) palette.close(); });
  palette.addEventListener('click', (e) => { if (e.target === palette) palette.close(); });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette.open ? palette.close() : open(); }
  });
  document.querySelectorAll<HTMLButtonElement>('[data-palette-open]').forEach((b) => { b.hidden = false; b.addEventListener('click', open); });
}

/* ---- Graphics that draw as they enter view -------------------------------- */
const drawables = document.querySelectorAll<HTMLElement>('[data-draw]');
if ('IntersectionObserver' in window && !reduced.matches) {
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { en.target.classList.add('is-drawn'); io.unobserve(en.target); }
  }, { rootMargin: '0px 0px -15% 0px' });
  drawables.forEach((d) => io.observe(d));
} else drawables.forEach((d) => d.classList.add('is-drawn'));

/* ---- Evidence sequences ----------------------------------------------------
   The stage holds still; each step that reaches the middle of the screen
   becomes active and the stage shows its state. */
for (const seq of document.querySelectorAll<HTMLElement>('.seq')) {
  const stage = seq.querySelector<HTMLElement>('.seq-stage');
  const steps = [...seq.querySelectorAll<HTMLElement>('.seq-step')];
  if (!stage || !steps.length) continue;
  const set = (i: number) => {
    steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
    stage.querySelectorAll<HTMLElement>('[data-from]').forEach((el) => el.classList.toggle('is-on', Number(el.dataset.from) <= i + 1));
    stage.querySelectorAll<HTMLElement>('[data-only]').forEach((el) => el.classList.toggle('is-on', Number(el.dataset.only) === i + 1));
    stage.dataset.step = String(i + 1);
  };
  set(0);
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) set(steps.indexOf(en.target as HTMLElement));
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach((s) => io.observe(s));
}

/* ---- Selected work: filter by capability ---------------------------------- */
const filters = document.querySelector<HTMLElement>('[data-filters]');
if (filters) {
  filters.hidden = false;
  const items = [...document.querySelectorAll<HTMLElement>('[data-caps]')];
  const empty = document.querySelector<HTMLElement>('[data-filter-empty]');
  const status = document.getElementById('filter-status');
  filters.addEventListener('click', (e) => {
    const chip = (e.target as HTMLElement).closest<HTMLButtonElement>('.chip');
    if (!chip) return;
    const cap = chip.dataset.cap || '';
    filters.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    let shown = 0;
    for (const it of items) { const ok = !cap || (it.dataset.caps || '').split('|').includes(cap); it.hidden = !ok; if (ok) shown++; }
    if (empty) empty.hidden = shown > 0;
    if (status) status.textContent = cap ? `${shown} ${shown === 1 ? 'study shows' : 'studies show'} ${cap.toLowerCase()}.` : `Showing all ${shown} studies.`;
  });
}

/* ---- Reading progress fallback (browsers without scroll timelines) -------- */
const bar = document.querySelector<HTMLElement>('.progress');
if (bar && !CSS.supports('animation-timeline: scroll()') && !reduced.matches) {
  const upd = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', upd, { passive: true }); upd();
}


/* ---- Contact background video: only with motion allowed and no data saver - */
const bgv = document.querySelector<HTMLVideoElement>('[data-bg-video]');
const vbtn = document.querySelector<HTMLButtonElement>('[data-video-toggle]');
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
if (bgv && vbtn && !reduced.matches && !saveData) {
  let userPaused = false;
  bgv.src = bgv.dataset.src || '';
  vbtn.hidden = false;
  const label = () => { vbtn.textContent = bgv.paused ? 'Play background video' : 'Pause background video'; vbtn.setAttribute('aria-pressed', String(bgv.paused)); };
  bgv.addEventListener('play', label); bgv.addEventListener('pause', label);
  vbtn.addEventListener('click', () => { if (bgv.paused) { userPaused = false; bgv.play().catch(() => {}); } else { userPaused = true; bgv.pause(); } });
  new IntersectionObserver(([en]) => {
    if (en.isIntersecting && !userPaused) bgv.play().catch(() => {}); else if (!en.isIntersecting) bgv.pause();
  }, { rootMargin: '200px 0px' }).observe(bgv);
  reduced.addEventListener?.('change', (e) => { if (e.matches) { userPaused = true; bgv.pause(); } });
}

/* ---- Home: the explore index swaps its preview picture on hover or focus -- */
const explore = document.querySelector<HTMLElement>('[data-explore]');
if (explore) {
  const pics = [...explore.querySelectorAll<HTMLElement>('[data-ex-img]')];
  const show = (i: string) => pics.forEach((p) => p.classList.toggle('is-on', p.dataset.exImg === i));
  explore.querySelectorAll<HTMLElement>('[data-ex]').forEach((a) => {
    const on = () => show(a.dataset.ex!);
    a.addEventListener('pointerenter', on);
    a.addEventListener('focus', on);
  });
}
