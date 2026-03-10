import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import test from "node:test";

test("cli: gondolin exec --help documents internal-host flag", () => {
  const hostDir = path.join(import.meta.dirname, "..");

  const result = spawnSync(
    process.execPath,
    ["bin/gondolin.ts", "exec", "--help"],
    {
      cwd: hostDir,
      env: process.env,
      encoding: "utf8",
      timeout: 15000,
    },
  );

  assert.equal(result.status, 0);
  assert.match(result.stdout ?? "", /--allow-internal-host/);
  assert.match(result.stdout ?? "", /--stdin/);
});
