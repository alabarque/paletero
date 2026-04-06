export interface RankedRacket {
  id: string;
  slug: string;
  name: string;
  brandName: string;
  imageUrl: string | null;
  rankingPosition: number | null;
  relevanceScore: number | null;
}

export function sanitizeRankedRacket(racket: RankedRacket): RankedRacket {
  return {
    ...racket,
    brandName: racket.brandName.trim(),
    name: racket.name.trim()
  };
}

export function compareRankedRacketsByPosition(
  left: RankedRacket,
  right: RankedRacket
): number {
  const leftPosition = left.rankingPosition ?? Number.MAX_SAFE_INTEGER;
  const rightPosition = right.rankingPosition ?? Number.MAX_SAFE_INTEGER;

  if (leftPosition !== rightPosition) {
    return leftPosition - rightPosition;
  }

  return left.name.localeCompare(right.name);
}

export function compareRankedRacketsByRelevance(
  left: RankedRacket,
  right: RankedRacket
): number {
  const leftScore = left.relevanceScore ?? Number.NEGATIVE_INFINITY;
  const rightScore = right.relevanceScore ?? Number.NEGATIVE_INFINITY;

  if (leftScore !== rightScore) {
    return rightScore - leftScore;
  }

  return left.name.localeCompare(right.name);
}
