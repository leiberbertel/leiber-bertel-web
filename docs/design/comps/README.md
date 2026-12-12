# Visual direction comps (redesign phase 2)

Static comps of the hero and one case card, built for the owner to pick a direction.
Spec: [`docs/specs/redesign.md`](../../specs/redesign.md) (§4 content, §7 visual direction, §8 criteria).
These files are not part of the Angular app.

## Chosen direction: [`final.html`](final.html)

The owner picked **C3 · Ficha Bento** as the base for the whole site, plus **C4's vitrina** (the CSS-drawn phone stage with the metric pinned to the work) only for the featured case, CGI Servicios Digitales. `final.html` merges both: C3's hero bento unchanged, then "Trabajo seleccionado" with the CGI vitrina rebuilt in C3's tokens, type and radii (its metric tag is yellow, because yellow means proof) followed by three C3 case tiles (Plataforma Quipux, Multi-agentes con SDD, Patios y Grúas). The app's green and orange appear only inside the phone drawing. Motion is still C3's one-time yellow wipe plus C4's three shimmer cycles, nothing else.

The design system for the build phases is [`../DESIGN.md`](../DESIGN.md), derived from `final.html`: tokens with AA ratios, type scale, spacing, radii, breakpoints, motion, bento grid rules, the vitrina component, component inventory, do and don't, and font self-hosting. The rest of this file documents the exploration that led to it; A, B, C, C2 and C4 are kept for reference only.

Open any file directly in a browser. Theme follows `prefers-color-scheme` (C2 is dark-first: dark unless the visitor prefers light); the header button toggles it, and `?theme=light` or `?theme=dark` forces one.
Each file starts with an HTML comment holding the rationale and font choice, then its tokens as CSS custom properties.

## Compact pass: [`compact.html`](compact.html)

The live site read as too big: every heading used the wide display face at a large size, tiles had generous padding, the case metrics were display-sized and content ran 1440 px wide. `compact.html` keeps the same layout, content and components and only changes scale and density: the wide face stays for the name, case titles and proof numbers; section titles, tile headings and case subheadings go to normal width at text-like sizes; content is capped at 1120 px; tiles, gaps, radii, section spacing and controls are tighter. It is a static snapshot of the prerendered Spanish build (home plus the CGI case, `?page=case`), so the strings are the real content. The scale is in [`../DESIGN.md`](../DESIGN.md) §3 to §5.

## Round 2: the C family

The owner liked C's direction (product sheet, profile panel with the facts a tech lead checks, the metric as first proof, a pattern that scales to a 4 to 6 case grid) and asked for bolder takes on it. C2, C3 and C4 each push one axis further:

- **C2** pushes craft: dark-first, hairlines, a measuring grid and one refined micro-interaction.
- **C3** pushes type and composition: the hero becomes a bento of tiles with very different weights.
- **C4** pushes the work: the case card is a product surface with a CSS-drawn app screen, and it sits in the first viewport.

From this round on, the H1 is **"Leiber Bertel"**; the full name (Leiber Abraham Bertel Semprún) goes only in metadata (`<meta name="author">` here; `title`, Open Graph and JSON-LD in production). C was updated to match; A and B are left as they were in round 1.

## Comparison

