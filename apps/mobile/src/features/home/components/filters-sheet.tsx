import { useEffect } from "react";
import { Modal, Platform, Pressable, Text, View } from "react-native";

import type { HomeViewportMetrics } from "../view-models/home-viewport";

interface FiltersSheetProps {
  body: string;
  closeLabel: string;
  isOpen: boolean;
  onClose: () => void;
  title: string;
  viewport: HomeViewportMetrics;
}

export function FiltersSheet({
  body,
  closeLabel,
  isOpen,
  onClose,
  title,
  viewport
}: FiltersSheetProps): JSX.Element {
  const isDesktopDialog =
    viewport.filterPresentation === "dialog" && Platform.OS === "web";

  useEffect(() => {
    if (!isDesktopDialog || !isOpen || typeof document === "undefined") {
      return;
    }

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDesktopDialog, isOpen, onClose]);

  return (
    <Modal animationType="slide" onRequestClose={onClose} transparent visible={isOpen}>
      <View
        className="flex-1 bg-slate-950/60 px-4"
        style={{
          alignItems: "center",
          justifyContent: isDesktopDialog ? "center" : "flex-end",
          paddingBottom: isDesktopDialog ? 24 : 24,
          paddingTop: 24
        }}
      >
        <Pressable
          accessibilityRole="button"
          onPress={onClose}
          style={{
            bottom: 0,
            left: 0,
            position: "absolute",
            right: 0,
            top: 0
          }}
        />
        <View
          className="rounded-[32px] border border-border bg-card px-6 pb-8 pt-6"
          style={{
            maxWidth: isDesktopDialog ? 520 : undefined,
            width: "100%"
          }}
        >
          {isDesktopDialog ? null : (
            <View className="mb-4 self-center h-1.5 w-14 rounded-full bg-copyMuted/40" />
          )}
          <Text className="text-xl font-semibold text-copy">{title}</Text>
          <Text className="mt-3 text-base leading-7 text-copyMuted">{body}</Text>
          <Pressable
            accessibilityRole="button"
            className="mt-6 rounded-full bg-accent px-4 py-3"
            onPress={onClose}
            style={({ focused, hovered, pressed }) => ({
              alignSelf: isDesktopDialog ? "flex-start" : "stretch",
              backgroundColor: hovered ? "#fbbf24" : "#f59e0b",
              borderColor: focused ? "#f8fafc" : "transparent",
              borderWidth: focused ? 1 : 0,
              opacity: pressed ? 0.92 : 1
            })}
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
