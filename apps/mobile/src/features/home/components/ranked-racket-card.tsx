import { useState } from "react";
import { Image, Text, View } from "react-native";

import type { RankedRacket } from "@paletero/core";

import type { HomeViewportMetrics } from "../view-models/home-viewport";

interface RankedRacketCardProps {
  racket: RankedRacket;
  viewport: HomeViewportMetrics;
  width: number;
}

function getFallbackLabel(racket: RankedRacket): string {
  return racket.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((chunk) => chunk[0]?.toUpperCase() ?? "")
    .join("");
}

export function RankedRacketCard({
  racket,
  viewport,
  width
}: RankedRacketCardProps): JSX.Element {
  const [showPlaceholder, setShowPlaceholder] = useState(!racket.imageUrl);

  return (
    <View
      className="overflow-hidden rounded-[24px] border border-border bg-card"
      style={{ width }}
    >
      <View
        className="items-center justify-center bg-surfaceMuted"
        style={{ height: viewport.cardImageHeight }}
      >
        {showPlaceholder ? (
          <View className="h-20 w-20 items-center justify-center rounded-full bg-accent/20">
            <Text className="text-2xl font-bold text-accent">
              {getFallbackLabel(racket)}
            </Text>
          </View>
        ) : (
          <Image
            className="h-full w-full"
            onError={() => setShowPlaceholder(true)}
            resizeMode="cover"
            source={{ uri: racket.imageUrl ?? undefined }}
          />
        )}
        {racket.rankingPosition ? (
          <View className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1">
            <Text className="text-xs font-semibold text-slate-950">
              #{racket.rankingPosition}
            </Text>
          </View>
        ) : null}
      </View>
      <View className="px-4 pb-4 pt-3">
        <Text className="text-sm font-semibold text-copy" numberOfLines={2}>
          {racket.name}
        </Text>
        <Text className="mt-1 text-xs text-copyMuted" numberOfLines={1}>
          {racket.brandName}
        </Text>
      </View>
    </View>
  );
}
