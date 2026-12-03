# TEMPEST: Another World — Roadmap

Roadmap is outcome-driven. Each phase ends with a demonstrable build; estimates are intentionally omitted until the first technical spike establishes asset and integration complexity.

## Phase 0 — Foundation
- [ ] Architecture and ADR baseline.
- [ ] React/Vite/TypeScript workspace.
- [ ] Lint, typecheck, Vitest, CI.
- [ ] Phaser integration and lifecycle.
- [ ] Tauri 2 shell and security baseline.

**Gate:** same application starts in browser and desktop.

## Phase 1 — Isometric proof of concept
- [ ] Tiled isometric map imported into Phaser.
- [ ] Player placeholder and eight-direction movement.
- [ ] Collision and depth sorting.
- [ ] Camera follow and resize handling.

**Gate:** controllable character moves correctly through the test plaza.

## Phase 2 — Vertical slice
- [ ] One small plaza with polished composition.
- [ ] One interactive guide NPC.
- [ ] Dialogue overlay and choices.
- [ ] One quest with objective and completion.
- [ ] Minimal HUD and journal.
- [ ] Local save and reload.

**Gate:** a new visitor can enter, explore, interact, finish one quest, and resume later.

## Phase 3 — Portfolio systems
- [ ] Character profile and biography.
- [ ] Skills/codex.
- [ ] Project records and media.
- [ ] Education and experience.
- [ ] Direct portfolio access.

**Gate:** professional information is accurate, accessible, and discoverable.

## Phase 4 — World and content expansion
- [ ] Additional NPCs.
- [ ] Additional plaza buildings/interactables.
- [ ] Region transitions.
- [ ] Secondary quests and achievements.
- [ ] Optional inventory/collectibles.

**Gate:** content can be added through data files without changing core systems.

## Phase 5 — Presentation and accessibility
- [ ] Original/licensed audio and sound effects.
- [ ] Particle and lighting polish.
- [ ] Cinematic transitions.
- [ ] Reduced motion, keyboard navigation, contrast, responsive layouts.
- [ ] Performance profiling.

**Gate:** stable and readable on the agreed device/browser matrix.

## Phase 6 — Public release
- [ ] Production web build and hosting.
- [ ] Tauri Windows package.
- [ ] GitHub Release and checksums.
- [ ] README, controls, screenshots, credits, fan-project disclaimer.
- [ ] Manual smoke test on a clean Windows environment.

**Gate:** public web link and installable desktop build are both usable.

## Definition of Done

- Scope and acceptance criteria satisfied.
- No known critical errors in the changed flow.
- Lint, typecheck, tests, and production build pass.
- Accessibility and responsive behavior considered.
- Assets have documented origin/license.
- Documentation updated.
- No secrets or unnecessary personal information committed.
