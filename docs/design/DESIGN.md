# DESIGN.md: Ficha Bento design system

The design system for the build phases of the redesign ([spec](../specs/redesign.md)). It is derived from the chosen comp, [`comps/final.html`](comps/final.html): C3 "Ficha Bento" for the whole site, with C4's vitrina only for the featured case. The type scale, spacing and density come from the later compact pass, [`comps/compact.html`](comps/compact.html), which keeps that layout and makes everything calmer. When this file and the comps disagree, this file wins and the comp gets fixed.

Tokens live in one CSS file as custom properties (spec ADR-2). Names below are the custom property names to use in that file.

## 1. Principles

1. The work leads: every screen answers "what was built and what changed" before anything decorative.
2. One object, many weights: the page is a bento of tiles whose weight (ink, yellow, white) signals importance, not a column of equal cards.
3. Yellow means proof. It is only ever the fill behind a real metric sentence.
4. Type does the branding: one family, Archivo, wide and heavy for the few display lines, normal width for everything else. Hierarchy comes from contrast in size, not from every heading shouting.
5. Still by default: two one-time motion moments in total, both off under reduced motion.

## 2. Color

Light is the default; dark follows `prefers-color-scheme` and the toggle (section 12). Every token is redefined in dark; values that do not change are repeated so the dark block is complete.

### Roles

| Token | Role | Light | Dark |
|---|---|---|---|
| `--surface` | Page ground between tiles; vitrina stage; hover fill on secondary buttons | `#E7E9EE` | `#0D0E12` |
| `--surface-2` | Quiet tile (default tile background) | `#FFFFFF` | `#1A1C22` |
| `--text` | Body and heading text; vitrina leader line and tag edge | `#111318` | `#F1F2F5` |
| `--text-muted` | Context paragraphs, value phrase, secondary text | `#4A4F5B` | `#A8ADBA` |
| `--ink` | Heavy tile (facts), primary button fill | `#111318` | `#EEF0F4` |
| `--on-ink` | Text on `--ink` | `#F2F3F6` | `#111318` |
| `--on-ink-muted` | Labels (`dt`) on `--ink` | `#AEB3BF` | `#4A4F5B` |
| `--accent` | Proof fill only: hero proof tile, case metric block, vitrina tag | `#FFD12E` | `#FFD12E` |
| `--on-accent` | Text on `--accent` | `#1A1500` | `#1A1500` |
| `--border` | Control and chip borders (1px) | `#7A808E` | `#666C7A` |
| `--hairline` | Decorative rings on the vitrina stage; never a control boundary | `#CDD1D9` | `#2A2D35` |
| `--focus` | Focus outline | `#111318` | `#FFD12E` |
| `--required` | Required-field asterisks only; errors use weight, an icon and text, never color alone | `#B42318` | `#F97066` |

There is no link color: links inherit `--text` and are underlined. The ink plays the role an accent color plays elsewhere, so nothing competes with the yellow.

Vitrina illustration tokens (only inside the phone drawing; never used for text or UI):

| Token | Light | Dark |
|---|---|---|
| `--bezel` | `#111318` | `#30333C` |
| `--screen` | `#F6F7F9` | `#15171C` |
| `--screen-item` | `#FFFFFF` | `#20232A` |
| `--skeleton` | `#E1E4EA` | `#272A32` |
| `--skeleton-hi` | `#F3F4F7` | `#3A3E48` |
| `--app-green` | `#0B7A4E` | `#1FA36B` |
| `--app-orange` | `#F77F00` | `#F77F00` |
| `--shadow-device` | `0 28px 56px -28px rgb(17 19 24 / 0.45)` | `0 28px 56px -28px rgb(0 0 0 / 0.85)` |

The green and orange are the CGI app's own colors (Côte d'Ivoire); they exist only on the drawn screen. The site never uses them.

### Contrast (WCAG 2.2 AA)

