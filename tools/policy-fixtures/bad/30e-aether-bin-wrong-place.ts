// as: packages/cli/src/sub/aether-bin.ts
import { runAether } from "./aether.js";

runAether({ argv: process.argv.slice(2), env: process.env.AETHER_DB }); // expect: P-PROCESS
