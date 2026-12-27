import test from "node:test";
import assert from "node:assert/strict";
import { throwForExecuteStatus } from "../src/cli.js";

test("X 动图待核对时指向已有草稿，保留原始回执", () => {
  const result = { status: "needs_check", result: { animationIssues: [{ index: 16, reason: "preview_only" }] } };
  assert.throws(() => throwForExecuteStatus(result), error =>
    error.code === "EXECUTION_NEEDS_CHECK" && error.details === result &&
    /公众号.*草稿.*不要重复搬运/.test(error.hint));
  assert.throws(() => throwForExecuteStatus({ status: "needs_check" }), /needs_check/);
  assert.doesNotThrow(() => throwForExecuteStatus({ status: "completed", result: { animations: [{ index: 16, frames: 60 }] } }));
});
