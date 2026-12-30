/**
 * When a page may say "It may have been removed" (lib/is-gone.ts): only after
 * the server said so. Runs on Node's own test runner:
 * `node --test lib/is-gone.test.ts` (part of `npm test`).
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

// Node loads a relative TypeScript file only when the path carries its full
// extension, which tsc does not allow in an `import` — so load it this way.
const load = createRequire(import.meta.url);
const { isGone } = load("./is-gone.ts") as typeof import("./is-gone");

/** What services/api/apiClient.ts throws, as far as this rule looks. */
const failure = (status: number) => Object.assign(new Error("failed"), { status });

describe("isGone", () => {
  it("is true when the server does not know the title, or the link is broken", () => {
    assert.equal(isGone(failure(404)), true);
    assert.equal(isGone(failure(400)), true);
  });

  it("is false while the server is busy, restarting or out of reach", () => {
    for (const status of [429, 500, 502, 503, 504, 408, 0]) {
      assert.equal(isGone(failure(status)), false, String(status));
    }
  });

  it("is false for a sign-in that could not be renewed", () => {
    assert.equal(isGone(failure(401)), false);
    assert.equal(isGone(failure(403)), false);
  });

  it("is false when there is no error yet (offline) or an unknown one", () => {
    assert.equal(isGone(null), false);
    assert.equal(isGone(undefined), false);
    assert.equal(isGone(new Error("Failed to fetch")), false);
  });
});
