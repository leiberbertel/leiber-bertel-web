// Serves the static build (dist/leiber-bertel-web/browser) the way Vercel does with this repo's
// vercel.json, for the E2E, axe and Lighthouse checks: no framework, no clean URLs,
// `trailingSlash: false`, `404.html` for unknown paths, and gzip like a CDN would.
// Usage: node scripts/serve-dist.mjs [port]   (default 4300, or PORT)
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createGzip } from 'node:zlib';

const ROOT = fileURLToPath(new URL('../dist/leiber-bertel-web/browser/', import.meta.url));
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 4300);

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

function send(req, res, status, file) {
  const ext = extname(file);
  const headers = {
    'Content-Type': TYPES[ext] ?? 'application/octet-stream',
    // Vercel's default for static files without hashed-asset rules.
    'Cache-Control': 'public, max-age=0, must-revalidate',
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

createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  // trailingSlash: false → /es/ redirects to /es.
  if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
    res.writeHead(308, { Location: url.pathname.replace(/\/+$/, '') + url.search });
    return res.end();
  }
  const file = resolve(url.pathname);
  if (file) return send(req, res, 200, file);
  send(req, res, 404, join(ROOT, '404.html'));
}).listen(PORT, () => {
  console.log(`Serving ${ROOT.split(sep).slice(-4).join('/')} at http://localhost:${PORT}`);
});
