import type { RankedRacket } from "./ranked-racket";
import type { HomeScreenTitleKey } from "./search-result-set";

export type HomeScreenMode =
  | "top10Loading"
  | "top10Ready"
  | "top10Empty"
  | "top10Error"
  | "debouncePending"
  | "searching"
  | "searchResults"
  | "searchEmpty"
  | "searchError";

export interface FiltersPanelState {
  isOpen: boolean;
  messageKey: "filtersUnavailableBody";
}

export interface HomeScreenViewState {
  mode: HomeScreenMode;
  titleKey: HomeScreenTitleKey;
  isLogoVisible: boolean;
  cards: RankedRacket[];
  filters: FiltersPanelState;
  activeQuery: string;
  errorKey: "searchErrorBody" | "top10ErrorBody" | null;
}
