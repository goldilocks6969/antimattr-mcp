export interface Thought {
  id: string;
  ownerId: string;
  text: string;
  capturedAt: string;
}

export interface ThoughtSearch {
  query: string;
  startDate?: string;
  endDate?: string;
  limit: number;
}