Computed with the WCAG relative luminance formula from the hex values above. Text needs ≥ 4.5:1, UI (control borders, focus ring, primary fill) ≥ 3:1. Every pair passes in both themes; no token had to change for AA when merging C3 and C4.

| Pair | Use | Light | Dark |
|---|---|---|---|
| `--text` on `--surface` | text | **15.30** | **17.23** |
| `--text` on `--surface-2` | text | **18.58** | **15.21** |
| `--text-muted` on `--surface` | text | **6.75** | **8.59** |
| `--text-muted` on `--surface-2` | text | **8.20** | **7.58** |
| `--on-ink` on `--ink` | text | **16.75** | **16.29** |
| `--on-ink-muted` on `--ink` | text | **8.85** | **7.19** |
| `--on-accent` on `--accent` | text | **12.52** | **12.52** |
| `--required` on `--surface-2` | text | **6.57** | **6.11** |
| `--border` on `--surface` | UI | **3.26** | **3.67** |
| `--border` on `--surface-2` | UI | **3.96** | **3.24** |
| `--focus` on `--surface` | UI | **15.30** | **13.24** |
| `--focus` on `--surface-2` | UI | **18.58** | **11.69** |
| `--ink` (primary button) on `--surface-2` | UI | **18.58** | **14.93** |
| `--text` (vitrina tag edge and leader) on `--surface` (stage) | UI | **15.30** | **17.23** |

Not listed, on purpose: `--accent` against `--surface` or `--surface-2` (1.20 and 1.46 in light). The yellow is a fill behind text, not a boundary that has to be found; the text on it is what must contrast (12.52). Where the yellow sits on the light stage, the vitrina tag gets a 2px `--text` edge so it still reads as a pinned label. `--hairline` and all illustration tokens are decorative.

## 3. Typography

One family: **Archivo** (variable, axes `wdth` 62 to 125 and `wght` 100 to 900). Fallback `system-ui, sans-serif`.

| Use | Width (`font-stretch`) | Weight |
|---|---|---|
| Display: the name (H1), case titles (H1 on case pages), proof numbers (hero, case page, case tile metric, vitrina tag), name marks in header and footer | 125 % | 800 |
| Section titles (`h2`), tile and case headings (`h3`, case page `h2`), next/previous case titles | 100 % | 700 |
| Role line in the H1, button labels, `dd` values, metric sentences, labels | 100 % | 600 |
| Chips, small labels, role/stack line, theme toggle, experience summary | 100 % | 500 |
| Body and context paragraphs | 100 % | 400 |

The width axis is used at exactly two values: 125 for display, 100 for everything else. Display (125) is reserved for the lines in the first row; section titles and tile headings are never set wide, so the name and the proof numbers stay the loudest things on the page.

### Fluid scale

| Token | Value | 320 px | 1440 px | Use |
|---|---|---|---|---|
| `--step--1` | `clamp(0.8125rem, 0.8rem + 0.1vw, 0.875rem)` | 13 | 14 | Chips, labels, meta lines (org, dates, source), role/stack line, toggle. Never smaller. |
| `--step-0` | `clamp(0.9375rem, 0.92rem + 0.1vw, 1rem)` | 15 | 16 | Body, buttons, metric sentences, `dd` values, small tile headings (`Stack principal`) |
| `--step-1` | `clamp(1.0625rem, 1.02rem + 0.2vw, 1.1875rem)` | 17 | 19 | Tile and case headings (`h3`, case `Problema`, `Mi rol`…), value phrase, lead, header name |
| `--step-2` | `clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)` | 20 | 26 | H1 role line, vitrina title, case tile metric numbers, vitrina tag number |
| `--step-3` | `clamp(1.625rem, 1.4rem + 1vw, 2.125rem)` | 26 | 34 | Section titles (`h2`), hero and case page proof numbers |
| `--step-4` | `clamp(2rem, 1.6rem + 1.8vw, 3rem)` | 32 | 48 | Case title (H1 of a case page) |
| `--step-display` | `clamp(2.75rem, 1.8rem + 4.6vw, 5.5rem)` | 44 | 88 | The name only |

