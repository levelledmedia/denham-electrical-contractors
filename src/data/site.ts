// =====================================================================================================================
// ALL CLIENT CONTENT LIVES HERE. Components only read from this file.
// Replace every placeholder in [square brackets] with real, client-confirmed facts. Never invent facts: if something is
// not known yet, keep it flagged (TODO) and list it in the final report.
// =====================================================================================================================
export const YEAR = new Date().getFullYear();
export const LOGO_WIDE = false; // true for a wide/landscape logo: shows it as supplied (no circle) and uses logo-light.png on the dark footer
export const LOGO_FOOT = LOGO_WIDE ? '/images/logo-light.png' : '/images/logo.png';
// GoHighLevel form ID for the quote form (embed id from the duplicated form in the L sub-account). Empty = plain placeholder form.
export const FORM_ID = '';
// Height of the form once drawn (px). The placeholder reserves this much room so nothing jumps when the form arrives. Read it from the live page after changing the form's fields (the frame is this plus 10).
export const FORM_H = 388;
// Subtle scroll-reveal on page content (one gentle fade-and-rise, nothing else). Set false to switch all motion off.
export const ANIMATE = true;
export const SHOW_ADDRESS = true; // standard: shown (trust signal). Set false only if the owner asks to hide it
declare const process: { env: Record<string, string | undefined> };
// Design mode (dev / build:design) shows the switchers; the final build (`npm run build`, WEBGEN_FINAL=1) hides them and scripts/finalize.mjs prunes unchosen variants.
export const SHOW_SWITCHERS = process.env.WEBGEN_FINAL !== '1';

// Google Business Profile rating and review count, read from the live listing (recheck on every review refresh and before launch). Use these in any text that quotes them.
// Label for every button that jumps to the quote/call-back form (one place, so buttons and form title always agree). Emergency trades: 'Request a call back'. Quote-after-visit trades: 'Get a free quote'.
export const CTA = 'Get a quote'; // short and one line (it sits in a narrow hero column): 'Request callback' for emergency trades
// Service page addresses: /<slug>/ (no /services/ folder). URL_TOWN is the town to add to every service slug when the town is NOT in the domain name
// (URL_TOWN = 'dorset' gives /driveways-dorset/). Leave it '' when the domain already has the town (dorsetdrivewaycompany.co.uk gives /driveways/).
export const URL_TOWN = '';
export const svcPath = (s: string | { slug: string }) => `/${typeof s === 'string' ? s : s.slug}${URL_TOWN ? '-' + URL_TOWN : ''}/`;
// Turns [text](/path/) in copy into links (everything else is escaped). One or two per paragraph, natural anchors, never the same exact-match phrase repeatedly.
export const rich = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, a, h) => `<a href="${h.replace(/^\/services\/([^/]+)\/$/, (_x, k) => svcPath(k))}">${a}</a>`);
export const GOOGLE = { rating: '', count: 0 };

export const BIZ = {
  name: 'Business Name Ltd',
  abbr: '', // what customers call the business if it goes by initials (the logo may show them); leave empty if none
  short: 'Business Name',
  logoAlt: 'Business Name',
  registeredIn: 'England',
  company_no: '00000000', // public on Companies House
  phone: '01234 567890',
  phone_tel: '+441234567890',
  mobile: '07123 456789',
  mobile_tel: '+447123456789',
  whatsapp: 'https://wa.me/447123456789', // remove WhatsApp prompts if the client does not use it
  email: 'info@example.com',
  facebook: '',
  instagram: 'https://instagram.com/example',
  feedback: 'https://example.com/leave-a-review', // where "Leave a review" points (Google review link is ideal)
  // TODO: replace with the client's Google Business Profile map embed or exact address once confirmed.
  map_query: 'Your Town, UK',
  // Google Business Profile id for the exact listing (decimal): take the hex after the colon in the listing link's ftid=0x...:0x<HEX> and convert it, or use the cid from the listing's Share link. Empty = a map of map_query instead.
  map_ftid: '', // feature id from the listing link (ftid=...): the zoomed-out embed pins to it
  map_cid: '',
  // TODO: real address. Shown in the footer and contact page only.
  address: '1 Example Street, Your Town, AB1 2CD',
  about: '[Short name or initials] is a [town]-based [trade] company covering [areas], [one more fact]. (Footer line: starts with the name, then "is a".)',
  hoursShort: 'Mon–Fri 8am–5pm · Sat 9am–1pm', // shown after the word "Open" in the top bar, so do not start it with "Open"
  hoursLines: ['Mon–Fri 08:00–17:00', 'Sat 09:00–13:00'],
  hoursRows: [['Monday to Friday', '08:00 – 17:00'], ['Saturday', '09:00 – 13:00']] as [string, string][],
  areas: ['Area One', 'Area Two', 'Area Three', 'Area Four', 'Area Five'],
};

