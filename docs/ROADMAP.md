# devenv roadmap

**devenv** = the reusable environment + quality pipeline (the product).
**thomascrowe** (portfolio) = first consumer / practice ground.

Legend: **[you]** = Thomas writes it, Claude guides/reviews · **[setup]** = account/secret/GitHub settings.
Each item lands as its own PR in the repo named in brackets.

## Phase 0 — Hygiene  `[thomascrowe]`
- [ ] [you] Unstage `.idea/` (WebStorm staged it), add to `.gitignore`; decide `qodana.yaml`
- [ ] [you] Fix lint: Next 16 removed `next lint`, no `eslint.config.*` → flat config, `"lint": "eslint ."`
- [ ] [you] `"typecheck": "tsc --noEmit"`; pin Node (`engines` + `.nvmrc`/`mise.toml`)

## Phase 1 — CI baseline + AI reviewer
- [ ] [you] `[devenv]` Reusable workflow `.github/workflows/node-ci.yml` (`on: workflow_call`):
      setup-node w/ cache → `npm ci` → lint → typecheck → build; least-privilege `permissions:`
- [ ] [you] `[thomascrowe]` Thin `ci.yml` that `uses: wtcrowe4/devenv/.github/workflows/node-ci.yml@<sha>`
- [ ] [setup] `claude setup-token` → secret `CLAUDE_CODE_OAUTH_TOKEN`; install Claude GitHub App
- [ ] [you] `[devenv]` Reusable `claude-review.yml` + `[thomascrowe]` caller + repo `CLAUDE.md` review rules
- [ ] [setup] `[thomascrowe]` Ruleset on `main`: PR required, CI green, no force-push

## Phase 2 — Shared configs & local guardrails  `[devenv]` → consumed by thomascrowe
- [ ] [you] Shareable ESLint flat config preset (+ typescript-eslint strictTypeChecked)
- [ ] [you] lefthook preset: pre-commit lint/typecheck staged; commit-msg commitlint (Conventional Commits)
- [ ] [you] Formatter ADR: Prettier vs Biome

## Phase 3 — Tests  `[thomascrowe]`, reusable job in devenv
- [ ] [you] Vitest + Testing Library; coverage in CI
- [ ] [you] Playwright smoke (home, Sawgrass 17 viz renders, no console errors) vs Netlify deploy preview

## Phase 4 — Security & supply chain  (both repos)
- [ ] [setup] CodeQL default setup, secret scanning + push protection
- [ ] [you] Renovate shared preset in devenv; gitleaks in CI; actions pinned to SHAs; OpenSSF Scorecard + badge

## Phase 5 — Quality & performance
- [ ] [setup] SonarQube Cloud (free, public) + PR decoration + badge
- [ ] [you] Lighthouse CI perf budgets (3D pages), bundle-size check

## Phase 6 — Release & reproducibility
- [ ] [you] release-please (changelog/tags from Conventional Commits) — versioned devenv releases consumers pin to
- [ ] [you] `.devcontainer/` (Codespaces-ready)

## Phase 7 — Environment layer & showcase  `[devenv]`
- [ ] [you] Port sanitized bits of private dev-config: bootstrap.sh/ps1, zsh, herdr + systemd unit,
      VS Code/WebStorm settings, workspace templates, Game Mode script. Never publish dev-config itself.
- [ ] [you] CI for devenv itself: shellcheck, PSScriptAnalyzer, bootstrap smoke test in clean Ubuntu container
- [ ] `docs/adr/` decision records; gitleaks full-history scan before going public
- [ ] "How I build" page on the portfolio: pipeline diagram, badges, real Lighthouse numbers

## Later (separate track)
- [ ] Native Docker Engine in WSL Ubuntu; retire Docker Desktop WSL integration (removes dangling `_docker` completion)
