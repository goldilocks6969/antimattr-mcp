# Antimattr MCP

This first milestone is a local, read-only MCP server for synthetic Antimattr
thought captures. It uses the official TypeScript MCP SDK over stdio and does
not open a network listener.

## What works

The server exposes three tools:

- `search_thoughts` — case-insensitive original-text search with optional
  inclusive `startDate`/`endDate` ISO 8601 timestamps and a bounded `limit`.
- `get_thought` — retrieves one complete thought by ID.
- `list_recent_thoughts` — returns deterministic newest-first results with a
  bounded `limit`.

All returned text is fixture text; the server does not summarize or call a
model. Limits default to 10 and must be integers from 1 through 50.

## Setup and checks

Requires Node.js 18 or newer.

```bash
npm install
npm run typecheck
npm test
npm run build
```

The dependency lockfile is retained for repeatable installs.

## Run the local demo

Choose one explicit synthetic identity and start the stdio process:

```bash
ANTIMATTR_DEMO_OWNER_ID=demo-user-a npm run dev
```

Use `demo-user-b` to run the same fixtures under the second demo identity. A
stdio MCP client should launch that command and communicate over stdin/stdout;
application logs are written only to stderr.

`ANTIMATTR_DEMO_OWNER_ID` is local demo configuration, **not authentication**.
Identity is fixed when the process starts and is never accepted as a tool
argument. Every repository operation requires that fixed owner scope, so a
cross-account thought looks the same as a missing thought.

## Scope and limitations

This server contains synthetic data only. It has no Antimattr account
connection, real captures, credentials, OAuth, remote HTTP transport, hosting,
public tunnel, model calls, or API keys. Running it or passing its local tests
does not mean ChatGPT or Claude is connected.

The next milestone is an authenticated remote transport and durable
owner-scoped data access, designed without changing the thought business logic.
