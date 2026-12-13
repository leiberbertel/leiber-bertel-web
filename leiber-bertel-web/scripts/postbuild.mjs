// Runs after `ng build` (see the `build` script). Works only from the prerendered HTML,
// so the sitemap always matches what SeoService wrote:
// - sitemap.xml: every page whose robots meta allows indexing and whose canonical is itself,
//   with hreflang alternates limited to indexable pages.
// - Language checks: every page has the right `html[lang]`; every home and case page in every
//   language is indexable (only contact/sent is noindex); EN/PT/FR pages show no Spanish
//   section titles and their own content (description), not a copy of the Spanish page.
// - robots.txt: allows everything and points at the sitemap.
// - 404.html: the prerendered /404 page (noindex, not-found title), served by Vercel with a 404
//   status for unknown URLs through the catch-all at the end of vercel.json `routes`.
// - Google Search Console verification file: present at the root with its exact content.
// - The language redirect goes into the prerendered `/` only, and the build fails if any other
//   page (404.html included) could redirect, or if the redirect picks the wrong language.
import { existsSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { REDIRECT_MARKERS, ROOT_NOSCRIPT_REFRESH, ROOT_REDIRECT_SCRIPT } from './root-redirect.mjs';

const OUT = fileURLToPath(new URL('../dist/leiber-bertel-web/browser/', import.meta.url));

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name === 'index.html' ? [path] : [];
  });
}

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const tags = (html, pattern) => html.match(new RegExp(`<${pattern}[^>]*>`, 'g')) ?? [];

const pages = htmlFiles(OUT).map((file) => {
  const html = readFileSync(file, 'utf8');
  const route = '/' + relative(OUT, file).split(sep).slice(0, -1).join('/');
  const robots = attr(tags(html, 'meta name="robots"')[0] ?? '', 'content') ?? '';
  const canonical = attr(tags(html, 'link rel="canonical"')[0] ?? '', 'href');
  const alternates = tags(html, 'link rel="alternate"').map((tag) => ({
    hreflang: attr(tag, 'hreflang'),
    href: attr(tag, 'href'),
  }));
  return { route, html, robots, canonical, alternates };
});

// --- Language checks -------------------------------------------------------------------------
const I18N_DIR = fileURLToPath(new URL('../public/assets/i18n/', import.meta.url));
const LANGS = ['es', 'en', 'pt', 'fr'];
const i18n = Object.fromEntries(
  LANGS.map((lang) => [lang, JSON.parse(readFileSync(join(I18N_DIR, `${lang}.json`), 'utf8'))]),
);
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ' };
const text = (s) =>
  s
    .replace(/<[^>]*>/g, '')
    .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, e) => ENTITIES[e])
    .replace(/\s+/g, ' ')
    .trim();
const t = (lang, key) => text(key.split('.').reduce((node, part) => node?.[part], i18n[lang]) ?? '');
/** Text of every `<h1>`–`<h3>` in the page. */
const headings = (html) => [...html.matchAll(/<h([1-3])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => text(m[2]));
const description = (html) => attr(tags(html, 'meta name="description"')[0] ?? '', 'content');

/** Section titles that must never show in Spanish on an EN/PT/FR page. */
const TITLE_KEYS = [
  'WORK.TITLE',
  'EXPERIENCE.TITLE',
  'TEACHING.TITLE',
  'CONTACT.TITLE',
  'HERO.STACK',
  'HERO.PROFILES',
  'CASE.PROBLEM',
  'CASE.ROLE',
  'CASE.DECISIONS',
  'CASE.RESULT',
  'CASE.LINKS',
  'CASE.MORE',
  'CONTACT_SENT.TITLE',
];

const byRoute = new Map(pages.map((p) => [p.route, p]));
const langPages = pages.filter((p) => LANGS.includes(p.route.split('/')[1]));
for (const page of pages) {
  const lang = page.route.split('/')[1];
  const expected = LANGS.includes(lang) ? lang : 'es';
  const actual = page.html.match(/<html[^>]*\slang="([^"]*)"/)?.[1];
  if (actual !== expected) throw new Error(`postbuild: ${page.route} has html[lang]="${actual}", expected "${expected}"`);
}
for (const page of langPages) {
  const [, lang, ...rest] = page.route.split('/');
  const path = rest.length ? '/' + rest.join('/') : '';
  const noindex = page.robots.includes('noindex');
  if (path === '/contact/sent') {
    if (!noindex) throw new Error(`postbuild: ${page.route} must be noindex`);
    continue;
  }
  if (noindex) throw new Error(`postbuild: ${page.route} is noindex; every language must be indexable`);
  if (lang === 'es') continue;

  const titles = headings(page.html);
  for (const key of TITLE_KEYS) {
    const es = t('es', key);
    if (es !== t(lang, key) && titles.includes(es)) {
      throw new Error(`postbuild: ${page.route} shows the Spanish title "${es}" (${key})`);
    }
  }
  const own = path === '' ? 'WORK.TITLE' : 'CASE.DECISIONS';
  if (!titles.includes(t(lang, own))) {
    throw new Error(`postbuild: ${page.route} lacks its ${lang} title "${t(lang, own)}" (${own})`);
  }
  const esPage = byRoute.get(`/es${path}`);
  if (!esPage || description(page.html) === description(esPage.html)) {
    throw new Error(`postbuild: ${page.route} has the Spanish description; its content is not translated`);
  }
}

const indexable = pages.filter(
  (p) => p.canonical && !p.robots.includes('noindex') && new URL(p.canonical).pathname === p.route,
);
if (indexable.length === 0) throw new Error('postbuild: no indexable prerendered page found');

