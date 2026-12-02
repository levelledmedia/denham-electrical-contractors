// =====================================================================================================================
// ALL CLIENT CONTENT LIVES HERE. Components only read from this file.
// Denham Electrical Contractors Ltd: TWO BASES (Hornchurch, Greater London / Halstead, Essex), each with its own Google Business Profile.
// Pattern copied from the TSS Waste two-location build: every service has one page per base (/<service>-<base>/), a /services/ directory
// links both, the footer and Contact show both addresses.
// =====================================================================================================================
export const YEAR = new Date().getFullYear();
export const LOGO_WIDE = true; // the DEC wordmark is wide: shown as supplied (no circle) and uses logo-light.png on the dark footer
export const LOGO_FOOT = LOGO_WIDE ? '/images/logo-light.png' : '/images/logo.png';
// GoHighLevel form ID for the quote form. Empty = plain placeholder form. TODO: duplicate the form in the L sub-account and paste its embed id.
export const FORM_ID = 'ic9crZdIMXQ0So5wGg9b';
export const FORM_H = 388;
export const ANIMATE = true;
export const SHOW_ADDRESS = true;
declare const process: { env: Record<string, string | undefined> };
export const SHOW_SWITCHERS = process.env.WEBGEN_FINAL !== '1';

// Google Business Profile rating and review count. TODO: read from both live listings. The live site claims "180+ reviews" (Checkatrade).
export const GOOGLE = { rating: '5.0', count: 18 };
export const CTA = 'Get a free quote';
export const CTA_HDR = 'Get a quote'; // header button stays short

// ---- Two bases -----------------------------------------------------------------------------------------------------
export type Area = {
  slug: string; name: string; short: string; region: string; towns: string[]; address: string; postcode: string;
  map_ftid: string; map_query: string; mapView: number; mapCentre: [number, number]; gbp: string; review: string; todo: boolean;
};
export const AREAS: Area[] = [
  {
    slug: 'halstead', name: 'Halstead & Braintree', short: 'Halstead', region: 'Essex',
    towns: ['Halstead', 'Braintree', 'Witham', 'Sudbury', 'Clare', 'Hadleigh', 'Earls Colne', 'Coggeshall', 'Great Notley', 'Kelvedon', 'Chelmsford'],
    address: 'Halstead, Essex', postcode: '',
    map_ftid: '0x47d8a34fffffffff:0x90112acb677072c4', map_query: 'Halstead, Essex', mapView: 90000, mapCentre: [51.9456, 0.6287],
    gbp: 'https://www.google.com/maps/place/?q=place_id:ChIJ_____0-j2EcRxHJwZ8sqEZA', review: 'https://search.google.com/local/writereview?placeid=ChIJ_____0-j2EcRxHJwZ8sqEZA', todo: false,
  },
  {
    slug: 'hornchurch', name: 'Hornchurch & Havering', short: 'Hornchurch', region: 'Greater London',
    towns: ['Hornchurch', 'Havering', 'Upminster', 'Romford', 'Elm Park', 'Emerson Park', 'Rainham', 'Harold Wood', 'Dagenham', 'Brentwood'],
    address: '181-183 Station Lane, Hornchurch, RM12 6LL', postcode: 'RM12 6LL',
    map_ftid: '0x47d8bbdc494de189:0x54655a14ee42874c', map_query: '181-183 Station Lane, Hornchurch, RM12 6LL', mapView: 90000, mapCentre: [51.5551, 0.2201],
    gbp: 'https://www.google.com/maps/place/?q=place_id:ChIJieFNSdy72EcRTIdC7hRaZVQ', review: 'https://search.google.com/local/writereview?placeid=ChIJieFNSdy72EcRTIdC7hRaZVQ', todo: false,
  },
];
export const areaBy = (slug: string) => AREAS.find((a) => a.slug === slug)!;
export const mapFor = (a: Area) => a.map_ftid
  ? `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d${a.mapView}!2d${a.mapCentre[1]}!3d${a.mapCentre[0]}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s${a.map_ftid}!2s${encodeURIComponent(BIZ.name)}!5e0!3m2!1sen!2suk!4v1`
  : `https://www.google.com/maps?q=${encodeURIComponent(a.map_query).replace(/%20/g, '+')}&output=embed`;

// ---- Addresses and links -------------------------------------------------------------------------------------------
export const rich = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, a, h) => `<a href="${h}">${a}</a>`);

export const BIZ = {
  name: 'Denham Electrical Contractors Ltd',
  abbr: 'DEC',
  short: 'Denham Electrical Contractors',
  logoAlt: 'DEC Electrical Contractors Ltd',
  registeredIn: 'England',
  company_no: '12744881', // Companies House, registered office 181-183 Station Lane
  phone: '07984 663712',
  phone_tel: '+447984663712',
  mobile: '07940 156403',
  mobile_tel: '+447940156403',
  whatsapp: 'https://wa.me/447940156403', // WhatsApp is used on the old ad pages; number to be confirmed
  email: 'steve@decltd.org',
  facebook: 'https://www.facebook.com/share/1ABELmAYrS/',
  instagram: 'https://www.instagram.com/declimited1',
  tiktok: 'https://www.tiktok.com/@decltd1',
  checkatrade: 'https://www.checkatrade.com/trades/denhamelectricalcontractorsltd',
  feedback: 'https://www.checkatrade.com/trades/denhamelectricalcontractorsltd', // TODO: swap for the Google review link once the profiles are confirmed
  map_query: 'Hornchurch, Essex',
  map_ftid: '0x47d8bbdc494de189:0x54655a14ee42874c',
  map_cid: '',
  address: AREAS.map((a) => `${a.name}: ${a.address}`).join(' · '),
  about: 'DEC (Denham Electrical Contractors Ltd) is an electrical contractor with bases in Halstead and Hornchurch, covering homes, businesses and schools across Essex and Greater London.',
  hoursShort: '8am to 5pm, 7 days a week',
  hoursLines: ['8am to 5pm, 7 days a week', 'Emergency call-outs 24/7'],
  hoursRows: [['Monday to Sunday', '8am to 5pm'], ['Emergency call-outs', '24 hours, 7 days']] as [string, string][],
  areas: ['Halstead', 'Braintree', 'Witham', 'Sudbury', 'Chelmsford', 'Clare', 'Hadleigh', 'Hornchurch', 'Romford', 'Upminster', 'Elm Park', 'Rainham'],
};

// Address lines for footer and contact: one line per base.
export const ADDR_HTML = AREAS.map((a) => `<span class="al"><b>${a.name}:</b> ${a.address}</span>`).join('');

// Map (single-map fallback used by components that show one map). Two-base pages use mapFor(area).
export const MAP_VIEW_M = 90000;
export const MAP_CENTRE: [number, number] = [51.5589, 0.0862];
export const mapSrc = mapFor(AREAS[0]);

export type Service = {
  slug: string; name: string; img: string; short: string; intro: string;
  includes: string[]; body?: string[]; photos: string[]; faq: [string, string][];
  introTitle?: string; related?: string[];
  h1: string; seoTitle: string; metaDesc: string; h2b: string; more: string[];
  area?: string; base?: string; // set on the generated per-base pages
};

