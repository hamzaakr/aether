// as: packages/otlp/src/x.ts
import { a } from "@aether/db"; // expect: P-IMPORT
import { b } from "@aether/report"; // expect: P-IMPORT
import { createHash } from "node:crypto"; // expect: P-IMPORT
import { gunzipSync } from "node:zlib"; // expect: P-IMPORT
import { readFileSync } from "node:fs"; // expect: P-IMPORT
export { a, b, createHash, gunzipSync, readFileSync };
