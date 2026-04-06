import { Pressable, Text, TextInput, View } from "react-native";

import Logo from "../../../../assets/logo.svg";

interface HomeSearchBarProps {
  clearLabel: string;
  onBlur: () => void;
  onChangeText: (value: string) => void;
  onClear: () => void;
  onFocus: () => void;
  placeholder: string;
  showLogo: boolean;
  value: string;
}

export function HomeSearchBar({
  clearLabel,
  onBlur,
  onChangeText,
  onClear,
  onFocus,
  placeholder,
  showLogo,
  value
}: HomeSearchBarProps): JSX.Element {
  return (
    <View className="h-14 flex-1 flex-row items-center rounded-full border border-border bg-card px-4">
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
        >
          <Text className="text-xs font-semibold text-copyMuted">{clearLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
