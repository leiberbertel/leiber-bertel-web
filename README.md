# Leiber Bertel | Portfolio

Personal portfolio of Leiber Bertel, software engineer. Live at **https://leiber-bertel-web.vercel.app**.

An Angular 19 app with standalone components, statically prerendered in four languages. The
redesign is specified in [docs/specs/redesign.md](docs/specs/redesign.md) and its design system
("Ficha Bento") in [docs/design/DESIGN.md](docs/design/DESIGN.md).

## What is on the site

- **Languages:** Spanish, English, Portuguese and French. Every page exists per language:
  `/{lang}` (home), `/{lang}/work/{slug}` (case study) and `/{lang}/contact/sent`. `/` redirects
  to a language based on the browser.
- **Home sections:** hero (name, proof metric, actions and profile links), selected work (a
  featured case plus case tiles), experience timeline, stack, teaching and community, and contact.
- **Case pages:** problem, decisions, stack, result, links, and previous/next case.
- **Contact:** a validated form sent through Formspree, landing on the contact sent page on
  success. There is no public email.
- **Header and footer:** section links, language switcher and light/dark theme toggle (follows the
  system until chosen, then remembered); on small screens they sit in a menu. The footer has the
  profile links and the CV.

## Requirements

- Node.js 24 (`leiber-bertel-web/.nvmrc`, `engines.node` in `package.json`) and npm.
  The Angular CLI comes with the dev dependencies; no global install needed.

## Getting started

```bash
cd leiber-bertel-web
npm ci
npm start          # http://localhost:4200
```

## Scripts (from `leiber-bertel-web/`)

| Command | What it does |
|---|---|
| `npm start` | Dev server with reload |
| `npm run build` | Production build with prerender, then `scripts/postbuild.mjs` (sitemap, robots, language checks) |
| `npm run watch` | Incremental development build |
| `npm test` | Unit tests (Karma); add `-- --watch=false --browsers=ChromeHeadless` for a single run |
| `npm run serve:dist` | Serves the built site like Vercel does (http://localhost:4300) |
| `npm run e2e` | Playwright E2E and axe accessibility tests against the build |
| `npm run lhci` | Lighthouse CI performance budgets against the build |

E2E and Lighthouse need a fresh `npm run build` and a Playwright Chromium
(`npx playwright install chromium`). Gates, budgets and how to read failures:
[docs/testing.md](docs/testing.md).

## Project layout

```
leiber-bertel-web/
  src/app/
    pages/            route pages: root redirect, home, case, contact sent
    features/         home sections and site chrome (hero, work, experience, stack,
                      teaching, contact, nav, footer)
    layout/           page frame: skip link, header, main and footer slots
    content/          typed site content per language: content.{es,en,pt,fr}.ts
    core/             i18n, theme, SEO and contact services
    shared/           icons and small shared components
  src/styles/         design tokens (tokens.css), base styles and fonts
  public/assets/      UI strings (i18n/*.json) and self-hosted fonts
  scripts/            postbuild checks, static server, Lighthouse summary
  e2e/                Playwright specs
  vercel.json         Vercel build and headers
```

Copy lives in two places: long-form content (profile, cases, experience) in
`src/app/content/content.*.ts`, interface strings in `public/assets/i18n/*.json`. Spanish is the
source; update all four languages together, or the postbuild checks fail the build.

## Deployment and workflow

- Vercel builds production from `main` (`npm run build`, output
  `dist/leiber-bertel-web/browser`). The sitemap and robots.txt are generated at build time.
- Keep `public/google3c95d9fec209bff8.html` exactly as is: Google Search Console fetches it to verify the site, so removing or editing it loses the verification (`scripts/postbuild.mjs` fails the build if it changes).
- Work happens on branches from `development`, and every pull request targets `development`.
- CI (`.github/workflows/ci.yml`) runs on each pull request; the required check is
  "Unit, build, E2E, axe and Lighthouse".
- The owner promotes `development` to `main` with a merge commit, which publishes the site.
