# Tasks: Initial Page Setup

**Input**: Design documents from `/specs/001-top-rackets-home/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Vitest unit tests are REQUIRED for every changed core behavior. Do not add integration tests or end-to-end tests.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the monorepo workspace, Expo app shell, and package scaffolding from scratch.

- [X] T001 Create the root npm workspace manifest and repo scripts in `package.json`
- [X] T002 [P] Add shared TypeScript and ESLint configuration in `tsconfig.base.json` and `eslint.config.js`
- [X] T003 Create the Expo mobile shell in `apps/mobile/package.json`, `apps/mobile/app.json`, `apps/mobile/App.tsx`, and `apps/mobile/tsconfig.json`
- [X] T004 [P] Configure NativeWind and Tailwind entrypoints in `apps/mobile/babel.config.js`, `apps/mobile/tailwind.config.js`, `apps/mobile/global.css`, and `apps/mobile/nativewind-env.d.ts`
- [X] T005 [P] Create the core package scaffold and Vitest setup in `packages/core/package.json`, `packages/core/tsconfig.json`, `packages/core/tests/setup.ts`, and `vitest.config.ts`
- [X] T006 [P] Create the infrastructure package scaffold in `packages/infrastructure/package.json`, `packages/infrastructure/tsconfig.json`, and `packages/infrastructure/src/index.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establish shared types, boundaries, locale handling, and app wiring required by every user story.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T007 Define shared racket domain models in `packages/core/src/rackets/domain/ranked-racket.ts`, `packages/core/src/rackets/domain/top-rackets-feed.ts`, `packages/core/src/rackets/domain/search-query.ts`, `packages/core/src/rackets/domain/search-result-set.ts`, and `packages/core/src/rackets/domain/home-screen-view-state.ts`
- [X] T008 [P] Define the rackets read port and core exports in `packages/core/src/rackets/ports/rackets-read-repository.ts` and `packages/core/src/index.ts`
- [X] T009 [P] Implement Supabase environment parsing and client creation in `packages/infrastructure/src/config/supabase-env.ts` and `packages/infrastructure/src/supabase/create-supabase-client.ts`
- [X] T010 [P] Create shared RPC normalization helpers for trimmed names, ranking positions, and relevance scores in `packages/infrastructure/src/rackets/ranked-racket-mapper.ts` and `packages/infrastructure/src/index.ts`
- [X] T011 [P] Create locale resolution and bilingual copy dictionaries in `apps/mobile/src/providers/locale-provider.tsx`, `apps/mobile/src/features/home/hooks/use-app-locale.ts`, and `apps/mobile/src/features/home/view-models/home-copy.ts`
- [X] T012 [P] Create dark theme tokens and shared layout constants in `apps/mobile/src/theme/tokens.ts` and `apps/mobile/src/features/home/view-models/home-layout.ts`
- [X] T013 Wire the app composition root and home screen provider in `apps/mobile/src/providers/home-screen-provider.tsx` and `apps/mobile/App.tsx`

**Checkpoint**: Foundation ready. User story work can now begin.

---

## Phase 3: User Story 1 - Browse Top 10 Rackets (Priority: P1) 🎯 MVP

**Goal**: Show the daily top-10 padel rackets in a ranked two-column mobile layout with a localized header, placeholder-image handling, and no secondary tap behavior.

**Independent Test**: Launch the app and confirm the title, filter access, search bar, and ranked top-10 grid are visible, ordered, and easy to scan with the first four cards on screen.

### Tests for User Story 1

- [X] T014 [P] [US1] Add failing unit tests for `GetTopRacketsOfDay` success, partial-feed, and failure cases in `packages/core/tests/rackets/get-top-rackets-of-day.test.ts`

### Implementation for User Story 1

