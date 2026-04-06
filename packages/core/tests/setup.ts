import { afterEach } from "vitest";

afterEach(() => {
  process.env.TZ = "UTC";
});
