# Denham Electrical Contractors Ltd (DEC) brief
Source: live site https://decltd.uk (WordPress + Elementor + Blocksy, hosted at GoDaddy). Extracted 2026-11-30. No client chat used (client dealt with by voice calls).
HighLevel contact (not read): Steve Denham, 5iZeNB9YoLdxDjCv8OU0.

## Business
- Name: Denham Electrical Contractors Ltd (short: DEC). Trade: electricians, domestic + commercial + schools.
- Phones: 07984 663712 (also 24/7 emergency), 07940 156403. WhatsApp used on landing pages.
- Email: steve@decltd.org
- Address (shown on Contact page): 181-183 Station Lane, Hornchurch, RM12 6LL (live site typo "Sation" corrected)
- Areas: Hornchurch, Romford, surrounding Essex. Google listing name: "Denham Electrical Contractors Ltd - Romford"
- Google map embed ftid: 0x47d8a34fffffffff:0x90112acb677072c4 (centre 51.5589, 0.0862)
- Socials: facebook.com/share/1ABELmAYrS/ , instagram.com/declimited1 , tiktok.com/@decltd1 , checkatrade.com/trades/denhamelectricalcontractorsltd
- Claims on live site (need confirming before reuse): "180+ Reviews", 24/7 emergency call out, fully licensed and insured, transparent pricing, "years of experience". Checkatrade 5 stars.
- Credential badges on site: City & Guilds, Electrical Safety Register (ESR / ELECSA / ECA), IET, NICEIC Approved Contractor, NICEIC Domestic Installer, one green logo (likely Elecsa/other, unidentified), DBS Checked.

## Live site design (what to reproduce)
Dark, charcoal, warm. Full-width bands.
- Colours: page/dark band **#353030** (charcoal); brand/CTA **#FF914D** (orange); heading accent **#D8A870** (tan/gold, also DBS tick graphic); text on dark **#FAFBFC**; top bar bg gold #D8A870 with dark italic text; footer #F2F5F7; white credential strip with thin orange top/bottom lines; header bar charcoal.
- Buttons: orange solid #FF914D, white Poppins 700 15px, radius 15px; secondary = white outline pill ("View Services").
- Fonts: **Poppins** (headings, nav, buttons) + **Open Sans** (body/sub-headings; some H2 render in the browser default sans). Nav: Poppins 500, uppercase, letter-spaced, white, active item orange.
- Hero: full-width garden seating photo, centred white Poppins 600 title "Reliable Electrical Solutions" (letter-spacing ~2.5px) + lighter subline, dark fade at the bottom.
- Header: top gold strip "Call Us on 07984 663712 or 07940 156403" + social icons; logo (grey DEC wordmark) left; nav right: Home, Services, Gallery, Contact.
- Home order: hero, "Professional and Experienced" intro + 2 buttons, credential logo strip, "Our Services" (gold heading, bullet list + large gold DBS-style tick), "Why Choose Us" list, orange band "180+ Reviews / See Reviews" and "24/7 Emergency Call Out", "Get In Touch" CTA, footer.
- Gallery: masonry 4 columns, 10px gutters, lightbox, load more (about 40 photos over 4 pages).
- Template mismatch to handle: template wants ONE brand hue and derives a light page. `palette.mjs "#FF914D"` darkens brand to #cc4e00 for contrast (warning). Live site is dark-first, so build with the template's dark/deep mood (`data-mood=c`) and keep #FF914D as an accent on dark; decide at plan.

## Pages on the live site
Main: Home, Services (+ price guide), Gallery, Contact. Landing pages (ads): /local-electrician-services/, /ev-charger-installation/ (+ 3 form-success pages). Blog: 23 SEO posts under /category/blog/ (several appear AI-written; Hornchurch/Essex topics). Text of main pages: `_inbox/page-text.json`. Raw HTML + REST API dumps: `../scrape/`. Redirect list: `_inbox/old-urls.txt` (33 paths).

