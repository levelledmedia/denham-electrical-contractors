# DEC site: outstanding (keep lean; update each session)
Repo: levelledmedia/denham-electrical-contractors (main). Build: `npm run build`. Data: `src/data/site.ts`. Details: brief.md.

## Deploy state
- Pushed; workflow `.github/workflows/pages.yml` deploys dist via GitHub Pages. Test URL: https://levelledmedia.github.io/denham-electrical-contractors/ (needs Settings > Pages > Source = GitHub Actions).
- Go-live: delete PREVIEW_BASE step in workflow; set custom domain decltd.uk (non-www) + Enforce HTTPS; GoDaddy A records @ -> 185.199.108.153/.109.153/.110.153/.111.153, CNAME www -> levelledmedia.github.io, remove old A 160.153.0.49. DO NOT touch DNS until Lewis says.
- Redirects: `scripts/redirects.mjs` makes static pages from `public/_redirects` (+404.html for wildcards).
- After live: Search Console, submit /sitemap.xml.

## Open
- Reviews: 8 Google + 8 Checkatrade (recent, positive, 20+ words). Anonymous Checkatrade reviews have no name available, so 'Customer'.
- GHL phone field defaults to Thailand flag: set default country to United Kingdom in the form builder.
- GHL form: DONE (DEC Website Form, id in site.ts, copper button, notifies steve@decltd.org only). Lewis sends the final test submission; Steve confirms receipt.
- Verify Halstead Google place ID/address (review link unverified, map_ftid empty), opening hours, towns list (Halstead area), "180+ reviews" (Checkatrade shows 213, 9.91/10).
- Page-by-page review with Lewis: home + gallery signed off; next: hub, service, about, contact, services, privacy.
- Final checks: verify.js, grep built HTML for `[[`, TODO, undefined; phone test at 375px.