export const SERVICES: Service[] = [
  {
    panelTitle: 'What we install', slug: 'electrical-installations', name: 'Electrical Installations', img: 'photo-1.webp', photos: ['photo-1.webp', 'photo-7.webp', 'photo-8.webp'],
    short: 'New circuits, rewires and full installations for homes, businesses and schools.',
    introTitle: 'Installations done once, done safely',
    intro: `Whether it is a new system, an extension or a full rewire, we plan the work around how you use the building and finish it with a focus on safety. Our electricians cover homes, offices, shops and schools around {area}.`,
    body: ['Whether you are installing a new system or upgrading an existing one, we focus on precision and safety in every project. We take everything from a single new circuit to a full rewire, and we are happy to talk through the job before you commit.'],
    includes: ['Full and partial house rewires', 'New circuits, sockets and spurs', 'Commercial and office wiring', 'Schools: installation, planned and reactive maintenance and safety compliance', 'Smart home systems (lighting, security and automation)'],
    h1: 'Electrical Installations in {area}', seoTitle: 'Electrical Installations in {area} | DEC Electrical',
    metaDesc: 'Electrical installations and rewiring in {area}, {region}: homes, businesses and schools. Rewires from £1,500. Call 07984 663712.',
    h2b: 'Rewiring and new installations for homes and businesses',
    more: ['Rewiring projects start from £1,500 and depend on the size of the property. Smart home system set-up starts from £300. Final costs depend on the job, so we price after we have seen what is involved.', 'We work across {towns}. Tell us what you need and where, and we will come back with a price.'],
    faq: [['How much does a rewire cost?', 'Rewiring projects start from £1,500 and depend on the size of the property. We quote once we know the job.'], ['Do you work on commercial premises and schools?', 'Yes. We install and maintain electrics for homes, businesses and schools, including planned and reactive maintenance and safety compliance work.'], ['Can you install smart home systems?', 'Yes. Smart lighting, security and automation systems start from £300.'], ['Are your electricians licensed and insured?', 'Yes. Our electricians are fully licensed and insured.'], ['Which areas do you cover from {area}?', 'We cover {towns} and the surrounding area.']],
    related: ['electrical-inspections', 'fuse-box-upgrades', 'lighting-installation'],
  },
  {
    panelTitle: 'What we repair', slug: 'electrical-repairs', name: 'Electrical Repairs and Fault Finding', img: 'photo-2.webp', photos: ['photo-2.webp', 'photo-9.webp'],
    short: 'Tripping circuits, dead sockets and faults found and fixed.',
    introTitle: 'Find the fault, fix it properly',
    intro: `When something stops working we trace the cause rather than patching the symptom. We troubleshoot and repair faults in homes and businesses around {area} and restore power safely.`,
    body: ['We offer quick, effective solutions for electrical issues, restoring function and safety. Tell us what is happening and where, and we will explain what we think is going on before we start work.'],
    includes: ['Tripping circuit breakers and RCDs', 'Dead sockets, lights and circuits', 'Flickering or buzzing lights', 'Burning smells or hot sockets', 'Repairs after storm or water damage'],
    h1: 'Electrical Repairs and Fault Finding in {area}', seoTitle: 'Electrical Repairs and Fault Finding in {area} | DEC',
    metaDesc: 'Electrical repairs and troubleshooting in {area}, {region}. Quick, effective fixes that restore power safely. Call 07984 663712.',
    h2b: 'Troubleshooting that restores function and safety',
    more: ['A fault that keeps coming back usually has a cause further along the circuit. We test, find it and put it right so the problem stays fixed.', 'We repair electrics across {towns}. If it cannot wait, our emergency number is answered 24/7.'],
    faq: [['Why does my breaker keep tripping?', 'Common causes are an overloaded circuit, a faulty appliance or damaged wiring. We test the circuit to find which.'], ['Do you do emergency repairs?', 'Yes. Emergency call-outs are available 24/7 on 07984 663712.'], ['What does an emergency call-out cost?', '£100, plus labour and materials.'], ['Can you fix flickering lights?', 'Yes. We trace the cause, whether it is a loose connection, a failing fitting or a wiring fault.'], ['Do you cover {area}?', 'Yes: {towns}.']],
    related: ['emergency-electrician', 'electrical-inspections', 'fuse-box-upgrades'],
  },
  {
    panelTitle: 'What we fit', slug: 'lighting-installation', name: 'Lighting Installation', img: 'photo-3.webp', photos: ['photo-3.webp', 'photo-10.webp', 'photo-11.webp'],
    short: 'Indoor and outdoor lighting, including garden and driveway schemes.',
    introTitle: 'Lighting that suits the space',
    intro: `From classroom and office panel lighting to garden bollards, wall lights and driveway schemes, we supply and fit lighting that looks right and is wired safely. We install indoor and outdoor lighting around {area}.`,
    body: ['We fit lighting indoors and out, from classroom and office panels to garden, patio and driveway schemes. Tell us what you want to light and how you want it to feel, and we will advise on fittings and wiring.'],
    includes: ['Indoor lighting and downlights', 'Garden, patio and driveway lighting', 'Wall and security lights', 'LED panel lighting for offices and schools', 'Fitting replacements and upgrades'],
    h1: 'Lighting Installation in {area}', seoTitle: 'Lighting Installation in {area} | DEC Electrical',
    metaDesc: 'Indoor and outdoor lighting installation in {area}, {region}. Garden, driveway and commercial lighting from £50 per unit. Call 07984 663712.',
    h2b: 'Indoor, garden and commercial lighting',
    more: ['Lighting installation starts from £50 per unit. The final price depends on the type of fitting and the wiring needed.', 'We fit lighting across {towns}. Send us a photo of the space and we will advise.'],
    faq: [['How much does lighting installation cost?', 'It starts from £50 per unit, depending on the fitting and the wiring involved.'], ['Can you install outdoor lighting?', 'Yes. We fit garden, patio, wall and driveway lighting.'], ['Do you fit lighting in schools and offices?', 'Yes, including LED panel replacements.'], ['Can you add lights to an existing circuit?', 'Often yes, after we check the circuit can take the extra load.'], ['Do you cover {area}?', 'Yes: {towns}.']],
    related: ['electrical-installations', 'electrical-repairs', 'fuse-box-upgrades'],
  },
  {
    panelTitle: 'What is included', slug: 'fuse-box-upgrades', name: 'Fuse Box Upgrades', img: 'photo-4.webp', photos: ['photo-4.webp', 'photo-12.webp'],
    short: 'Modern consumer units to take today’s demand and protect your home.',
    introTitle: 'A safer, modern fuse box',
    intro: `An old fuse box can struggle with modern demand and offer less protection. We replace and upgrade fuse boxes and consumer units in homes and businesses around {area}.`,
    body: ['Modernising your electrical panel supports increased demand and improves the safety of the whole system. We upgrade and replace fuse boxes and consumer units in homes and businesses.'],
    includes: ['Fuse box replacement with a modern consumer unit', 'Extra circuits for new appliances', 'Safer protection for your home or business'],
    h1: 'Fuse Box Upgrades in {area}', seoTitle: 'Fuse Box Upgrades in {area} | DEC Electrical',
    metaDesc: 'Fuse box and consumer unit upgrades in {area}, {region}, from £250. Safer, modern electrical panels. Call 07984 663712.',
    h2b: 'Upgrading your electrical panel',
    more: ['Fuse box upgrades start from £250. The final cost depends on the number of circuits and the condition of the existing installation.', 'We upgrade fuse boxes across {towns}.'],
    faq: [['How much does a fuse box upgrade cost?', 'It starts from £250, depending on the installation.'], ['How do I know I need an upgrade?', 'Frequent tripping, old rewireable fuses or adding major new appliances are common signs.'], ['How long does it take?', 'We confirm the time on the quote, as it depends on the number of circuits.'], ['Do you upgrade fuse boxes for businesses?', 'Yes, we upgrade fuse boxes and consumer units in homes and businesses.'], ['Do you cover {area}?', 'Yes: {towns}.']],
    related: ['electrical-inspections', 'electrical-installations', 'electrical-repairs'],
  },
  {
    panelTitle: 'What an inspection covers', slug: 'electrical-inspections', name: 'Safety Inspections and EICR', img: 'photo-4.webp', photos: ['photo-4.webp', 'photo-12.webp'],
    short: 'Electrical safety inspections and certificates for landlords, homeowners and businesses.',
    introTitle: 'Know your electrics are safe',
    intro: `An electrical safety inspection checks the fixed wiring against current standards and tells you what, if anything, needs attention. We carry out inspections and certification for landlords, homeowners and businesses around {area}.`,
    body: ['An inspection tells you whether the fixed wiring in a property is in a safe condition. We carry out safety inspections and certifications for landlords, homeowners and businesses.'],
    includes: ['Electrical safety inspections', 'Landlord electrical safety certificates (EICR)', 'Inspections for homes, offices and commercial premises', 'Safety certifications for landlords, homeowners and businesses'],
    h1: 'Electrical Safety Inspections and EICR in {area}', seoTitle: 'Electrical Safety Inspections and EICR in {area} | DEC',
    metaDesc: 'Electrical safety inspections and EICR certificates in {area}, {region}, from £75. Landlords, homes and businesses. Call 07984 663712.',
    h2b: 'Inspections for landlords, homes and businesses',
    more: ['An electrical safety inspection starts from £75. The final cost depends on the size of the property and the number of circuits.', 'We inspect properties across {towns}.'],
    faq: [['How much is an electrical safety inspection?', 'From £75, depending on the property.'], ['Do landlords need an electrical safety certificate?', 'Landlords of rented homes in England need valid electrical safety checks. We can carry them out and issue the certificate.'], ['Do you provide safety certificates?', 'Yes. Safety inspections and certifications are part of what we do.'], ['Do you inspect commercial premises?', 'Yes, including offices and schools.'], ['Do you cover {area}?', 'Yes: {towns}.']],
    related: ['fuse-box-upgrades', 'electrical-repairs', 'electrical-installations'],
  },
  {
    panelTitle: 'What we install and service', slug: 'ev-charger-installation', name: 'EV Charger Installation', img: 'photo-5.webp', photos: ['photo-5.webp', 'photo-13.webp', 'photo-14.webp'],
    short: 'Home and workplace electric vehicle charge points, installed.',
    introTitle: 'Charge at home or at work',
    intro: `We install, repair and maintain electric vehicle charge points for homes and businesses around {area}.`,
    body: ['We cover home charge points as well as commercial and workplace installations, and we also repair and maintain existing chargers. Tell us about your vehicle and where you want to charge, and we will advise on the right setup.'],
    includes: ['Home EV charger installation', 'Commercial and workplace charge points', 'EV charger repair', 'EV charger maintenance and servicing', 'Advice on the right charger for your car and supply'],
    h1: 'EV Charger Installation in {area}', seoTitle: 'EV Charger Installation in {area} | DEC Electrical',
    metaDesc: 'Home and commercial EV charger installation in {area}, {region}. Repairs and servicing too. Call 07984 663712.',
    h2b: 'Home and commercial charge points',
    more: ['Prices depend on the charger, the cable run and your supply, so we quote after a survey.', 'We install EV chargers across {towns}.'],
    faq: [['Do you install chargers at home and at work?', 'Yes, both home and commercial or workplace charge points.'], ['Do you repair and service EV chargers?', 'Yes, repairs and maintenance are available.'], ['What EV charger services do you offer?', 'Installation for homes and workplaces, plus repair and maintenance or servicing.'], ['How much does it cost?', 'It depends on the charger and the cable run, so we quote after a survey.'], ['Do you cover {area}?', 'Yes: {towns}.']],
    related: ['electrical-installations', 'fuse-box-upgrades', 'electrical-inspections'],
  },
  {
    panelTitle: 'What we deal with', slug: 'emergency-electrician', name: 'Emergency Electrician', img: 'photo-6.webp', photos: ['photo-6.webp', 'photo-2.webp'],
    short: 'Emergency electrical call-outs, 24 hours a day, 7 days a week.',
    introTitle: 'When it cannot wait',
    intro: `Power out, burning smell or a dangerous fault: call us. Our emergency electricians cover {area} and the surrounding area and are available 24/7.`,
    body: ['Our emergency line, 07984 663712, is answered 24/7. A call-out costs £100 plus labour and materials, and we will tell you what to expect before we arrive.'],
    includes: ['Power cuts and tripped supplies', 'Dangerous or damaged wiring', 'Burning smells and hot fittings', 'Emergency repairs at homes, businesses and schools', 'Safe isolation until a full repair can be made'],
    h1: 'Emergency Electrician in {area}', seoTitle: 'Emergency Electrician in {area} | 24/7 | DEC Electrical',
    metaDesc: '24/7 emergency electrician in {area}, {region}. Call 07984 663712 for urgent electrical faults and call-outs.',
    h2b: 'Emergency electrical call-outs',
    more: ['An emergency call-out costs £100, plus labour and materials. Call 07984 663712, day or night.', 'We attend emergencies across {towns}.'],
    faq: [['Are you available 24/7?', 'Yes. Call 07984 663712 at any time for emergency call-outs.'], ['What does a call-out cost?', '£100, plus labour and materials.'], ['What counts as an emergency?', 'Power loss, burning smells, sparking, hot sockets or any fault that feels dangerous.'], ['What should I do before you arrive?', 'If it is safe, switch off the affected circuit. If you smell burning or see smoke, leave the building and call 999.'], ['Do you cover {area}?', 'Yes: {towns}.']],
    related: ['electrical-repairs', 'electrical-inspections', 'fuse-box-upgrades'],
  },
];

