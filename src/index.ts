import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadDemoConfig } from "./config.js";
import { createMcpServer } from "./server.js";
import { syntheticThoughts } from "./thoughts/fixtures.js";
import { InMemoryThoughtRepository } from "./thoughts/repository.js";
import { ThoughtService } from "./thoughts/service.js";

async function main(): Promise<void> {
  const config = loadDemoConfig();
  const repository = new InMemoryThoughtRepository(syntheticThoughts);
  const service = new ThoughtService(repository, config.ownerId);
  const server = createMcpServer(service);

  console.error(
    `[antimattr-mcp] Starting local stdio demo for ${config.ownerId}`,
  );
  await server.connect(new StdioServerTransport());
}

main().catch((error: unknown) => {
  console.error(
    `[antimattr-mcp] Fatal error: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exitCode = 1;
});
