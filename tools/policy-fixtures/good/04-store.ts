// as: packages/store/src/store.ts
import { createHash } from "node:crypto";
import {
  closeSync,
  constants,
  fstatSync,
  fsyncSync,
  lstatSync,
  mkdirSync,
  openSync,
  readdirSync,
  readSync,
  realpathSync,
  renameSync,
  rmdirSync,
  unlinkSync,
  writeSync,
} from "node:fs";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { maskHome } from "@aether/core";
import type { ImportRecord } from "@aether/report";
import { helper } from "./helper.js";

export type { ImportRecord } from "@aether/report";
export type R = import("@aether/report").ImportRecord;
export const used = [
  closeSync,
  constants,
  fstatSync,
  fsyncSync,
  lstatSync,
  mkdirSync,
  openSync,
  readdirSync,
  readSync,
  realpathSync,
  renameSync,
  rmdirSync,
  unlinkSync,
  writeSync,
  basename,
  dirname,
  isAbsolute,
  join,
  relative,
  resolve,
  sep,
  createHash,
  maskHome,
  helper,
];
export type X = ImportRecord;
