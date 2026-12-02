// Builds the XML sitemap tree. Everything comes from the data file and the pages folder, so new pages appear automatically.
// Hierarchy (same as the breadcrumbs): Home > Main pages > Services > each service.
import { PAGES, AREAS, hubPath, svcPath } from '../data/site';

export type Entry = { path: string; priority: number; note: string };
export type Section = { slug: string; title: string; entries: Entry[] };

const TOP: Record<string, string> = { '/': 'Home', '/services/': 'Services', '/gallery/': 'Gallery', '/about/': 'About', '/contact/': 'Contact' };
const HIDDEN = ['/404', '/thank-you']; // compared without the trailing slash // utility pages stay out of the sitemap

const pageFiles = Object.keys(import.meta.glob('../pages/**/*.astro'))
  .map((f) => f.replace('../pages', '').replace(/index\.astro$/, '').replace(/\.astro$/, ''))
  .filter((p) => !p.includes('[') && !p.includes('/_') && !HIDDEN.includes(p.replace(/\/$/, '')) && !p.endsWith('.html'));

export function sections(): Section[] {
  const known = Object.keys(TOP);
  const main: Section = {
    slug: 'main', title: 'Main pages',
    entries: ['/', ...known.filter((p) => p !== '/'), ...pageFiles.filter((p) => !known.includes(p) && !p.startsWith('/services/'))].map((p) => ({
      path: p, priority: p === '/' ? 1.0 : 0.8, note: p === '/' ? 'Home' : (TOP[p] ?? p.replace(/\//g, ' ').trim()),
    })),
  };
  const services: Section = { slug: 'services', title: 'Services', entries: [
    ...AREAS.map((a) => ({ path: hubPath(a), priority: 0.9, note: `Electricians in ${a.name}` })),
    ...PAGES.map((s) => ({ path: svcPath(s), priority: 0.8, note: s.name })),
  ] };
  return [main, services];
}

export const xmlEscape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Absolute address for the sitemap: the live domain (WEBGEN_SITE) once set, otherwise the Cloudflare Pages address of the current build.
export const baseUrl = (site?: URL) => (site?.origin ?? process.env.CF_PAGES_URL ?? '').replace(/\/$/, '');
