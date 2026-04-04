# Data Model: Initial Page Setup

## RankedRacket

**Purpose**: Canonical racket summary used by the home screen for both top-10 cards and
search results.

**Fields**

| Field | Type | Source | Rules |
|------|------|--------|-------|
| `id` | string | Remote | Required, stable unique identifier |
| `slug` | string | Remote | Required, stable display-safe identifier |
| `name` | string | Remote | Required, non-empty |
| `brandName` | string | Remote | Required, non-empty |
| `imageUrl` | string \| null | Remote | Optional; null falls back to placeholder image treatment |
| `rankingPosition` | number \| null | Remote | Present for top-10 results, null for general search results |
| `relevanceScore` | number \| null | Remote | Present for search results, null for top-10 results |

**Validation**

- `name` and `brandName` must be trimmed before display.
- `rankingPosition`, when present, must be between 1 and 10.
- `relevanceScore`, when present, must be numeric and sortable descending.

## TopRacketsFeed

**Purpose**: Snapshot of the daily top-10 list shown when the screen first loads or when
search is cleared.

**Fields**

| Field | Type | Rules |
|------|------|-------|
| `generatedAt` | string | ISO timestamp from remote source when available |
| `items` | `RankedRacket[]` | Ordered by ranking position ascending |
| `total` | number | Expected to be 0..10 |

**Validation**

- `items.length` must not exceed 10.
- Cards display in the returned ranking order.

## SearchQuery

**Purpose**: UI-owned search input state used to drive debounced catalog lookups.

**Fields**

| Field | Type | Rules |
|------|------|-------|
| `rawValue` | string | User-entered text |
| `normalizedValue` | string | Trimmed value used for deciding whether to search |
| `debounceMs` | number | Fixed at 1000 for this feature |
| `isFocused` | boolean | Controls logo visibility |

**Validation**

- Empty `normalizedValue` restores the top-10 feed state.
- Any non-empty `normalizedValue` can trigger search after the debounce delay.

## SearchResultSet

**Purpose**: Result collection returned when the user searches the broader catalog.

**Fields**

| Field | Type | Rules |
|------|------|-------|
| `query` | string | Mirrors the normalized active query |
| `items` | `RankedRacket[]` | Ordered by name-match relevance |
| `total` | number | Zero or more |
| `titleKey` | string | Bilingual key for the active search-results title |

**Validation**

- Results must not use daily ranking order unless that also matches relevance order.
- Empty results move the screen into the empty-search state instead of showing the top-10 list.

## FiltersPanelState

**Purpose**: Tracks the placeholder filters UI until real filters are added.

**Fields**

| Field | Type | Rules |
|------|------|-------|
| `isOpen` | boolean | True only while the sheet is displayed |
| `messageKey` | string | Bilingual key indicating filters are not available yet |

## HomeScreenViewState

**Purpose**: Aggregated presentation state for the app-facing home screen view model.

**Fields**

| Field | Type | Rules |
|------|------|-------|
| `mode` | `top10Loading \| top10Ready \| top10Empty \| top10Error \| debouncePending \| searching \| searchResults \| searchEmpty \| searchError` | One active mode at a time |
| `titleKey` | string | `top10Title` when idle, `searchResultsTitle` when searching or showing results |
| `isLogoVisible` | boolean | False whenever the search field is focused |
| `cards` | `RankedRacket[]` | Render source for the two-column grid |
| `filters` | `FiltersPanelState` | Embedded state for the hamburger action |
| `activeQuery` | string | Current normalized query string |
| `errorKey` | string \| null | Optional bilingual message key for fetch failures |

## State Transitions

- `top10Loading -> top10Ready` when the daily list returns items.
- `top10Loading -> top10Empty` when the daily list returns zero items.
- `top10Loading -> top10Error` when the daily list request fails.
- `top10Ready -> debouncePending` when the user enters a non-empty search query.
- `debouncePending -> searching` after 1000 ms of idle input.
- `searching -> searchResults` when search returns one or more results.
- `searching -> searchEmpty` when search returns no results.
- `searching -> searchError` when search fails.
- Any search mode -> `top10Ready` or `top10Empty` when the query is cleared.
- Any mode can coexist with `filters.isOpen = true` while the placeholder filters sheet is visible.
