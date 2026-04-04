<!--
Sync Impact Report
- Version change: template -> 1.0.0
- Modified principles:
  - Principle 1 placeholder -> I. Clean Core Boundaries
  - Principle 2 placeholder -> II. Clean Code By Default
  - Principle 3 placeholder -> III. Unit-Tested Core
  - Principle 4 placeholder -> IV. Simple UX, Responsive Everywhere
  - Principle 5 placeholder -> V. Minimal Dependencies, Intentional Infrastructure
- Added sections:
  - Technology Mandates
  - Delivery Workflow & Quality Gates
- Removed sections:
  - None
- Templates requiring updates:
  - ✅ updated /home/agus/Documents/paletero/.specify/templates/plan-template.md
  - ✅ updated /home/agus/Documents/paletero/.specify/templates/spec-template.md
  - ✅ updated /home/agus/Documents/paletero/.specify/templates/tasks-template.md
  - ⚠ pending /home/agus/Documents/paletero/.specify/templates/commands/ (directory not present)
  - ✅ updated /home/agus/Documents/paletero/README.md
- Follow-up TODOs:
  - None
-->
# paletero Constitution

## Core Principles

### I. Clean Core Boundaries
All business rules and application policies MUST live in core packages that have no
dependency on Expo, React Native UI primitives, device APIs, network clients, storage
SDKs, or other infrastructure concerns. Infrastructure code MUST live in separate
packages and depend inward on the core through explicit interfaces and adapters.
Direct imports from infrastructure into core are forbidden. This separation is
non-negotiable because the project must preserve replaceable infrastructure and keep
the product logic portable and easy to reason about.

### II. Clean Code By Default
Code MUST optimize for readability, explicit naming, small composable modules, and
single-purpose functions. Public APIs MUST be cohesive and minimal. Shared abstractions
MUST only be introduced when duplication reveals a stable pattern; speculative
abstractions are prohibited. Every change MUST leave the touched code at least as clear
as it was before. This is required to keep the codebase understandable as the app grows.

### III. Unit-Tested Core
All core code MUST have unit tests that cover success paths, failures, and edge cases of
the affected behavior. Unit tests MUST remain isolated from real infrastructure, network,
device APIs, and UI rendering concerns by using test doubles at boundaries. Integration
tests are not permitted. End-to-end tests are not permitted. Infrastructure code MAY be
validated through focused manual verification, but core behavior is not complete until
its unit tests pass.

### IV. Simple UX, Responsive Everywhere
User flows MUST be simple, with the minimum number of steps and the minimum cognitive
load needed to complete a task. Screens MUST be responsive across supported Android and
iOS form factors, including small phones and larger devices, and MUST degrade gracefully
when space is constrained. UI decisions MUST favor clarity, predictable navigation, and
fast comprehension over ornamental complexity.

### V. Minimal Dependencies, Intentional Infrastructure
Each dependency MUST be justified by clear product or delivery value that cannot be met
reasonably with the platform, Expo SDK, React Native ecosystem already in use, or
existing project code. New dependencies MUST be limited in scope, actively maintained,
and isolated to infrastructure packages whenever possible. Swapping or removing an
infrastructure dependency MUST not require rewriting core rules. This keeps the app lean
and reduces long-term operational drag.

## Technology Mandates

The product MUST be implemented with TypeScript and React Native using Expo. The target
platforms are Android and iOS; plans and specifications MUST treat both as first-class
deliverables. Repository structure MUST make the architectural split explicit, with at
least one core package and one or more infrastructure or app-facing packages around it.
Core packages own domain entities, use cases, and boundary interfaces. Infrastructure or
app packages own Expo setup, navigation, screens, persistence adapters, API clients, and
device integrations.

## Delivery Workflow & Quality Gates

Every feature plan MUST include a constitution check that verifies:

- core and infrastructure responsibilities are separated into different packages
- core dependencies do not reference framework or platform details
- unit tests are defined for all changed core behavior
- no integration or end-to-end tests are introduced
- UX scope remains simple and responsive on Android and iOS
- new dependencies are minimized and justified

Every feature specification MUST describe responsive behavior where layout or interaction
changes across device sizes matter. Every task list MUST separate core work from
infrastructure work and schedule core unit tests as part of implementation, not as
optional cleanup. Any deliberate exception to this constitution MUST be documented in the
plan's complexity tracking section with rationale and a simpler rejected alternative.

## Governance

This constitution overrides conflicting local practices and templates. Amendments require
an explicit update to this document, a clear rationale, and synchronization of affected
templates or guidance files in the same change. Versioning follows semantic versioning:
MAJOR for incompatible governance changes or principle removal, MINOR for new principles
or materially expanded obligations, and PATCH for clarifications that do not change
expected behavior. Compliance review is mandatory for every plan, specification, and task
set before implementation begins and again before merge.

**Version**: 1.0.0 | **Ratified**: 2026-04-03 | **Last Amended**: 2026-04-03
