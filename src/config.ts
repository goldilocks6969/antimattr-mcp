import { DEMO_OWNER_IDS, type DemoOwnerId } from "./thoughts/fixtures.js";

export interface DemoConfig {
  ownerId: DemoOwnerId;
}

export function loadDemoConfig(
  environment: NodeJS.ProcessEnv = process.env,
): DemoConfig {
  const ownerId = environment.ANTIMATTR_DEMO_OWNER_ID;

  if (!DEMO_OWNER_IDS.some((candidate) => candidate === ownerId)) {
    throw new Error(
      `ANTIMATTR_DEMO_OWNER_ID must be explicitly set to one of: ${DEMO_OWNER_IDS.join(", ")}`,
    );
  }

  return { ownerId: ownerId as DemoOwnerId };
}
