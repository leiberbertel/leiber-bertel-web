// Serves the static build (dist/leiber-bertel-web/browser) the way Vercel does, for the E2E,
// axe and Lighthouse checks: it follows the `routes` in vercel.json, then the routes Vercel
// adds on its own, and gzips like a CDN would.
// Vercel's static builder detects Angular from package.json even with `"framework": null`, and
// appends the Angular preset's SPA fallback (`/(.*)` → `/index.html`, status 200) after the
// filesystem. This server appends it too, so the 404 E2E test fails unless vercel.json catches
// unknown paths first.
// Usage: node scripts/serve-dist.mjs [port]   (default 4300, or PORT)
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createGzip } from 'node:zlib';

const ROOT = fileURLToPath(new URL('../dist/leiber-bertel-web/browser/', import.meta.url));
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 4300);
const CONFIG = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));

/** The Angular preset's `defaultRoutes` in @vercel/frameworks. */
const PRESET_ROUTES = [{ handle: 'filesystem' }, { src: '/(.*)', dest: '/index.html' }];

/**
 * Routes by phase, merged like @vercel/routing-utils `mergeRoutes`: in each phase the user's
 * routes come before the builder's (which here end in a catch-all without `continue`).
 */
function mergeRoutes(user, builder) {
  const phases = new Map([[null, { user: [], builder: [] }]]);
  for (const [routes, key] of [[user, 'user'], [builder, 'builder']]) {
    let phase = null;
    for (const route of routes) {
      if (route.handle) {
        phase = route.handle;
        if (!phases.has(phase)) phases.set(phase, { user: [], builder: [] });
      } else {
        phases.get(phase)[key].push(route);
      }
    }
  }
  return [...phases].map(([handle, { user, builder }]) => ({ handle, routes: [...user, ...builder] }));
}
const PHASES = mergeRoutes(CONFIG.routes ?? [], PRESET_ROUTES);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};
const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.xml', '.txt', '.svg']);

/** The file for a URL path: the file itself, or the `index.html` of a directory. */
function resolve(pathname) {
  const path = normalize(join(ROOT, decodeURIComponent(pathname)));
  if (path !== ROOT.slice(0, -1) && !path.startsWith(ROOT)) return null;
  if (!existsSync(path)) return null;
  if (statSync(path).isFile()) return path;
  const index = join(path, 'index.html');
  return existsSync(index) ? index : null;
}

function send(req, res, status, file, extra = {}) {
  const ext = extname(file);
  const headers = {
    'Content-Type': TYPES[ext] ?? 'application/octet-stream',
    // Vercel's default for static files without hashed-asset rules.
    'Cache-Control': 'public, max-age=0, must-revalidate',
    ...extra,
  };
  const gzip = COMPRESSIBLE.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '');
  if (gzip) {
    headers['Content-Encoding'] = 'gzip';
    headers['Vary'] = 'Accept-Encoding';
  }
  res.writeHead(status, headers);
  if (req.method === 'HEAD') return res.end();
  const stream = createReadStream(file);
  (gzip ? stream.pipe(createGzip()) : stream).pipe(res);
}

/** `$1`… in a route value, from the `src` match. */
const fill = (value, match) => value.replace(/\$(\d+)/g, (_, i) => match[Number(i)] ?? '');
const matcher = (src) => new RegExp(src.startsWith('^') ? src : `^${src}$`);

/**
 * Runs the merged routes: a match with a `Location` header redirects, `continue` only adds
 * headers, and any other match ends routing on `dest` with its `status` (200 by default).
 * Between phases, `filesystem` serves an existing file as is.
 */
function route(pathname) {
  const headers = {};
  for (const { handle, routes } of PHASES) {
    if (handle === 'filesystem') {
      const file = resolve(pathname);
      if (file) return { status: 200, file, headers };
    }
    for (const r of routes) {
      const match = pathname.match(matcher(r.src));
      if (!match) continue;
      for (const [key, value] of Object.entries(r.headers ?? {})) headers[key] = fill(value, match);
      if (headers.Location) return { status: r.status ?? 308, headers };
      if (r.continue) continue;
      const file = resolve(fill(r.dest ?? pathname, match));
      return file ? { status: r.status ?? 200, file, headers } : { status: 404, headers };
    }
  }
  return { status: 404, headers };
}

createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const { status, file, headers } = route(url.pathname);
  if (headers.Location) headers.Location += url.search;
  if (file) return send(req, res, status, file, headers);
  res.writeHead(status, headers);
  res.end();
}).listen(PORT, () => {
  console.log(`Serving ${ROOT.split(sep).slice(-4).join('/')} at http://localhost:${PORT}`);
});
