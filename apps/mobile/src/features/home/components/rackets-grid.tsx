import { useWindowDimensions, View } from "react-native";

import type { RankedRacket } from "@paletero/core";

import type { HomeViewportMetrics } from "../view-models/home-viewport";
import { RankedRacketCard } from "./ranked-racket-card";

interface RacketsGridProps {
  rackets: RankedRacket[];
  viewport: HomeViewportMetrics;
}

export function RacketsGrid({ rackets, viewport }: RacketsGridProps): JSX.Element {
  const { width } = useWindowDimensions();
  const availableWidth = Math.min(
    width - viewport.contentPaddingHorizontal * 2,
    viewport.contentMaxWidth
  );
  const maxColumns = Math.max(1, viewport.columns);
  const computedColumns = Math.max(
    1,
    Math.min(
      maxColumns,
      Math.floor((availableWidth + viewport.gridGap) / (viewport.cardMinWidth + viewport.gridGap))
    )
  );
  const cardWidth =
    (availableWidth - viewport.gridGap * (computedColumns - 1)) / computedColumns;

  return (
    <View
      className="w-full flex-row flex-wrap"
      style={{ columnGap: viewport.gridGap, rowGap: viewport.gridGap }}
    >
      {rackets.map((racket) => (
        <RankedRacketCard
          key={racket.id}
          racket={racket}
          viewport={viewport}
          width={cardWidth}
        />
      ))}
    </View>
  );
}
