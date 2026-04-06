# Quickstart: Initial Page Setup

## Goal

Run the first `paletero` home screen locally with NativeWind styling, Supabase-backed
data loading, and the clarified dark-theme search behavior.

## Prerequisites

- Node.js 20+ and a package manager supported by the repo
- Expo CLI tooling available through `npx expo`
- Android emulator, iOS simulator, or Expo Go / development build

## Environment

Create `.env.local` in the app workspace with:

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://zbijbuglnjzwvdqhssxb.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## Planned Setup Flow

1. Create the Expo TypeScript app under `apps/mobile`.
2. Add NativeWind and Tailwind configuration for a dark-only theme.
3. Add `@supabase/supabase-js` and create the infrastructure client factory that reads
   the Expo public environment variables.
4. Implement the core port and use cases for:
   - loading the daily top 10 rackets
   - searching the broader racket catalog by name
5. Implement the home screen UI with:
   - hamburger button for the empty filters sheet
   - bilingual title handling
   - search input with 1000 ms debounce
   - logo hidden on search focus
   - two-column racket grid
6. Add unit tests for the core use cases and mapping logic.

## Manual Verification Checklist

1. Launch the app and confirm the dark theme is applied.
2. Confirm the top-10 request populates the first screen.
3. Confirm the first four racket cards are visible in the initial viewport on a typical phone layout.
4. Tap the search bar and confirm the `paletero` logo hides.
5. Type a query, stop for one second, and confirm a search request is made.
6. Confirm the title switches to the search-results title while search is active.
7. Clear the query and confirm the daily top-10 title and list return.
8. Tap the hamburger button and confirm the empty filters sheet opens and closes cleanly.

## Performance Validation Notes

1. Measure from app launch to the first visible top-10 cards and confirm it stays under 2 seconds on a normal network.
2. Type a search query with several quick keystrokes and confirm only one request is triggered after 1000 ms of idle input.
3. Scroll through the grid and open or close the filters sheet to confirm interactions remain smooth on a typical device.
