# ADR 0001: Phaser 4 as the isometric world runtime

- **Status:** Accepted
- **Date:** 2026-12-06
- **Decision owners:** Product Owner and Tech Lead
- **Context:** PR #26 established the first explorable isometric scene as a React prototype. The next step is to move world rendering and camera behavior into a dedicated game runtime without replacing React as the portfolio shell.

## Decision

Use **Phaser 4.2.1** as the game runtime, integrated into the existing React + Vite + TypeScript application.

Keep the dependency pinned to the exact version for this proof of concept. React owns the portfolio screens, HUD, dialogue, accessible controls, and application state. Phaser owns the isometric world rendering, game canvas, camera, and movement animation. The integration must create the Phaser game inside a React effect and destroy it during cleanup.

## Why Phaser 4 instead of Phaser 3

- Phaser 4.2.1 is the latest stable Phaser release available when this decision was made; Phaser 3's latest stable release is 3.90.0.
- Phaser 4 supports Tiled JSON tilemaps and the isometric orientation needed by the project.
- Phaser 4 has the active renderer and feature line. Phaser 3.90 is a mature maintenance-era release.
- Phaser provides TypeScript declarations and documents compatibility with React and other frontend frameworks.
- Phaser 4.2.1 has one runtime dependency, `eventemitter3`.

Phaser 4 introduces breaking changes compared with Phaser 3, especially in its renderer, filters, tint, lighting, and some geometry APIs. Since this project has not yet integrated Phaser 3, choosing Phaser 4 now avoids creating a migration project later.

## Integration boundaries

1. Keep React as the owner of navigation, portfolio content, HUD, and accessible controls.
2. Mount one Phaser game instance in a dedicated React component.
3. Destroy the game and detach event listeners when the component unmounts.
4. Keep game rules such as grid bounds and walkability in small, testable TypeScript modules.
5. Keep Tauri out of this phase; the browser build remains the primary preview.
6. Use generated placeholder geometry for this runtime proof of concept. Final pixel-art assets and authored Tiled maps are separate follow-up work.

## Consequences

- The bundle grows because Phaser is now part of the browser application.
- The game canvas must be tested at desktop and mobile viewport sizes.
- Phaser lifecycle cleanup is mandatory to avoid duplicate canvases during React development remounts.
- Future map authoring can use Tiled's JSON export and Phaser's built-in isometric tilemap parser.

## References

- Phaser 4.2.1 release: https://phaser.io/download/release/v4.2.1
- Phaser 3 release archive: https://phaser.io/download/archive
- Phaser 4 Tilemap API (Tiled JSON and isometric orientation): https://docs.phaser.io/api-documentation/class/tilemaps-tilemap
- Phaser + React support: https://phaser.io/oss/docs
- Phaser 3 to 4 migration notes: https://phaser.io/news/2026/04/migrating-from-phaser-3-to-phaser-4-what-you-need-to-know
