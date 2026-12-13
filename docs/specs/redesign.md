# Spec: portfolio redesign (leiber-bertel-web)

> Status: **v1.0 — validated by the owner** · 2026-12-11
> Basis: audit "Critique and audit the current portfolio" (UX 15/32, technical 8/20), the owner's answers and the 2026 CV.
> This spec is updated whenever behavior changes.

## 1. Context and goal

The current site is the Bedimcode template ported to Angular 19. It does not reflect the current profile, fails WCAG AA on the basics and looks interchangeable.

**Goal:** a recruiter or tech lead understands in **5 seconds** who Leiber is, what he does today and why he is worth interviewing, and reaches a proof of work, the CV or contact in **1 click**.

**Audience (decided):** employment first (recruiters, tech leads, hiring managers, including international remote roles). Freelance stays as a secondary mention, with no section of its own.

**Success signal (ODD):** case study views and successful contact submissions, measured per language (CV downloads only if the project moves to Vercel Pro). See §8.

## 2. Scope

### In
- New information architecture, content, visual design and token system.
- Case studies with their own page for the main pieces of work.
- 4 languages (ES, EN, PT, FR) **with their own routes and prerendered HTML** (per-language SEO).
- WCAG 2.2 AA accessibility, performance budget, complete SEO and metadata.
- Contact form with real states (sending, success, error and retry).
- Automated tests and CI on GitHub Actions.

### Out
- Blog, CMS, own backend or login.
- Major Angular upgrade (19 → 20/21): separate PR, before or after, never mixed in.
- Testimonials: only if real ones exist, with name and permission.
- "Services" section with cards and modal.

## 3. Architecture decisions (short ADR)

### ADR-1: Rendering and i18n
- **Context:** today it is CSR only, with client-side i18n and a single URL for 4 languages. Crawlers see an empty `<app-root>`.
- **Options:**
  - A) Keep CSR. Simple, but no per-language SEO.
  - B) Routes `/es`, `/en`, `/pt`, `/fr` with **Angular static prerendering (SSG)**, reusing the current i18n service and JSON files.
  - C) `@angular/localize`, with one build per locale. Robust, but it changes the whole translation flow and multiplies the builds.
- **Decision:** **B.** It is the smallest change that gives real HTML per language. `/` redirects based on `navigator.languages` and defaults to `/es`.
- **Consequences:** translations are loaded at build/prerender time (static import or TransferState), not via `fetch` on the client. `html[lang]`, `title`, `meta`, `hreflang` and `canonical` are set per route. Vercel serves static HTML.

### ADR-2: Styles
- **Decision:** custom CSS with custom properties as tokens (no new Tailwind or Sass). Modern CSS: nesting, `clamp()`, container queries where they add value.
- **Why:** the project already uses plain CSS. Adding a framework is not justified for a one-person site.
- **Consequence:** the entire template stylesheet (1391 lines) is removed. Each component has its own styles and the tokens live in a single file.

### ADR-3: Dependencies that go away
- **Removed:** Unicons CDN (replaced by inline SVG with only the icons used), SweetAlert2 (replaced by inline feedback) and Poppins via `@import` (replaced by the font chosen in the design step, self-hosted with `preload` and `font-display: swap`).
- **Stays:** Formspree.

### ADR-4: Content vs UI strings
- **Context:** UI strings are translated with ngx-translate JSON files. The portfolio content (profile, cases, experience, stack, teaching, metrics) is structured, needs compile-time checks (for example, every metric has a source) and must be available at prerender (ADR-1).
- **Options:**
  - A) Everything in the JSON files, with runtime validation of the structure.
  - B) UI strings in the JSON files, plus typed content in `content.{lang}.ts`.
- **Decision:** **B.**
- **Consequences:** phase 6 translates in two places, and both are checked: JSON key parity in CI, and each content file is typed as `PortfolioContent`, so a missing field fails the build. UI labels (section titles, buttons, link labels) never go in content files; links carry a `kind` and the UI takes the label from an i18n key.

## 4. Information architecture

One page per language plus case study pages:

```
/{lang}/                      Home
/{lang}/work/{slug}           Case study
```

### Home (in this order)
1. **Hero:**
   - Full name.
   - Role (next to the name in the H1): **AI-First Full Stack Developer**, matching the real job title and LinkedIn.
   - Value phrase: "Diseño y construyo software escalable con agentes de IA y automatización: APIs, web y mobile." (EN: "I design and build scalable software with AI agents and automation: APIs, web and mobile.") At most 4 visible technologies (Java · Spring Boot · Flutter · Kotlin Multiplatform); the rest go in Stack.
   - Meta line: Bizagi (since Nov. 2026), location and availability (remote or hybrid).
   - CTAs: **View work** (primary), **Download CV** and LinkedIn/GitHub.
   - Proof visible in the first viewport: 1 or 2 real metrics (for example, "−60 % in delivery times with SDD multi-agents").
