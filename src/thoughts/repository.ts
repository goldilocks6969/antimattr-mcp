import type { Thought, ThoughtSearch } from "./types.js";

export interface ThoughtRepository {
  search(ownerId: string, search: ThoughtSearch): readonly Thought[];
  getById(ownerId: string, thoughtId: string): Thought | undefined;
  listRecent(ownerId: string, limit: number): readonly Thought[];
}

function newestFirst(left: Thought, right: Thought): number {
  return (
    Date.parse(right.capturedAt) - Date.parse(left.capturedAt) ||
    right.id.localeCompare(left.id)
  );
}

export class InMemoryThoughtRepository implements ThoughtRepository {
  constructor(private readonly thoughts: readonly Thought[]) {}

  search(ownerId: string, search: ThoughtSearch): readonly Thought[] {
    const normalizedQuery = search.query.toLocaleLowerCase();

    return this.thoughts
      .filter(
        (thought) =>
          thought.ownerId === ownerId &&
          thought.text.toLocaleLowerCase().includes(normalizedQuery) &&
          (search.startDate === undefined ||
            Date.parse(thought.capturedAt) >= Date.parse(search.startDate)) &&
          (search.endDate === undefined ||
            Date.parse(thought.capturedAt) <= Date.parse(search.endDate)),
      )
      .sort(newestFirst)
      .slice(0, search.limit);
  }

  getById(ownerId: string, thoughtId: string): Thought | undefined {
    return this.thoughts.find(
      (thought) => thought.ownerId === ownerId && thought.id === thoughtId,
    );
  }

  listRecent(ownerId: string, limit: number): readonly Thought[] {
    return this.thoughts
      .filter((thought) => thought.ownerId === ownerId)
      .sort(newestFirst)
      .slice(0, limit);
  }
}
