# Implementation Plan: Initial Page Setup

**Branch**: `001-top-rackets-home` | **Date**: 2026-04-04 | **Spec**: [/home/agus/Documents/paletero/specs/001-top-rackets-home/spec.md](/home/agus/Documents/paletero/specs/001-top-rackets-home/spec.md)
**Input**: Feature specification from `/specs/001-top-rackets-home/spec.md`

## Summary

Build the first `paletero` mobile screen as a dark-themed Expo app home page that shows
the daily top 10 padel rackets, opens an empty filters sheet, and supports full-catalog
name search with a 1-second debounce. The app layer will own presentation behavior such
as logo visibility and dark NativeWind styling, the core package will own home-screen
use cases and port contracts, and the infrastructure package will own Supabase RPC
integration against the provided project URL.

## Technical Context

**Language/Version**: TypeScript 5.x  
**Primary Dependencies**: Expo, React Native, NativeWind, Tailwind CSS, `@supabase/supabase-js`  
**Storage**: Supabase Postgres read APIs via Supabase RPC over HTTPS; no local persistence in this feature  
**Testing**: Vitest unit tests for `packages/core`; manual verification for app wiring; no integration/e2e tests  
**Target Platform**: Android + iOS via Expo  
**Project Type**: Mobile app with separated app, core, and infrastructure packages  
**Performance Goals**: Top-10 content visible within 2 seconds on a normal network; search waits 1000 ms after typing stops before requesting; screen interactions remain smooth at 60 fps on modern devices  
**Constraints**: Dark theme only, English and Spanish copy, two-column layout on typical phones, logo hides on search focus, empty filters panel for now, minimal dependencies, core isolated from framework and Supabase details  
**Scale/Scope**: One home screen, two remote read operations, top-10 list plus full-catalog search results, no racket detail navigation in this feature

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- PASS: Solution uses TypeScript + React Native + Expo and targets Android and iOS.
- PASS: Planned repository structure separates `apps/mobile`, `packages/core`, and `packages/infrastructure`.
- PASS: Core package depends on domain entities, use cases, and ports only; Expo, NativeWind, and Supabase remain outside core.
- PASS: Unit tests are planned only for changed core behavior in `packages/core/tests`.
- PASS: No integration tests or end-to-end tests are introduced.
- PASS: UX scope remains intentionally simple: one dark home screen, one search flow, one empty filters sheet, responsive two-column layout.
- PASS: New dependencies are limited to styling and Supabase client needs; no component kit or routing library is added for this one-screen increment.

## Project Structure

### Documentation (this feature)

```text
specs/001-top-rackets-home/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── home-screen-ui.md
│   └── rackets-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
apps/
└── mobile/
    ├── App.tsx
    ├── app.json
    ├── babel.config.js
    ├── global.css
    └── src/
        ├── features/
        │   └── home/
        │       ├── components/
        │       ├── hooks/
        │       ├── screens/
        │       └── view-models/
        ├── providers/
        └── theme/

packages/
├── core/
│   ├── src/
│   │   └── rackets/
│   │       ├── application/
│   │       ├── domain/
│   │       └── ports/
│   └── tests/
│       └── rackets/
└── infrastructure/
    ├── src/
    │   ├── config/
    │   ├── rackets/
    │   └── supabase/
    └── package.json
```

**Structure Decision**: Keep the Expo application thin. `apps/mobile` owns NativeWind,
dark-theme presentation, search-focus logo visibility, and debounce orchestration.
`packages/core` owns the `GetTopRacketsOfDay` and `SearchRacketsByName` use cases plus
the port that describes read operations. `packages/infrastructure` owns Supabase client
configuration, RPC endpoint mapping, and response normalization into core models.

## Complexity Tracking

No constitution violations currently require justification.
