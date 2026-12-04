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

## Phase 1.5 — CI-gated deploys  `[thomascrowe]`, reusable job in devenv
- [ ] [setup] Netlify: stop auto-builds on push (Build settings → "Stop builds"); create `NETLIFY_AUTH_TOKEN` + `NETLIFY_SITE_ID` secrets
- [ ] [you] `[devenv]` Reusable `netlify-deploy.yml`: build once → upload artifact → `netlify deploy` the same artifact
      (prod only after `node-ci` passes on `main`; preview deploy per PR with URL commented on the PR)
- [ ] [setup] GitHub `production` environment (deploy history; optional required reviewer = Thomas)
- [ ] [you] Lock `images.remotePatterns` to real image hosts (currently `**` = open image proxy on our quota)
- Host stays Netlify for now; revisit Vercel / Cloudflare once server features (Phase 8) show real needs

## Phase 2 — Shared configs & local guardrails  `[devenv]` → consumed by thomascrowe
- [x] [you] Shareable ESLint flat config preset (+ typescript-eslint strictTypeChecked)
- [x] [you] lefthook preset: pre-commit lint/typecheck staged; commit-msg commitlint (Conventional Commits)
- [x] [you] Formatter ADR: Prettier vs Biome → [ADR 0001](adr/0001-formatter.md) proposes Prettier
- [ ] [you] `@wtcrowe4/prettier-config` + lefthook format job (after ADR 0001 accepted)
- [ ] [setup] Publish `@wtcrowe4/*` presets to npm (or fold into Phase 6 release-please)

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

## Phase 8 — Server-side features  `[thomascrowe]` (pick in order; each is its own PR)
- [ ] [you] Contact form: Server Action + zod validation + Turnstile + rate limit → email/Discord webhook (warm-up)
- [ ] [you] "How I build" live dashboard: server fetches GitHub Actions/PR stats + Lighthouse results, cached w/ revalidate
- [ ] [you] Sawgrass 17 "hit the island" challenge: visitor shot → server re-simulates the physics (anti-cheat) →
      Postgres leaderboard (Netlify DB / Neon free tier), GitHub OAuth sign-in, per-IP rate limit
- [ ] [you] "Ask about my work" AI chat: Claude API (Haiku) via route handler, streaming, answers grounded in
      resume/project content, hard monthly spend cap + rate limit (only non-$0 item — decide first)
- [ ] Decide host after these exist: Netlify (stay) vs Vercel (best Next fidelity) vs Cloudflare (OpenNext, edge)

## Later (separate track)
- [ ] Native Docker Engine in WSL Ubuntu; retire Docker Desktop WSL integration (removes dangling `_docker` completion)
