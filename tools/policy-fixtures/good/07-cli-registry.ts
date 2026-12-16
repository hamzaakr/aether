// as: packages/cli/src/registry.ts
import { registrations as claude } from "@aether/adapter-claude-code";
import { registrations as codex } from "@aether/adapter-codex-cli";
import { registrations as gemini } from "@aether/adapter-gemini-cli";
import { registrations as opencode } from "@aether/adapter-opencode";
import { type AdapterRegistration, escapeControlChars } from "@aether/core";
import { renderMarkdown } from "@aether/report";
import { openStore } from "@aether/store";

export const all: readonly AdapterRegistration[] = [...claude, ...codex, ...gemini, ...opencode];
export const used = [escapeControlChars, renderMarkdown, openStore];
