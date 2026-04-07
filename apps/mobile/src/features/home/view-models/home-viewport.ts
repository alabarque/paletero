export interface HomeViewportMetrics {
  cardImageHeight: number;
  cardMinWidth: number;
  columns: number;
  contentMaxWidth: number;
  contentPaddingBottom: number;
  contentPaddingHorizontal: number;
  filterPresentation: "dialog" | "sheet";
  gridGap: number;
  headerGap: number;
  heroBottomSpacing: number;
  isDesktop: boolean;
  layoutMode: "compactDesktop" | "mobile" | "wideDesktop";
  searchBarHeight: number;
  titleSize: number;
  titleLineHeight: number;
}

const MOBILE_BREAKPOINT = 768;
const WIDE_DESKTOP_BREAKPOINT = 1024;

export function getHomeViewportMetrics(width: number): HomeViewportMetrics {
  if (width >= WIDE_DESKTOP_BREAKPOINT) {
    return {
      cardImageHeight: 182,
      cardMinWidth: 244,
      columns: 4,
      contentMaxWidth: 1180,
      contentPaddingBottom: 48,
      contentPaddingHorizontal: 32,
      filterPresentation: "dialog",
      gridGap: 20,
      headerGap: 18,
      heroBottomSpacing: 20,
      isDesktop: true,
      layoutMode: "wideDesktop",
      searchBarHeight: 60,
      titleLineHeight: 44,
      titleSize: 36
    };
  }

  if (width >= MOBILE_BREAKPOINT) {
    return {
      cardImageHeight: 164,
      cardMinWidth: 220,
      columns: 3,
      contentMaxWidth: 960,
      contentPaddingBottom: 40,
      contentPaddingHorizontal: 28,
      filterPresentation: "dialog",
      gridGap: 16,
      headerGap: 16,
      heroBottomSpacing: 18,
      isDesktop: true,
      layoutMode: "compactDesktop",
      searchBarHeight: 58,
      titleLineHeight: 40,
      titleSize: 32
    };
  }

  return {
    cardImageHeight: 118,
    cardMinWidth: 0,
    columns: 2,
    contentMaxWidth: 640,
    contentPaddingBottom: 28,
    contentPaddingHorizontal: 20,
    filterPresentation: "sheet",
    gridGap: 12,
    headerGap: 16,
    heroBottomSpacing: 14,
    isDesktop: false,
    layoutMode: "mobile",
    searchBarHeight: 56,
    titleLineHeight: 36,
    titleSize: 30
  };
}
