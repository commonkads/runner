import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  APPLE_CLASSIFICATION_ROOT,
  classificationResults,
  hasProviderCredentials,
  runCli,
} from "./support/runner.js";

const describeIntegration = hasProviderCredentials("google", "GEMINI_API_KEY")
  ? describe
  : describe.skip;

function baseArgs(payload: unknown): string[] {
  return [
    "--knowledge-root",
    APPLE_CLASSIFICATION_ROOT,
    "--payload",
    JSON.stringify(payload),
    "--provider",
    "gemini",
    "--model",
    "gemini-3.1-flash-lite",
  ];
}

const VARIETIES = ["Granny Smith", "Fuji", "Gala", "Red Delicious"];

describeIntegration("Apple classification — Gemini integration", () => {
  it(
    "matches only Granny Smith for a fully described green, tart apple",
    { timeout: 60000 },
    async () => {
      const { stdout, stderr, code } = await runCli(
        baseArgs({
          color: "green",
          taste: "tart",
          firmness: "firm",
          size: "medium",
        }),
      );
      assert.deepStrictEqual(classificationResults(stdout, stderr, code), {
        "Granny Smith": "match",
        Fuji: "no-match",
        Gala: "no-match",
        "Red Delicious": "no-match",
      });
    },
  );

  it(
    "returns every candidate, matching Red Delicious, for a red apple",
    { timeout: 60000 },
    async () => {
      const { stdout, stderr, code } = await runCli(baseArgs({ color: "red" }));
      assert.deepStrictEqual(classificationResults(stdout, stderr, code), {
        "Granny Smith": "no-match",
        Fuji: "no-match",
        Gala: "no-match",
        "Red Delicious": "match",
      });
    },
  );

  it(
    "matches every sweet variety and rules out the tart one for taste: sweet",
    { timeout: 60000 },
    async () => {
      const { stdout, stderr, code } = await runCli(
        baseArgs({ taste: "sweet" }),
      );
      assert.deepStrictEqual(classificationResults(stdout, stderr, code), {
        "Granny Smith": "no-match",
        Fuji: "match",
        Gala: "match",
        "Red Delicious": "match",
      });
    },
  );

  it(
    "returns unknown for every candidate when nothing is observed",
    { timeout: 60000 },
    async () => {
      const { stdout, stderr, code } = await runCli(baseArgs({}));
      const results = classificationResults(stdout, stderr, code);
      assert.deepStrictEqual(
        Object.keys(results).sort(),
        [...VARIETIES].sort(),
      );
      for (const variety of VARIETIES) {
        assert.strictEqual(results[variety], "unknown", variety);
      }
    },
  );

  it(
    "rejects a value outside the attribute's allowed values",
    { timeout: 60000 },
    async () => {
      const { stderr, code } = await runCli(baseArgs({ color: "purple" }));
      assert.notStrictEqual(code, 0);
      assert.match(stderr, /Task input failed schema validation/);
    },
  );

  it(
    "rejects an attribute the domain does not define",
    { timeout: 60000 },
    async () => {
      const { stderr, code } = await runCli(baseArgs({ weight: "heavy" }));
      assert.notStrictEqual(code, 0);
      assert.match(stderr, /Task input failed schema validation/);
    },
  );
});
