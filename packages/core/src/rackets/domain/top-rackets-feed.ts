import {
  compareRankedRacketsByPosition,
  sanitizeRankedRacket,
  type RankedRacket
} from "./ranked-racket";

export interface TopRacketsFeed {
  generatedAt: string | null;
  items: RankedRacket[];
  total: number;
}

const MAX_TOP_RACKETS = 10;

export function createTopRacketsFeed(feed: TopRacketsFeed): TopRacketsFeed {
  const items = [...feed.items]
    .map(sanitizeRankedRacket)
    .sort(compareRankedRacketsByPosition)
    .slice(0, MAX_TOP_RACKETS)
    .map((item, index) => ({
      ...item,
      rankingPosition: item.rankingPosition ?? index + 1,
      relevanceScore: null
    }));

  return {
    generatedAt: feed.generatedAt ?? null,
    items,
    total: items.length
  };
}
