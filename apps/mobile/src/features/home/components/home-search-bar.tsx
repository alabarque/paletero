import { Pressable, Text, TextInput, View } from "react-native";

import Logo from "../../../../assets/logo.svg";
import type { HomeViewportMetrics } from "../view-models/home-viewport";

interface HomeSearchBarProps {
  clearLabel: string;
  isDesktop: boolean;
  onBlur: () => void;
  onChangeText: (value: string) => void;
  onClear: () => void;
  onFocus: () => void;
  placeholder: string;
  searchVisualFocus: boolean;
  showLogo: boolean;
  value: string;
  viewport: HomeViewportMetrics;
}

export function HomeSearchBar({
  clearLabel,
  isDesktop,
  onBlur,
  onChangeText,
  onClear,
  onFocus,
  placeholder,
  searchVisualFocus,
  showLogo,
  value,
  viewport
}: HomeSearchBarProps): JSX.Element {
  return (
    <View
      className="flex-1 flex-row items-center rounded-full border bg-card"
      style={{
        borderColor: searchVisualFocus ? "#f59e0b" : "#334155",
        height: viewport.searchBarHeight,
        maxWidth: isDesktop ? 640 : undefined,
        paddingHorizontal: isDesktop ? 18 : 16,
        shadowColor: searchVisualFocus ? "#f59e0b" : "transparent",
        shadowOpacity: searchVisualFocus ? 0.2 : 0,
        shadowRadius: searchVisualFocus ? 14 : 0
      }}
    >
      {showLogo ? (
        <Logo height={26} width={96} />
      ) : (
        <View className="h-6 w-3 rounded-full bg-accent/70" />
      )}
      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        className="ml-3 flex-1 text-base text-copy"
        onBlur={onBlur}
        onChangeText={onChangeText}
        onFocus={onFocus}
        placeholder={placeholder}
        placeholderTextColor="#94a3b8"
        returnKeyType="search"
        selectionColor="#f59e0b"
        value={value}
      />
      {value ? (
        <Pressable
          accessibilityRole="button"
          className="rounded-full bg-surfaceMuted px-3 py-2"
          onPress={onClear}
          style={({ focused, hovered, pressed }) => ({
            backgroundColor: hovered ? "#334155" : "#1f2937",
            borderColor: focused ? "#f59e0b" : "transparent",
            borderWidth: focused ? 1 : 0,
            opacity: pressed ? 0.92 : 1
          })}
        >
          <Text className="text-xs font-semibold text-copyMuted">{clearLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
