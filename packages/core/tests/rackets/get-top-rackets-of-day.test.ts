import { describe, expect, it, vi } from "vitest";

import { GetTopRacketsOfDay, type TopRacketsFeed } from "@paletero/core";

describe("GetTopRacketsOfDay", () => {
  it("sorts the rackets by ranking position", async () => {
    const useCase = new GetTopRacketsOfDay({
      getTopRacketsOfDay: vi.fn(async (): Promise<TopRacketsFeed> => ({
        generatedAt: "2026-04-05T10:00:00.000Z",
        items: [
          {
            id: "3",
            slug: "racket-three",
            name: " Racket Three ",
            brandName: " Brand C ",
            imageUrl: null,
            rankingPosition: 3,
            relevanceScore: null
          },
          {
            id: "1",
            slug: "racket-one",
            name: "Racket One",
            brandName: "Brand A",
            imageUrl: null,
            rankingPosition: 1,
            relevanceScore: null
          },
          {
            id: "2",
            slug: "racket-two",
            name: "Racket Two",
            brandName: "Brand B",
            imageUrl: null,
            rankingPosition: 2,
            relevanceScore: null
          }
        ],
        total: 3
      }))
    });

    const feed = await useCase.execute();

    expect(feed.items.map((item) => item.rankingPosition)).toEqual([1, 2, 3]);
    expect(feed.items[0]?.name).toBe("Racket One");
    expect(feed.items[2]?.brandName).toBe("Brand C");
  });

  it("preserves a partial feed when fewer than ten rackets are returned", async () => {
    const useCase = new GetTopRacketsOfDay({
      getTopRacketsOfDay: vi.fn(async (): Promise<TopRacketsFeed> => ({
        generatedAt: "2026-04-05T10:00:00.000Z",
        items: [
          {
            id: "1",
            slug: "racket-one",
            name: "Racket One",
            brandName: "Brand A",
            imageUrl: null,
            rankingPosition: 1,
            relevanceScore: null
          },
          {
            id: "2",
            slug: "racket-two",
            name: "Racket Two",
            brandName: "Brand B",
            imageUrl: null,
            rankingPosition: 2,
            relevanceScore: null
          }
        ],
        total: 2
      }))
    });

    const feed = await useCase.execute();

    expect(feed.items).toHaveLength(2);
    expect(feed.total).toBe(2);
  });

  it("surfaces repository failures", async () => {
    const useCase = new GetTopRacketsOfDay({
      getTopRacketsOfDay: vi.fn(async () => {
        throw new Error("rpc failure");
      })
    });

    await expect(useCase.execute()).rejects.toThrow("rpc failure");
  });
});