// ---- One page per service per base --------------------------------------------------------------------------------
const list = (t: string[]) => (t.length > 1 ? t.slice(0, -1).join(', ') + ' and ' + t[t.length - 1] : t[0]);
export const fill = (t: string, a: Area) => t.replace(/\{area\}/g, a.name).replace(/\{towns\}/g, list(a.towns)).replace(/\{region\}/g, a.region);

// Extra copy per base service: one more paragraph and two more questions on every service page. Everything restates what the old site and client sources already say.
const EXTRA: Record<string, { more: string; faq: [string, string][] }> = {
  'electrical-installations': { more: 'Before any work starts we talk through the scope, the price and the timing with you, so there are no surprises once we are on site.', faq: [['Do you give free quotes?', 'Yes. Quotes are free. Tell us what you need and where, and we will come back with a price.'], ['Can you do a small job as well as a full rewire?', 'Yes. We take everything from a single new circuit to a full rewire.']] },
  'electrical-repairs': { more: 'Tell us what is happening, when it started and what was running at the time. That helps us narrow down the cause before we arrive.', faq: [['Can you repair electrics in a school or business?', 'Yes. We repair and maintain electrics for homes, businesses and schools, including reactive maintenance.'], ['Is it safe to keep using a socket that smells of burning?', 'No. Switch the circuit off at the consumer unit, leave the socket alone and call us.']] },
  'lighting-installation': { more: 'Whether it is a few downlights in a kitchen, a lit driveway or LED panels across a classroom, we plan the layout with you so the lighting suits how the space is used.', faq: [['Can you replace old light fittings?', 'Yes. Fitting replacements and upgrades are part of our lighting work.'], ['Do you fit wall and security lights?', 'Yes. Wall and security lights are part of what we install.']] },
  'fuse-box-upgrades': { more: 'A modern consumer unit also gives you room to add circuits for new appliances, which makes it a sensible time to plan any other electrical work.', faq: [['What is a consumer unit?', 'It is the modern name for a fuse box: the panel that splits your supply into circuits and protects them.'], ['Can you add extra circuits when you upgrade my fuse box?', 'Yes. Extra circuits for new appliances are part of what we do.']] },
  'electrical-inspections': { more: 'An inspection checks the condition of the installation and reports on anything that needs attention, so you know where you stand. Landlords, homeowners and businesses all use them.', faq: [['Can you inspect a rental property?', 'Yes. We provide landlord electrical safety certificates (EICR) for rental properties.'], ['What happens if the inspection finds a problem?', 'We explain what we found and what needs doing, and we can quote for the repair work.']] },
  'ev-charger-installation': { more: 'Tell us which car you drive and where you would like the charger, and we will advise on the right charger for your car and your supply.', faq: [['Can you advise which charger to buy?', 'Yes. We advise on the right charger for your car and your supply.'], ['Can you install a charger at a business?', 'Yes. We fit commercial and workplace charge points as well as home chargers.']] },
  'emergency-electrician': { more: 'If you are not sure whether it counts as an emergency, call and describe what is happening. We will tell you whether it needs a call-out now or can wait for a booked visit.', faq: [['Will you make it safe if you cannot fix it straight away?', 'Yes. We offer safe isolation until a full repair can be made.'], ['Do you attend businesses and schools as well as homes?', 'Yes. Our emergency number is answered 24/7 and we cover homes, businesses and schools.']] },
};
const pr = (t: string) => t.replace(/ & /g, ' and ');
export const PAGES: Service[] = AREAS.flatMap((a) => SERVICES.map((s) => ({
  ...s,
  slug: `${s.slug}-${a.slug}`, base: s.slug, area: a.slug,
  short: fill(s.short, a), introTitle: s.introTitle ? fill(s.introTitle, a) : undefined, intro: pr(fill(s.intro, a)),
  h1: fill(s.h1, a), seoTitle: fill(s.seoTitle, a), metaDesc: fill(s.metaDesc, a), h2b: fill(s.h2b, a),
  body: (s.body ?? []).map((m) => pr(fill(m, a))),
  more: [s.more[0], EXTRA[s.slug].more, ...s.more.slice(1)].map((m) => pr(fill(m, a))).concat([`This page is part of our [electricians in ${a.name}](/electricians-${a.slug}/) service.`].map(pr)),
  faq: [...s.faq.slice(0, -1), ...EXTRA[s.slug].faq, s.faq[s.faq.length - 1]].map(([q, an]) => [pr(fill(q, a)), pr(fill(an, a))] as [string, string]),
  related: (s.related ?? []).map((r) => `${r}-${a.slug}`),
})));
// Base service (no area) links to its entry on the /services/ directory; a generated page links to itself.
export const svcPath = (s: string | { slug: string; area?: string }) => {
  const slug = typeof s === 'string' ? s : s.slug;
  return typeof s !== 'string' && s.area ? `/${slug}/` : PAGES.some((p) => p.slug === slug) ? `/${slug}/` : `/services/#${slug}`;
};
export const hubPath = (a: { slug: string }) => `/electricians-${a.slug}/`;
export const pagePath = (s: { slug: string }, a: Area) => `/${s.slug}-${a.slug}/`;
export const hubFaqs = (a: Area): [string, string][] => [
  [`Which areas do you cover from ${a.short}?`, `We cover ${list(a.towns)} and the surrounding area.`],
  ['Do you do emergency call-outs?', 'Yes, 24/7 on 07984 663712. An emergency call-out is £100 plus labour and materials.'],
  ['How do I get a quote?', 'Call 07984 663712, email steve@decltd.org or use the form on this page. Quotes are free.'],
  ['Do you take small jobs?', 'Yes. We take everything from a quick repair to a full installation.'],
  ['Do you work for businesses and schools?', 'Yes. We work for homes and businesses, and for schools: installation, reactive and planned maintenance and safety compliance works.'],
  ['Are your electricians licensed and insured?', 'Yes. Our electricians are fully licensed and insured.'],
  ['How much do your services cost?', 'Guide prices start from £75 for a safety inspection, £250 for a fuse box upgrade, £50 per unit for lighting, £1,500 for a rewire and £300 for smart home set-up. Final costs depend on the project.'],
  ['What kind of work do you do?', 'Installations and rewires, repairs and fault finding, lighting, fuse box upgrades, safety inspections, EV chargers and emergency call-outs, for homes, businesses and schools.'],
];

