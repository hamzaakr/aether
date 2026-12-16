import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { AetherError, deriveId } from "@aether/core";
import { AETHER_ID_TYPES, type AetherIdType, deriveAetherId, PACKAGE_NAME } from "../src/index.js";

test("skeleton builds", () => {
  assert.equal(PACKAGE_NAME, "@aether/model");
});

const PRJ = "prj_00000000000000000000000000000001";

/**
 * Committed normative vectors (SPEC-003 N0). Computed once with a separate script that uses
 * `createHash` and `Buffer` directly; the test below recomputes every one of them the same way.
 */
const VECTORS: readonly {
  readonly type: AetherIdType;
  readonly components: readonly (string | number)[];
  readonly id: string;
}[] = [
  {
    type: "agt",
    components: [PRJ, "adr0002:claude-code"],
    id: "agt_56eacfeac57ecb783c7e68044524490a",
  },
  {
    type: "agt",
    components: [PRJ, "attr:gen_ai.agent.id|planner"],
    id: "agt_7b618dcd5041c4729eb009218d5bac72",
  },
  {
    type: "run",
    components: ["trace", PRJ, "0af7651916cd43dd8448eb211c80319c"],
    id: "run_6db65f86e78a4cac544f049190e2a5c9",
  },
  {
    type: "run",
    components: ["session", PRJ, "ses_205036cff40b553dc1ab4b0ee5b16055"],
    id: "run_8cb3d5dc4f398ef510751db3c6777f28",
  },
  {
    type: "run",
    components: ["import", PRJ, "imp_0456910418276e33cd8c5ce46affbe8d"],
    id: "run_19736258be6b7314c0006ea7e32b1c53",
  },
  {
    type: "sess",
    components: [PRJ, "session.id", "toolu_é😀"],
    id: "sess_a4a2f649b00c3cefc5d72ccc16250871",
  },
  {
    type: "edg",
    components: [PRJ, "spawned", "agt_a", "agt_b", "otel.parent", "e1"],
    id: "edg_9f27d02a6b356843cc7e5c33f4609f64",
  },
  { type: "agt", components: ["ab", "c"], id: "agt_caeb54fa712532ba4ebe234faa33731d" },
  { type: "agt", components: ["a", "bc"], id: "agt_2a0351e161c3df8d89222bd777c823ff" },
  { type: "run", components: ["x", 0], id: "run_6f1a8325e2b9ae7452d28c42b52982fd" },
  { type: "run", components: ["x", "0"], id: "run_6f1a8325e2b9ae7452d28c42b52982fd" },
];

/** Independent recomputation: no shared code with the implementation. */
function recompute(type: string, components: readonly (string | number)[], domain = "aether:v1:") {
  let buf = Buffer.from(`${domain}${type}\n`, "utf8");
  for (const c of components) {
    const body = Buffer.from(String(c), "utf8");
    buf = Buffer.concat([buf, Buffer.from(`${body.length}:`, "ascii"), body]);
  }
  return `${type}_${createHash("sha256").update(buf).digest("hex").slice(0, 32)}`;
}

test("committed vectors match the implementation and an independent recomputation", () => {
  for (const v of VECTORS) {
    assert.equal(deriveAetherId(v.type, v.components), v.id, JSON.stringify(v));
    assert.equal(recompute(v.type, v.components), v.id, JSON.stringify(v));
    assert.match(v.id, /^(agt|run|sess|edg)_[0-9a-f]{32}$/);
  }
});

test("length prefixes prevent concatenation ambiguity; integer and decimal string agree", () => {
  assert.notEqual(deriveAetherId("agt", ["ab", "c"]), deriveAetherId("agt", ["a", "bc"]));
  assert.equal(deriveAetherId("run", ["x", 0]), deriveAetherId("run", ["x", "0"]));
  assert.equal(deriveAetherId("agt", ["é"]), recompute("agt", ["é"]));
});

test("domain separation: nothing collides with ADR-0002 deriveId, and the type is part of the input", () => {
  const same = ["prj", "key"];
  assert.equal(recompute("evt", same, "aether:v0:"), deriveId("evt", same));
  assert.notEqual(deriveAetherId("agt", same).slice(4), deriveId("evt", same).slice(4));
  assert.notEqual(deriveAetherId("agt", same).slice(4), deriveAetherId("run", same).slice(4));
  assert.deepEqual([...AETHER_ID_TYPES], ["agt", "run", "sess", "edg"]);
  // ADR-0002 vectors are untouched.
  assert.equal(
    deriveId("ses", ["claude-code", "native", "00000000-0000-4000-8000-000000000000"]),
    "ses_205036cff40b553dc1ab4b0ee5b16055",
  );
});

test("invalid inputs throw invalid-id-component", () => {
  const bad: [unknown, unknown][] = [
    ["org", ["a"]],
    ["", ["a"]],
    ["agt", []],
    ["agt", "a"],
    ["agt", [""]],
    ["agt", [-1]],
    ["agt", [1.5]],
    ["agt", [Number.MAX_SAFE_INTEGER + 1]],
    ["agt", [Number.NaN]],
    ["agt", ["\ud800"]],
    ["agt", [null]],
    ["agt", [{}]],
    ["agt", ["x".repeat(4097)]],
    ["agt", ["é".repeat(2049)]],
    ["agt", Array.from({ length: 71 }, () => "a")],
  ];
  for (const [t, c] of bad) {
    assert.throws(
      () => deriveAetherId(t as AetherIdType, c as string[]),
      (e: unknown) => e instanceof AetherError && e.code === "invalid-id-component",
      JSON.stringify([t, c]),
    );
  }
  // Boundaries accepted.
  assert.match(deriveAetherId("agt", ["x".repeat(4096)]), /^agt_[0-9a-f]{32}$/);
  assert.match(deriveAetherId("agt", ["é".repeat(2048)]), /^agt_[0-9a-f]{32}$/);
  assert.match(
    deriveAetherId(
      "agt",
      Array.from({ length: 70 }, () => "a"),
    ),
    /^agt_[0-9a-f]{32}$/,
  );
});