Line height: body 1.5, value phrase and lead 1.4, metric sentence 1.3 to 1.35, headings 1.1 (section) to 1.2 (tile), display 0.9 (name) to 1 (case title, numbers). Letter spacing: name −0.04em, other display −0.03em, section titles −0.02em, tile headings −0.01em, body normal.

The H1 is "Leiber Bertel" with the role inside it on its own line; the full name goes only in metadata. Brand names (`Bizagi`, `Quipux`, `CGI Servicios Digitales`) carry `translate="no"`; non-Spanish words carry `lang`.

## 4. Spacing

| Token | rem | px |
|---|---|---|
| `--space-1` | 0.25 | 4 |
| `--space-2` | 0.5 | 8 |
| `--space-3` | 0.75 | 12 |
| `--space-4` | 1 | 16 |
| `--space-5` | 1.25 | 20 |
| `--space-6` | 1.75 | 28 |
| `--space-7` | 2.5 | 40 |
| `--space-8` | 3.5 | 56 |
| `--space-9` | 5 | 80 |

Fluid layout spacing:

| Token | Value | Use |
|---|---|---|
| `--gutter` | `clamp(1rem, 0.6rem + 2vw, 2rem)` | Page side padding (16 px at 320) |
| `--tile-gap` | `clamp(0.5rem, 0.4rem + 0.4vw, 0.75rem)` | Gap between tiles (8 to 12 px); inner padding of case tiles |
| `--tile-pad` | `clamp(1rem, 0.85rem + 0.6vw, 1.5rem)` | Padding of hero, experience, stack, contact and case page tiles (16 to 24 px) |
| `--section-space` | `clamp(2.5rem, 1.8rem + 2.4vw, 4rem)` | Space above each home section title, and below the last section (40 to 64 px) |
| `--control-h` | `44px` | Height of buttons, inputs and text links (the touch target minimum) |
| `--chip-gap` | `0.625rem 0.5rem` | Gap in every wrapping chip list: 10 px between rows, 8 px between chips |
| `--chip-pad` | `0.3125rem 0.75rem` | Inner padding of a chip (5 px by 12 px) |
| `--max` | `70rem` | Page max width, gutters included (1120 px; content 1056 px at 1440) |

Sections are separated by `--section-space` only (one space, not a top plus a bottom padding). Inside a tile, the heading sits `--space-2` to `--space-3` above its content.

## 5. Radii, borders, shadows, z-index

| Token | Value | Use |
|---|---|---|
| `--radius-tile` | 18px | Every tile |
| `--radius-inner` | 12px | Blocks inside a tile: case metric, vitrina stage |
| `--radius-m` | 10px | Buttons, inputs, vitrina tag, skip link |
| `--radius-s` | 6px | Focus outline corners |
| `--radius-pill` | 999px | Chips, theme toggle |

Radii step down by hierarchy: a block inside a tile always has a smaller radius than its tile (18, then 12, then 10), never the same radius nested.

Borders: 1px `--border` on secondary buttons, chips and the toggle; 2px `--text` on the vitrina tag; nothing else has a border. Tiles have no border and no shadow; they separate by fill against `--surface`.

Shadows: `--shadow-device` on the drawn phone only. No other shadow exists in the system.

| Token | Value | Use |
|---|---|---|
| `--z-tag` | 2 | Vitrina tag above the phone (phone is 1, rings 0, inside an isolated stack) |
| `--z-skip` | 100 | Skip link |

No sticky header, so no header layer.

## 6. Breakpoints

