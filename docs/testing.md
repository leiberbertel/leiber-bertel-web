# Checks: unit, E2E, accessibility and performance

Every pull request to `development` or `main` runs `.github/workflows/ci.yml`: unit tests, the
production build (with its postbuild checks), then E2E, axe and Lighthouse against the static build
served locally. Each gate below can be run the same way on your machine, from `leiber-bertel-web/`,
with Node 24 (`nvm use` reads `.nvmrc`). CI reads the same `.nvmrc`, and Vercel builds with the
major in `engines.node` of `package.json`; change both together.

```bash
npm ci
npx playwright install chromium   # once, or after a Playwright upgrade
```

| Gate | Command | Fails on |
|---|---|---|
| Unit | `npm test -- --watch=false --browsers=ChromeHeadless` | any failing spec |
| Build | `npm run build` | a build error or a postbuild check (sitemap, `html[lang]`, root redirect) |
| E2E | `npm run e2e -- --grep-invert "axe:"` | any failing test (no retries) |
| Accessibility | `npm run e2e -- --grep "axe:"` | a serious or critical axe violation (spec AC-A1) |
| Performance | `npm run lhci`, then `node scripts/lhci-summary.mjs` | the budgets below |

E2E, axe and Lighthouse need a fresh `npm run build`: they test `dist/leiber-bertel-web/browser`.
They start `scripts/serve-dist.mjs`, which serves it the way Vercel does: it follows the `routes`
in `vercel.json` (no trailing slash, `404.html` with status 404 for unknown paths), then appends
the Angular preset's SPA fallback to `/index.html` that Vercel adds on its own, and gzips. So a
missing 404 catch-all in `vercel.json` fails the E2E tests here as it would serve 200 in
production. To browse the build yourself:
`npm run serve:dist` (http://localhost:4300).

## E2E (`e2e/*.spec.ts`)

Playwright, Chromium only. Selectors are roles and the UI strings come from
`public/assets/i18n/*.json`, so copy changes do not break the tests. Formspree is always mocked
with route interception; the real endpoint is never called.

- `routing.spec.ts`: `/` redirects by browser language (es, en); an unknown path shows the 404 page
  and keeps its URL; unknown paths answer HTTP 404 with a noindex not-found page while sitemap,
  robots, pages and the Google verification file answer 200; home in es and en has one H1 and the
  work section; a case tile opens its case page; the language switcher keeps the same page.
- `header.spec.ts`: mobile menu opens, Escape closes it and returns focus; the theme persists across
  reload and `data-theme` is already right when `<body>` is parsed (no flash).
- `contact.spec.ts`: per-field validation, mocked success to `/{lang}/contact/sent`, mocked failure
  keeps the data and shows the error.
- `a11y.spec.ts`: axe on home, one case page, contact sent and 404, in es and en, light and dark.
  Violations below serious are attached to the report (`axe-violations.json`) and listed as
  annotations, but do not fail.

A failure leaves a trace in `test-results/`; open it with `npx playwright show-trace <trace.zip>`
or `npx playwright show-report`. In CI both are in the `playwright-report` artifact of the run.

## Performance (`lighthouserc.cjs`)

Lighthouse CI, mobile preset (simulated slow 4G), median of 3 runs on `/es`, `/en` and one case
page. Budgets from spec §8 (AC-P1..P3):

| Metric | Budget |
|---|---|
| Performance | ≥ 0.90 |
| Accessibility, Best practices, SEO | ≥ 0.95 |
| LCP | ≤ 2.5 s |
| CLS | ≤ 0.1 |
| JavaScript transferred on load (gzip) | ≤ 150 kB |

Reports are written to `.lighthouseci/reports/` (in CI: the `lighthouse-reports` artifact, and the
table in the job summary). They are never uploaded to a public server. The server uses port 4377;
set `LHCI_PORT` if it is taken.
