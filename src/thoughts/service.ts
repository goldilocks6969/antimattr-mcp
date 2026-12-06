import type { ThoughtRepository } from "./repository.js";
import type { Thought, ThoughtSearch } from "./types.js";

export class InvalidDateRangeError extends Error {
  constructor() {
    super("startDate must be earlier than or equal to endDate");
    this.name = "InvalidDateRangeError";
  }
}

export class ThoughtService {
  constructor(
    private readonly repository: ThoughtRepository,
    private readonly ownerId: string,
  ) {}

  search(search: ThoughtSearch): readonly Thought[] {
    if (
      search.startDate !== undefined &&
      search.endDate !== undefined &&
      Date.parse(search.startDate) > Date.parse(search.endDate)
    ) {
      throw new InvalidDateRangeError();
    }

    return this.repository.search(this.ownerId, search);
  }

  getById(thoughtId: string): Thought | undefined {
    return this.repository.getById(this.ownerId, thoughtId);
  }

  listRecent(limit: number): readonly Thought[] {
    return this.repository.listRecent(this.ownerId, limit);
  }
}
