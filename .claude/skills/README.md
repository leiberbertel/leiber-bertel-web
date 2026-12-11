# Claude Code project skills

Vendored UI design skills for the upcoming portfolio redesign. Files copied from upstream are
byte-identical to the pinned commits below; do not edit them in place, re-vendor from a new pinned commit instead.

| Skill | Upstream | Pinned commit | License | Files |
|---|---|---|---|---|
| `frontend-design` | [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) `plugins/frontend-design/skills/frontend-design/` | `c976f697a0dd0ea98e9836908c6954f490674239` | Apache-2.0 (`LICENSE.txt`) | `SKILL.md`, `LICENSE.txt` |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) `skills/web-design-guidelines/` | `18e8440f8e9eebe072fe1617bf19af957e942a97` | No license file upstream (none in the repo at this commit) | `SKILL.md`, `references/command.md` |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `plugin/skills/impeccable/` | `8693e5f8046858886ab24a99ab1051b2ef0797ae` | Apache-2.0 (`LICENSE`, `NOTICE.md` from the repo root) | `reference/**/*.md` only, plus our own `SKILL.md` |

## impeccable: reference-only

Only the Markdown playbooks under `reference/` were copied. Intentionally excluded:

- **Upstream `SKILL.md`**: it requires running the launcher at session start. Replaced by our own `SKILL.md`,
  which maps each command to its reference file and tells the agent to skip launcher steps.
- **`scripts/` and the native engine binary**: executable code we do not want to run from a portfolio repo.
- **Hooks** (design detector on every UI edit) and **agents**: they run code automatically.
- **Telemetry**: the engine has telemetry on by default and some features talk to the network or require sign-in.

As a result, `live`, `generate`, `hooks`, `doctor`, `shot`, `font-fetch` and any `scripts/impeccable <verb>`
step in the references are not available and must be skipped.