| Comp | Character | Fonts | Accent | Motion | Risk |
|---|---|---|---|---|---|
| A · Índice | Swiss index: name set huge across the width, strict 12-column grid, low density, ruled case row with a definition list | Schibsted Grotesk | Petrol blue `#0B5F70` / dark `#6FCADB` | Name rises once on load | Very quiet; the metric is less loud than in the C family |
| B · Orquídea | Warm and centered, single column, serif voice, one rounded tinted case card with a phone placeholder | Literata + Atkinson Hyperlegible Next | Orchid magenta `#9B1B5A` / dark `#F29AC6` | Hero fades in once | Least technical read; a centered layout scales poorly to a 4 to 6 case grid |
| C · Ficha | Split hero with a compact profile panel, high density, radii by hierarchy, the case card reuses the panel pattern | Bricolage Grotesque + IBM Plex Sans | Violet `#5A2FD6` / dark `#B49CFF`, yellow `#FFD43B` proof blocks | Panel slides in once | Clear but not memorable (owner feedback); closest to a generic product page |
| C2 · Ficha Taller | Dark-first developer-tool feel: graphite surface, faint measuring grid fading under the hero, 1px hairlines instead of shadows, a spec-readout panel; case grid with layout slots for cases 2 and 3 | Geist | Azure `#45B8FF` on dark / `#0064B0` on light | The −60 % counts up once on load (tabular figures in a fixed-width box, no shift); the case card lights its border and result line on hover or focus | Dark-first can read as "another dev-tool landing" if the type isn't sharp; the subtle grid and hairlines disappear on low-quality screens |
| C3 · Ficha Bento | Bold, confident: "Leiber Bertel" in an expanded heavy grotesque filling a big tile, then an ink tile (facts), a yellow tile (−60 % proof), quiet tiles (stack, actions, profiles); cases become half-width tiles of the same bento | Archivo (width 125 / weight 800 display, width 100 body) | Signal yellow `#FFD12E` as a fill only; ink `#111318` (inverted in dark) for actions and links | The proof tile's yellow wipes in once from the left; text is there from the start | Bento grids are a current trend and can date; the loud yellow must stay limited to proof; tile rhythm needs care between 768 and 1100 px |
| C4 · Ficha Vitrina | The work is the hero: compact intro and profile panel on the left, the CGI Servicios Digitales card on the right as a product surface with a phone drawn only in CSS, its screen showing progressive loading and pagination, and the −40 % tag pinned to the loading rows with a leader line | Sora + Hanken Grotesk | Côte d'Ivoire orange `#A84F00` on light / `#FF9C45` on dark, with a deep green on the app screen | The skeleton rows shimmer three times, then stop | Each future case needs its own drawn mock (more design work per case); the stylized screen must not be mistaken for a real screenshot; heavier first viewport on mobile |

All comps use the exact hero copy from the spec, the meta line "Bizagi · Medellín, Colombia · Remoto o híbrido" (location from the current site), at most 4 technologies, and the CGI Servicios Digitales case. Store and CV links are placeholders (`#`). Dashed "Espacio de la maqueta para el caso N" tiles in C2 and C3 only show how the grid scales; they are not content.

### Banned patterns (spec §7), checked

No split hero with a photo blob, no % bars, no decorative big number with a small label (every metric is a full sentence and is the real proof), no identical cards with a grey shadow, no uppercase eyebrows, no "→" on links, no purple-to-blue gradients or glassmorphism, and none of the cream + serif + terracotta, black + acid green or broadsheet looks.

### Shared quality floor

