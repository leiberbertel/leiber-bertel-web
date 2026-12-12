---
name: impeccable
description: Design critique, audit, polish and redesign of the frontend (pages, sections, components, typography, color, layout, motion, UX copy, responsiveness). Use when asked to critique or audit the UI, polish it before shipping, make it bolder or quieter, fix layout or typography, or plan a redesign.
---

# impeccable (reference-only)

This is a reference-only vendored copy of the `reference/` playbooks from
[pbakaus/impeccable](https://github.com/pbakaus/impeccable) at commit
`8693e5f8046858886ab24a99ab1051b2ef0797ae` (Apache-2.0, see `LICENSE` and `NOTICE.md`).
This `SKILL.md` is our own; upstream's is not included.

## No launcher, no scripts

There is NO `scripts/` folder, launcher, native engine, hook or agent in this copy.
The references mention many of them. Skip every such step instead of trying to run or install it:

- `scripts/impeccable <verb>` (including `context`, `shot`, `font-fetch`, `doctor --fix`, `pin`, `concept-seed`, `comp-spec`), `npx`, or any installer.
- `live` / `generate` browser mode, the design detector hook (`hooks`), sign-in or any network call made by the tool.

Instead: read the project's code and any existing `PRODUCT.md` / `DESIGN.md` directly, use the project's own
tooling (`npm run build`, `ng serve`, tests), and check the rendered result with screenshots when a browser is
available. Never write `.impeccable/` config files.

## How to use

1. Pick the command that fits the request from the table below (ask once if two fit) and read its reference file.
2. Inspect the target files before changing anything.
3. Before any UI edit, read `reference/craft-floor.md`.
4. Choose the visitor mode from the surface: Persuade (landing, marketing), Operate (tools, dashboards),
   Read (docs, articles), Experience (portfolios, galleries; this site is mostly Experience).
   See `reference/operate.md`, `reference/mode-*.md`.

**Refining keeps; redesigning replaces.** A refinement (polish, layout, typeset, colorize, quieter...) keeps the
current identity, behavior, copy and everything outside the requested scope; ask before changing factual copy
or adding claims. A redesign keeps the product's truth, content and function, but treats the old look as
something to move away from and commits to a new visual direction. Do not mix the two by polishing a look you
have decided to replace.

## Commands

| Command | Reference | Purpose |
|---|---|---|
| critique | `reference/critique.md` + `reference/critique-rubric.md` | UX design review with heuristic score |
| audit | `reference/audit.md` | Accessibility, performance and responsive checks (report only) |
| polish | `reference/polish.md` | Final quality pass before shipping |
| bolder | `reference/bolder.md` | Amplify safe or bland designs |
| quieter | `reference/quieter.md` | Tone down loud designs |
| distill | `reference/distill.md` | Strip to essence, remove complexity |
| layout | `reference/layout.md` | Spacing, rhythm and hierarchy |
| typeset | `reference/typeset.md` | Typography and fonts |
| colorize | `reference/colorize.md` | Strategic color |
| clarify | `reference/clarify.md` | UX copy, labels, error messages |
| adapt | `reference/adapt.md` | Devices and screen sizes |
| harden | `reference/harden.md` | Errors, i18n, edge cases |
| animate | `reference/animate.md` | Purposeful motion |
| delight | `reference/delight.md` | Personality and memorable touches |
| overdrive | `reference/overdrive.md` | Push past conventional limits |
| optimize | `reference/optimize.md` | UI performance |
| onboard | `reference/onboard.md` | First-run flows and empty states |
| shape | `reference/shape.md` | Plan UX and UI before code |
| new work / redesign | `reference/new-work.md` (+ `new-work-world.md`, `new-work-comp.md`) | New surface or replacement visual world |
| craft | `reference/craft.md` | Deprecated alias for new work |
| init | `reference/init.md` | Capture `PRODUCT.md` |
| document | `reference/document.md` | Generate `DESIGN.md` from code |
| extract | `reference/extract.md` | Extract reusable tokens and components |
| routing / menu | `reference/routing.md` | Which command to use |
| live, generate | `reference/live.md`, `reference/generate.md` | Not available here (needs the launcher); skip |
| hooks, doctor | `reference/hooks.md`, `reference/doctor.md` | Not available here (needs the launcher); skip |

Other references are loaded from the ones above when they point to them: `component-review.md`, `region-map.md`,
`visualize.md`, `live-setup.md`, `degraded/*.md`, and the native-only `ios.md`, `android.md`, `audit.native.md`,
`adapt.native.md` (not relevant to this Angular web site).
