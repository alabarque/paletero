import type { RankedRacket } from "@paletero/core";

export interface RankedRacketRpcRow {
  id: string;
  slug: string;
  name: string;
  brand_name: string;
  image_url: string | null;
  ranking_position?: number | null;
  relevance_score?: number | null;
}

export function normalizeRacketName(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

export function normalizeRankingPosition(value: number | null | undefined): number | null {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return null;
  }

  return Math.min(10, Math.max(1, Math.round(value)));
}

export function normalizeRelevanceScore(value: number | null | undefined): number | null {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return null;
  }

  return value;
}

export function mapRankedRacketRow(row: RankedRacketRpcRow): RankedRacket {
  return {
    id: row.id,
    slug: row.slug,
    name: normalizeRacketName(row.name),
    brandName: normalizeRacketName(row.brand_name),
    imageUrl: row.image_url,
    rankingPosition: normalizeRankingPosition(row.ranking_position),
    relevanceScore: normalizeRelevanceScore(row.relevance_score)
  };
}
