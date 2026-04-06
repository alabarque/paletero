import type { SupabaseClient } from "@supabase/supabase-js";
import type { SearchResultSet } from "@paletero/core";

import {
  mapRankedRacketRow,
  type RankedRacketRpcRow
} from "./ranked-racket-mapper";

export class SearchRacketsByNameRpcRepository {
  constructor(private readonly client: SupabaseClient) {}

  async searchRacketsByName(query: string): Promise<SearchResultSet> {
    const { data, error } = await this.client.rpc("search_rackets_by_name", {
      query
    });

    if (error) {
      throw new Error(error.message);
    }

    const items = ((data ?? []) as RankedRacketRpcRow[]).map(mapRankedRacketRow);

    return {
      query,
      items,
      total: items.length,
      titleKey: "searchResultsTitle"
    };
  }
}
