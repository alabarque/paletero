import type { SearchResultSet } from "../domain/search-result-set";
import type { TopRacketsFeed } from "../domain/top-rackets-feed";

export interface RacketsReadRepository {
  getTopRacketsOfDay(): Promise<TopRacketsFeed>;
  searchRacketsByName(query: string): Promise<SearchResultSet>;
}
