// as: packages/otlp/src/decode.ts
import { escapeControlChars } from "@aether/core";
import { deriveAetherId } from "@aether/model";
import { helper } from "./helper.js";

export const decode = (s: string): string => deriveAetherId("run", [escapeControlChars(s)]) + helper;
