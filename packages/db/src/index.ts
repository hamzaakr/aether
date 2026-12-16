export const PACKAGE_NAME = "@aether/db";

export type { DbErrorCode } from "./errors.js";
export { DB_ERROR_CODES, DbError } from "./errors.js";
export type { AgtId, BatchId, KeyId, OrgId, PrjId, RunId, WspId } from "./ids.js";
export type { Migration } from "./migrations/index.js";
export { MIGRATIONS } from "./migrations/index.js";
export { lintMigrationSql } from "./migrations/lint.js";
export {
  hashKeySecret,
  keyIdOfSecret,
  SqliteAetherStore,
  type SqliteStoreOptions,
} from "./sqlite/store.js";
export type { AetherStore } from "./store.js";
export * from "./types.js";
