import assert from "node:assert/strict";
import { test } from "node:test";
import lint from "@commitlint/lint";
import load from "@commitlint/load";

const { rules, parserPreset } = await load({ extends: ["@wtcrowe4/commitlint-config"] });
const opts = parserPreset?.parserOpts ? { parserOpts: parserPreset.parserOpts } : {};

/** @param {string} message */
const check = (message) => lint(message, rules, opts);

test("conventional message passes", async () => {
  assert.equal((await check("feat(ci): add reusable node workflow")).valid, true);
});

test("breaking-change marker passes", async () => {
  assert.equal((await check("refactor!: drop Node 20 support")).valid, true);
});

test("long body lines are allowed", async () => {
  const body = "x".repeat(300);
  assert.equal((await check(`fix: handle empty input\n\n${body}`)).valid, true);
});

test("non-conventional message fails", async () => {
  assert.equal((await check("Added some stuff")).valid, false);
});

test("unknown type fails", async () => {
  assert.equal((await check("stuff: change things")).valid, false);
});
