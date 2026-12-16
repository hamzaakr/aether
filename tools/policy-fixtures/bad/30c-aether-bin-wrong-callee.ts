// as: packages/cli/src/aether-bin.ts
import { runMain } from "./main.js";

runMain({ argv: process.argv.slice(2), stdin: process.stdin }); // expect: P-PROCESS
