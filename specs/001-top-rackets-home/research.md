# Research: Initial Page Setup

## Decision 1: Use three explicit layers: Expo app, core package, infrastructure package

- **Decision**: Implement the feature with `apps/mobile` for UI, `packages/core` for
  domain and use cases, and `packages/infrastructure` for Supabase access.
- **Rationale**: This is the cleanest match for the constitution. The feature is UI-led,
  but search and top-10 loading still have business-facing rules that deserve framework-
  free use cases and ports.
- **Alternatives considered**:
  - Keep all code inside the Expo app: rejected because it would couple Supabase and UI
    details directly into feature logic.
  - Add a backend package now: rejected because this feature only needs read access and
    the user explicitly wants Supabase HTTP access for now.

## Decision 2: Style the screen with NativeWind and a fixed dark theme

- **Decision**: Use NativeWind with app-level design tokens for a dark-only first
  release. The screen will not support light mode in this increment.
- **Rationale**: NativeWind satisfies the explicit styling requirement while keeping the
  view layer lightweight. A fixed dark theme reduces branching in a feature that only
  ships one screen and keeps the visual direction aligned with the requested constraint.
- **Alternatives considered**:
  - Inline React Native styles only: rejected because the user explicitly requested
    NativeWind.
  - Add a component library: rejected because it increases dependencies and provides
    little value for a single-screen feature.

## Decision 3: Use Supabase RPC endpoints for the two read operations

- **Decision**: Treat the provided Supabase project URL as the base for two read-only RPC
  HTTP endpoints:
  - `GET /rest/v1/rpc/get_top_rackets_of_the_day`
  - `GET /rest/v1/rpc/search_rackets_by_name?query=...`
- **Rationale**: The daily top-10 ranking and name-match relevance are server-side
  concerns. RPC endpoints keep ranking logic and relevance ordering close to the data
  while still being accessed through `@supabase/supabase-js`.
- **Alternatives considered**:
  - Query tables directly with `.from(...)`: rejected because search relevance and
    day-specific ranking would leak data logic into the mobile client.
  - Use Edge Functions now: rejected because RPC already covers these read-only use
    cases with fewer moving parts.

## Decision 4: Put the 1-second debounce and focus-driven logo visibility in the app layer

- **Decision**: The search input waits 1000 ms after the user stops typing before making
  a remote call. The `paletero` logo is visible when the search field is idle and hides
  immediately on input focus.
- **Rationale**: These are interaction rules, not domain rules. Keeping them in the Expo
  layer avoids polluting core logic with timer management and input focus state.
- **Alternatives considered**:
  - Debounce inside core use cases: rejected because core should remain independent of
    UI timing concerns.
  - Keep the logo visible during focus: rejected because it conflicts with the requested
    interaction behavior.

## Decision 5: Use Expo public environment variables in `.env.local`

- **Decision**: Read Supabase configuration from `.env.local` using:
  - `EXPO_PUBLIC_SUPABASE_URL=https://zbijbuglnjzwvdqhssxb.supabase.co`
  - `EXPO_PUBLIC_SUPABASE_ANON_KEY=...`
- **Rationale**: Expo supports `.env.local`, and `EXPO_PUBLIC_` variables are the
  correct app-facing convention for values that must be available in client code.
- **Alternatives considered**:
  - Hardcode the URL: rejected because configuration belongs outside source code.
  - Use non-public env variable names: rejected because Expo client code cannot consume
    them directly without extra indirection.

## Decision 6: Keep screen states minimal and explicit

- **Decision**: Model the home screen around these states:
  - loading top 10
  - top 10 ready
  - top 10 empty
  - top 10 error
  - debounce pending
  - searching
  - search results
  - empty search results
  - search error
  - filters sheet open
- **Rationale**: Explicit states make the UI predictable and cover the main unhappy
  paths without adding router, state-machine, or data-fetching library dependencies.
- **Alternatives considered**:
  - One generic loading/error flag for everything: rejected because top-10 and search
    flows have distinct copy, title, and retry behavior.