// Map: Google's own "share > embed" form. It stays pinned to the business listing (BIZ.map_ftid) but is zoomed out to show the area they serve, no further.
// MAP_VIEW_M is the width of the view in metres (zoom is roughly 28 minus log2 of it: 300000 is about zoom 9.7). MAP_CENTRE (lat, lng) sits the middle of the service area so the pin stays in view.
export const MAP_VIEW_M = 300000;
export const MAP_CENTRE: [number, number] = [51.62, 0.3];
export const mapSrc = BIZ.map_ftid
  ? `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d${MAP_VIEW_M}!2d${MAP_CENTRE[1]}!3d${MAP_CENTRE[0]}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s${BIZ.map_ftid}!2s${encodeURIComponent(BIZ.name)}!5e0!3m2!1sen!2suk!4v1730000000000!5m2!1sen!2suk`
  : `https://www.google.com/maps?q=${encodeURIComponent(BIZ.map_query).replace(/%20/g, '+')}&output=embed`;

export type Service = {
  slug: string; name: string; img: string; short: string; intro: string;
  includes: string[]; body?: string[]; photos: string[]; faq: [string, string][];
  introTitle?: string; // heading above the intro text: adds information, never repeats the page title
  related?: string[]; // slugs of the 2-3 most closely related services (shown as 'other services' and used for contextual links)
  h1: string; seoTitle: string; metaDesc: string; h2b: string; more: string[]; // page heading = service + base town; search title; meta description; second text section
};

const svc = (n: number, img: string, photos: string[]): Service => ({
  slug: `service-${['one', 'two', 'three', 'four', 'five', 'six', 'seven'][n - 1]}`,
  name: `Service ${['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'][n - 1]}`,
  img,
  short: '[One sentence on what this service is and who it is for.]',
  introTitle: '[A heading that adds information, not the service name again]',
  intro: '[Two or three sentences introducing the service: what the client does, for whom, where, and what makes it easy.]',
  includes: ['[What is included 1]', '[What is included 2]', '[What is included 3]', '[What is included 4]', '[What is included 5]'],
  photos,
  h1: '[Service] in [Base town]',
  seoTitle: '[Service] [Base town] | [Short business name]', // 65 characters at most; broad service phrase first, then the town
  metaDesc: '[Service] in [Base town], [County] and [Area]: [what is covered in a few words]. Call 01234 567890.',
  h2b: '[Second section heading: a related angle, e.g. "Choosing the right ...", with a secondary phrase]',
  more: ['[Second text section, paragraph 1: useful detail, the main phrase once and a secondary phrase naturally.]', '[Paragraph 2: where you work (base town, county), who for, how to get in touch.]'],
  faq: [1, 2, 3, 4, 5, 6].map(() => ['[A real question customers ask about this service?]', '[A factual answer.]'] as [string, string]), // five or six per service
});
// Main services first (the first five appear as photo tiles on the home page), the rest under "We also do".
export const SERVICES: Service[] = [
  svc(1, 'photo-1.jpg', ['photo-1.jpg', 'photo-2.jpg', 'photo-3.jpg']),
  svc(2, 'photo-2.jpg', ['photo-2.jpg', 'photo-3.jpg', 'photo-4.jpg']),
  svc(3, 'photo-3.jpg', ['photo-3.jpg', 'photo-4.jpg', 'photo-5.jpg']),
  svc(4, 'photo-4.jpg', ['photo-4.jpg', 'photo-5.jpg']),
  svc(5, 'photo-5.jpg', ['photo-5.jpg', 'photo-1.jpg']),
  svc(6, 'photo-6.jpg', ['photo-6.jpg', 'photo-1.jpg']),
  svc(7, 'photo-1.jpg', []),
];

