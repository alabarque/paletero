import { createTopRacketsFeed, type TopRacketsFeed } from "../domain/top-rackets-feed";
import type { RacketsReadRepository } from "../ports/rackets-read-repository";

export class GetTopRacketsOfDay {
  constructor(
    private readonly repository: Pick<RacketsReadRepository, "getTopRacketsOfDay">
  ) {}

  async execute(): Promise<TopRacketsFeed> {
    const feed = await this.repository.getTopRacketsOfDay();

    return createTopRacketsFeed(feed);
  }
}
