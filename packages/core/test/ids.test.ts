import assert from "node:assert/strict";
import { test } from "node:test";
import { AetherError } from "../src/errors.js";
import { deriveId, sha256Hex } from "../src/ids/index.js";

const enc = new TextEncoder();
const FILE_SHA = "cf515a4acc6e41e0f111f01c78b13ba4253f611de9374474864f01e69a90c08f";
const SRC = "src_1afd4f2563998989f54b6f27268fab6a";

test("sha256Hex vectors (ADR-0002 section 6)", () => {
  assert.equal(
    sha256Hex(enc.encode('{"type":"turn.started"}')),
    "7306b54975174c6eb5111d663a47de795d167520e43cf66ee2923218b19fdb75",
  );
  assert.equal(sha256Hex(enc.encode('{"type":"turn.started"}\n')), FILE_SHA);
});

test("deriveId vectors (ADR-0002 section 6, all rows)", () => {
  assert.equal(deriveId("src", ["codex-cli", "codex-cli.exec-jsonl", `sha256:${FILE_SHA}`]), SRC);
  assert.equal(
    deriveId("evt", ["codex-cli", SRC, "r", 0, 0]),
    "evt_0e9b8cfe418a69565e29990911c20ced",
  );
  assert.equal(
    deriveId("evt", ["codex-cli", SRC, "r", 0, 1]),
    "evt_f308436503829ce3e0fed17ba29f0bf8",
  );
  assert.equal(
    deriveId("evt", ["codex-cli", SRC, "r", 1, 0]),
    "evt_a6226512f2abe36bbf0250e79696030d",
  );
  assert.equal(
    deriveId("ses", ["claude-code", "native", "00000000-0000-4000-8000-000000000000"]),
    "ses_205036cff40b553dc1ab4b0ee5b16055",
  );
  assert.equal(
    deriveId("tc", ["claude-code", SRC, "toolu_é\u{1f600}"]),
    "tc_6124aa5ca86c1afaff521364a18aab23",
  );
  assert.equal(deriveId("evt", ["ab", "c"]), "evt_80e386701630a55fd6c4dfc525eb4b44");
  assert.equal(deriveId("evt", ["a", "bc"]), "evt_17a3c78bf1199b08fb810d5f3e63a492");
});

test("integer component and its decimal string are equivalent (I1)", () => {
  assert.equal(deriveId("evt", ["x", 0]), deriveId("evt", ["x", "0"]));
});

function rejects(components: readonly (string | number)[]): void {
  assert.throws(
    () => deriveId("evt", components),
    (e: unknown) => e instanceof AetherError && e.code === "invalid-id-component",
  );
}

test("deriveId rejections", () => {
  rejects([""]);
  rejects([-1]);
  rejects([1.5]);
  rejects([2 ** 53]);
  rejects(["\ud800"]);
  rejects([]);
  rejects(Array.from({ length: 71 }, () => "a"));
  rejects(["a".repeat(4097)]);
  rejects([Number.NaN]);
  rejects([Number.POSITIVE_INFINITY]);
});

test("deriveId boundary acceptance", () => {
  assert.match(deriveId("evt", ["a".repeat(4096)]), /^evt_[0-9a-f]{32}$/);
  assert.match(
    deriveId(
      "evt",
      Array.from({ length: 70 }, () => "a"),
    ),
    /^evt_[0-9a-f]{32}$/,
  );
  assert.match(deriveId("evt", [Number.MAX_SAFE_INTEGER]), /^evt_[0-9a-f]{32}$/);
});
