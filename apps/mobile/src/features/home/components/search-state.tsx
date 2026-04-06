import { Pressable, Text, View } from "react-native";

interface SearchStateProps {
  actionLabel?: string;
  body: string;
  onPress?: () => void;
  title: string;
}

export function SearchState({
  actionLabel,
  body,
  onPress,
  title
}: SearchStateProps): JSX.Element {
  return (
    <View className="rounded-[28px] border border-border bg-card px-5 py-6">
      <Text className="text-lg font-semibold text-copy">{title}</Text>
      <Text className="mt-2 text-sm leading-6 text-copyMuted">{body}</Text>
      {actionLabel && onPress ? (
        <Pressable
          accessibilityRole="button"
          className="mt-5 self-start rounded-full bg-accent px-4 py-3"
          onPress={onPress}
        >
          <Text className="text-sm font-semibold text-slate-950">{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
