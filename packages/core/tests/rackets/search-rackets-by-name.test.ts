import { describe, expect, it, vi } from "vitest";

import { SearchRacketsByName, type SearchResultSet } from "@paletero/core";

describe("SearchRacketsByName", () => {
  it("normalizes the query before delegating to the repository", async () => {
    const searchRacketsByName = vi.fn(
      async (query: string): Promise<SearchResultSet> => ({
        query,
        items: [
          {
            id: "1",
            slug: "metalbone",
            name: " Adidas Metalbone ",
            brandName: " Adidas ",
            imageUrl: null,
            rankingPosition: null,
            relevanceScore: 98
          }
        ],
        total: 1,
        titleKey: "searchResultsTitle"
      })
    );
    const useCase = new SearchRacketsByName({ searchRacketsByName });

    const resultSet = await useCase.execute("  Adidas   Metalbone  ");

    expect(searchRacketsByName).toHaveBeenCalledWith("Adidas Metalbone");
    expect(resultSet.query).toBe("Adidas Metalbone");
    expect(resultSet.items[0]?.name).toBe("Adidas Metalbone");
  });

  it("returns a valid empty result state", async () => {
    const useCase = new SearchRacketsByName({
      searchRacketsByName: vi.fn(async (): Promise<SearchResultSet> => ({
        query: "vertex",
        items: [],
        total: 0,
        titleKey: "searchResultsTitle"
      }))
    });

    const resultSet = await useCase.execute("vertex");

    expect(resultSet.items).toEqual([]);
    expect(resultSet.total).toBe(0);
    expect(resultSet.titleKey).toBe("searchResultsTitle");
  });

  it("surfaces repository failures", async () => {
    const useCase = new SearchRacketsByName({
      searchRacketsByName: vi.fn(async () => {
        throw new Error("search failure");
      })
    });

    await expect(useCase.execute("vertex")).rejects.toThrow("search failure");
  });
});
