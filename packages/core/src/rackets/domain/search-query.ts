export const SEARCH_DEBOUNCE_MS = 1000;

export interface SearchQuery {
  rawValue: string;
  normalizedValue: string;
  debounceMs: number;
  isFocused: boolean;
}

export function normalizeSearchQuery(query: string): string {
  return query.trim().replace(/\s+/g, " ");
}
