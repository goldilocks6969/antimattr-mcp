import type { Thought } from "./types.js";

export const DEMO_OWNER_IDS = ["demo-user-a", "demo-user-b"] as const;
export type DemoOwnerId = (typeof DEMO_OWNER_IDS)[number];

export const syntheticThoughts: readonly Thought[] = [
  {
    id: "thought-a-001",
    ownerId: "demo-user-a",
    text: "I should start a protein-shake milkshake business.",
    capturedAt: "2026-01-12T09:30:00.000Z",
  },
  {
    id: "thought-a-002",
    ownerId: "demo-user-a",
    text: "Call Maya about the community garden proposal.",
    capturedAt: "2026-02-20T16:45:00.000Z",
  },
  {
    id: "thought-a-003",
    ownerId: "demo-user-a",
    text: "Try walking meetings on Friday afternoons.",
    capturedAt: "2026-03-05T11:15:00.000Z",
  },
  {
    id: "thought-b-001",
    ownerId: "demo-user-b",
    text: "Sketch a reading lamp that clips onto a headboard.",
    capturedAt: "2026-01-25T18:05:00.000Z",
  },
  {
    id: "thought-b-002",
    ownerId: "demo-user-b",
    text: "Book the train before prices rise.",
    capturedAt: "2026-03-01T08:00:00.000Z",
  },
  {
    id: "thought-b-003",
    ownerId: "demo-user-b",
    text: "Ask Leo for the bread recipe.",
    capturedAt: "2026-03-07T14:20:00.000Z",
  },
] as const;
