// @ts-check
import { defineConfig } from 'astro/config';

// The public address (canonical URLs, sitemap, share cards). Domain registered 2026-12-08.
const site = process.env.SITE_URL || 'https://morrisajohnson.com';

export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory', inlineStylesheets: 'always' },
  prefetch: false,
  devToolbar: { enabled: false },
});
