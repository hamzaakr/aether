// as: packages/server/src/http.ts
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { createServer } from "node:http";
import { constants, gunzipSync } from "node:zlib";
import { escapeControlChars } from "@aether/core";
import type { AetherStore } from "@aether/db";
import { deriveAetherId } from "@aether/model";
import { decodeTraces } from "@aether/otlp";
import { renderRunPage } from "@aether/report";
import { buildImportRecord, type PutMeta } from "@aether/store";

export type S = AetherStore;
export type M = PutMeta;
export const used = [
  createHash,
  randomBytes,
  timingSafeEqual,
  createServer,
  constants,
  gunzipSync,
  escapeControlChars,
  deriveAetherId,
  decodeTraces,
  renderRunPage,
  buildImportRecord,
];
