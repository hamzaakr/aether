// as: packages/server/src/x.ts
import { a } from "@aether/client"; // expect: P-IMPORT
import { b } from "@aether/cli"; // expect: P-IMPORT
import { c } from "@aether/adapter-codex-cli"; // expect: P-IMPORT
import { buildImportRecord, openStore } from "@aether/store"; // expect: P-IMPORT
import { readSourceFile } from "@aether/core"; // expect: P-IMPORT
import * as store from "@aether/store"; // expect: P-IMPORT
import store2 from "@aether/store"; // expect: P-IMPORT
export { buildImportRecord as b2 } from "@aether/store";
export { openStore as o2 } from "@aether/store"; // expect: P-IMPORT
import type { Store } from "@aether/store";
import { type Store as S2, buildImportRecord as bir } from "@aether/store";
import { writeFileSync } from "node:fs"; // expect: P-IMPORT
import { scryptSync } from "node:crypto"; // expect: P-RANDOM
import { gzipSync } from "node:zlib"; // expect: P-IMPORT
export { a, b, c, buildImportRecord, openStore, readSourceFile, store, store2, writeFileSync };
export { scryptSync, gzipSync, bir };
export type { Store, S2 };
