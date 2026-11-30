import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../calc.js";

test("add sums two numbers", () => {
  assert.deepEqual(run(["add", "2", "3"]), { code: 0, stdout: "5\n", stderr: "" });
});

test("an unknown command prints usage and exits 2", () => {
  const result = run(["frobnicate", "1"]);
  assert.equal(result.code, 2);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, /^usage: /);
});
