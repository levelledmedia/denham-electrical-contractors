import { defineConfig } from 'astro/config';

// WEBGEN_SITE (e.g. https://example.co.uk) is set in the host build variables once the domain is known: it adds canonical URLs and the XML sitemap. Indexing itself is never switched off.
const site = process.env.WEBGEN_SITE || undefined;

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
