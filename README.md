# Antimattr MCP

Connect personal Antimattr thought captures to AI assistants.

## First milestone
Retrieve sample thoughts through a read-only MCP server.

Planned tools:
- search_thoughts
- get_thought
- list_recent_thoughts

## Account isolation
Every capture belongs to an authenticated Antimattr account.
Account identity comes from verified authentication, never tool arguments.
Cross-account access must be covered by automated tests.

## Initial scope
- Sample data only until authentication is implemented.
- ChatGPT and Claude first; Grok compatibility afterward.
- Epigraph and ring integration deferred.
- No public deployment yet.
