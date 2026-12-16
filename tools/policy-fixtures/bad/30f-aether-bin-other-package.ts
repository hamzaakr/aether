// as: packages/store/src/aether-bin.ts
const r = runAether({ argv: process.argv.slice(2), env: process.env.AETHER_DB }); // expect: P-PROCESS