// Featured work. `tags` feed the filters on the Gallery page.
export const PROJECTS = [
  { title: 'Garden lighting', tags: 'lighting', single: 'photo-3.webp', note: 'Path and wall lighting for a driveway and garden at night.' },
  { title: 'EV charger', tags: 'ev', single: 'photo-5.webp', note: 'Wall-mounted home charge point, installed.' },
  { title: 'School classroom lighting', tags: 'schools', single: 'photo-15.webp', note: 'LED panel lighting across classrooms.' },
  { title: 'Plant room wiring', tags: 'schools', single: 'photo-1.webp', note: 'Isolators and containment fitted for a school plant room.' },
  { title: 'Garden party lighting', tags: 'lighting', single: 'photo-16.webp', note: 'Festoon and edge lighting for a long garden.' },
];

// Google reviews (src google, the default), read from both Business Profiles (Hornchurch 5, Halstead 13) in Dec 2026. Long ones are trimmed to the useful part without changing wording.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const reviewKey = (d: string) => { const [m, y] = d.split(' '); return Number(y) * 12 + MONTHS.indexOf(m); };
export const REVIEWS = ([
  { src: 'google', text: 'This is now the third time we’ve used Denham, which speaks for itself! The standard of work is always excellent, and we wouldn’t hesitate to recommend them. They’re punctual, reliable and professional, with great communication throughout. He takes real pride in his work, always leaves everything clean and tidy, and is a pleasure to deal with.', name: 'Tina Holland', date: 'Nov 2026' },
  { text: 'Steve from Denham arrived promptly, was professional, courteous and knowledgeable. He was able to diagnose the problem and resolve the issue (foxes had chewed through the cable in the garden, in the night) and restored full power. He also was able to give our current system a good bill of health, all within his allotted hour. Would definitely recommend', name: 'David Westcott', date: 'Jun 2026' },
  { text: 'Quick response!! Fantastic service!! special thanks to Steven who came out and did the job required in no time would definitely recommend their services', name: 'Gemma Kaye', date: 'May 2025' },
  { text: 'I called in the morning and Steve was kindly able to accommodate me (the same day) in the afternoon to carry out the inspection. Charges were reasonable and payment was only due after the completion of the works. Once paid, the report was emailed to me the next day. Overall, a professional company which I would highly recommend.', name: 'PrintingConcepts', date: 'Apr 2023' },
  { text: 'We had a total rewire installation done at our flat. From start to finish they took their time explaining everything to us making sure we were happy with everything. I would highly recommend Steve and his workmen, in fact we have already told our friends and family about them.', name: 'Marielouise Jean-Pierre', date: 'Aug 2022' },
  { text: 'Used these guys to do a complete rewire job on our rented house in Romford. Would totally recommend them as Steve is very detailed in his quotes, responsive on mobile and emails and the job was completed on budget and within the timescales agreed.', name: 'Paul Daly', date: 'Mar 2021' },
  { text: 'Steve went out of his way to provide advice over the phone, and followed up with a detailed quote over the weekend. He was courteous enough to message me when being held up due to an emergency. Very thorough and knowledgeable.', name: 'Aftab Aslam', date: 'Aug 2020' },
  { text: 'Steve provided me a very competitive quote for a small electrical job. Within an hour of posting the job he came back to me with a price and was able to attend within the next working day. He did an excellent job and cleared up at the end.', name: 'Ben', date: 'May 2020' },
  // Checkatrade: eight recent, positive reviews with substance, copied word for word from the public profile (Dec 2026). Reviews also on Google, and very short ones, are left out.
  { src: 'checkatrade', text: 'Very professional and efficient. Finished the job early and cleared everything up. Friendly interactions. Will use again.', name: 'Customer', date: 'Sep 2026' },
  { src: 'checkatrade', text: 'Very good service and communication from Steve in providing an EICR for a rental property. Looking forward to working with you again.', name: 'Doram G', date: 'Feb 2026' },
  { src: 'checkatrade', text: 'We were so grateful to Steven for coming into our nursery at such short notice to fix our smoke alarms. He was incredibly professional, efficient, and reassuring exactly what you want when it comes to safety in an early years setting. What really stood out was how kind and engaging he was with the children. It was “occupations” week at the nursery, and Steven took the time to explain what electricians do, showing the children his tools and talking about how he keeps buildings safe. The children were fascinated, and it was such a lovely real-life learning opportunity for them.', name: 'Customer', date: 'Feb 2026' },
  { src: 'checkatrade', text: 'Came the next day, very impressed with the work. Very tidy and polite and super quick! Good pricing would happily book them again for future work', name: 'Lily R', date: 'Jan 2026' },
  { src: 'checkatrade', text: 'We were really pleased with Steve’s service. He managed to fit us in on the same day, charged a very reasonable price, and he and his colleague were professional, helpful and friendly. Great service all round — highly recommended.', name: 'Customer', date: 'Dec 2025' },
  { src: 'checkatrade', text: 'I have used Denham Electrical Contactors a few times now and I can honestly say that they are very good at what they do. They are very professional, friendly, with very good communication and reasonably priced. I would recommend them to anybody.', name: 'Customer', date: 'Dec 2025' },
  { src: 'checkatrade', text: 'Amazing company. They came to do the work on the same day that I’d posted the job and were friendly, efficient and helpful. Definitely will use Denham Electrical Contractors again when we need work done! Thank you!', name: 'Brenna', date: 'Dec 2025' },
  { src: 'checkatrade', text: 'Immediate response to call and booked in for following morning. Pricing and planned action very clear. Polite, knowledgeable and effectively resolved issue. Would use again.', name: 'Customer', date: 'Dec 2025' },
] as { text: string; name: string; date: string; src?: string }[]).sort((a, b) => reviewKey(b.date) - reviewKey(a.date));