| Name | Min width | What changes |
|---|---|---|
| `sm` | 480px (30rem) **container** width | Vitrina switches from stacked tag to side tag (container query on the stage, not the viewport) |
| `md` | 768px | Hero bento 6 columns; cases 2 columns |
| `lg` | 1100px | Hero bento 12 columns; cases 6-column grid (3 per row); vitrina splits into stage and text |
| `xl` | 1120px | The page reaches `--max` (70rem, gutters included); nothing else changes |

CSS custom properties cannot be used inside media queries, so these are documented constants: write the numbers in the queries and keep them in sync with this table. `lg` is 1100, not 1024: at 1024 the 12-column hero squeezes the proof tile below a comfortable measure.

Requirement (spec AC-R1): no horizontal scroll from 320 to 1920 px. The comp was checked on `scrollWidth` at 320, 375, 768, 1024, 1100, 1280 and 1440 in both themes.

## 7. Motion

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 120ms | Secondary button hover background |
| `--dur-wipe` | 700ms | Hero proof tile yellow wipe (delay 150ms, `both`) |
| `--dur-shimmer` | 1400ms | Vitrina skeleton shimmer (delay 400ms, 3 iterations) |
| `--ease-wipe` | `cubic-bezier(.7, 0, .2, 1)` | Wipe |
| `--ease` | `cubic-bezier(.4, 0, .2, 1)` | Everything else |

The whole motion budget is those two moments, each running once per load: the proof tile's yellow fill wipes in from the left (`clip-path`; the text is there from the start) and the two skeleton rows shimmer three times (`transform`), then stop. Neither moves layout. Nothing scrolls into view, counts up, parallaxes or loops.

Reduced motion rule, global and unconditional:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

Every animation must be written so its `animation: none` state is the finished state (the wipe uses `both` fill on a `::before` whose base style is the full yellow).

## 8. Grid rules (the bento)

### Hero

| Tile | < 768 | `md` (6 cols) | `lg` (12 cols) |
|---|---|---|---|
| Name (H1, value phrase) | full | 6 | 8, two rows tall |
| Proof (yellow) | full | 3 | 4 |
| Facts (ink) | full | 3 | 4 |
| Stack (chips) | full | 3 | 4 |
| Actions | full | 3 | 4 |
| Profiles | full | 6 | 4 |

Source order is the reading order above; the grid never reorders. The name tile has `min-height: clamp(14rem, 26vw, 20rem)` and aligns its content to the bottom.

### Cases ("Trabajo seleccionado")

The first case is the featured one and is always the vitrina; the rest are case tiles. At most 6 cases (spec §4), all visible at once, no carousel.

| | < 768 | `md` (2 cols) | `lg` (6 cols) |
|---|---|---|---|
| Vitrina | full | full | full, split 7fr stage / 5fr text |
| Case tile | full | 1 col | 2 cols (three per row) |
| Last row, 1 tile left | — | full | full (6 cols) |
| Last row, 2 tiles left | — | — | 3 cols each |

How 6 cases lay out (vitrina + 5 tiles): on `lg`, the vitrina, then a row of 3, then a row of 2 halves. On `md`, the vitrina, two rows of 2, then 1 full-width tile. On phones, one column. With 4 cases (vitrina + 3), `lg` is one row of 3 and `md` is 2 then 1 full.

The orphan rules are selectors, not per-page classes (the vitrina is child 1, so tiles start at child 2):

```css
/* md */  .case:nth-child(2n):last-child { grid-column: 1 / -1; }
/* lg */  .case, .case:nth-child(2n):last-child { grid-column: span 2; }
          .case:nth-child(3n+2):nth-last-child(2),
          .case:nth-child(3n+2):nth-last-child(2) + .case { grid-column: span 3; }
          .case:nth-child(3n+2):last-child { grid-column: 1 / -1; }
```

Tiles in a row share a height; inside a case tile the text block takes the free space (`grid-template-rows: 1fr auto auto`) so metric blocks and links align along the bottom.

## 9. The vitrina

