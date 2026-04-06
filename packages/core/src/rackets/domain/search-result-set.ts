import {
  compareRankedRacketsByRelevance,
  sanitizeRankedRacket,
  type RankedRacket
} from "./ranked-racket";

export type HomeScreenTitleKey = "searchResultsTitle" | "top10Title";

export interface SearchResultSet {
  query: string;
  items: RankedRacket[];
  total: number;
  titleKey: HomeScreenTitleKey;
}

export function createSearchResultSet(resultSet: SearchResultSet): SearchResultSet {
  const items = [...resultSet.items]
    .map(sanitizeRankedRacket)
    .sort(compareRankedRacketsByRelevance)
    .map((item) => ({
      ...item,
      rankingPosition: null
    }));

  return {
    query: resultSet.query,
    items,
    total: items.length,
    titleKey: "searchResultsTitle"
  };
}
