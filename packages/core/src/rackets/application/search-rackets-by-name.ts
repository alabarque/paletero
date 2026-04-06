import {
  createSearchResultSet,
  type SearchResultSet
} from "../domain/search-result-set";
import { normalizeSearchQuery } from "../domain/search-query";
import type { RacketsReadRepository } from "../ports/rackets-read-repository";

export class SearchRacketsByName {
  constructor(
    private readonly repository: Pick<RacketsReadRepository, "searchRacketsByName">
  ) {}

  async execute(rawQuery: string): Promise<SearchResultSet> {
    const query = normalizeSearchQuery(rawQuery);

    if (!query) {
      return createSearchResultSet({
        query: "",
        items: [],
        total: 0,
        titleKey: "searchResultsTitle"
      });
    }

    const resultSet = await this.repository.searchRacketsByName(query);

    return createSearchResultSet({
      ...resultSet,
      query
    });
  }
}
