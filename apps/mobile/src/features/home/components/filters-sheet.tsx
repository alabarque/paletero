import { Modal, Pressable, Text, View } from "react-native";

interface FiltersSheetProps {
  body: string;
  closeLabel: string;
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export function FiltersSheet({
  body,
  closeLabel,
  isOpen,
  onClose,
  title
}: FiltersSheetProps): JSX.Element {
  return (
    <Modal animationType="slide" onRequestClose={onClose} transparent visible={isOpen}>
      <View className="flex-1 justify-end bg-slate-950/60 px-4 pb-6">
        <Pressable className="flex-1" onPress={onClose} />
        <View className="rounded-[32px] border border-border bg-card px-6 pb-8 pt-6">
          <View className="mb-4 self-center h-1.5 w-14 rounded-full bg-copyMuted/40" />
          <Text className="text-xl font-semibold text-copy">{title}</Text>
          <Text className="mt-3 text-base leading-7 text-copyMuted">{body}</Text>
          <Pressable
            accessibilityRole="button"
            className="mt-6 rounded-full bg-accent px-4 py-3"
            onPress={onClose}
          >
            <Text className="text-center text-sm font-semibold text-slate-950">
              {closeLabel}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
