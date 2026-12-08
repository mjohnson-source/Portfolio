/**
 * After `astro build`: makes the résumé PDF, the Zeta exhibits PDF (only when
 * that chapter is published), the share image and the PNG icons, all from the
 * built pages, so they can never drift from the site's content.
 * Then removes the print-only pages from the published output.
 */
import { createServer } from 'node:http';
import { readFile, stat, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { chromium } from 'playwright';

const DIST = resolve('dist');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.xml': 'application/xml', '.txt': 'text/plain', '.pdf': 'application/pdf' };

const server = createServer(async (req, res) => {
  try {
    let p = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if ((await stat(p).catch(() => null))?.isDirectory()) p = join(p, 'index.html');
    const body = await readFile(p);
    res.writeHead(200, { 'Content-Type': TYPES[extname(p)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end('Not found'); }
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;

const browser = await chromium.launch();
const page = await browser.newPage();
const out = [];

// 1. Résumé PDF (print stylesheet: one or two pages, text-based for applicant tracking systems)
await page.goto(`${base}/resume/`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: 'print' });
const resume = await page.pdf({ format: 'Letter', printBackground: false, preferCSSPageSize: true, tagged: true, outline: false });
await writeFile(join(DIST, 'morris-johnson-resume.pdf'), resume);
const pages = (resume.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
out.push(`morris-johnson-resume.pdf (${pages} page${pages === 1 ? '' : 's'})`);
if (pages > 2) console.warn(`\n⚠ The résumé PDF runs to ${pages} pages. The goal is one or two: trim bullets in src/content/roles.\n`);

// 2. Zeta exhibits PDF, only if the chapter is in this build
const exhibitsPage = join(DIST, 'print', 'the-architecture-of-improvement-exhibits', 'index.html');
if (existsSync(exhibitsPage)) {
  await page.emulateMedia({ media: 'screen' });
  await page.goto(`${base}/print/the-architecture-of-improvement-exhibits/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => { document.querySelectorAll('details').forEach((d) => (d.open = true)); document.documentElement.classList.remove('js'); return document.fonts.ready; });
  await page.emulateMedia({ media: 'print' });
  await writeFile(join(DIST, 'the-architecture-of-improvement-exhibits.pdf'), await page.pdf({ format: 'Letter', printBackground: true, preferCSSPageSize: true, tagged: true }));
  out.push('the-architecture-of-improvement-exhibits.pdf');
}

// 3. Share image and icons
await page.emulateMedia({ media: 'screen' });
await page.setViewportSize({ width: 1200, height: 630 });
await page.goto(`${base}/print/og/`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(DIST, 'og.png') });
out.push('og.png');
for (const [size, name] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png']]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>html,body{margin:0}</style><img src="${base}/favicon.svg" width="${size}" height="${size}" style="display:block">`);
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: join(DIST, name) });
  out.push(name);
}

await browser.close();
server.close();
await rm(join(DIST, 'print'), { recursive: true, force: true });
console.log('Generated: ' + out.join(', '));
