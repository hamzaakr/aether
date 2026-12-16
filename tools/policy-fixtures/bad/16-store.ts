// as: packages/store/src/x.ts
import { cpSync, rmSync } from "node:fs"; // expect: P-IMPORT P-IMPORT
import { copyFileSync } from "node:fs"; // expect: P-IMPORT
import { readFileSync } from "node:fs"; // expect: P-IMPORT
import { spawnSync } from "node:child_process"; // expect: P-IMPORT
import { zstdDecompressSync } from "node:zlib"; // expect: P-IMPORT
import { posix } from "node:path"; // expect: P-IMPORT
import { randomBytes } from "node:crypto"; // expect: P-RANDOM
import { r } from "@aether/report"; // expect: P-IMPORT
import { type Y, z } from "@aether/report"; // expect: P-IMPORT
import { type Q } from "@aether/report"; // expect: P-IMPORT
import "@aether/report"; // expect: P-IMPORT
export { w } from "@aether/report"; // expect: P-IMPORT
export * from "@aether/report"; // expect: P-IMPORT
import { cli } from "@aether/cli"; // expect: P-IMPORT
import { a } from "@aether/adapter-opencode"; // expect: P-IMPORT
import type { Ok } from "@aether/report";
export type { Ok2 } from "@aether/report";
export { cpSync, rmSync, copyFileSync, readFileSync, spawnSync, zstdDecompressSync, posix };
export { randomBytes, r, z, cli, a };
export type { Y, Q, Ok };
