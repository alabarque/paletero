# Home Screen UI Contract

## Header

- Left action: hamburger button opens the filters sheet.
- Center area: search bar with the `paletero` logo visible only while the input is not focused.
- Theme: dark-only for this feature.

## Title Rules

- Default title: localized equivalent of `Top 10 padel rackets of today`.
- Search-active title: localized search-results title.
- Title swaps immediately when the active query becomes non-empty and the screen enters a
  search-related state.

## Grid Rules

- Cards render in two columns on a typical mobile device.
- The initial viewport shows the title, search bar, hamburger action, and the first four
  racket cards without horizontal scrolling.
- Top-10 mode preserves ranking order.
- Search mode preserves relevance order.

## Search Rules

- Search waits 1000 ms after typing stops before requesting remote results.
- Empty input restores the daily top-10 feed.
- Search results can include rackets outside the daily top 10.
- No-results state must keep the search bar available and provide an obvious path back to
  the full top-10 view.

## Filters Rules

- Tapping the hamburger button opens a sheet or drawer anchored to the home screen.
- Current content is an explicit empty state indicating that filters are not available yet.

## Interaction Rules

- Tapping a racket card has no effect in this feature.
- Search focus hides the logo immediately.
- Clearing the query returns to the top-10 title and top-10 cards.