// Featured work. Single photos (before/after pairs only if the client asks). `tags` feed the filters on the Our Work page.
export const PROJECTS = [
  { title: 'Project One', tags: 'type-a', single: 'photo-1.jpg', note: '[One line: what was done and where.]' },
  { title: 'Project Two', tags: 'type-a', single: 'photo-2.jpg', note: '[One line.]' },
  { title: 'Project Three', tags: 'type-b', single: 'photo-3.jpg', note: '[One line.]' },
  { title: 'Project Four', tags: 'type-b', single: 'photo-4.jpg', note: '[One line.]' },
  { title: 'Project Five', tags: 'type-a', single: 'photo-5.jpg', note: '[One line.]' },
];

// TODO: replace with real customer reviews (name, town, text). Placeholders are flagged on the page.
// Each review shows the Google icon and `date` as 'Mon YYYY' (e.g. 'Oct 2026'), never repeated 'Google review' text. Always sorted newest first.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const reviewKey = (d: string) => { const [m, y] = d.split(' '); return Number(y) * 12 + MONTHS.indexOf(m); };
export const REVIEWS = Array.from({ length: 6 }, () => ({
  text: 'TODO: paste a real customer review here, two or three sentences about the job, the team and the result.',
  name: 'Customer name', date: 'Oct 2026', todo: true,
})).sort((a, b) => reviewKey(b.date) - reviewKey(a.date));

// Our Work mosaic photos: images only (alt text is for accessibility/SEO, nothing is printed on the page). `tags` (space separated)
// drive the filters. Best photos first: the first block of 8 shows, the rest sit behind "Show more photos".
export const GALLERY = [
  { src: 'photo-1.jpg', alt: '[Describe the photo]', tags: 'type-a' },
  { src: 'photo-7.jpg', alt: '[Describe the photo]', tags: 'type-b' },
  { src: 'photo-2.jpg', alt: '[Describe the photo]', tags: 'type-a' },
  { src: 'photo-8.jpg', alt: '[Describe the photo]', tags: 'type-b' },
  { src: 'photo-3.jpg', alt: '[Describe the photo]', tags: 'type-a' },
  { src: 'photo-9.jpg', alt: '[Describe the photo]', tags: 'type-b' },
  { src: 'photo-4.jpg', alt: '[Describe the photo]', tags: 'type-a' },
  { src: 'photo-5.jpg', alt: '[Describe the photo]', tags: 'type-b' },
  { src: 'photo-6.jpg', alt: '[Describe the photo]', tags: 'type-a' },
  { src: 'photo-7.jpg', alt: '[Describe the photo]', tags: 'type-b' },
];

export const HOURS_SHORT = BIZ.hoursShort;

