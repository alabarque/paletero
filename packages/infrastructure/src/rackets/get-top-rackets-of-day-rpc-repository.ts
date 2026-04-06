import type { SupabaseClient } from "@supabase/supabase-js";
import type { TopRacketsFeed } from "@paletero/core";

import {
  mapRankedRacketRow,
  type RankedRacketRpcRow
} from "./ranked-racket-mapper";

export class GetTopRacketsOfDayRpcRepository {
  constructor(private readonly client: SupabaseClient) {}

  async getTopRacketsOfDay(): Promise<TopRacketsFeed> {
    const { data, error } = await this.client.rpc("get_top_rackets_of_the_day");

    if (error) {
      throw new Error(error.message);
    }

    const items = ((data ?? []) as RankedRacketRpcRow[]).map(mapRankedRacketRow);

    return {
      generatedAt: new Date().toISOString(),
      items,
      total: items.length
    };
  }
}
