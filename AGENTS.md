# AGENTS.md

Guidance for OpenCode, Claude Code, GitHub Copilot, and other AI coding agents working in `hana-cli-vscode-mcp`.

## Overview

This repository is the **VS Code Marketplace MCP Server extension** (`SAPOSS.hana-cli-mcp`, `SAP-samples/hana-cli-vscode-mcp`). It registers the `hana-cli` MCP server (`npx -y -p hana-cli hana-cli-mcp`) via `vscode.lm.registerMcpServerDefinitionProvider`.

> **Note**: Visual custom editors for HANA artifacts (`.hdbcalculationview`, `.hdbtable`, `.hdbview`, etc.) live in the `vscode-extension/` directory of `../hana-developer-cli-tool-example` (`SAP-samples.hana-cli`), whereas this repository is the lightweight MCP server definition provider extension.

## Related Ecosystem Repositories

| Repository | Local Sibling Path | Purpose |
|---|---|---|
| [`SAP-samples/hana-developer-cli-tool-example`](https://github.com/SAP-samples/hana-developer-cli-tool-example) | `../hana-developer-cli-tool-example` | Primary `hana-cli` CLI, TypeScript MCP server (`mcp-server/`), Vue 3 UI (`app/vue/`), and visual VS Code extension (`vscode-extension/`). |
| [`SAP-samples/hana-cli-vscode-mcp`](https://github.com/SAP-samples/hana-cli-vscode-mcp) | `.` (this repo) | VS Code MCP Server definition provider (`src/extension.ts`). |
| [`SAP-samples/hana-cli-claude-plugin`](https://github.com/SAP-samples/hana-cli-claude-plugin) | `../hana-cli-claude-plugin` | Standalone Claude Code plugin wrapping `hana-cli-mcp`. |

## Commands

```bash
npm run compile    # Compile TypeScript (src/extension.ts -> out/extension.js)
npm run watch      # Watch mode
```
