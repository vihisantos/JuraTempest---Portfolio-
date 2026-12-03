# TEMPEST: Another World — Roadmap

Outcome-driven phases; each ends with a demonstrable build. Estimates will be added after the first technical spike.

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
- [ ] Camera follow and resize.
**Gate:** player moves correctly through the test plaza.

## Phase 2 — Vertical slice
- [ ] Small polished plaza.
- [ ] Interactive guide NPC.
- [ ] Dialogue overlay and choices.
- [ ] One quest with objective and completion.
- [ ] Minimal HUD/journal.
- [ ] Local save/reload.
**Gate:** visitor enters, explores, interacts, completes a quest, and resumes later.

## Phase 3 — Portfolio systems
- [ ] Developer profile, experience, education.
- [ ] Skills/codex.
- [ ] Project records and media.
- [ ] Direct portfolio access.
**Gate:** accurate professional information is accessible and discoverable.

## Phase 4 — World/content expansion
- [ ] Additional NPCs and interactables.
- [ ] Region transitions.
- [ ] Secondary quests and achievements.
- [ ] Optional inventory/collectibles.
**Gate:** content can be added through data files without changing core systems.

## Phase 5 — Presentation/accessibility
- [ ] Original/licensed audio and sound.
- [ ] Particle/lighting polish and cinematic transitions.
- [ ] Reduced motion, keyboard navigation, contrast, responsive UI.
- [ ] Performance profiling.
**Gate:** stable and readable on agreed device/browser matrix.

## Phase 6 — Public release
- [ ] Production web build and hosting.
- [ ] Tauri Windows package.
- [ ] GitHub Release and checksums.
- [ ] README, controls, screenshots, credits, fan-project disclaimer.
- [ ] Clean Windows smoke test.
**Gate:** public web link and installable desktop build are usable.

## Definition of Done
Acceptance criteria met; no critical regression; lint/typecheck/tests/build pass; accessibility/responsive behavior considered; asset provenance recorded; docs updated; no secrets or unnecessary personal data committed.