// Gallery mosaic. Best photos first: the first block of 8 shows, the rest sit behind "Show more photos".
export const GALLERY = [
  { src: 'photo-3.webp', alt: 'Bollard lighting along a paved driveway at dusk', tags: 'lighting' },
  { src: 'photo-5.webp', alt: 'Wall-mounted electric vehicle charger on a brick wall', tags: 'ev' },
  { src: 'photo-16.webp', alt: 'Festoon lighting and blue edge lighting down a long garden at night', tags: 'lighting' },
  { src: 'photo-15.webp', alt: 'Bright LED panel lighting in a school classroom', tags: 'schools' },
  { src: 'photo-10.webp', alt: 'Driveway and garage lit with bollards and wall lights', tags: 'lighting' },
  { src: 'photo-13.webp', alt: 'Electric vehicle charger with its cover removed during installation', tags: 'ev' },
  { src: 'photo-1.webp', alt: 'Black wiring and red isolators fitted to a school plant room wall', tags: 'schools installations' },
  { src: 'photo-11.webp', alt: 'Garden fence lit by bollard lights', tags: 'lighting' },
  { src: 'photo-17.webp', alt: 'Wall light beside a white garage door', tags: 'lighting' },
  { src: 'photo-18.webp', alt: 'Front door and driveway with step lighting', tags: 'lighting' },
  { src: 'photo-14.webp', alt: 'Compact EV charger fitted to a rendered wall', tags: 'ev' },
  { src: 'photo-19.webp', alt: 'Classroom ceiling with new LED panels', tags: 'schools' },
  { src: 'photo-7.webp', alt: 'Copper pipework and conduit run in a school corridor', tags: 'schools installations' },
  { src: 'photo-8.webp', alt: 'Cable containment and isolators fitted on a school wall', tags: 'schools installations' },
  { src: 'photo-20.webp', alt: 'Zappi EV charger on a wall', tags: 'ev' },
  { src: 'photo-21.webp', alt: 'Classroom with new LED lighting', tags: 'schools' },
  { src: 'photo-22.webp', alt: 'Air compressor connected to a new electrical supply', tags: 'installations' },
  { src: 'photo-23.webp', alt: 'Laboratory fume cupboards with new lighting and wiring', tags: 'schools installations' },
  { src: 'photo-2.webp', alt: 'Electrician up a ladder working on lighting in a room', tags: 'installations' },
  { src: 'photo-6.webp', alt: 'Electrician tool belt with pliers and cable', tags: 'installations' },
];