// Current favourite variants (the opening position for a new site; the review switchers still let you explore).
export const DEFAULTS: Record<string, string> = {
  hdr: 'b', hero: 'a', trust: 'a', svc: 'f', rev: 'a', proj: 'a', why: 'a', how: 'c', areas: 'd', quote: 'a', footer: 'a', faq: 'a',
  abstory: 'a', abfigs: 'a', abvalues: 'a', abcontent: 'a', abcreds: 'a', abquote: 'a', abareas: 'a', abfaq: 'a',
  dirsvc: 'a', pghero: 'a', wkgal: 'a',
  svintro: 'a', svintro2: 'a', svphotos: 'a', svrev: 'a', svfaq: 'a', svother: 'a',
  font: 'a', corners: 'a', mood: 'a', hicon: 'a', btn: 'a',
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
  l: { label: '12', head: "'Work Sans',system-ui,sans-serif", body: 'Inter,system-ui,sans-serif', google: 'family=Work+Sans:wght@500;600;700&family=Inter:wght@400;500;600' },
};
export const STYLE_OPTS: Record<string, [string, string][]> = {
  btn: [['a', 'Standard'], ['b', 'Large']], // button size
  corners: [['a', 'Soft'], ['b', 'Crisp'], ['c', 'Round']],
  mood: [['a', 'Standard'], ['b', 'Ink'], ['c', 'Rich']],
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
  ['[Value one]', '[One short line, a fact the client can stand behind.]'],
  ['[Value two]', '[One short line.]'],
  ['[Value three]', '[One short line.]'],
  ['[Value four]', '[One short line.]'],
  ['[Value five]', '[One short line.]'],
  ['[Value six]', '[One short line.]'],
];
// Only things that are normally public and safe to show: company number (Companies House), relevant public-register
// registrations for the trade, and a plain "fully insured" statement. Never policy numbers, certificates or personal data.
export const CREDENTIALS = [
  { label: 'Registered company', value: `${BIZ.name}, Company No. ${BIZ.company_no}`, todo: false },
  { label: '[Trade registration, e.g. waste carrier / Gas Safe / NICEIC]', value: 'Registration number to be added (check it is on a public register).', todo: true }, // TODO
  { label: 'Fully insured', value: 'Confirm with the client before publishing.', todo: true }, // TODO
];
// Opening hours per weekday (0 = Sunday), 24h; null = closed. Drives the day strip and the "open now" label.
export const OPEN: Record<number, [number, number] | null> = { 0: null, 1: [8, 17], 2: [8, 17], 3: [8, 17], 4: [8, 17], 5: [8, 17], 6: [9, 13] };
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const hh = (n: number) => String(n).padStart(2, '0') + ':00';
export const HOURS: [string, string][] = [1, 2, 3, 4, 5, 6, 0].map((i) => [DAY[i], OPEN[i] ? `${hh(OPEN[i]![0])} – ${hh(OPEN[i]![1])}` : 'Closed'] as [string, string]);

