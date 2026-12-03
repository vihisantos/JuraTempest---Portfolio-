# TEMPEST: Another World — Architecture

Status: proposed baseline (v1)
Target: browser + Windows desktop
Project type: non-commercial fan project / personal portfolio experiment

## 1. Product principles

1. The experience is an explorable isometric RPG first; portfolio content is discovered through the world.
2. Browser delivery is the primary distribution path. Desktop is an additional package of the same frontend.
3. One codebase and one domain model serve both targets.
4. Game rules must not depend on React, Phaser rendering objects, or Tauri APIs.
5. Content (NPCs, dialogue, quests, skills, projects, regions) is data-driven.
6. The MVP must be playable and understandable without requiring a complete world.
7. Assets must be original, properly licensed, or explicitly cleared for use.

## 2. Technology baseline

| Concern | Baseline | Notes |
|---|---|---|
| UI | React + TypeScript | Menus, HUD, journal, settings, portfolio panels |
| Build | Vite | Shared browser and desktop frontend |
| 2D game runtime | Phaser | Isometric world, camera, input, entities, tilemaps |
| Map authoring | Tiled | Source maps and layers |
| Motion | GSAP (selectively) | UI/cinematic sequences; Phaser owns in-world animation |
| State | Zustand (UI-facing state only) | Avoid duplicating domain state |
| Audio | Howler.js or Phaser audio | Select one after prototype |
| Desktop | Tauri 2 | WebView wrapper and native packaging |
| Unit tests | Vitest | Core and utilities |
| E2E | Playwright | Browser critical flows; desktop smoke test separately |

Phaser 4.x is the preferred evaluation target, not a hard dependency until the isometric tilemap proof-of-concept passes. If a required plugin, tilemap feature, or ecosystem dependency is incompatible, evaluate the latest stable Phaser 3 release and record the decision in an ADR.

## 3. High-level architecture

```text
Application Shell (React)
├── UI: HUD, dialogs, journal, inventory, skills, settings, portfolio
├── GameHost
│   └── Phaser Runtime
│       ├── Scenes and camera
│       ├── World / tilemaps / collisions
│       ├── Player and NPC presentation
│       └── Input and animation
└── Game Core (framework-independent)
    ├── Character and progression
    ├── Dialogue and interaction
    ├── Quests and achievements
    ├── Skills and inventory
    ├── Portfolio content
    └── Save domain / migrations

Adapters
├── BrowserSaveRepository (IndexedDB)
├── TauriSaveRepository (only if browser storage is insufficient)
└── Asset/content loaders
```

## 4. Dependency rules

- `core/**` must not import React, Phaser, Tauri, Zustand, or browser globals.
- `game/**` may depend on Phaser and core interfaces; it must not own portfolio content.
- `ui/**` may depend on React and core application interfaces; it must not manipulate Phaser internals directly.
- `app/**` composes the UI, runtime, providers, and platform adapters.
- Platform-specific APIs are isolated behind interfaces in `platform/**` (or an equivalent adapter module).
- Content files are validated at load time and referenced by stable IDs.
- No business rules in visual components or scene render callbacks.

## 5. Game Bridge and event contracts

Use a typed event bus as the boundary between the Phaser runtime and React UI. Events are messages, not shared mutable objects.

Initial event vocabulary (subject to refinement):
- `game:ready`
- `game:paused` / `game:resumed`
- `player:position-changed` (throttled; do not dispatch every frame to React)
- `npc:interaction-available`
- `npc:interaction-unavailable`
- `dialogue:requested`
- `dialogue:choice-selected`
- `quest:started` / `quest:objective-updated` / `quest:completed`
- `region:entered`
- `ui:open-panel` / `ui:close-panel`

Rules:
- Events carry serializable payloads and stable IDs.
- No Phaser GameObject, Scene, Texture, or DOM node crosses the bridge.
- High-frequency frame data stays inside Phaser; React receives only meaningful state changes.
- Listeners must be registered and disposed with explicit lifecycle ownership.
- Domain events are processed by Core; presentation events update UI.

## 6. State ownership

| State | Owner |
|---|---|
| Position, velocity, animation frame, camera | Phaser runtime |
| Current dialogue and visible panel | React UI store |
| Quest state, rewards, discovered regions | Game Core |
| Character profile and progression | Game Core |
| Save format and migration | Save domain |
| Audio and accessibility preferences | Settings domain |
| Platform capabilities | Platform adapter |

Zustand is a UI projection/store, not a second source of truth for game rules. Core exposes snapshots/selectors or emits domain events.

## 7. World and rendering

- Isometric 2D/2.5D, with explicit tile width/height, map origin, and depth-sorting convention.
- Tiled is the source of truth for authored maps.
- Keep visual layers separate from collision/object layers.
- Define object anchors and feet/pivot conventions for all character sprites.
- Use a small region loaded as a vertical slice before adding streaming or multiple maps.
- Use asset atlases/spritesheets and lazy-load region-specific assets.
- Target stable 60 FPS on agreed reference hardware; measure before optimizing.
- Touch and keyboard/mouse input must use the same input abstraction.

## 8. Persistence

Start with a `SaveRepository` interface and IndexedDB implementation for the web. Tauri may use the same web storage if reliable in the target WebView; introduce a native adapter only when there is a concrete requirement.

Save data must:
- Include a schema version.
- Be validated before use.
- Be migrated through explicit version-to-version functions.
- Preserve the last known good save if a write fails.
- Support user-confirmed reset.
- Exclude secrets and unnecessary personal data.

## 9. Content model

NPCs, dialogues, quests, skills, regions, achievements, and portfolio projects live in typed data files. Each record has a stable ID. Build-time or startup validation must detect duplicate IDs, missing references, invalid quest prerequisites, and broken dialogue links.

## 10. Platform and security

- Browser is the primary deployment.
- Tauri 2 packages the same Vite build for Windows.
- Apply a restrictive Content Security Policy.
- Use least-privilege Tauri capabilities; do not expose filesystem or shell access without a feature requiring it.
- External links must be opened deliberately and safely.
- No backend, login, telemetry, or remote user data in MVP.
- Keep dependency versions pinned through the package manager lockfile.

## 11. Quality gates

Every pull request should pass:
1. Formatting/lint.
2. TypeScript strict typecheck.
3. Unit tests for changed core logic.
4. Production web build.
5. Relevant integration/E2E tests.
6. Manual browser and Tauri smoke tests for platform-sensitive changes.

## 12. Architecture decision records

Create ADRs when deciding:
- Phaser 4 vs Phaser 3 after isometric proof-of-concept.
- Save adapter strategy for Tauri.
- Audio ownership (Phaser vs Howler).
- Asset format and atlas pipeline.
- Map streaming strategy if/when multiple regions are introduced.

## 13. MVP boundary

The first vertical slice is one small central plaza, one controllable player, one interactive guide NPC, a short dialogue, one quest, a minimal HUD/journal, and local save. No combat, multiplayer, backend, account system, procedural world, or full 3D rendering is required for MVP.