- [X] T015 [P] [US1] Implement `GetTopRacketsOfDay` and export it from `packages/core/src/rackets/application/get-top-rackets-of-day.ts` and `packages/core/src/index.ts`
- [X] T016 [US1] Implement the top-10 Supabase RPC repository and ranking normalization in `packages/infrastructure/src/rackets/get-top-rackets-of-day-rpc-repository.ts`
- [X] T017 [P] [US1] Build the localized home header, centered search shell, and non-interactive ranked card with placeholder-image support in `apps/mobile/src/features/home/components/home-header.tsx`, `apps/mobile/src/features/home/components/home-search-bar.tsx`, `apps/mobile/src/features/home/components/ranked-racket-card.tsx`, `apps/mobile/src/features/home/components/rackets-grid.tsx`, `logo.svg`, `apps/mobile/assets/logo.svg`, and `apps/mobile/metro.config.js`
- [X] T018 [US1] Implement top-10 loading, partial-feed, empty, and error states in `apps/mobile/src/features/home/hooks/use-home-screen-controller.ts` and `apps/mobile/src/features/home/screens/home-screen.tsx`
- [X] T019 [US1] Tune the initial viewport to keep the title, search bar, filters access, and first four cards visible on typical phones in `apps/mobile/src/features/home/screens/home-screen.tsx` and `apps/mobile/src/theme/tokens.ts`
- [ ] T020 [US1] Run the browse-top-10 manual verification, including fewer-than-10, missing-image, and no-op card-tap checks, from `specs/001-top-rackets-home/quickstart.md`

**Checkpoint**: User Story 1 is functional as the MVP home screen.

---

## Phase 4: User Story 2 - Search Rackets From the Home Page (Priority: P2)

**Goal**: Support debounced full-catalog name search from the same home screen while preserving localized titles and one-step recovery back to the top-10 feed.

**Independent Test**: Type a racket name fragment, wait one second, and confirm matching rackets appear in relevance order; then clear the query and confirm the top-10 title and list return.

### Tests for User Story 2

- [X] T021 [P] [US2] Add failing unit tests for `SearchRacketsByName` query normalization, empty-results, and failure cases in `packages/core/tests/rackets/search-rackets-by-name.test.ts`

### Implementation for User Story 2

- [X] T022 [P] [US2] Implement `SearchRacketsByName` and query normalization in `packages/core/src/rackets/application/search-rackets-by-name.ts`
- [X] T023 [US2] Implement the search Supabase RPC repository and relevance normalization in `packages/infrastructure/src/rackets/search-rackets-by-name-rpc-repository.ts`
- [X] T024 [P] [US2] Build localized search results, empty-state, error-state, and clear-search CTA UI in `apps/mobile/src/features/home/components/search-state.tsx` and `apps/mobile/src/features/home/components/home-search-bar.tsx`
- [X] T025 [US2] Implement the 1000 ms debounce, search-results title swap, logo visibility rules, and top-10 recovery in `apps/mobile/src/features/home/hooks/use-home-screen-controller.ts` and `apps/mobile/src/features/home/screens/home-screen.tsx`
- [ ] T026 [US2] Run the search manual verification, including one-step recovery and timing checks, from `specs/001-top-rackets-home/quickstart.md`

**Checkpoint**: User Stories 1 and 2 both work on the same screen with independent search verification.

---

## Phase 5: User Story 3 - Open Filters Panel (Priority: P3)

**Goal**: Let visitors open and dismiss a placeholder filters panel that clearly states filters are not available yet.

**Independent Test**: Tap the hamburger button and confirm a filters panel opens, shows the no-filters-yet message, and dismisses cleanly without affecting the current list.

### Implementation for User Story 3

- [X] T027 [P] [US3] Build the placeholder filters sheet and hamburger trigger in `apps/mobile/src/features/home/components/filters-sheet.tsx` and `apps/mobile/src/features/home/components/home-header.tsx`
- [X] T028 [US3] Wire filters open and close state to coexist with top-10 and search modes in `apps/mobile/src/features/home/hooks/use-home-screen-controller.ts` and `apps/mobile/src/features/home/screens/home-screen.tsx`
- [ ] T029 [US3] Run the filters-panel manual verification, including repeated open and close behavior, from `specs/001-top-rackets-home/quickstart.md`

**Checkpoint**: All three user stories are now functional and independently verifiable.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Finish documentation, responsive polish, and final verification across the whole feature.