// ---------------------------------------------------------------------------------------------
// COPY: every piece of client-facing text and the image used in each slot.
// Image slots refer to files in /public/images. Replace the placeholder images with real photos (same names or update here).
// "cutout" images are people/objects on a plain white background (they blend into a tinted panel).
// ---------------------------------------------------------------------------------------------
export const COPY = {
  hero: {
    h1: '[Main trade, broad term] in [Base town], serving [County] and [County]',
    p: '[One or two plain sentences: what you do, for whom, and what makes you easy to deal with.]',
    image: 'hero.jpg',
    pos: 'center 30%', // focal point of the hero photo (x y), e.g. '20% 50%' to keep a subject on the left visible on phones
  },
  trust: {
    items: [['[20+ years]', '[in the trade]'], ['[Family run]', '[a small, experienced team]'], ['[7 days a week]', '[opening times]'], ['[Free quotes]', '[no obligation]']] as [string, string][],
    stat: [['[20+]', '[years in the trade]'], ['[Family]', '[run, small team]'], ['[7 days]', '[a week]'], ['[Free]', '[quotes]']] as [string, string][],
  },
  projects: { title: 'Featured projects', more: 'View more' },
  services: {
    seoTitle: '[Trade] Services in [Base town] | Business Name',
    seoDesc: '[One sentence listing the services and the area, plus the phone number.]',
    heroTitle: 'Our services',
    heroSub: '[One sentence on what you do and for whom.]',
    heroImage: 'hero.jpg',
    title: 'What we do',
    sub: '[Pick the service closest to your job, or call and we will talk it through.]',
    layout: [['service-one', true], ['service-two', false], ['service-three', false], ['service-four', false], ['service-five', false]] as [string, boolean][],
    also: ['service-six', 'service-seven'],
  },
  why: {
    statement: ['[Business name]: ', '[what they do and for whom, in one short phrase.]'], // names the business; never an educational line such as "X explained plainly"
    items: [
      ['[Reason one]', '[One concrete sentence.]'],
      ['[Reason two]', '[One concrete sentence.]'],
      ['[Reason three]', '[One concrete sentence.]'],
      ['[Reason four]', '[One concrete sentence.]'],
    ] as [string, string][],
    image: 'cutout.jpg',
    alt: '[Team member at work]',
    stat: ['[20+]', '[years in the trade]'],
  },
  how: {
    title: '[From first call to finished job]',
    sub: '[One reassuring sentence about how simple it is.]',
    steps: [
      ['[Get in touch]', '[What the customer does first.]'],
      ['[Get a quote]', '[What you do next.]'],
      ['[We do the work]', '[What happens on the day.]'],
      ['[Finished and tidy]', '[How the job is left or followed up.]'],
    ] as [string, string][],
    image: 'photo-1.jpg',
    alt: '[Finished job]',
  },
  areas: {
    title: '[Five areas, one phone number]',
    callLine: '[Short line inviting people unsure of cover to ring, in plain words from the owner]',
    intro: '[We work across Area One, Area Two, Area Three, Area Four and Area Five, and the towns around them.]',
    image: 'photo-2.jpg',
  },
  quote: {
    title: '[Tell us about your job]',
    lead: '[Send the details and we will come back to you with a price.]',
    placeholder: '[Tell us what it is, roughly how big, and where]',
    formTitle: CTA,
    privBefore: '[One short line saying what their details are used for, in plain words from the owner. Then: See our ]',
    label: '[What do you need doing?]',
    image: 'hero.jpg',
  },
  home: {
    seoTitle: '[Main trade, broad term] in [Base town] | [County] | Business Name',
    seoDesc: '[One sentence with the trade and the main towns, plus a call to action and the phone number.]',
    faqTitle: 'Questions and answers',
    faqs: [
      ['Who is [Business name]?', '[One or two sentences using the full name and the short or abbreviated name customers use, with a link to the About page: [about us](/about/).]'],
      ['Which areas do you cover?', '[List the areas and say how to check a postcode.]'],
      ['Do you take small jobs?', '[Answer.]'],
      ['How do I get a quote?', '[Call, WhatsApp, email or the form: say which, and that it is free if true.]'],
      ['Can I send photos for a quote?', '[Answer.]'],
      ['What can you do?', '[Summarise the services.]'],
      ['How quickly can you start?', '[Answer with a real timescale or leave out.]'],
      ['Are you insured?', '[Only if the client confirms.]'],
    ] as [string, string][],
  },
  about: {
    seoTitle: 'About Business Name | [Trade] in [Area One]',
    seoDesc: '[One sentence about the business, how long it has traded and where.]',
    heroTitle: 'About [Business name]',
    heroSub: '[One sentence: years, trade, areas.]',
    heroImage: 'photo-3.jpg',
    storyTitle: 'The team behind [Business name]',
    paras: [
      '[Paragraph 1: who the business is, how long, what it does.]',
      '[Paragraph 2: how it works: standards, approach, what clients can expect.]',
      '[Paragraph 3: where it works and how to get in touch.]',
    ],
    valuesImage: 'photo-3.jpg',
    valuesImageAlt: '[Describe the photo: the team or a job in progress.]',
    storyImageA: 'photo-4.jpg',
    storyImageAAlt: '[Describe the photo]',
    storyImageB: 'cutout.jpg',
    storyImageBAlt: '[Team member at work]',
    chip: ['[20+]', '[years in the trade]'],
    figures: [['[20+]', '[years in the trade]'], ['[Family]', '[run, small team]'], ['[7 days]', '[a week]'], ['[Free]', '[quotes]']] as [string, string][],
    valuesA: ['How we work', '[The same approach on every job, big or small.]'],
    valuesB: 'What you can expect from us',
    valuesC: ['Why customers choose us', '[One line.]'],
    contentTitle: '[Keyword-rich heading: trade, services and area]',
    content: [
      '[Long-form paragraph 1 for search: the services, in plain language, naming the types of job.]',
      '[Long-form paragraph 2: standards, materials or methods, what sets the business apart.]',
      '[Long-form paragraph 3: the areas covered, hours, and how to get a quote.]',
    ],
    contentHeads: ['[Services]', '[How we work]', '[Where we work]'],
    credTitle: 'Registered and insured',
    credIntro: '[One sentence on why this matters to the customer.]',
    areasTitle: 'Where we work',
    faqTitle: 'Questions and answers',
    faqs: [
      ['Who is Business Name?', '[Answer.]'],
      ['How long have you been doing this?', '[Answer.]'],
      ['What kind of jobs do you take on?', '[Answer.]'],
      ['Which areas do you cover?', '[Answer.]'],
      ['Is the company registered?', '[Answer, only with confirmed facts.]'],
    ] as [string, string][],
  },
  contact: {
    seoTitle: 'Contact Business Name | Get a Free Quote',
    seoDesc: '[Call, WhatsApp or email for a quote. Hours. Areas served.]',
    heroTitle: 'Get in touch',
    heroSub: 'Call, message or send us the details below. We will come back to you.',
    heroImage: 'photo-5.jpg',
    serving: '[Serving Area One, Area Two and Area Three.]',
    photosHelp: 'Send photos of the job for a faster, more accurate price.',
    emailHelp: 'Tell us what you need and where.',
    emailHelpShort: 'Tell us what you need.',
    hoursBMain: '08:00 – 17:00',
    hoursBNote: 'Mon–Fri. Sat 09:00 – 13:00.',
    photosHelpShort: 'Photos help us price faster.',
    mapNote: '[Covering Area One, Area Two and Area Three and the towns around them.]',
    mapNoteLong: '[Based locally and covering Area One, Area Two and Area Three.]',
    faqTitle: 'Questions and answers',
    faqs: [
      ['How do I get a quote?', '[Answer.]'],
      ['Can I send photos?', 'Yes. Photos on WhatsApp help us price faster and more accurately.'],
      ['What are your opening hours?', '[Hours.]'],
      ['Which areas do you cover?', '[Areas.]'],
      ['Is the quote free?', '[Answer, only if true.]'],
    ] as [string, string][],
  },
  work: {
    seoTitle: 'Our Work | Business Name',
    seoDesc: '[Photos of recent jobs by Business Name across the areas served.]',
    heroTitle: 'Recent work',
    heroSub: 'Real jobs from our own camera roll.',
    heroImage: 'photo-3.jpg',
    moreLabel: 'Show more photos',
    filters: [['type-a', 'Type A'], ['type-b', 'Type B']] as [string, string][],
  },
  service: {
    seoSuffix: 'in [Area One], [Area Two] & [Area Three] | Business Name',
    heroImageAlt: '',
    photosTitle: 'Related photos',
    otherTitle: 'Related services',
    photosNote: '[One short line introducing the photos, in plain words from the owner]',
    steps: [['Tell us the job', 'Call, WhatsApp or email the details.'], ['Quote', 'We confirm and give you a price.'], ['The work', 'We do the job and leave it tidy.'], ['Finished', 'We check you are happy.']] as [string, string][],
  },
};
