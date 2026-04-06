import type { HomeScreenTitleKey } from "@paletero/core";

import type { AppLocale } from "../../../providers/locale-provider";

export type HomeCopyKey =
  | "close"
  | HomeScreenTitleKey
  | "clearSearch"
  | "filtersButtonLabel"
  | "filtersSheetTitle"
  | "filtersUnavailableBody"
  | "loadingSearch"
  | "loadingTop10"
  | "retry"
  | "searchEmptyBody"
  | "searchEmptyTitle"
  | "searchErrorBody"
  | "searchErrorTitle"
  | "searchPlaceholder"
  | "top10EmptyBody"
  | "top10EmptyTitle"
  | "top10ErrorBody"
  | "top10ErrorTitle";

const homeCopyDictionary: Record<AppLocale, Record<HomeCopyKey, string>> = {
  en: {
    close: "Close",
    clearSearch: "Show top 10",
    filtersButtonLabel: "Open filters",
    filtersSheetTitle: "Filters",
    filtersUnavailableBody: "Filters are not available yet.",
    loadingSearch: "Searching rackets...",
    loadingTop10: "Loading today's top 10...",
    retry: "Try again",
    searchEmptyBody: "Try another racket name or jump back to the top 10.",
    searchEmptyTitle: "No matching rackets",
    searchErrorBody: "We could not load search results right now.",
    searchErrorTitle: "Search unavailable",
    searchPlaceholder: "Search rackets",
    searchResultsTitle: "Search results",
    top10EmptyBody: "There are no ranked rackets available yet.",
    top10EmptyTitle: "No rackets today",
    top10ErrorBody: "We could not load today's ranking.",
    top10ErrorTitle: "Ranking unavailable",
    top10Title: "Top 10 padel rackets of today"
  },
  es: {
    close: "Cerrar",
    clearSearch: "Ver top 10",
    filtersButtonLabel: "Abrir filtros",
    filtersSheetTitle: "Filtros",
    filtersUnavailableBody: "Todavia no hay filtros disponibles.",
    loadingSearch: "Buscando palas...",
    loadingTop10: "Cargando el top 10 de hoy...",
    retry: "Intentar de nuevo",
    searchEmptyBody: "Proba otro nombre o volve al top 10.",
    searchEmptyTitle: "No encontramos palas",
    searchErrorBody: "No pudimos cargar los resultados de busqueda.",
    searchErrorTitle: "Busqueda no disponible",
    searchPlaceholder: "Buscar palas",
    searchResultsTitle: "Resultados de busqueda",
    top10EmptyBody: "Todavia no hay palas rankeadas disponibles.",
    top10EmptyTitle: "No hay palas hoy",
    top10ErrorBody: "No pudimos cargar el ranking de hoy.",
    top10ErrorTitle: "Ranking no disponible",
    top10Title: "Top 10 de palas de padel de hoy"
  }
};

export function getHomeCopy(locale: AppLocale, key: HomeCopyKey): string {
  return homeCopyDictionary[locale][key];
}
