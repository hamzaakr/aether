// as: packages/cli/src/x.ts
import { createHash } from "node:crypto"; // expect: P-IMPORT
import "node:fs"; // expect: P-IMPORT
import "@aether/cli-evil"; // expect: P-IMPORT
import "@aether/core";
import "@aether/core/sub";
