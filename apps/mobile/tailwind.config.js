/** @type {import("tailwindcss").Config} */
module.exports = {
  content: ["./App.tsx", "./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        surface: "#111827",
        surfaceMuted: "#1f2937",
        card: "#18212f",
        border: "#334155",
        accent: "#f59e0b",
        copy: "#f8fafc",
        copyMuted: "#94a3b8"
      }
    }
  }
};
