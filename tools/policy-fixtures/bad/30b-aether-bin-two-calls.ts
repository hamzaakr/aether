// as: packages/cli/src/aether-bin.ts
import { runAether } from "./aether.js";

runAether({ a: process.stdout }); // expect: P-PROCESS
runAether({ b: process.stdin }); // expect: P-PROCESS