const indexableUrls = new Set(indexable.map((p) => p.canonical));
for (const page of indexable) {
  const missing = [...LANGS, 'x-default'].filter(
    (hreflang) => !page.alternates.some((a) => a.hreflang === hreflang && indexableUrls.has(a.href)),
  );
  if (missing.length) throw new Error(`postbuild: ${page.route} lacks indexable hreflang ${missing.join(', ')}`);
}
const origin = new URL(indexable[0].canonical).origin;
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const urls = indexable
  .sort((a, b) => a.route.localeCompare(b.route))
  .map((p) => {
    const links = p.alternates
      .filter((a) => indexableUrls.has(a.href))
      .map((a) => `    <xhtml:link rel="alternate" hreflang="${escape(a.hreflang)}" href="${escape(a.href)}"/>`);
    return ['  <url>', `    <loc>${escape(p.canonical)}</loc>`, ...links, '  </url>'].join('\n');
  });

writeFileSync(
  join(OUT, 'sitemap.xml'),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'),
);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);

const notFound = join(OUT, '404', 'index.html');
if (!existsSync(notFound)) throw new Error('postbuild: /404 was not prerendered');
renameSync(notFound, join(OUT, '404.html'));
rmSync(join(OUT, '404'), { recursive: true });

// 404.html must never be indexed, and Vercel must serve it with a 404 status: the Angular preset
// (detected from package.json even with `"framework": null`) appends a catch-all to /index.html
// after the filesystem, so vercel.json has to catch unknown paths first.
const notFoundHtml = readFileSync(join(OUT, '404.html'), 'utf8');
const notFoundRobots = attr(tags(notFoundHtml, 'meta name="robots"')[0] ?? '', 'content') ?? '';
if (!notFoundRobots.includes('noindex')) throw new Error('postbuild: 404.html must be noindex');
const notFoundTitle = notFoundHtml.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
if (!text(notFoundTitle).startsWith(t('es', 'NOT_FOUND.TITLE'))) {
  throw new Error(`postbuild: 404.html has the title "${notFoundTitle}", not the not-found title`);
}
const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const routes = vercel.routes ?? [];
const fsIndex = routes.findIndex((r) => r.handle === 'filesystem');
const catchAll = routes.at(-1);
if (fsIndex === -1 || fsIndex !== routes.length - 2 || catchAll.status !== 404 || catchAll.dest !== '/404.html') {
  throw new Error('postbuild: vercel.json routes must end with { handle: filesystem } and a 404 catch-all to /404.html');
}

const sitemap = readFileSync(join(OUT, 'sitemap.xml'), 'utf8');
const SITEMAP_HEAD = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
if (!sitemap.startsWith(SITEMAP_HEAD)) {
  throw new Error('postbuild: sitemap.xml must start with the XML declaration and the sitemap namespace');
}

// Root redirect: injected right after <base>, so it runs before anything renders.
const rootFile = join(OUT, 'index.html');
const rootHtml = readFileSync(rootFile, 'utf8');
if (!rootHtml.includes('<base href="/">')) throw new Error('postbuild: <base href="/"> not found in /index.html');
writeFileSync(
  rootFile,
  rootHtml.replace('<base href="/">', `<base href="/">\n  ${ROOT_REDIRECT_SCRIPT}\n  ${ROOT_NOSCRIPT_REFRESH}`),
);

/** Runs the shipped script with fake `location`/`navigator`; returns where it navigates, or null. */
function redirectTarget(pathname, languages) {
  const code = ROOT_REDIRECT_SCRIPT.replace(/^<script>|<\/script>$/g, '');
  let target = null;
  const location = { pathname, search: '', hash: '', replace: (url) => (target = url) };
  runInNewContext(code, { location, navigator: { languages } });
  return target;
}
const cases = [
  [['es-419', 'es', 'en'], '/es'],
  [['es-CO', 'es'], '/es'],
  [['pt-BR', 'en'], '/pt'],
  [['en-US'], '/en'],
  [['de-DE', 'fr'], '/fr'],
  [['de'], '/es'],
  [[], '/es'],
];
for (const [languages, expected] of cases) {
  const actual = redirectTarget('/', languages);
  if (actual !== expected) throw new Error(`postbuild: root redirect sent ${languages} to ${actual}, expected ${expected}`);
}
if (redirectTarget('/es/no-existe', ['pt']) !== null) throw new Error('postbuild: root redirect must only run on /');

// No page but `/` may navigate away on load (a 404 must stay a 404).
const others = [join(OUT, '404.html'), join(OUT, 'index.csr.html'), ...htmlFiles(OUT).filter((f) => f !== rootFile)];
for (const file of others.filter((f) => existsSync(f))) {
  const html = readFileSync(file, 'utf8');
  const marker = REDIRECT_MARKERS.find((re) => re.test(html));
  if (marker) throw new Error(`postbuild: ${relative(OUT, file)} contains a redirect (${marker})`);
}

// Search Console verifies the site by fetching this file; deleting or editing it drops the verification.
const GOOGLE_VERIFICATION = 'google3c95d9fec209bff8.html';
const googleFile = join(OUT, GOOGLE_VERIFICATION);
if (!existsSync(googleFile) || readFileSync(googleFile, 'utf8') !== `google-site-verification: ${GOOGLE_VERIFICATION}`) {
  throw new Error(`postbuild: ${GOOGLE_VERIFICATION} is missing or changed; Search Console needs it verbatim`);
}

console.log(`postbuild: sitemap.xml (${urls.length} URLs), robots.txt, 404.html, root redirect, Search Console file checked`);
