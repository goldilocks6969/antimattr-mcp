import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import type { ThoughtService } from "./thoughts/service.js";

export const DEFAULT_RESULT_LIMIT = 10;
export const MAX_RESULT_LIMIT = 50;

const limitSchema = z
  .number()
  .int()
  .min(1)
  .max(MAX_RESULT_LIMIT)
  .default(DEFAULT_RESULT_LIMIT);
const dateTimeSchema = z.iso.datetime({ offset: true });

function jsonResult(value: unknown) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(value) }],
  };
}

function toolError(message: string) {
  return {
    content: [{ type: "text" as const, text: message }],
    isError: true,
  };
}

export function createMcpServer(service: ThoughtService): McpServer {
  const server = new McpServer({
    name: "antimattr-local-demo",
    version: "0.1.0",
  });

  server.registerTool(
    "search_thoughts",
    {
      title: "Search thoughts",
      description:
        "Case-insensitive search over the selected demo account's original thought text. Date bounds are inclusive ISO 8601 timestamps.",
      inputSchema: z.strictObject({
        query: z.string().trim().min(1).max(500),
        startDate: dateTimeSchema.optional(),
        endDate: dateTimeSchema.optional(),
        limit: limitSchema,
      }),
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ query, startDate, endDate, limit }) => {
      try {
        const thoughts = service.search({
          query,
          ...(startDate === undefined ? {} : { startDate }),
          ...(endDate === undefined ? {} : { endDate }),
          limit,
        });
        return jsonResult({ thoughts });
      } catch (error) {
        return toolError(
          error instanceof Error ? error.message : "Unable to search thoughts",
        );
      }
    },
  );

  server.registerTool(
    "get_thought",
    {
      title: "Get thought",
      description:
        "Retrieve one complete thought by ID from the selected demo account.",
      inputSchema: z.strictObject({
        id: z.string().trim().min(1).max(200),
      }),
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ id }) => {
      const thought = service.getById(id);
      return thought === undefined
        ? toolError("Thought not found")
        : jsonResult({ thought });
    },
  );

  server.registerTool(
    "list_recent_thoughts",
    {
      title: "List recent thoughts",
      description:
        "List thoughts from the selected demo account in deterministic newest-first order.",
      inputSchema: z.strictObject({
        limit: limitSchema,
      }),
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ limit }) => jsonResult({ thoughts: service.listRecent(limit) }),
  );

  return server;
}
