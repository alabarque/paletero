import { describe, expect, it } from "vitest";

import { getHomeViewportMetrics } from "./home-viewport";

describe("getHomeViewportMetrics", () => {
  it("returns mobile metrics below the desktop breakpoint", () => {
    expect(getHomeViewportMetrics(767)).toMatchObject({
      columns: 2,
      filterPresentation: "sheet",
      isDesktop: false,
      layoutMode: "mobile"
    });
  });

  it("returns compact desktop metrics from 768px", () => {
    expect(getHomeViewportMetrics(768)).toMatchObject({
      columns: 3,
      filterPresentation: "dialog",
      isDesktop: true,
      layoutMode: "compactDesktop"
    });
  });

  it("returns wide desktop metrics from 1024px", () => {
    expect(getHomeViewportMetrics(1024)).toMatchObject({
      columns: 4,
      filterPresentation: "dialog",
      isDesktop: true,
      layoutMode: "wideDesktop"
    });
  });
});