**When:** only for the featured case, CGI Servicios Digitales, which is public (App Store and Play Store) and whose metric is about something you can see on a screen. One per page. Every other case, including future ones, uses the case tile. A second vitrina would need its own drawn mock and would dilute the first.

**Structure** (DOM order = reading order):

1. `.head`: `h3` title, context, role and stack.
2. `.stage`: a `--surface` block with `--radius-inner`, declared as a container (`container: vitrina / inline-size`). Inside, `.rig` holds the phone, two decorative rings and the tag.
3. `.links`: primary "Leer el caso" plus store buttons.

Below `lg` the three stack in that order; at `lg` the stage takes the left 7fr and the text is vertically centered on the right.

**How the CSS mock is built:**

- No images. The phone is nested `div`s: bezel (`--bezel`, radius 3.2em, padding 0.8em), screen, notch, a green app bar with an orange dot and a white search field, three list items, two skeleton rows and a page indicator.
- Everything inside the phone is sized in `em`, and the phone sets `font-size: calc(var(--phone-w) / 20)`, so the drawing scales as one piece. `--phone-w` uses container units: `clamp(140px, 48cqw, 200px)` stacked, `clamp(180px, 36cqw, 232px)` at the `sm` container width.
- Aspect ratio 9 / 19. The skeleton rows sit at about 58 to 80 % of the phone height; the leader dot lands on the first one.
- Stacked (container < 30rem): the tag overlaps the bottom of the phone (`margin-top: calc(var(--phone-w) * -0.4)`) and a vertical leader rises into the skeleton rows.
- Side (container ≥ 30rem): the tag is absolutely placed right of the phone at `top: 57%`, with a horizontal leader of `var(--lead) + 0.3 × phone width` ending in a 10px dot.
- Only the skeleton shimmer animates (section 7).

**Accessibility:**

- The phone is decorative: `aria-hidden="true"` on `.phone`, no `role="img"`, no alt text. It is a stylized drawing, never a screenshot, and must not look like one.
- The metric is real text in a `<p class="tag">` outside the hidden subtree, so it is read, translated and indexed like any other copy.
- The tag text is `--on-accent` on `--accent` (12.52:1); its 2px `--text` edge keeps it distinct on the light stage.
- "Leer el caso" links carry `aria-describedby` pointing to the case `h3`, so repeated link text stays unambiguous.

## 10. Components

| Component | Spec |
|---|---|
| **Tile** | `--surface-2`, `--radius-tile`, `--tile-pad`, no border or shadow, `min-width: 0`. Variants: `ink` (`--ink` / `--on-ink`), `proof` (yellow, see below). |
| **Proof tile** | Hero and case page. Yellow fill (in the hero, a `::before` that wipes in once); number at `--step-3` display, sentence at `--step-0` 600, source line at `--step--1`. The number is always followed by a full sentence. |
| **Case tile** | Tile with `--tile-gap` padding: head (`h3` at `--step-1` 700, normal width; context `--text-muted`; org and stack chips at `--step--1` 500), optional metric block, links. The vitrina title is `--step-2`. |
| **Metric block** | Inside a case tile: `--accent` fill, `--radius-inner`, padding `--space-3` `--space-4`, number at `--step-2` display plus a sentence at `--step-0` 600. A case without a public metric has **no** metric block; never fill it with "pending" or a non-metric. |
| **Vitrina** | Section 9. |
| **Button, primary** | `--ink` fill, `--on-ink` text, `--radius-m`, min height `--control-h` (44px), 600 weight; hover underlines the label. One per tile at most. |
| **Button, secondary** | Transparent, 1px `--border`, `--text`; hover fills `--surface` over `--dur-fast`. Optional trailing 20px icon (download, LinkedIn, GitHub), `aria-hidden`. |
| **Text link** | Inherits `--text`, underlined, offset 0.2em, 600 weight in case tiles, min height 44px. No arrow glyph. |
| **Chip** | Static list item (not a control): 1px `--border`, `--radius-pill`, `--step--1`, 500 weight, `--chip-pad`; lists wrap with `--chip-gap`. Max 4 in the hero. |
| **Facts list** | `dl` in the ink tile: `dt` at `--step--1` in `--on-ink-muted`, `dd` at `--step-0` 600. |
| **Theme toggle** | Native `button`, pill, 1px `--border`, min height 44px, moon icon plus a constant label ("Tema oscuro"); `aria-pressed="true"` when dark is on. The label never changes, so the state is announced once, by `aria-pressed`. |
| **Skip link** | First focusable element, `--ink` fill, visible on focus, targets `#main`. |
| **Focus** | `:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }` on every control, never removed. Ink in light, yellow in dark. |