## Services (from live site)
Electrical installations (residential/commercial); repairs and troubleshooting; wiring and rewiring; lighting installation (indoor/outdoor); fuse box upgrades; safety inspections and certificates (EICR); emergency call-outs; smart home installs; EV charger installation (home + commercial) and repair/maintenance; schools (installation, reactive/planned maintenance, compliance).
Price guide on site (two versions, conflicting): Services page "Safety Inspection from £75, Fuse box from £250, Lighting from £50 per unit, Rewire from £1,500, Emergency £100, Smart home from £300"; landing pages "£135+VAT, £400+VAT, £65+VAT, £3,000, £100+VAT, £300+VAT". GAP: ask which is current.

## Photos (inbox numbers = `_inbox/optimized/`, sheets 1-3; `_inbox/raw/` same numbering)
- Hero (live): garden seating pod at night = `_inbox/raw/css-bg/Untitled-design-2025-01-03T152652.103.png` (home hero bg; check resolution).
- Other bgs: `css-bg/2-1.png`, `css-bg/3.png` (not yet viewed).
- Garden/exterior lighting: #1, #2, #5, #8, #11, #13
- EV chargers: #15, #29-39 (Zappi/Myenergi)
- Schools: #47-49, #52-59, #62-63 (classroom lighting), #40-46 (plant room pipework/isolators), #24-28, #31 (compressor, fume cupboards)
- Tradesman/people: #7 (tool belt), #20 (up a ladder), #50-51 (selfies with face mask: probably leave out)
- Roof/outside: #60-61
- Logo: #1 of raw site grab `_inbox/raw/001.png`-era file is wide grey DEC wordmark (DEC-Electrical-contractors-Ltd-3.png, URL in `_inbox/urls.txt` last line); round "S" marks #21-23 look like another business; #65 faint white DEC.
- Badges: #4, #12, #14, #16, #17, #18 (credentials), #64 DBS Checked tick. Checkatrade 5-star graphics #3, #6, #9, #10 (near-duplicates).
- Exclude: WhatsApp-sourced job photos are phone quality; blog posts use stock/AI images (not used).

## Decisions (Lewis, 2026-11-30)
- Pricing: use the Services page price guide (Safety inspection from £75, fuse box from £250, lighting from £50/unit, rewire from £1,500, emergency £100 plus labour and materials, smart home from £300).
- Reuse every claim and credential badge the live site already uses (180+ reviews, licensed and insured, NICEIC etc., DBS checked).
- Address: Station Lane (typo fixed).
- No blog and no blog posts on the new site. Posts are archived, not deleted: `../scrape/html/*.html` (23 posts + category pages), `../scrape/api/` (REST dumps). Old blog URLs redirect to home.
- Ad landing pages (/local-electrician-services/, /ev-charger-installation/): not built for now (archived in scrape).

## Remaining gaps
1. Hours (live site gives none, only "24/7 emergency / outside office hours").
2. Contact form destination and GoHighLevel form id.
3. Logo version that reads on the dark header.

## Two bases (Lewis, 2026-11-30)
Two Google Business Profiles / bases: (1) Hornchurch, Greater London (181-183 Station Lane, RM12 6LL; GBP listed as "Denham Electrical Contractors Ltd - Romford", ftid 0x47d8a34fffffffff:0x90112acb677072c4), (2) Halstead / Braintree district, Essex (address and GBP link NOT yet known; TrustATrader lists "Halstead Essex", covering Sudbury, Clare, Hadleigh, Halstead, Braintree, Chelmsford). Pattern: copy TSS Waste (`~/Documents/TSS Waste/tss-waste-astro`): flat local pages `/<service>-<area>/` per base, `/areas/` directory, both addresses in footer/contact, per-base map + GBP, Organization schema with both addresses, LocalBusiness per GBP hub.
GAPS: Halstead address, GBP link/map id, hours per base, rating and review count per profile.
