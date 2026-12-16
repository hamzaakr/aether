/** Default store directory: aether/ under $XDG_DATA_HOME or ~/.local/share. */
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, realpathSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { main } from "../src/main.js";
import { NOW } from "./helpers.js";

function sandbox(): string {
  return realpathSync(mkdtempSync(join(tmpdir(), "aether-loc-")));
}

const SAMPLE = fileURLToPath(
  new URL(
    "../../../../fixtures/claude-code/synthetic-mvp/transcript-golden.jsonl",
    import.meta.url,
  ),
);

function run(env: { HOME: string | undefined; XDG_DATA_HOME: string | undefined }) {
  const out: string[] = [];
  const err: string[] = [];
  const code = main(["import", SAMPLE], {
    stdout: { write: (s: string) => void out.push(s) },
    stderr: { write: (s: string) => void err.push(s) },
    env,
    nowMs: NOW,
  });
  return { code, out: out.join(""), err: err.join("") };
}

test("fresh HOME: aether/ is used under ~/.local/share", () => {
  const home = sandbox();
  mkdirSync(join(home, ".local/share"), { recursive: true });
  const r = run({ HOME: home, XDG_DATA_HOME: undefined });
  assert.ok(r.code === 0 || r.code === 3, r.err);
  assert.ok(existsSync(join(home, ".local/share/aether/STORE.json")));
});

test("XDG_DATA_HOME wins over HOME", () => {
  const home = sandbox();
  const xdg = sandbox();
  const r = run({ HOME: home, XDG_DATA_HOME: xdg });
  assert.ok(r.code === 0 || r.code === 3, r.err);
  assert.ok(existsSync(join(xdg, "aether/STORE.json")));
  assert.ok(!existsSync(join(home, ".local")));
});
