import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { ESLint } from "eslint";
import { createConfig } from "@wtcrowe4/eslint-config";

const fixtureDir = path.join(import.meta.dirname, "fixtures", "eslint");

/** @param {string} file */
async function lint(file) {
  const eslint = new ESLint({
    cwd: fixtureDir,
    overrideConfigFile: true,
    overrideConfig: createConfig({ tsconfigRootDir: fixtureDir }),
  });
  const [result] = await eslint.lintFiles([file]);
  assert.ok(result, `no lint result for ${file}`);
  return result.messages;
}

test("clean TypeScript passes", async () => {
  assert.deepEqual(await lint("good.ts"), []);
});

test("type-aware strict rules fire", async () => {
  const rules = (await lint("bad.ts")).map((m) => m.ruleId);
  assert.ok(rules.includes("@typescript-eslint/no-floating-promises"), String(rules));
  assert.ok(rules.includes("@typescript-eslint/no-unnecessary-condition"), String(rules));
});
