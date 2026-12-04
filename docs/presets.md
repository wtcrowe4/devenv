# Shared presets

| Package | What | Source |
|---|---|---|
| `@wtcrowe4/eslint-config` | ESLint flat config: `@eslint/js` recommended + typescript-eslint `strictTypeChecked` | `packages/eslint-config` |
| `@wtcrowe4/commitlint-config` | Conventional Commits (`@commitlint/config-conventional`, long body lines allowed) | `packages/commitlint-config` |
| `@wtcrowe4/lefthook-config` | Git hooks: pre-commit ESLint (staged) + typecheck, commit-msg commitlint | `packages/lefthook-config` |

All three are npm packages, so a consumer pins them through `package-lock.json`, not a
mutable git tag.

> **Not on npm yet.** Until they're published (manually or via release-please in Phase 6),
> a consumer can install the tarballs from `npm pack -w packages/<name>`, or wait.

## Adopting in a consumer (e.g. thomascrowe)

### 1. Install

```sh
npm i -D @wtcrowe4/eslint-config @wtcrowe4/commitlint-config @wtcrowe4/lefthook-config \
  eslint typescript@~6.0 lefthook @commitlint/cli
```

`typescript` must be `<6.1`. typescript-eslint 8.x doesn't support TypeScript 7 yet. TS 7.1
can be used through the `@typescript/native` alias once it's stable.

### 2. `eslint.config.js`

```js
import { createConfig } from "@wtcrowe4/eslint-config";

export default createConfig({ tsconfigRootDir: import.meta.dirname });
```

For Next.js, put Next's rules after the preset. Later entries win.

```js
import { defineConfig } from "eslint/config";
import next from "eslint-config-next";
import { createConfig } from "@wtcrowe4/eslint-config";

export default defineConfig(
  createConfig({ tsconfigRootDir: import.meta.dirname }),
  next,
);
```

### 3. `commitlint.config.js`

```js
export default { extends: ["@wtcrowe4/commitlint-config"] };
```

### 4. `lefthook.yml`

```yaml
extends:
  - node_modules/@wtcrowe4/lefthook-config/lefthook.yml
```

Then `npx lefthook install` once per clone. Adding `"prepare": "lefthook install"` to
`package.json` scripts installs the hooks for anyone who runs `npm install`.

### 5. Scripts the hooks expect

```json
"scripts": {
  "lint": "eslint --max-warnings=0 .",
  "typecheck": "tsc --noEmit"
}
```

## Escape hatches

- Skip hooks once: `git commit --no-verify`. CI still runs the same checks.
- Override a preset job locally: create `lefthook-local.yml` (gitignored), which overrides everything.
- Turn off one ESLint rule: add a config object after `createConfig(...)` with `rules: { "<rule>": "off" }`.
