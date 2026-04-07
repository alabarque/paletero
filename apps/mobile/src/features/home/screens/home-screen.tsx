import { ActivityIndicator, ScrollView, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppLocale } from "../hooks/use-app-locale";
import { useHomeScreenController } from "../hooks/use-home-screen-controller";
import { getHomeCopy } from "../view-models/home-copy";
import { FiltersSheet } from "../components/filters-sheet";
import { HomeHeader } from "../components/home-header";
import { RacketsGrid } from "../components/rackets-grid";
import { SearchState } from "../components/search-state";
import { getHomeViewportMetrics } from "../view-models/home-viewport";

function LoadingState({ label }: { label: string }): JSX.Element {
  return (
    <View className="items-center rounded-[28px] border border-border bg-card px-5 py-8">
      <ActivityIndicator color="#f59e0b" size="small" />
      <Text className="mt-4 text-sm font-medium text-copyMuted">{label}</Text>
    </View>
  );
}

export function HomeScreen(): JSX.Element {
  const { width } = useWindowDimensions();
  const locale = useAppLocale();
  const controller = useHomeScreenController();
  const title = getHomeCopy(locale, controller.viewState.titleKey);
  const viewport = getHomeViewportMetrics(width);

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          alignItems: "center",
          paddingBottom: viewport.contentPaddingBottom,
          paddingHorizontal: viewport.contentPaddingHorizontal,
          paddingTop: viewport.contentPaddingHorizontal
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full" style={{ maxWidth: viewport.contentMaxWidth }}>
          <HomeHeader
            clearLabel={getHomeCopy(locale, "clearSearch")}
            filtersLabel={getHomeCopy(locale, "filtersButtonLabel")}
            isDesktop={viewport.isDesktop}
            onOpenFilters={controller.openFilters}
            onSearchBlur={controller.onSearchBlur}
            onSearchChange={controller.onSearchChange}
            onSearchClear={controller.clearSearch}
            onSearchFocus={controller.onSearchFocus}
            searchPlaceholder={getHomeCopy(locale, "searchPlaceholder")}
            searchValue={controller.rawQuery}
            searchVisualFocus={controller.viewState.isLogoVisible === false}
            showLogo={controller.viewState.isLogoVisible}
            viewport={viewport}
          />
          <Text
            className="mt-5 font-semibold text-copy"
            style={{
              fontSize: viewport.titleSize,
              lineHeight: viewport.titleLineHeight,
              maxWidth: viewport.isDesktop ? 720 : undefined
            }}
          >
            {title}
          </Text>
        </View>
        <View className="mt-4 w-full" style={{ maxWidth: viewport.contentMaxWidth }}>
          {controller.viewState.mode === "top10Loading" ? (
            <LoadingState label={getHomeCopy(locale, "loadingTop10")} />
          ) : null}
          {controller.viewState.mode === "debouncePending" ||
          controller.viewState.mode === "searching" ? (
            <LoadingState label={getHomeCopy(locale, "loadingSearch")} />
          ) : null}
          {controller.viewState.mode === "top10Error" ? (
            <SearchState
              actionLabel={getHomeCopy(locale, "retry")}
              body={getHomeCopy(locale, "top10ErrorBody")}
              onPress={controller.retry}
              title={getHomeCopy(locale, "top10ErrorTitle")}
            />
          ) : null}
          {controller.viewState.mode === "searchError" ? (
            <SearchState
              actionLabel={getHomeCopy(locale, "retry")}
              body={getHomeCopy(locale, "searchErrorBody")}
              onPress={controller.retry}
              title={getHomeCopy(locale, "searchErrorTitle")}
            />
          ) : null}
          {controller.viewState.mode === "top10Empty" ? (
            <SearchState
              body={getHomeCopy(locale, "top10EmptyBody")}
              title={getHomeCopy(locale, "top10EmptyTitle")}
            />
          ) : null}
          {controller.viewState.mode === "searchEmpty" ? (
            <SearchState
              actionLabel={getHomeCopy(locale, "clearSearch")}
              body={getHomeCopy(locale, "searchEmptyBody")}
              onPress={controller.clearSearch}
              title={getHomeCopy(locale, "searchEmptyTitle")}
            />
          ) : null}
          {controller.viewState.mode === "top10Ready" ||
          controller.viewState.mode === "searchResults" ? (
            <RacketsGrid rackets={controller.viewState.cards} viewport={viewport} />
          ) : null}
        </View>
      </ScrollView>
      <FiltersSheet
        body={getHomeCopy(locale, "filtersUnavailableBody")}
        closeLabel={getHomeCopy(locale, "close")}
        isOpen={controller.viewState.filters.isOpen}
        onClose={controller.closeFilters}
        title={getHomeCopy(locale, "filtersSheetTitle")}
        viewport={viewport}
      />
    </SafeAreaView>
  );
}