- Skip link, one `h1` (name with the role inside it), `h2`/`h3` hierarchy, `lang="es"`, `translate="no"` on brand names.
- Visible `:focus-visible` outline on every control (C2 also outlines the whole case card when its link has focus); touch targets ≥ 44 px.
- Theme set in `<head>` before render (no flash), `color-scheme` and `theme-color` declared and updated by the toggle.
- At most two motion moments per comp, none of which moves layout; everything is disabled under `prefers-reduced-motion: reduce` (C2's counter then shows the final value).
- No JS framework; a few lines of vanilla JS for the theme toggle and C2's counter; inline SVG icons; no images (B and C4 use drawn placeholders or illustrations, never screenshots).
- No horizontal scroll at 320, 375, 768, 1024, 1280 and 1440 px in either theme (checked on `scrollWidth` when rendering).

## Contrast (WCAG 2.2 AA)

Computed from the token values in each file with the WCAG relative luminance formula. Text pairs need ≥ 4.5:1, UI pairs (control borders, focus ring, tiles and tags that carry text) ≥ 3:1. Every pair passes in both themes.

Not listed, on purpose: C2's `--hairline` and `--grid-line` (decorative dividers and texture, never the only boundary of a control); C3's `--accent` yellow against the page (a decorative tile fill, never text or a control; the text on it, `--on-accent` on `--accent`, is listed); C4's app-screen colors (part of the illustration, which carries no text).

### A · Índice

| Pair | Use | Light | Dark |
|---|---|---|---|
| `--text` on `--surface` | text ≥4.5 | #0E1B24 / #F5F7F8: **16.27** pass | #E6EEF2 / #0C161D: **15.57** pass |
| `--text` on `--surface-2` | text ≥4.5 | #0E1B24 / #FFFFFF: **17.49** pass | #E6EEF2 / #13212A: **13.98** pass |
| `--text-muted` on `--surface` | text ≥4.5 | #4A5863 / #F5F7F8: **6.82** pass | #9FB0BA / #0C161D: **8.18** pass |
| `--text-muted` on `--surface-2` | text ≥4.5 | #4A5863 / #FFFFFF: **7.32** pass | #9FB0BA / #13212A: **7.35** pass |
| `--accent` on `--surface` | text ≥4.5 | #0B5F70 / #F5F7F8: **6.77** pass | #6FCADB / #0C161D: **9.71** pass |
| `--accent` on `--surface-2` | text ≥4.5 | #0B5F70 / #FFFFFF: **7.28** pass | #6FCADB / #13212A: **8.72** pass |
| `--on-accent` on `--accent` | text ≥4.5 | #FFFFFF / #0B5F70: **7.28** pass | #06222A / #6FCADB: **8.78** pass |
| `--border` on `--surface` | UI ≥3 | #7D8B95 / #F5F7F8: **3.26** pass | #5F7380 / #0C161D: **3.70** pass |
| `--border` on `--surface-2` | UI ≥3 | #7D8B95 / #FFFFFF: **3.50** pass | #5F7380 / #13212A: **3.32** pass |
| `--focus` on `--surface` | UI ≥3 | #0B5F70 / #F5F7F8: **6.77** pass | #6FCADB / #0C161D: **9.71** pass |
| `--focus` on `--surface-2` | UI ≥3 | #0B5F70 / #FFFFFF: **7.28** pass | #6FCADB / #13212A: **8.72** pass |

### B · Orquídea

| Pair | Use | Light | Dark |
|---|---|---|---|
| `--text` on `--surface` | text ≥4.5 | #261A23 / #FBF6F9: **15.67** pass | #F5EBF1 / #1A1219: **15.76** pass |
| `--text` on `--surface-2` | text ≥4.5 | #261A23 / #F3E7EE: **13.93** pass | #F5EBF1 / #261A25: **14.35** pass |
| `--text-muted` on `--surface` | text ≥4.5 | #5D4D59 / #FBF6F9: **7.36** pass | #C4B1BE / #1A1219: **9.07** pass |
| `--text-muted` on `--surface-2` | text ≥4.5 | #5D4D59 / #F3E7EE: **6.54** pass | #C4B1BE / #261A25: **8.26** pass |
| `--accent` on `--surface` | text ≥4.5 | #9B1B5A / #FBF6F9: **7.28** pass | #F29AC6 / #1A1219: **8.92** pass |
| `--accent` on `--surface-2` | text ≥4.5 | #9B1B5A / #F3E7EE: **6.48** pass | #F29AC6 / #261A25: **8.13** pass |
| `--on-accent` on `--accent` | text ≥4.5 | #FFFFFF / #9B1B5A: **7.78** pass | #2B0C1C / #F29AC6: **8.71** pass |
| `--border` on `--surface` | UI ≥3 | #8A7785 / #FBF6F9: **3.89** pass | #826F7E / #1A1219: **3.95** pass |
| `--border` on `--surface-2` | UI ≥3 | #8A7785 / #F3E7EE: **3.46** pass | #826F7E / #261A25: **3.60** pass |
| `--focus` on `--surface` | UI ≥3 | #9B1B5A / #FBF6F9: **7.28** pass | #F29AC6 / #1A1219: **8.92** pass |
| `--focus` on `--surface-2` | UI ≥3 | #9B1B5A / #F3E7EE: **6.48** pass | #F29AC6 / #261A25: **8.13** pass |

### C · Ficha

| Pair | Use | Light | Dark |
|---|---|---|---|
| `--text` on `--surface` | text ≥4.5 | #14161C / #EEF0F4: **15.85** pass | #ECEDF5 / #111320: **15.82** pass |
| `--text` on `--surface-2` | text ≥4.5 | #14161C / #FFFFFF: **18.08** pass | #ECEDF5 / #1B1E2E: **14.15** pass |
| `--text-muted` on `--surface` | text ≥4.5 | #4A4F5C / #EEF0F4: **7.18** pass | #A9ADC2 / #111320: **8.30** pass |
| `--text-muted` on `--surface-2` | text ≥4.5 | #4A4F5C / #FFFFFF: **8.19** pass | #A9ADC2 / #1B1E2E: **7.43** pass |
| `--accent` on `--surface` | text ≥4.5 | #5A2FD6 / #EEF0F4: **6.54** pass | #B49CFF / #111320: **8.03** pass |
| `--accent` on `--surface-2` | text ≥4.5 | #5A2FD6 / #FFFFFF: **7.47** pass | #B49CFF / #1B1E2E: **7.19** pass |
| `--on-accent` on `--accent` | text ≥4.5 | #FFFFFF / #5A2FD6: **7.47** pass | #1A0F45 / #B49CFF: **7.63** pass |
| `--border` on `--surface` | UI ≥3 | #7C8191 / #EEF0F4: **3.40** pass | #686D85 / #111320: **3.62** pass |
| `--border` on `--surface-2` | UI ≥3 | #7C8191 / #FFFFFF: **3.88** pass | #686D85 / #1B1E2E: **3.24** pass |
| `--focus` on `--surface` | UI ≥3 | #5A2FD6 / #EEF0F4: **6.54** pass | #B49CFF / #111320: **8.03** pass |
| `--focus` on `--surface-2` | UI ≥3 | #5A2FD6 / #FFFFFF: **7.47** pass | #B49CFF / #1B1E2E: **7.19** pass |
| `--on-highlight` on `--highlight` | text ≥4.5 | #1C1600 / #FFD43B: **12.66** pass | #1C1600 / #FFD43B: **12.66** pass |

### C2 · Ficha Taller

| Pair | Use | Light | Dark |
|---|---|---|---|
| `--text` on `--surface` | text ≥4.5 | #101318 / #F3F5F8: **17.04** pass | #EDEFF3 / #0E1013: **16.55** pass |
| `--text` on `--surface-2` | text ≥4.5 | #101318 / #FFFFFF: **18.61** pass | #EDEFF3 / #16191E: **15.30** pass |
| `--text-muted` on `--surface` | text ≥4.5 | #4C5461 / #F3F5F8: **7.00** pass | #9BA2AE / #0E1013: **7.42** pass |
| `--text-muted` on `--surface-2` | text ≥4.5 | #4C5461 / #FFFFFF: **7.64** pass | #9BA2AE / #16191E: **6.86** pass |
| `--accent` on `--surface` | text ≥4.5 | #0064B0 / #F3F5F8: **5.57** pass | #45B8FF / #0E1013: **8.67** pass |
| `--accent` on `--surface-2` | text ≥4.5 | #0064B0 / #FFFFFF: **6.09** pass | #45B8FF / #16191E: **8.02** pass |
| `--on-accent` on `--accent` | text ≥4.5 | #FFFFFF / #0064B0: **6.09** pass | #04192A / #45B8FF: **8.11** pass |
| `--border` on `--surface` | UI ≥3 | #7E8695 / #F3F5F8: **3.35** pass | #646C79 / #0E1013: **3.60** pass |
| `--border` on `--surface-2` | UI ≥3 | #7E8695 / #FFFFFF: **3.66** pass | #646C79 / #16191E: **3.32** pass |
| `--focus` on `--surface` | UI ≥3 | #0064B0 / #F3F5F8: **5.57** pass | #45B8FF / #0E1013: **8.67** pass |
| `--focus` on `--surface-2` | UI ≥3 | #0064B0 / #FFFFFF: **6.09** pass | #45B8FF / #16191E: **8.02** pass |

### C3 · Ficha Bento

| Pair | Use | Light | Dark |
|---|---|---|---|
| `--text` on `--surface` | text ≥4.5 | #111318 / #E7E9EE: **15.30** pass | #F1F2F5 / #0D0E12: **17.23** pass |
| `--text` on `--surface-2` | text ≥4.5 | #111318 / #FFFFFF: **18.58** pass | #F1F2F5 / #1A1C22: **15.21** pass |
| `--text-muted` on `--surface` | text ≥4.5 | #4A4F5B / #E7E9EE: **6.75** pass | #A8ADBA / #0D0E12: **8.59** pass |
| `--text-muted` on `--surface-2` | text ≥4.5 | #4A4F5B / #FFFFFF: **8.20** pass | #A8ADBA / #1A1C22: **7.58** pass |
| `--on-accent` on `--accent` | text ≥4.5 | #1A1500 / #FFD12E: **12.52** pass | #1A1500 / #FFD12E: **12.52** pass |
| `--border` on `--surface` | UI ≥3 | #7A808E / #E7E9EE: **3.26** pass | #666C7A / #0D0E12: **3.67** pass |
| `--border` on `--surface-2` | UI ≥3 | #7A808E / #FFFFFF: **3.96** pass | #666C7A / #1A1C22: **3.24** pass |
| `--focus` on `--surface` | UI ≥3 | #111318 / #E7E9EE: **15.30** pass | #FFD12E / #0D0E12: **13.24** pass |
| `--focus` on `--surface-2` | UI ≥3 | #111318 / #FFFFFF: **18.58** pass | #FFD12E / #1A1C22: **11.69** pass |
| `--on-ink` on `--ink` | text ≥4.5 | #F2F3F6 / #111318: **16.75** pass | #111318 / #EEF0F4: **16.29** pass |
| `--on-ink-muted` on `--ink` | text ≥4.5 | #AEB3BF / #111318: **8.85** pass | #4A4F5B / #EEF0F4: **7.19** pass |
| `--ink` on `--surface` | UI ≥3 | #111318 / #E7E9EE: **15.30** pass | #EEF0F4 / #0D0E12: **16.91** pass |

### C4 · Ficha Vitrina

| Pair | Use | Light | Dark |
|---|---|---|---|
| `--text` on `--surface` | text ≥4.5 | #15171B / #F3F4F6: **16.31** pass | #EEF0F2 / #101214: **16.43** pass |
| `--text` on `--surface-2` | text ≥4.5 | #15171B / #FFFFFF: **17.94** pass | #EEF0F2 / #191C1F: **14.98** pass |
| `--text-muted` on `--surface` | text ≥4.5 | #4D525C / #F3F4F6: **7.13** pass | #A6ACB5 / #101214: **8.21** pass |
| `--text-muted` on `--surface-2` | text ≥4.5 | #4D525C / #FFFFFF: **7.84** pass | #A6ACB5 / #191C1F: **7.49** pass |
| `--accent` on `--surface` | text ≥4.5 | #A84F00 / #F3F4F6: **5.04** pass | #FF9C45 / #101214: **9.02** pass |
| `--accent` on `--surface-2` | text ≥4.5 | #A84F00 / #FFFFFF: **5.55** pass | #FF9C45 / #191C1F: **8.22** pass |
| `--on-accent` on `--accent` | text ≥4.5 | #FFFFFF / #A84F00: **5.55** pass | #241000 / #FF9C45: **8.78** pass |
| `--border` on `--surface` | UI ≥3 | #7D828D / #F3F4F6: **3.50** pass | #646A74 / #101214: **3.45** pass |
| `--border` on `--surface-2` | UI ≥3 | #7D828D / #FFFFFF: **3.85** pass | #646A74 / #191C1F: **3.14** pass |
| `--focus` on `--surface` | UI ≥3 | #A84F00 / #F3F4F6: **5.04** pass | #FF9C45 / #101214: **9.02** pass |
| `--focus` on `--surface-2` | UI ≥3 | #A84F00 / #FFFFFF: **5.55** pass | #FF9C45 / #191C1F: **8.22** pass |
| `--on-tag` on `--tag` | text ≥4.5 | #FFFFFF / #15171B: **17.94** pass | #15171B / #EEF0F2: **15.71** pass |
| `--tag` on `--stage` | UI ≥3 | #15171B / #DFE9E3: **14.44** pass | #EEF0F2 / #12251C: **14.06** pass |

## Notes carried into `DESIGN.md`

- Fonts load from Google Fonts here only for review; production self-hosts the chosen files (spec ADR-3).
- Each comp declares breakpoints as a comment (sm 480, md 768, lg 1024, xl 1440) and motion durations as `--dur-*` tokens; z-index is a single token for now.
- C2's `?t=0..1` URL parameter only freezes the counter for screenshots; it is not part of the design.
