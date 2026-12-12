# CLAUDE.md

## Branching and releases

- `main` is production: Vercel deploys the live site from `main`, so any merge or push to it publishes the site.
- `development` is the integration branch. All work lands there first.
- Never commit or push to `main`, and never open a PR against `main`. Every PR targets `development`.
- Branch from `development` with a Conventional Commits prefix: `feat/...`, `fix/...`, `chore/...`, `docs/...`.
- Write commit messages in English using Conventional Commits (`feat(scope): ...`, `fix(scope): ...`).
- Only the owner promotes `development` → `main`, with a regular merge commit (no squash, no rebase) so the branches don't drift.
- Do not add `Co-Authored-By:` trailers or "Generated with Claude Code" footers to commits or PRs unless the owner asks.
