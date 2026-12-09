# SAP HANA CLI — VS Code MCP Server Extension

[![VS Code Marketplace](https://img.shields.io/badge/VS_Code-Marketplace-blue?logo=visualstudiocode)](https://marketplace.visualstudio.com/items?itemName=SAPOSS.hana-cli-mcp)
[![npm](https://img.shields.io/npm/v/hana-cli)](https://www.npmjs.com/package/hana-cli)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![REUSE status](https://api.reuse.software/badge/github.com/SAP-samples/hana-cli-vscode-mcp)](https://api.reuse.software/info/github.com/SAP-samples/hana-cli-vscode-mcp)

**150+ SAP HANA database tools for GitHub Copilot and AI assistants in VS Code.**

This extension registers the [hana-cli](https://github.com/SAP-samples/hana-developer-cli-tool-example) MCP server with VS Code, making all 150+ SAP HANA tools available to GitHub Copilot agent mode and other AI assistants.

## Install

Search for **"SAP HANA CLI MCP Server"** in the VS Code Extensions view, or filter by `@mcp` to find it under MCP Servers.

Alternatively, install from the command line:

```bash
code --install-extension SAPOSS.hana-cli-mcp
```

## What You Get

Once installed, the SAP HANA CLI MCP server appears in your MCP Servers list. GitHub Copilot (agent mode) and other VS Code AI assistants can use these tools:

| Category | Examples |
|----------|---------|
| **Schema exploration** | List tables, views, procedures, functions, schemas |
| **Object inspection** | Inspect columns, view definitions, procedure parameters |
| **Data tools** | Import CSV/Excel/JSON, export data, profile data quality |
| **Performance** | Expensive statements, memory analysis, blocking sessions |
| **Security** | Users, roles, privilege analysis, security scans, audit logs |
| **Backup & recovery** | Create backups, check status, restore |
| **System admin** | Health checks, system info, diagnostics, INI configuration |
| **Developer tools** | CDS generation, code templates, test data, HDI containers |

**166 total MCP tools** covering virtually every SAP HANA administration and development task.

## Prerequisites

- **VS Code** 1.101.0 or later
- **Node.js** 22.0.0 or later (Node.js 24 LTS recommended, for npx)
- **SAP HANA** database (Cloud or on-premise) with connection credentials

## Database Connection

The MCP server connects to your SAP HANA database using standard connection methods. Configure credentials via any of these (checked in order):

1. `default-env-admin.json` — admin connections
2. `.cdsrc-private.json` — SAP CAP dynamic binding
3. `.env` / `VCAP_SERVICES` — environment variables
4. `default-env.json` — default connection file
5. `~/.hana-cli/default.json` — global default

Set up credentials interactively:

```bash
npx hana-cli connect
```

Or pass connection details dynamically via the `__projectContext` parameter on any tool call.

## How It Works

This extension registers an MCP server definition provider with VS Code. When activated, it starts the hana-cli MCP server via `npx`, which communicates over stdio using the Model Context Protocol. No additional configuration is needed — install and go.

## Example Prompts

Ask GitHub Copilot in agent mode:

- *"What tables are in my HANA database?"*
- *"Show me the most expensive SQL statements"*
- *"Export the PRODUCTS table to CSV"*
- *"Run a health check on my database"*
- *"Find duplicate records in the ORDERS table"*

## Related Projects

- [hana-cli](https://github.com/SAP-samples/hana-developer-cli-tool-example) — The main CLI tool and MCP server
- [hana-cli-claude-plugin](https://github.com/SAP-samples/hana-cli-claude-plugin) — Claude Code plugin
- [MCP Registry listing](https://registry.modelcontextprotocol.io/?q=hana-cli)

## License

Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
This project is licensed under the Apache Software License, version 2.0 except as noted otherwise in the [LICENSE](LICENSES/Apache-2.0.txt) file.

## Contributing

Issues and contributions are welcome at the [main hana-cli repository](https://github.com/SAP-samples/hana-developer-cli-tool-example/issues).