Touch targets are ≥ 44 × 44 px everywhere (spec AC-A5); buttons and inputs are `--control-h` (44px) tall.

## 11. Do and don't

Do:

- Lead every case with what was built, for whom, and the measured change, as a full sentence.
- Keep yellow for proof metrics: the hero proof tile, case metric blocks and the vitrina tag. Nothing else.
- Use ink (`--ink`) for emphasis that is not proof: primary actions, the facts tile.
- Let tile weight carry hierarchy: one ink tile and one yellow tile in the hero, the rest quiet.
- Keep display type for the name, case titles and proof numbers; everything else reads at text size.
- Keep the vitrina to the one featured case.

Don't (spec §7 banned patterns, plus this system's own rules):

- No split hero with a photo in a blob.
- No percentage bars or skill meters.
- No decorative "big number + small label"; every number is followed by the sentence that makes it a proof.
- No identical cards with a grey shadow; tiles have no shadow and differ in weight.
- No wide display face on section titles, tile headings or case subheadings, and no text below `--step--1`.
- No uppercase eyebrow over headings.
- No "→" stuck to links.
- No AI clichés: cream + serif + terracotta, black + acid green, broadsheet layouts; no purple-to-blue gradients, no glassmorphism.
- No yellow for buttons, links, highlights, badges, hover states or decoration.
- No second accent color; the app's green and orange stay inside the phone drawing.
- No new animation beyond the two in section 7.
- No screenshots of internal systems (spec §5 confidentiality); the vitrina is a drawing.

## 12. Theme

- Set `data-theme` on `<html>` from an inline script in `<head>` before any CSS paints: query parameter (comps only) → stored choice → `prefers-color-scheme`.
- Declare `<meta name="color-scheme" content="light dark">` and `color-scheme` per theme in CSS.
- `theme-color` meta equals `--surface` of the active theme and is updated by the toggle.
- Dark tokens are written twice: under `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }` and under `:root[data-theme="dark"]`.

## 13. Fonts: self-hosting (ADR-3)

The comps load Archivo from Google Fonts for review only. Production:

- Self-host Archivo (SIL Open Font License) from the upstream variable file `Archivo[wdth,wght]`. Keep **both** axes: `font-stretch: 125%` silently falls back to 100 % (or a synthetic stretch) if the file lacks `wdth`.
- Convert to WOFF2 and subset to Latin plus Latin Extended, since ES, EN, PT and FR copy needs accents, `ç`, `ã`, `õ`, `ô` and `œ`, plus the `−` (U+2212) in metrics and the `·` in role lines. Prefer one variable file over static instances.
- Declare it once:

  ```css
  @font-face {
    font-family: "Archivo";
    src: url("/fonts/archivo-var.woff2") format("woff2");
    font-weight: 100 900;
    font-stretch: 62% 125%;
    font-display: swap;
  }
  ```

- `<link rel="preload" href="/fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin>` in the head of every prerendered page.
- To keep CLS < 0.1 (AC-P2) on swap, add a metric-adjusted fallback face (`local("Arial")` with `size-adjust`, `ascent-override`, `descent-override` tuned to Archivo) ahead of `system-ui` in `--font`.
- Remove the Poppins `@import` and the Google Fonts links; no third-party font requests remain.