- [X] T030 [P] Add local Expo, locale, and Supabase environment setup instructions in `README.md`
- [X] T031 [P] Refine bilingual loading and error copy plus spacing across small and large phones in `apps/mobile/src/features/home/view-models/home-copy.ts`, `apps/mobile/src/features/home/screens/home-screen.tsx`, and `apps/mobile/src/theme/tokens.ts`
- [X] T032 Add manual performance validation notes for the 2-second top-10 and smooth-search goals in `README.md` and `specs/001-top-rackets-home/quickstart.md`
- [ ] T033 Run `npm test && npm run lint` from `package.json` and complete the full manual checklist in `specs/001-top-rackets-home/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1): No dependencies; can start immediately.
- Foundational (Phase 2): Depends on Setup completion and blocks all user stories.
- User Story 1 (Phase 3): Depends on Foundational completion.
- User Story 2 (Phase 4): Depends on Foundational completion plus the shared home shell from T017 and T018.
- User Story 3 (Phase 5): Depends on Foundational completion plus the header shell from T017.
- Polish (Phase 6): Depends on all desired user stories being complete.

### User Story Dependencies

- User Story 1 (P1): No story-level dependencies after Foundational; this is the MVP slice.
- User Story 2 (P2): Reuses the home shell from User Story 1 for search behavior, result states, and recovery to top-10 mode.
- User Story 3 (P3): Reuses the home header from User Story 1 to attach the placeholder filters panel.

### Within Each User Story

- Write the listed core unit tests first and confirm they fail before implementing core behavior.
- Finish core use cases before wiring infrastructure adapters.
- Finish infrastructure adapters before integrating the app-facing hook and screen.
- Complete the listed manual verification step before closing the story.

### Parallel Opportunities

- T002, T004, T005, and T006 can run in parallel during Setup after T001 starts the root workspace.
- T008, T009, T010, T011, and T012 can run in parallel once T007 defines the shared domain shape.
- In User Story 1, T014, T015, and T017 can proceed in parallel before T018 integrates them.
- In User Story 2, T021, T022, T023, and T024 can proceed in parallel after T017 and T018 land.
- In User Story 3, T027 can start as soon as T017 lands.

---

## Parallel Example: User Story 1

```bash
Task T014: Add failing unit tests for GetTopRacketsOfDay in packages/core/tests/rackets/get-top-rackets-of-day.test.ts
Task T015: Implement GetTopRacketsOfDay in packages/core/src/rackets/application/get-top-rackets-of-day.ts
Task T017: Build the localized home header and ranked card UI in apps/mobile/src/features/home/components/
```

## Parallel Example: User Story 2

```bash
Task T021: Add failing unit tests for SearchRacketsByName in packages/core/tests/rackets/search-rackets-by-name.test.ts
Task T022: Implement SearchRacketsByName in packages/core/src/rackets/application/search-rackets-by-name.ts
Task T024: Build search result and clear-search UI in apps/mobile/src/features/home/components/search-state.tsx
```

## Parallel Example: User Story 3

```bash
Task T027: Build the placeholder filters sheet in apps/mobile/src/features/home/components/filters-sheet.tsx
Task T028: Wire filters state in apps/mobile/src/features/home/hooks/use-home-screen-controller.ts
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1.
4. Validate the browse-top-10 flow from `specs/001-top-rackets-home/quickstart.md`.
5. Demo or ship the MVP home screen before expanding scope.

### Incremental Delivery

1. Finish Setup and Foundational to establish the workspace and app boundaries.
2. Deliver User Story 1 as the first usable home screen.
3. Add User Story 2 to expand the same screen with debounced search.
4. Add User Story 3 to complete the placeholder filters interaction.
5. Finish Polish and run the full automated and manual verification pass.

### Parallel Team Strategy

1. One developer handles workspace bootstrap tasks in Phase 1 while another prepares domain and locale definitions for Phase 2 once the package paths exist.
2. After User Story 1 lands the shared shell in T017 and T018, another developer can take User Story 2 search behavior without colliding on foundational setup.
3. User Story 3 can begin once the shared header from T017 is available, without waiting for all User Story 2 polish to finish.
