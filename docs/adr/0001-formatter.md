# ADR 0001: Formatter — Prettier vs Biome

- **Status:** Proposed (accept by merging the PR that adds it)
- **Date:** 2026-12-04
- **Deciders:** Thomas Crowe

## Context

devenv ships a shared ESLint preset built on **typescript-eslint `strictTypeChecked`**
(see `packages/eslint-config`). Those type-aware rules (`no-floating-promises`,
`no-unnecessary-condition`, `no-misused-promises`, …) are the main reason we lint, and
ESLint + typescript-eslint is the only mature place they live. **So ESLint stays no
matter what.** The question is only which tool *formats* code.

The first consumer (thomascrowe) is Next.js 16 + React 19 + TypeScript + **Tailwind v4**,
with Markdown, JSON, YAML and CSS in the repo.

Candidates, checked against the versions current today (Prettier 3.10.2,
prettier-plugin-tailwindcss 0.8.1, Biome 2.6.10):

| | Prettier 3.10 | Biome 2.6 |
|---|---|---|
| Speed | Node, single-threaded; fine for a repo this size (< 1s on staged files) | Rust, multi-threaded; roughly 10–25× faster |
| Languages | JS/TS/JSX, CSS, JSON, Markdown, YAML, HTML, GraphQL | JS/TS/JSX, CSS, JSON, GraphQL, **Markdown and YAML now too** (verified locally) |
| Tailwind class sorting | `prettier-plugin-tailwindcss`, **maintained by Tailwind Labs**, runs as part of formatting | `useTailwindSortedClasses` is a **lint rule in the `nursery` group** (unstable), with an **unsafe** fix, severity `info` by default (verified with `biome explain`) |
| Overlap with ESLint | None — Prettier only formats; ESLint's recommended configs no longer ship formatting rules | Biome is also a linter. Running it alongside ESLint means two linters with overlapping rules unless you turn Biome's linter off |
| Main selling point | De-facto standard; every editor, Next.js example and tutorial assumes it | **One tool replaces ESLint + Prettier** |
| Config | `.prettierrc` + plugins | `biome.json` |

## Decision

**Use Prettier** (+ `prettier-plugin-tailwindcss`) as the formatter. ESLint keeps doing
all linting.

## Reasons

1. **Biome's big win doesn't apply to us.** "One tool instead of two" only pays off if
   Biome *replaces* ESLint. It can't replace `strictTypeChecked` (its type-aware rules
   are partial), so we'd run ESLint **and** Biome — still two tools, just different ones,
   with a linter we have to switch off.
2. **Tailwind ordering is official and stable on Prettier.** Tailwind Labs maintains the
   Prettier plugin. Biome's equivalent is a nursery lint rule with an unsafe fix, so it can
   change or break between minor versions. Class ordering is the formatting feature this
   portfolio touches most.
3. **Speed doesn't matter at this size.** lefthook only formats staged files, so Prettier
   costs well under a second. Biome being 20× faster saves time we wouldn't notice.
4. **Learning value.** Prettier + ESLint is what nearly every tutorial, Next.js example
   and job codebase uses. While re-learning, the familiar setup is easier to find help for.

## Consequences

- Add a shared Prettier config (`@wtcrowe4/prettier-config`) and a `format` job to the
  lefthook preset in a follow-up PR, once this ADR is accepted.
- **No `eslint-config-prettier` is needed today.** Neither `@eslint/js` recommended nor
  `strictTypeChecked` contains formatting rules. Add it only if someone layers in a
  stylistic plugin later.
- Formatting is slower than Biome. Accepted.

## Revisit when

- Biome's `useTailwindSortedClasses` leaves `nursery` with a safe fix, **and/or**
- Biome's type-aware linting covers the `strictTypeChecked` rules we depend on (then Biome
  could replace both tools and its main advantage becomes real), **or**
- typescript-eslint itself moves to the native TypeScript 7 toolchain, which would also
  change the speed picture.
