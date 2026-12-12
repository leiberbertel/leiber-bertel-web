# Visual direction comps (redesign phase 2)

Three static comps of the hero and one case card, built for the owner to pick a direction.
Spec: [`docs/specs/redesign.md`](../../specs/redesign.md) (§4 content, §7 visual direction, §8 criteria).
After the pick, a follow-up task writes `DESIGN.md` from the chosen file's tokens. These files are not part of the Angular app.

Open any file directly in a browser. Theme follows `prefers-color-scheme`; the header button toggles it, and `?theme=light` or `?theme=dark` forces one.
Each file starts with an HTML comment holding the rationale and font choice, then its tokens as CSS custom properties.

## Comparison

| | A · Índice | B · Orquídea | C · Ficha |
|---|---|---|---|
| Character | Swiss index: the name set huge across the width, a strict 12-column grid, low density, ruled case row with a definition list | Warm and centered: a letter of introduction, single column, serif voice, one rounded tinted case card with a phone placeholder | Product sheet: split hero with a compact profile panel, high density, radii by hierarchy, the case card reuses the panel pattern |
| Fonts | Schibsted Grotesk (one family) | Literata (display, optical sizes) + Atkinson Hyperlegible Next (body/UI) | Bricolage Grotesque (display, condensed width) + IBM Plex Sans (body/UI) |
| Accent | Petrol blue `#0B5F70` / dark `#6FCADB` | Orchid magenta `#9B1B5A` / dark `#F29AC6` | Electric violet `#5A2FD6` / dark `#B49CFF`, plus signal yellow `#FFD43B` for proof blocks |
| Density | Low | Low to medium | High |
| Risk | Very quiet; the long name dominates at mobile (4 lines) and the metric is less loud than in C | Most "personal" and least technical read; centered layout scales poorly to a 4 to 6 case grid; serif may read as editorial | Yellow proof block is loud and must stay rare; split hero needs care between 768 and 1024 px; closest to a generic product page if overused |

All three use the exact hero copy from the spec, the meta line "Bizagi · Medellín, Colombia · Remoto o híbrido" (location from the current site), at most 4 technologies, and the CGI Servicios Digitales case. The full name follows the CV file name with the Spanish accent: "Leiber Abraham Bertel Semprún". Store and CV links are placeholders (`#`).

### Banned patterns (spec §7), checked

No split hero with a photo blob, no % bars, no decorative big number with a small label (metrics are full sentences), no identical cards with a grey shadow, no uppercase eyebrows, no "→" on links, and none of the cream + serif + terracotta, black + acid green or broadsheet looks.

### Shared quality floor

- Skip link, one `h1` (name with the role inside it), `h2`/`h3` hierarchy, `lang="es"`, `translate="no"` on brand names.
- Visible `:focus-visible` outline (3px, `--focus`) on every control; touch targets ≥ 44 px.
- Theme set in `<head>` before render (no flash), `color-scheme` and `theme-color` declared and updated by the toggle.
- One motion moment per comp; everything is disabled under `prefers-reduced-motion: reduce`.
- No JS framework; inline SVG icons only; no images (B uses a drawn placeholder for a future store screenshot).
- No horizontal scroll at 375 and 1440 px (checked on `scrollWidth` when rendering).

## Contrast (WCAG 2.2 AA)

Computed from the token values in each file with the WCAG relative luminance formula. Text pairs need ≥ 4.5:1, UI pairs (control borders, focus ring) ≥ 3:1. Every pair passes in both themes.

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

## Notes for `DESIGN.md`

- Fonts load from Google Fonts here only for review; production self-hosts the chosen files (spec ADR-3).
- Each comp declares breakpoints as a comment (sm 480, md 768, lg 1024, xl 1440) and motion durations as `--dur-*` tokens; z-index is a single `--z-header` for now.
