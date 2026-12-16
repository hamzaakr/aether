/** Fixed adapter order (SPEC-002 section 8): claude-code, codex-cli, gemini-cli, opencode. */
import { registrations as claudeCode } from "@aether/adapter-claude-code";
import { registrations as codexCli } from "@aether/adapter-codex-cli";
import { registrations as geminiCli } from "@aether/adapter-gemini-cli";
import { registrations as opencode } from "@aether/adapter-opencode";
import type { AdapterRegistration } from "@aether/core";

export const REGISTRATIONS: readonly AdapterRegistration[] = Object.freeze([
  ...claudeCode,
  ...codexCli,
  ...geminiCli,
  ...opencode,
]);
