// Runs after `ng build` (see the `build` script). Works only from the prerendered HTML,
// so the sitemap always matches what SeoService wrote:
// - sitemap.xml: every page whose robots meta allows indexing and whose canonical is itself,
//   with hreflang alternates limited to indexable pages (EN/PT/FR stay out until phase 6).
// - robots.txt: allows everything and points at the sitemap.
// - 404.html: the prerendered /404 page, served by Vercel for unknown URLs.
import { existsSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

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
  return { route, robots, canonical, alternates };
});

const indexable = pages.filter(
  (p) => p.canonical && !p.robots.includes('noindex') && new URL(p.canonical).pathname === p.route,
);
if (indexable.length === 0) throw new Error('postbuild: no indexable prerendered page found');

const indexableUrls = new Set(indexable.map((p) => p.canonical));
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

console.log(`postbuild: sitemap.xml (${urls.length} URLs), robots.txt, 404.html`);
