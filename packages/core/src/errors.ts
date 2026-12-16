export const AETHER_ERROR_CODES = [
  "invalid-id-component",
  "invalid-option",
  "unsupported-schema-version",
  "json-depth-exceeded",
  "json-cycle",
  "json-non-finite",
  "json-unsupported-type",
  "json-ill-formed-string",
  "source-unreadable",
  "not-regular-file",
  "file-too-large",
  "source-changed-during-import",
  "zstd-unavailable",
] as const;

export type AetherErrorCode = (typeof AETHER_ERROR_CODES)[number];

/** Typed error. Messages are static; they never contain untrusted data. */
export class AetherError extends Error {
  readonly code: AetherErrorCode;

  constructor(code: AetherErrorCode) {
    super(code);
    this.name = "AetherError";
    this.code = code;
  }
}