export const HOURS_SHORT = BIZ.hoursShort;


// Current favourite variants (the opening position for a new site; the review switchers still let you explore).
export const DEFAULTS: Record<string, string> = {
  hdr: 'd', hero: 'd', trust: 'f', svc: 'h', rev: 'a', proj: 'a', why: 'a', how: 'c', areas: 'd', quote: 'a', footer: 'a', faq: 'a',
  abstory: 'a', abfigs: 'a', abvalues: 'a', abcontent: 'b', abcreds: 'a', abquote: 'a', abareas: 'a', abfaq: 'a',
  dirsvc: 'b', pghero: 'c', wkgal: 'a',
  svintro: 'a', svintro2: 'a', svphotos: 'a', svrev: 'a', svfaq: 'a', svother: 'f',
  font: 'm', corners: 'a', mood: 'a', hicon: 'b', btn: 'a', ddm: 'a',
  ctdetails: 'a', ctmap: 'a', ctfaq: 'a',
};
// Global style options (the design-mode panel at the bottom left). Letters run a, b, c... with no gaps; 'a' is the standard.
export const FONTS: Record<string, { label: string; head: string; body: string; google: string }> = {
  // Well-known pairings, shown as numbers in the design panel. Names for reference: 1 Archivo + Inter, 2 Plus Jakarta Sans, 3 Outfit + Inter, 4 Manrope, 5 DM Sans,
  // 6 Sora + Inter, 7 Poppins + Inter, 8 Montserrat + Source Sans 3, 9 Lexend + Inter, 10 Barlow Condensed + Barlow, 11 Figtree, 12 Work Sans + Inter.
  a: { label: '1', head: 'Archivo,system-ui,sans-serif', body: 'Inter,system-ui,sans-serif', google: 'family=Archivo:wght@500;600;700&family=Inter:wght@400;500;600' },
  b: { label: '2', head: "'Plus Jakarta Sans',system-ui,sans-serif", body: "'Plus Jakarta Sans',system-ui,sans-serif", google: 'family=Plus+Jakarta+Sans:wght@400;500;600;700' },
  c: { label: '3', head: 'Outfit,system-ui,sans-serif', body: 'Inter,system-ui,sans-serif', google: 'family=Outfit:wght@500;600;700&family=Inter:wght@400;500;600' },
  d: { label: '4', head: 'Manrope,system-ui,sans-serif', body: 'Manrope,system-ui,sans-serif', google: 'family=Manrope:wght@400;500;600;700;800' },
  e: { label: '5', head: "'DM Sans',system-ui,sans-serif", body: "'DM Sans',system-ui,sans-serif", google: 'family=DM+Sans:wght@400;500;600;700' },
  f: { label: '6', head: 'Sora,system-ui,sans-serif', body: 'Inter,system-ui,sans-serif', google: 'family=Sora:wght@500;600;700&family=Inter:wght@400;500;600' },
  g: { label: '7', head: 'Poppins,system-ui,sans-serif', body: 'Inter,system-ui,sans-serif', google: 'family=Poppins:wght@500;600;700&family=Inter:wght@400;500;600' },
  h: { label: '8', head: 'Montserrat,system-ui,sans-serif', body: "'Source Sans 3',system-ui,sans-serif", google: 'family=Montserrat:wght@600;700&family=Source+Sans+3:wght@400;500;600' },
  i: { label: '9', head: 'Lexend,system-ui,sans-serif', body: 'Inter,system-ui,sans-serif', google: 'family=Lexend:wght@500;600;700&family=Inter:wght@400;500;600' },
  j: { label: '10', head: "'Barlow Condensed',system-ui,sans-serif", body: 'Barlow,system-ui,sans-serif', google: 'family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600' },
  k: { label: '11', head: 'Figtree,system-ui,sans-serif', body: 'Figtree,system-ui,sans-serif', google: 'family=Figtree:wght@400;500;600;700' },
  m: { label: '13', head: 'Poppins,system-ui,sans-serif', body: "'Open Sans',system-ui,sans-serif", google: 'family=Poppins:wght@500;600;700&family=Open+Sans:wght@400;500;600;700' },
  l: { label: '12', head: "'Work Sans',system-ui,sans-serif", body: 'Inter,system-ui,sans-serif', google: 'family=Work+Sans:wght@500;600;700&family=Inter:wght@400;500;600' },
};
export const STYLE_OPTS: Record<string, [string, string][]> = {
  btn: [['a', 'Standard'], ['b', 'Large']], // button size
  corners: [['a', 'Soft'], ['b', 'Crisp'], ['c', 'Round']],
  mood: [['a', 'Standard'], ['b', 'Ink'], ['c', 'Rich']],
  ddm: [['a', 'Menu: two columns'], ['b', 'Menu: services + base links'], ['c', 'Menu: base tabs']],
  hicon: [['a', 'Soft circle'], ['b', 'Plain'], ['c', 'Outline'], ['d', 'Solid'], ['e', 'Soft square']], // header phone and WhatsApp icons
};
export const FLIPS: Record<string, boolean> = {}; // groups whose columns start swapped
// Sections right after a page hero never repeat its buttons: hidden automatically when the default page hero (pghero c, d, e or f) has buttons.
const HERO_HAS_BTN = ['c', 'd', 'e', 'f'].includes(DEFAULTS.pghero ?? 'a');
export const NOBTN: Record<string, boolean> = { abstory: HERO_HAS_BTN, svintro: HERO_HAS_BTN };
export const vh = (g: string, v: string) => (DEFAULTS[g] ?? 'a') !== v; // is this variant hidden by default?
export const vgClass = (g: string, extra = '') => ['vgroup', extra, FLIPS[g] ? 'flip' : '', NOBTN[g] ? 'nobtn' : ''].filter(Boolean).join(' ');

// ---- About / Contact content. TODO items need real information from the client.
export const VALUES: [string, string][] = [
  ['Safety first', 'High-quality workmanship with a focus on safety on every job.'],
  ['Clear pricing', 'No hidden costs, and a firm quote once we have seen the job.'],
  ['Always reachable', 'Emergency call-outs are answered 24/7 on 07984 663712.'],
  ['Homes, businesses and schools', 'The same careful approach for a kitchen, a shop or a classroom.'],
  ['Two local bases', 'Halstead and Hornchurch, so we are close to the job.'],
  ['Tidy work', 'We leave the site clean and explain what we have done.'],
];
// Only things that are normally public and safe to show. Badges reused from the live site (confirmed by Lewis 2026-11-30); TODO: confirm numbers.
export const CREDENTIALS = [
  { label: 'Registered company', value: `${BIZ.name}, Company No. ${BIZ.company_no}`, todo: false },
  { label: 'NICEIC Approved Contractor and Domestic Installer', value: 'Shown on the existing DEC website.', todo: false },
  { label: 'City & Guilds, IET and Electrical Safety Register', value: 'Qualifications and registers shown on the existing DEC website.', todo: false },
  { label: 'DBS checked', value: 'Shown on the existing DEC website.', todo: false },
  { label: 'Fully licensed and insured', value: 'As stated on the existing DEC website.', todo: false },
];
// Opening hours per weekday (0 = Sunday), 24h; null = closed. 8am to 5pm, 7 days (confirmed by Lewis 2026-12-02). Emergency call-outs are 24/7 per the live site.
export const OPEN: Record<number, [number, number] | null> = { 0: [8, 17], 1: [8, 17], 2: [8, 17], 3: [8, 17], 4: [8, 17], 5: [8, 17], 6: [8, 17] };
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const hh = (n: number) => String(n).padStart(2, '0') + ':00';
export const HOURS: [string, string][] = [1, 2, 3, 4, 5, 6, 0].map((i) => [DAY[i], OPEN[i] ? `${hh(OPEN[i]![0])} – ${hh(OPEN[i]![1])}` : 'Closed'] as [string, string]);

