import { Pressable, View } from "react-native";

import { HomeSearchBar } from "./home-search-bar";

interface HomeHeaderProps {
  clearLabel: string;
  filtersLabel: string;
  onOpenFilters: () => void;
  onSearchBlur: () => void;
  onSearchChange: (value: string) => void;
  onSearchClear: () => void;
  onSearchFocus: () => void;
  searchPlaceholder: string;
  searchValue: string;
  showLogo: boolean;
}

export function HomeHeader({
  clearLabel,
  filtersLabel,
  onOpenFilters,
  onSearchBlur,
  onSearchChange,
  onSearchClear,
  onSearchFocus,
  searchPlaceholder,
  searchValue,
  showLogo
}: HomeHeaderProps): JSX.Element {
  return (
    <View className="flex-row items-center">
      <Pressable
        accessibilityLabel={filtersLabel}
        accessibilityRole="button"
        className="mr-3 h-14 w-14 items-center justify-center rounded-full border border-border bg-card"
        onPress={onOpenFilters}
      >
        <View className="w-5 gap-1">
          <View className="h-0.5 rounded-full bg-copy" />
          <View className="h-0.5 rounded-full bg-copy" />
          <View className="h-0.5 rounded-full bg-copy" />
        </View>
      </Pressable>
      <HomeSearchBar
        clearLabel={clearLabel}
        onBlur={onSearchBlur}
        onChangeText={onSearchChange}
        onClear={onSearchClear}
        onFocus={onSearchFocus}
        placeholder={searchPlaceholder}
        showLogo={showLogo}
        value={searchValue}
      />
    </View>
  );
}
