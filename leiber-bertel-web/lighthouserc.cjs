// Lighthouse CI (spec §8, AC-P1..P3): mobile preset (Lighthouse's default: Moto G Power,
// simulated slow 4G), against the static build served like Vercel by scripts/serve-dist.mjs.
// Run `npm run build` first, then `npm run lhci`.
const { readdirSync } = require('node:fs');

const PORT = Number(process.env.LHCI_PORT ?? 4377);
/** One case page: every case shares the same template. Taken from the build, like e2e/a11y.spec.ts. */
const CASE_SLUG = readdirSync('dist/leiber-bertel-web/browser/en/work').sort()[0];

module.exports = {
  ci: {
    collect: {
      startServerCommand: `node scripts/serve-dist.mjs ${PORT}`,
      startServerReadyPattern: 'Serving',
      url: ['/es', '/en', `/en/work/${CASE_SLUG}`].map((path) => `http://localhost:${PORT}${path}`),
      // The median of 3 runs is what gets asserted, which smooths out runner noise.
      numberOfRuns: 3,
      settings: {
        chromeFlags: '--no-sandbox --headless=new',
      },
    },
    assert: {
      aggregationMethod: 'median-run',
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 0.95 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        // AC-P3: JavaScript transferred on load (gzip), 150 kB.
        'resource-summary:script:size': ['error', { maxNumericValue: 150 * 1024 }],
      },
    },
    upload: {
      // Reports stay in the job (uploaded as an artifact), never on a public server.
      target: 'filesystem',
      outputDir: '.lighthouseci/reports',
    },
  },
};
