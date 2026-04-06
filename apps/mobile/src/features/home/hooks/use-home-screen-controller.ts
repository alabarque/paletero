import { useEffect, useRef, useState } from "react";

import {
  normalizeSearchQuery,
  type HomeScreenMode,
  type HomeScreenViewState
} from "@paletero/core";

import { useHomeScreenDependencies } from "../../../providers/home-screen-provider";

type TopFeedMode = "empty" | "error" | "loading" | "ready";

const emptyFiltersState = {
  isOpen: false,
  messageKey: "filtersUnavailableBody"
} as const;

function mapTopFeedMode(mode: TopFeedMode): HomeScreenMode {
  switch (mode) {
    case "empty":
      return "top10Empty";
    case "error":
      return "top10Error";
    case "ready":
      return "top10Ready";
    default:
      return "top10Loading";
  }
}

export function useHomeScreenController() {
  const { getTopRacketsOfDay, searchRacketsByName } = useHomeScreenDependencies();
  const [rawQuery, setRawQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [topFeedMode, setTopFeedMode] = useState<TopFeedMode>("loading");
  const [topRackets, setTopRackets] = useState<HomeScreenViewState["cards"]>([]);
  const [viewState, setViewState] = useState<HomeScreenViewState>({
    mode: "top10Loading",
    titleKey: "top10Title",
    isLogoVisible: true,
    cards: [],
    filters: emptyFiltersState,
    activeQuery: "",
    errorKey: null
  });
  const [topReloadToken, setTopReloadToken] = useState(0);
  const [searchReloadToken, setSearchReloadToken] = useState(0);
  const requestRef = useRef(0);
  const normalizedQuery = normalizeSearchQuery(rawQuery);
  const latestQueryRef = useRef(normalizedQuery);
  const latestFocusRef = useRef(isSearchFocused);
  const filtersOpenRef = useRef(filtersOpen);

  latestQueryRef.current = normalizedQuery;
  latestFocusRef.current = isSearchFocused;
  filtersOpenRef.current = filtersOpen;

  useEffect(() => {
    let isCancelled = false;

    async function loadTopRackets(): Promise<void> {
      setTopFeedMode("loading");
      setViewState((current) => ({
        ...current,
        mode: "top10Loading",
        titleKey: "top10Title",
        activeQuery: "",
        cards: [],
        errorKey: null,
        isLogoVisible: !latestFocusRef.current
      }));

      try {
        const feed = await getTopRacketsOfDay.execute();

        if (isCancelled) {
          return;
        }

        const nextMode: TopFeedMode = feed.items.length > 0 ? "ready" : "empty";
        setTopFeedMode(nextMode);
        setTopRackets(feed.items);

        if (!latestQueryRef.current) {
          setViewState((current) => ({
            ...current,
            mode: mapTopFeedMode(nextMode),
            titleKey: "top10Title",
            activeQuery: "",
            cards: feed.items,
            errorKey: null,
            isLogoVisible: !latestFocusRef.current,
            filters: {
              ...current.filters,
              isOpen: filtersOpenRef.current
            }
          }));
        }
      } catch {
        if (isCancelled) {
          return;
        }

        setTopFeedMode("error");
        setTopRackets([]);

        if (!latestQueryRef.current) {
          setViewState((current) => ({
            ...current,
            mode: "top10Error",
            titleKey: "top10Title",
            activeQuery: "",
            cards: [],
            errorKey: "top10ErrorBody",
            isLogoVisible: !latestFocusRef.current
          }));
        }
      }
    }

    void loadTopRackets();

    return () => {
      isCancelled = true;
    };
  }, [getTopRacketsOfDay, topReloadToken]);

  useEffect(() => {
    requestRef.current += 1;
    const requestId = requestRef.current;

    if (!normalizedQuery) {
      setViewState((current) => ({
        ...current,
        mode: mapTopFeedMode(topFeedMode),
        titleKey: "top10Title",
        cards: topRackets,
        activeQuery: "",
        errorKey: topFeedMode === "error" ? "top10ErrorBody" : null,
        isLogoVisible: !isSearchFocused,
        filters: {
          ...current.filters,
          isOpen: filtersOpen
        }
      }));
      return;
    }

    setViewState((current) => ({
      ...current,
      mode: "debouncePending",
      titleKey: "searchResultsTitle",
      cards: [],
      activeQuery: normalizedQuery,
      errorKey: null,
      isLogoVisible: false,
      filters: {
        ...current.filters,
        isOpen: filtersOpen
      }
    }));

    const timeout = setTimeout(() => {
      void (async () => {
        setViewState((current) => ({
          ...current,
          mode: "searching",
          titleKey: "searchResultsTitle",
          cards: [],
          activeQuery: normalizedQuery,
          errorKey: null,
          isLogoVisible: false
        }));

        try {
          const resultSet = await searchRacketsByName.execute(normalizedQuery);

          if (requestRef.current !== requestId) {
            return;
          }

          setViewState((current) => ({
            ...current,
            mode: resultSet.items.length > 0 ? "searchResults" : "searchEmpty",
            titleKey: "searchResultsTitle",
            cards: resultSet.items,
            activeQuery: resultSet.query,
            errorKey: null,
            isLogoVisible: false
          }));
        } catch {
          if (requestRef.current !== requestId) {
            return;
          }

          setViewState((current) => ({
            ...current,
            mode: "searchError",
            titleKey: "searchResultsTitle",
            cards: [],
            activeQuery: normalizedQuery,
            errorKey: "searchErrorBody",
            isLogoVisible: false
          }));
        }
      })();
    }, 1000);

    return () => clearTimeout(timeout);
  }, [
    isSearchFocused,
    normalizedQuery,
    searchRacketsByName,
    searchReloadToken,
    topFeedMode,
    topRackets
  ]);

  return {
    closeFilters() {
      setFiltersOpen(false);
      setViewState((current) => ({
        ...current,
        filters: {
          ...current.filters,
          isOpen: false
        }
      }));
    },
    clearSearch() {
      setRawQuery("");
    },
    onSearchBlur() {
      setIsSearchFocused(false);
    },
    onSearchChange(value: string) {
      setRawQuery(value);
    },
    onSearchFocus() {
      setIsSearchFocused(true);
    },
    openFilters() {
      setFiltersOpen(true);
      setViewState((current) => ({
        ...current,
        filters: {
          ...current.filters,
          isOpen: true
        }
      }));
    },
    rawQuery,
    retry() {
      if (normalizedQuery) {
        setSearchReloadToken((current) => current + 1);
        return;
      }

      setTopReloadToken((current) => current + 1);
    },
    viewState: {
      ...viewState,
      filters: {
        ...viewState.filters,
        isOpen: filtersOpen
      }
    }
  };
}
