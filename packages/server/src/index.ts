export const PACKAGE_NAME = "@aether/server";

export type { LoopbackHost } from "./bind.js";
export { assertBoundAddress, isLoopbackLiteral } from "./bind.js";
export type { ErrorCode, ErrorSpec, ServerErrorCode } from "./errors.js";
export { AetherServerError, ERRORS, SERVER_ERROR_CODES } from "./errors.js";
export type { ServerLimits } from "./limits.js";
export { DEFAULT_SERVER_LIMITS } from "./limits.js";
export type { AetherServer, AetherServerOptions, Counters, LogEvent, RouteId } from "./server.js";
export { CANONICAL_SCHEMA_VERSION, createAetherServer } from "./server.js";
export type { WebAuthMode } from "./web.js";
export { isAllowedNextPath, issueLoginCode, LOGIN_CODE_TTL_MS } from "./websession.js";
