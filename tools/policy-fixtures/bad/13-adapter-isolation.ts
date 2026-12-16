// as: packages/adapter-gemini-cli/src/x.ts
import { createHash } from "node:crypto"; // expect: P-IMPORT
import { readFileSync } from "node:fs"; // expect: P-IMPORT
import "@aether/adapter-claude-code"; // expect: P-IMPORT
import { x } from "@aether/adapter-gemini-cli"; // expect: P-IMPORT
import { r } from "@aether/report"; // expect: P-IMPORT
import { s } from "@aether/store"; // expect: P-IMPORT
import type { T } from "@aether/store"; // expect: P-IMPORT
import { c } from "@aether/cli"; // expect: P-IMPORT
import { k } from "@aether/corex"; // expect: P-IMPORT
import { ok } from "@aether/core";
export type U = import("@aether/adapter-opencode").Y; // expect: P-IMPORT
export { ok, c, k, r, s, x, createHash, readFileSync };
