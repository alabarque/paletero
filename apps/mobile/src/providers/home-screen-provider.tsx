import {
  GetTopRacketsOfDay,
  SearchRacketsByName,
  type SearchResultSet,
  type TopRacketsFeed
} from "@paletero/core";
import {
  createSupabaseClient,
  GetTopRacketsOfDayRpcRepository,
  readSupabaseEnv,
  SearchRacketsByNameRpcRepository
} from "@paletero/infrastructure";
import { createContext, useContext, useRef, type PropsWithChildren } from "react";

interface HomeScreenDependencies {
  getTopRacketsOfDay: GetTopRacketsOfDay;
  searchRacketsByName: SearchRacketsByName;
}

const HomeScreenContext = createContext<HomeScreenDependencies | null>(null);

function createHomeScreenDependencies(): HomeScreenDependencies {
  const supabaseClient = createSupabaseClient(readSupabaseEnv());
  const topRacketsRepository = new GetTopRacketsOfDayRpcRepository(supabaseClient);
  const searchRepository = new SearchRacketsByNameRpcRepository(supabaseClient);

  const readRepository = {
    async getTopRacketsOfDay(): Promise<TopRacketsFeed> {
      return topRacketsRepository.getTopRacketsOfDay();
    },
    async searchRacketsByName(query: string): Promise<SearchResultSet> {
      return searchRepository.searchRacketsByName(query);
    }
  };

  return {
    getTopRacketsOfDay: new GetTopRacketsOfDay(readRepository),
    searchRacketsByName: new SearchRacketsByName(readRepository)
  };
}

export function HomeScreenProvider({
  children
}: PropsWithChildren): JSX.Element {
  const dependenciesRef = useRef<HomeScreenDependencies | null>(null);

  if (!dependenciesRef.current) {
    dependenciesRef.current = createHomeScreenDependencies();
  }

  return (
    <HomeScreenContext.Provider value={dependenciesRef.current}>
      {children}
    </HomeScreenContext.Provider>
  );
}

export function useHomeScreenDependencies(): HomeScreenDependencies {
  const value = useContext(HomeScreenContext);

  if (!value) {
    throw new Error("useHomeScreenDependencies must be used inside HomeScreenProvider");
  }

  return value;
}