2. **Selected work:** 4 to 6 cases visible at once (no carousel). Each card has title, context, role, stack, metric and a link to the case.
3. **Experience:** single-column timeline, technical jobs only, with the main achievement of each.
4. **Stack:** grouped by domain, **no percentages or bars**:
   - AI Engineering (agents, RAG, MCP, Azure AI Search, Foundry).
   - Backend (Java/Spring, .NET, Python, Node).
   - Frontend (Angular, React).
   - Mobile (Flutter, Kotlin Multiplatform, Kotlin/Compose).
   - Cloud/DevOps (AWS, Azure).
   - Practices (Clean Architecture, DDD, SDD).
5. **Teaching and community:** internal AI training sessions and teaching assistantship at UCO. It is a real differentiator.
6. **Contact:** direct email, LinkedIn and GitHub, plus the form with states.

**Removed:** the "03+/30+/02+" stats, the % bars, "Qualification", the Services section, the carousel, the "scroll down", non-technical jobs and placeholder testimonials.

### Case study (fixed template)
Context → problem → my role → technical decisions → stack → result (metric) → links (store, repo or demo) → confidentiality note if applicable.

## 5. Content

### Candidate cases (in order of impact for employment)

| # | Case | Source | Public | Available metric |
|---|---|---|---|---|
| 1 | Bizagi: AI-First Full Stack Developer (Nov. 2026 – present) | Owner | **Internal tool: no case page.** Only an Experience entry at LinkedIn level (type of work and stack), with no internal names, architecture or metrics | — |
| 2 | Quipux: CGI Servicios Digitales (Côte d'Ivoire), Flutter Android/iOS citizen mobility app | CV + owner | **Yes**, published on the App Store and Play Store | −40 % in waiting times (progressive loading and pagination) |
| 3 | Quipux: platform, with Java 8→21 migration, AngularJS 1.5→Angular 19 with module federation and SQL tuning | CV | No internal screenshots | 4 min → <5 s on queries; 4 h process → 2 min with Python |
| 4 | Quipux: multi-agents with skills under SDD | CV | Description, no internal code | −60 % in release delivery times |
| 5 | Quipux: Patios y Grúas ("Fourrière"), native Kotlin + Jetpack Compose app | Owner | Distributed via APK: description, screenshots only with permission | Pending |
| 6 | Quipux: AppDocku, digital lookups and NFC document scanning (Kotlin) | CV + owner | Same | Pending |
| 7 | Own GitHub projects (candidates): factu-web (Angular 21 + Supabase multitenant), VibeSec, leiber-langchain-films (Spring + LangChain4j), compartelo | GitHub | Yes | — |

**Confidentiality rule:** by default, no internal client names, screenshots of internal systems or proprietary code. Named only when already public (store apps, CV or LinkedIn) or with explicit permission.

## 6. Languages

- **ES is the source of truth.** EN, PT and FR are generated from ES and **reviewed before publishing**: at least EN by someone with good English; PT and FR can ship with AI-assisted translation and a light review.
- **FR makes business sense:** the Côte d'Ivoire case (French-speaking).
- **CI check:** key parity across the 4 JSON files and no HTML inside translations (today `[innerHTML]` is used with `<br>`; it is removed).
- Proper names and brand names with `translate="no"`.
- **Two sources per language (ADR-4):** UI strings in `{lang}.json` and content in `content.{lang}.ts`; both are translated and checked.

## 7. Visual direction (decided with comps, not in this spec)

- **Mode:** employment-oriented portfolio. The work leads; clarity and scannability over effect.
- **Forbidden:** split hero with a photo in a blob, % bars, decorative "big number + small label", identical cards with gray shadow, uppercase eyebrow over every heading, "→" stuck to every link, and AI clichés (cream + serif + terracotta, black + acid green, broadsheet).
- **Process:** the design worker produces **3 static comps** (HTML of the hero and of one case card at 375 and 1440 px), following `impeccable` `new-work` / `visualize` and `frontend-design`. The owner picks one. Then `DESIGN.md` is written with the final tokens.
- **Minimum tokens `DESIGN.md` must define:**
  - Color by role (`--surface`, `--text`, `--text-muted`, `--accent`, `--on-accent`, `--border`, `--focus`), in light and dark.
  - Fluid type scale.
  - Spacing scale.
  - Radii, shadows and z-index.
  - 3 or 4 named breakpoints.
  - Motion durations.
- **Theme:** respects `prefers-color-scheme`, is applied in `<head>` before render (no flash) and declares `color-scheme` and `theme-color`.
- **Motion:** minimal and purposeful. Everything respects `prefers-reduced-motion`.

## 8. Non-functional requirements and acceptance criteria

### Accessibility (WCAG 2.2 AA)
- **AC-A1:** axe-core with 0 serious or critical violations on all routes and both themes.
- **AC-A2:** every control is a native element and keyboard-operable; focus is visible at all times; there is a skip link.
- **AC-A3:** contrast ≥ 4.5:1 for text and ≥ 3:1 for UI, in both themes.
- **AC-A4:** a single H1 per page and correct hierarchy; correct `html[lang]` per route; translated alt text.
- **AC-A5:** touch targets ≥ 44×44 px on mobile.

### Performance (Lighthouse mobile, 4G emulation, in CI)
- **AC-P1:** Performance ≥ 90; Accessibility, Best Practices and SEO ≥ 95.
- **AC-P2:** LCP < 2.5 s and CLS < 0.1.
- **AC-P3:** initial JS ≤ 150 kB gzip; hero image ≤ 80 kB (AVIF/WebP with `srcset`); no icon fonts.

### SEO
- **AC-S1:** prerendered HTML with real content per language.
- **AC-S2:** `title` and `description` per language and page; `canonical`; `hreflang` (including `x-default`); Open Graph and Twitter card; JSON-LD `Person` with `sameAs`; `sitemap.xml` and `robots.txt`.

### Contact
- **AC-C1:** inline per-field validation with a specific message; associated labels; `autocomplete`.
- **AC-C2:** sending (button disabled), success and error states visible; on error, retry and a fallback `mailto:` link. No silent failure.

### Responsive
- **AC-R1:** no horizontal scroll and no text touching the edges from 320 to 1920 px; the layout uses the available width (no fixed 768 px column).

### Observability (ODD)
- **Decided (owner):** Vercel Web Analytics (cookieless, `@vercel/analytics`). The project is on the **Hobby** plan: page views only, no custom events (the phase 7 worker confirms this in the Vercel documentation).
- **AC-O1:** measured with page views per route, which already carry the language in the URL:
  - `work_open` = views of `/{lang}/work/{slug}`.
  - `contact_submit_success` = view of `/{lang}/contact/sent`, the route navigated to after a successful submission.
  - `lang_change` = navigation between `/{lang}/` (visible in the per-route breakdown).
- **Out on Hobby:** `cv_download` and `contact_submit_error` are not measured. No friction is added (an intermediate page for the CV) and no other provider without the owner's decision. If the project moves to Pro, they are added as custom events.

## 9. Test plan
- **Unit:** i18n service (language resolution, fallback), content utilities and form validation. The broken scaffold spec is replaced.
- **E2E with Playwright:**
  - For each language: H1 render, keyboard navigation, language and theme switching.
  - Form with Formspree mocked: success, error and retry.
  - `getByRole` selectors, no `sleep`.
- **A11y:** `@axe-core/playwright` inside the E2E tests (AC-A1).
- **Performance:** Lighthouse CI with a budget (AC-P1..P3).
- **CI:** GitHub Actions on every PR to `development`, with lint + unit + build + E2E + axe + Lighthouse. A PR is not merged while red.
- **New dependencies (dev/CI only):** Playwright, `@axe-core/playwright` and Lighthouse CI. **Justification:** they verify the ACs automatically and never reach the bundle.

## 10. Work plan (small PRs against `development`)

| Phase | PR | Depends on | Parallelizable |
|---|---|---|---|
| 0 | `docs:` this spec + ADRs in `docs/specs/` | Owner validation | — |
| 1 | Content: cases and experience as typed data (ES), draft from the CV validated by the owner | 0 | Yes, with phase 2 |
| 2 | Comps: 3 visual directions (outside the app, in `docs/design/comps/`) chosen by the owner; then `DESIGN.md` | 0 | Yes, with phase 1 |
| 3 | `refactor:` foundation (tokens, layout, typography, theme in `<head>`, reduced motion, Unicons, SweetAlert2 and the template CSS go away). No content change | 2 | — |
| 4 | `feat:` per-language routes + prerender + SEO/meta + `html[lang]` | 0 | Yes, with phase 3 |
| 5a | `feat:` hero + experience + stack | 1, 3 | Yes |
| 5b | `feat:` selected work + case pages | 1, 3, 4 | Yes |
| 5c | `feat:` contact with states + footer | 3 | Yes |
| 6 | `feat:` EN/PT/FR translations + parity check | 5a-c | — |
| 7 | `ci:` + `test:` Playwright, axe, Lighthouse CI and unit | 4 (can start earlier with whatever exists) | Yes |
| 8 | Release: the owner promotes `development` → `main` with a merge commit | all green | — |

Each PR carries its acceptance criteria from §8 and how it was verified. One worker writes and another reviews read-only the PRs of phases 3 to 6.

## 11. Risks and rollback
- **Confidentiality** of Bizagi and Quipux: mitigated by the rule in §5 and the owner's review of each case's copy.
- **Translation quality** (EN above all): mitigated by human review of the EN before the release.
- **Prerender + runtime i18n** may have rough edges with Angular 19: phase 4 includes a proof of concept and, if it gets complicated, goes back to ADR with alternatives.
- **Rollback:** production only changes when the owner merges to `main`. If something goes wrong, Vercel allows an *Instant Rollback* to the previous deploy and the release PR is reverted with `git revert`.

## 12. Open questions for the owner
1. **Cases:** confirm the table in §5. Are there store links for CGI Servicios Digitales and permission for screenshots? Which own GitHub projects do you want to highlight?
2. **From the audit:** photo (current or new), Twitter/X and Platzi (still in use?) and a custom domain (will there be one?).
