import { Pressable, View } from "react-native";

import type { HomeViewportMetrics } from "../view-models/home-viewport";
import { HomeSearchBar } from "./home-search-bar";

interface HomeHeaderProps {
  clearLabel: string;
  filtersLabel: string;
  isDesktop: boolean;
  onOpenFilters: () => void;
  onSearchBlur: () => void;
  onSearchChange: (value: string) => void;
  onSearchClear: () => void;
  onSearchFocus: () => void;
  searchPlaceholder: string;
  searchVisualFocus: boolean;
  searchValue: string;
  showLogo: boolean;
  viewport: HomeViewportMetrics;
}

export function HomeHeader({
  clearLabel,
  filtersLabel,
  isDesktop,
  onOpenFilters,
  onSearchBlur,
  onSearchChange,
  onSearchClear,
  onSearchFocus,
  searchPlaceholder,
  searchVisualFocus,
  searchValue,
  showLogo,
  viewport
}: HomeHeaderProps): JSX.Element {
  return (
    <View
      className="items-center"
      style={{
        flexDirection: "row",
        gap: viewport.headerGap
      }}
    >
      <Pressable
        accessibilityLabel={filtersLabel}
        accessibilityRole="button"
        className="items-center justify-center rounded-full border bg-card"
        onPress={onOpenFilters}
        style={({ focused, hovered, pressed }) => ({
          backgroundColor: hovered ? "#18212f" : "#111827",
          borderColor: focused ? "#f59e0b" : "#334155",
          height: viewport.searchBarHeight,
          opacity: pressed ? 0.9 : 1,
          shadowColor: focused ? "#f59e0b" : "transparent",
          shadowOpacity: focused ? 0.32 : 0,
          shadowRadius: focused ? 14 : 0,
          transform: [{ scale: pressed ? 0.98 : 1 }],
          width: viewport.searchBarHeight
        })}
      >
        <View className="w-5 gap-1">
          <View className="h-0.5 rounded-full bg-copy" />
          <View className="h-0.5 rounded-full bg-copy" />
          <View className="h-0.5 rounded-full bg-copy" />
        </View>
      </Pressable>
      <HomeSearchBar
        clearLabel={clearLabel}
        isDesktop={isDesktop}
        onBlur={onSearchBlur}
        onChangeText={onSearchChange}
        onClear={onSearchClear}
        onFocus={onSearchFocus}
        placeholder={searchPlaceholder}
        searchVisualFocus={searchVisualFocus}
        showLogo={showLogo}
        value={searchValue}
        viewport={viewport}
      />
    </View>
  );
}
