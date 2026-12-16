import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { assertEqualEscaped } from "./helpers.js";

const root = fileURLToPath(new URL("../../../../", import.meta.url));
const bin = fileURLToPath(new URL("../src/bin.js", import.meta.url));

// Every CLI integration test runs under the Node permission model (SPEC-001 section 5).
function runCli(args: string[]) {
  const r = spawnSync(process.execPath, ["--permission", `--allow-fs-read=${root}`, bin, ...args], {
    encoding: "buffer",
  });
  return { status: r.status, stdout: r.stdout, stderr: r.stderr };
}

test("--version", () => {
  const r = runCli(["--version"]);
  assert.equal(r.status, 0);
  assertEqualEscaped(r.stdout.toString("utf8"), "aether 0.0.0\ncanonical-schema 0.1.0\n");
  assert.equal(r.stderr.length, 0);
});

test("--help", () => {
  const r = runCli(["--help"]);
  assert.equal(r.status, 0);
  const text = r.stdout.toString("utf8");
  assert.ok(text.startsWith("Usage: aether"));
  assert.ok(text.includes("import <path...>"));
  assert.equal(r.stderr.length, 0);
});

test("no arguments exits 2 with usage on stderr", () => {
  const r = runCli([]);
  assert.equal(r.status, 2);
  assert.ok(r.stderr.toString("utf8").startsWith("Usage: aether"));
  assert.equal(r.stdout.length, 0);
});

test("--version --help exits 2 with too many arguments", () => {
  const r = runCli(["--version", "--help"]);
  assert.equal(r.status, 2);
  assertEqualEscaped(r.stderr.toString("utf8"), "aether: too many arguments\n");
});

test("hostile arguments are escaped and never emit ESC or BEL", () => {
  const cases = [
    "\u001b]8;;http://x\u0007\u001b[2J",
    "--\u001b[2J",
    "-\u001b",
    "--x=\u001b]8;;u\u0007",
    "y".repeat(10_000),
  ];
  for (const arg of cases) {
    const r = runCli([arg]);
    assert.equal(r.status, 2);
    assert.equal(r.stderr.includes(0x1b), false);
    assert.equal(r.stderr.includes(0x07), false);
    const text = r.stderr.toString("utf8");
    assert.equal(text.includes("ERR_PARSE_ARGS"), false);
    assert.ok(text.startsWith("aether: unknown argument: "));
    assert.equal(r.stdout.length, 0);
  }
  const long = runCli(["y".repeat(10_000)]);
  assertEqualEscaped(
    long.stderr.toString("utf8"),
    `aether: unknown argument: ${"y".repeat(200)}...\nRun 'aether --help' for usage.\n`,
  );
});
