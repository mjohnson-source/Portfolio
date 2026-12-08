# Morris Johnson: portfolio

The personal site at **morrisajohnson.com**. Private repository: source materials include unpublished records.

## Run it
```
npm install
npm run dev          # http://localhost:4321
npm run build        # everything, into dist/
SHOW_DRAFTS=1 npm run build   # private preview including draft pages
```
The build also makes `morris-johnson-resume.pdf`, the Zeta exhibits PDF (only once that chapter is published), the share image and icons, and rewrites `evidence-check.md`. It needs Chromium for Playwright: locally run `npx playwright install chromium` once.

## Deploy
Netlify (free plan) builds from this repository using `netlify.toml`. Set the production branch to `main`. The custom domain morrisajohnson.com is connected in Netlify's Domain settings at launch.

## Update it
Everything about Morris lives in `src/content/` as plain text files, checked when the site builds. A typo stops the build with a message naming the file and the field. See CLAUDE.md for the content model and design rules; CONTENT-GUIDE.md (Round 3) walks through common updates.

## The one inline script
`src/layouts/Base.astro` has a one-line inline script. `netlify.toml` allows it by its SHA-256 hash. If you change it, rebuild and recompute:
```
node -e "const s=require('fs').readFileSync('dist/index.html','utf8');const m=s.match(/<script>([\s\S]*?)<\/script>/);console.log('sha256-'+require('crypto').createHash('sha256').update(m[1]).digest('base64'))"
```