// ---------------------------------------------------------------------------------------------
// COPY: every piece of client-facing text and the image used in each slot.
// ---------------------------------------------------------------------------------------------
export const COPY = {
  hero: {
    h1: 'Reliable electricians across Essex & Greater London',
    p: 'Installations, repairs, EV chargers, lighting and 24/7 emergency call-outs for homes, businesses and schools across Essex and Greater London.',
    image: 'hero.webp',
    pos: 'center 55%',
  },
  trust: {
    intro: {
      title: 'Professional and Experienced',
      cta: 'Get a free quote', more: 'View services',
      paras: [
        'At Denham Electrical Contractors Ltd, we pride ourselves on delivering top-quality electrical services to homes and businesses from our bases in Halstead and Hornchurch, across Essex and Greater London. With years of experience in the industry, we specialise in installations, repairs and maintenance tailored to your needs.',
        'Whether it’s a small residential project or a large commercial job, our team is committed to safety, precision and customer satisfaction every step of the way.',
      ],
    },
    band: { reviews: '180+ Reviews', reviewsBtn: 'See Reviews', emergency: '24/7 Emergency Call Out' },
    items: [['180+', 'reviews'], ['24/7', 'emergency call-outs'], ['Two bases', 'Halstead and Hornchurch'], ['Licensed', 'and insured']] as [string, string][],
    stat: [['180+', 'reviews'], ['24/7', 'emergency cover'], ['2', 'local bases'], ['Fully', 'licensed and insured']] as [string, string][],
  },
  projects: { title: 'Featured jobs', more: 'View the gallery' },
  services: {
    seoTitle: 'Electrician Services in Essex & Greater London | DEC Electrical',
    seoDesc: 'Installations, repairs, lighting, fuse box upgrades, inspections, EV chargers and 24/7 emergency call-outs in Essex and Greater London. Call 07984 663712.',
    heroTitle: 'Our services',
    heroSub: 'Skilled electricians for homes, businesses and schools, from our bases in Halstead and Hornchurch.',
    heroImage: 'hero.webp',
    dirTitle: 'Electrical services',
    hubBlurb: 'Start here for our local electricians in Halstead & Braintree and in Hornchurch & Havering.',
    dirBlurb: 'Skilled electricians for homes, businesses and schools. Pick a service and your area to see the details for your town.',
    dirImage: 'photo-1.webp',
    title: 'What we do',
    sub: 'Pick the service closest to your job and choose your nearest base, or call and we will talk it through.',
    layout: [['electrical-installations', true], ['electrical-repairs', false], ['lighting-installation', false], ['fuse-box-upgrades', false], ['ev-charger-installation', false]] as [string, boolean][],
    also: ['electrical-inspections', 'emergency-electrician'],
  },
  why: {
    statement: ['Denham Electrical Contractors: ', 'safe, tidy electrical work for homes, businesses and schools.'],
    items: [
      ['Fully licensed and insured', 'Our electricians are licensed and insured on every job.'],
      ['Quality workmanship', 'Careful work with a focus on safety.'],
      ['Transparent pricing', 'No hidden costs: a clear, firm quote before any work starts.'],
      ['Responsive and reliable', 'Service you can count on, with 24/7 emergency cover.'],
    ] as [string, string][],
    image: 'cutout.webp',
    alt: 'DEC electrician at work',
    stat: ['180+', 'reviews'],
  },
  how: {
    title: 'How it works',
    sub: 'From first call to finished job, in four simple steps.',
    steps: [
      ['Tell us the job', 'Call, message or send the details through the form, with photos if you have them.'],
      ['Get a free quote', 'We confirm what is involved and give you a clear price before any work starts.'],
      ['We do the work', 'A fully licensed and insured electrician carries out the job with a focus on safety.'],
      ['Job done', 'We finish the work, leave the site tidy and check you are happy.'],
    ] as [string, string][],
    image: 'photo-1.webp',
    alt: 'Electrical containment and isolators fitted in a plant room',
  },
  areas: {
    title: 'Areas we cover',
    callLine: 'Not sure we cover you? Call 07984 663712 and we will tell you.',
    intro: 'We work from [Halstead and Braintree](/electricians-halstead/) in Essex and from [Hornchurch and Havering](/electricians-hornchurch/) in Greater London.',
    image: 'photo-2.webp',
  },
  quote: {
    title: 'Tell us about your job',
    lead: 'Send the details and we will come back to you with a price.',
    placeholder: 'Tell us what it is, roughly how big, and where',
    formTitle: CTA,
    privBefore: 'We use your details only to reply to your enquiry. See our ',
    label: 'What do you need doing?',
    image: 'hero.webp',
  },
  home: {
    seoTitle: 'Electricians in Essex & Greater London | Halstead & Hornchurch | DEC',
    seoDesc: 'Electricians in Halstead, Braintree and Hornchurch: installations, repairs, EV chargers, lighting and 24/7 emergency call-outs. Call 07984 663712.',
    faqTitle: 'Questions and answers',
    faqs: [
      ['Who is Denham Electrical Contractors?', 'Denham Electrical Contractors Ltd, known as DEC, is an electrical contractor with bases in Halstead and Hornchurch. We work for homeowners, businesses and schools.'],
      ['Which areas do you cover?', 'From Halstead and Braintree we cover Witham, Sudbury, Clare, Chelmsford and the towns around them. From Hornchurch we cover Romford, Upminster, Elm Park, Rainham and nearby.'],
      ['Do you take small jobs?', 'Yes. We take everything from a quick repair to a full installation.'],
      ['How do I get a quote?', 'Call 07984 663712, email steve@decltd.org or use the form on this page.'],
      ['Do you do emergency call-outs?', 'Yes, 24/7. An emergency call-out is £100 plus labour and materials.'],
      ['What can you do?', 'Installations and rewires, repairs and fault finding, lighting, fuse box upgrades, safety inspections, EV chargers, smart home systems and school electrical work.'],
      ['Are you insured?', 'Yes. Our electricians are fully licensed and insured.'],
    ] as [string, string][],
  },
  about: {
    seoTitle: 'About DEC | Electricians in Halstead & Hornchurch',
    seoDesc: 'About Denham Electrical Contractors Ltd: electricians based in Halstead and Hornchurch.',
    heroTitle: 'Denham Electrical Contractors Ltd',
    heroSub: 'Electrical contractors for homes, businesses and schools across Essex and Greater London, from our bases in Halstead and Hornchurch.',
    heroImage: 'photo-3.webp',
    storyTitle: 'Meet DEC',
    paras: [
      'Denham Electrical Contractors Ltd (DEC) delivers electrical services to homes and businesses from two bases: Halstead and Braintree in Essex and Hornchurch in Greater London.',
      'Whether it is a small residential job or a large commercial one, the team is committed to safety, precision and customer satisfaction.',
      'We also look after schools, with installation, reactive and planned maintenance and safety compliance works.',
    ],
    valuesImage: 'photo-3.webp', valuesImageAlt: 'Garden lighting installed by DEC',
    storyImageA: 'photo-4.webp', storyImageAAlt: 'Electrical isolators fitted by DEC',
    storyImageB: 'cutout.webp', storyImageBAlt: 'DEC electrician at work',
    chip: ['180+', 'reviews'],
    figures: [['180+', 'reviews'], ['24/7', 'emergency call-outs'], ['2', 'local bases'], ['Fully', 'licensed and insured']] as [string, string][],
    valuesA: ['How we work', 'The same careful approach on every job, big or small.'],
    valuesB: 'What you can expect from us',
    valuesC: ['Why customers choose us', 'Safe work, clear pricing and a team you can reach.'],
    contentTitle: 'Electricians for homes, businesses and schools',
    content: [
      'We install, repair and maintain electrics for homes, businesses and schools: rewires, new circuits, lighting, fuse box upgrades, EV chargers, smart home systems and safety inspections. We also look after schools, from installation to reactive and planned maintenance and safety compliance works.',
      'Our electricians are fully licensed and insured, and we are DBS checked. Our work comes with a focus on safety and quality, and our customers have left us over 180 reviews. Pricing is transparent, with no hidden costs. Final costs depend on the project, so we give you a tailored quote.',
      'We work from [Halstead and Braintree](/electricians-halstead/) in Essex and from [Hornchurch and Havering](/electricians-hornchurch/) in Greater London. Call 07984 663712 any time for emergencies, or send us the details for a free quote.',
    ],
    contentImage: 'photo-2.webp', contentImageAlt: 'DEC electrician working on lighting from a ladder',
    contentList: 'What we cover',
    contentHeads: ['Services', 'How we work', 'Where we work'],
    credTitle: 'Registered and insured',
    credIntro: 'Customers can check who they are hiring. These are the registrations and checks shown on our existing site.',
    areasTitle: 'Where we work',
    faqTitle: 'Questions and answers',
    faqs: [
      ['Who is DEC?', 'Denham Electrical Contractors Ltd, an electrical contractor with bases in Halstead and Hornchurch.'],
      ['What kind of jobs do you take on?', 'Everything from repairs and lighting to rewires, EV chargers, smart home systems and school electrical work.'],
      ['Which areas do you cover?', 'Essex and Greater London, from our Halstead and Hornchurch bases.'],
      ['Are you licensed and insured?', 'Yes. Our electricians are fully licensed and insured.'],
      ['Do you offer free quotes?', 'Yes. Send us the details or call, and we will come back with a tailored quote.'],
      ['Do you work in schools?', 'Yes. We do installation, reactive and planned maintenance and safety compliance works for schools.'],
      ['Do you do emergency call-outs?', 'Yes, 24/7 on 07984 663712. An emergency call-out is £100 plus labour and materials.'],
    ] as [string, string][],
  },
  contact: {
    seoTitle: 'Contact DEC | Electricians in Halstead & Hornchurch',
    seoDesc: 'Call 07984 663712 or 07940 156403, or email steve@decltd.org for a quote. Bases in Halstead and Hornchurch. 24/7 emergency call-outs.',
    heroTitle: 'Get in touch',
    heroSub: 'We are here to help with all your electrical needs. Call, message or send us the details below.',
    heroImage: 'photo-5.webp',
    serving: 'Serving Halstead, Braintree, Hornchurch and the towns around them.',
    photosHelp: 'Send photos of the job for a faster, more accurate price.',
    emailHelp: 'Tell us what you need and where.',
    emailHelpShort: 'Tell us what you need.',
    hoursBMain: '8am to 5pm, 7 days',
    hoursBNote: 'Emergency call-outs are answered 24/7.',
    photosHelpShort: 'Photos help us price faster.',
    mapNote: 'Two bases: Halstead and Hornchurch, covering the towns around them.',
    mapNoteLong: 'Based in Halstead and Braintree (Essex) and Hornchurch (Greater London), covering the towns around both.',
    faqTitle: 'Questions and answers',
    faqs: [
      ['How do I get a quote?', 'Call 07984 663712 or 07940 156403, email steve@decltd.org or use the form on this page.'],
      ['Can I send photos?', 'Yes. Photos help us price faster and more accurately.'],
      ['Who do I call out of hours?', 'Our emergency number is 07984 663712, answered 24/7.'],
      ['Which areas do you cover?', 'Halstead, Braintree, Sudbury and Chelmsford from our Essex base, and Hornchurch, Romford and Upminster from our London base.'],
      ['Can I message you on WhatsApp?', 'Yes. Message us on WhatsApp on 07940 156403 with the job details and a photo or two.'],
      ['Do you take small jobs?', 'Yes. We take everything from a quick repair to a full installation, for homes, businesses and schools.'],
    ] as [string, string][],
  },
  work: {
    seoTitle: 'Our Work | Electrical Work by DEC',
    seoDesc: 'Photos of electrical work by Denham Electrical Contractors: garden lighting, EV chargers and school installations.',
    heroTitle: 'See our work',
    heroSub: 'A selection of the electrical work we have carried out, from garden and driveway lighting to EV chargers and school installations.',
    heroImage: 'photo-3.webp',
    moreLabel: 'Load more',
    filters: [['lighting', 'Lighting'], ['ev', 'EV chargers'], ['schools', 'Schools'], ['installations', 'Installations']] as [string, string][],
  },
  hub: {
    title: 'Electricians in {area}',
    seoTitle: 'Electricians in {area} | DEC Electrical',
    seoDesc: 'Local electricians in {area}: installations, repairs, lighting, fuse boxes, inspections, EV chargers and 24/7 emergency call-outs. Call 07984 663712.',
    sub: 'Homes, businesses and schools in {area} and the towns around it.',
    servicesTitle: 'Electrical services in {area}',
    servicesLead: 'Choose a service to see what we do and what it costs in {area}.',
    mapTitle: 'Find us in {area}',
    other: 'Also covering',
  },
  service: {
    seoSuffix: 'in Halstead & Hornchurch | DEC',
    heroImageAlt: '',
    photosTitle: 'Our work',
    otherTitle: 'Other services we offer',
    photosNote: 'A few jobs from our own cameras.',
    steps: [['Tell us the job', 'Call, message or email the details.'], ['Quote', 'We confirm and give you a price.'], ['The work', 'We do the job and leave it tidy.'], ['Finished', 'We check you are happy.']] as [string, string][],
  },
};
