import { SEARCH_DEBOUNCE_MS } from "@paletero/core";

export const homeLayout = {
  cardImageHeight: 118,
  columns: 2,
  debounceMs: SEARCH_DEBOUNCE_MS,
  headerSpacing: 16,
  heroBottomSpacing: 14,
  searchBarHeight: 56
} as const;
