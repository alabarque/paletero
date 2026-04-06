import { useWindowDimensions, View } from "react-native";

import type { RankedRacket } from "@paletero/core";

import { themeTokens } from "../../../theme/tokens";
import { RankedRacketCard } from "./ranked-racket-card";

interface RacketsGridProps {
  rackets: RankedRacket[];
}

export function RacketsGrid({ rackets }: RacketsGridProps): JSX.Element {
  const { width } = useWindowDimensions();
  const cardWidth =
    (width - themeTokens.spacing.gutter * 2 - themeTokens.spacing.gridGap) / 2;

  return (
    <View className="w-full flex-row flex-wrap justify-between">
      {rackets.map((racket) => (
        <RankedRacketCard key={racket.id} racket={racket} width={cardWidth} />
      ))}
    </View>
  );
}
