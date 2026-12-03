# TEMPEST: Another World — Architecture (v1)

Status: proposed baseline. Targets: browser + Windows desktop.

## Product principles
1. Build an explorable isometric RPG first; portfolio content is discovered in-world but remains directly accessible.
2. Browser is the primary distribution target; Tauri packages the same frontend.
3. One codebase and domain model serve both platforms.
4. Game rules do not depend on React, Phaser display objects, or Tauri APIs.
5. NPCs, dialogue, quests, skills, regions, and portfolio records are data-driven.
6. MVP is a polished vertical slice, not a huge empty world.
7. Every asset must be original, licensed, or explicitly cleared.

## Technology baseline
| Concern | Choice | Responsibility |
|---|---|---|
| UI | React + TypeScript | HUD, dialogs, journal, inventory, skills, settings, portfolio |
| Build | Vite | Shared web/desktop frontend |
| Game runtime | Phaser | Isometric world, camera, input, entities, tilemaps |
| Map authoring | Tiled | Source maps and layers |
| Motion | GSAP selectively | UI/cinematic sequences |
| UI state | Zustand selectively | UI projection only, not domain source of truth |
| Audio | Phaser audio or Howler | Choose after prototype |
| Desktop | Tauri 2 | WebView wrapper and Windows packaging |
| Unit tests | Vitest | Core and utilities |
| E2E | Playwright | Browser critical flows |

Phaser 4.x is the preferred evaluation target, not a locked dependency until the isometric/Tiled proof-of-concept passes. If compatibility blocks the required workflow, evaluate the latest stable Phaser 3 and record an ADR.

## Architecture
```text
React Application Shell
├── UI (HUD, Dialogue, Journal, Inventory, Skills, Settings, Portfolio)
├── GameHost
│   └── Phaser Runtime (Scenes, Camera, World, Player/NPC presentation)
└── Game Core (framework-independent)
    ├── Character / Progression
    ├── Dialogue / Interaction
    ├── Quests / Achievements
    ├── Skills / Inventory
    ├── Portfolio content
    └── Save domain / migrations
Platform adapters: BrowserSaveRepository (IndexedDB), optional Tauri adapter
```

## Dependency rules
- `core/**` imports no React, Phaser, Tauri, Zustand, or browser globals.
- `game/**` may depend on Phaser and Core interfaces; it does not own portfolio content.
- `ui/**` may depend on React and Core application interfaces; it never manipulates Phaser internals directly.
- `app/**` composes runtime, UI, providers, and platform adapters.
- Native APIs are isolated behind platform interfaces.
- Content uses stable IDs and is validated at load/build time.

## Game Bridge
A typed event bus is the boundary between Phaser and React. Payloads are serializable; no GameObject, Scene, Texture, or DOM node crosses the bridge. High-frequency frame data remains inside Phaser.

Initial events: `game:ready`, `game:paused`, `game:resumed`, `npc:interaction-available`, `npc:interaction-unavailable`, `dialogue:requested`, `dialogue:choice-selected`, `quest:started`, `quest:objective-updated`, `quest:completed`, `region:entered`, `ui:open-panel`, `ui:close-panel`.

Rules:
- Events carry serializable payloads and stable IDs.
- No Phaser GameObject, Scene, Texture, or DOM node crosses the bridge.
- Frame-rate data stays in Phaser; React receives meaningful state changes only.
- Listener registration and disposal have explicit lifecycle ownership.
- Domain events are processed by Core; presentation events update UI.

## State ownership
| State | Owner |
|---|---|
| Position, velocity, animation, camera | Phaser |
| Visible panel and current UI focus | React UI store |
| Quest state, rewards, discoveries | Game Core |
| Character profile and progression | Game Core |
| Save schema and migrations | Save domain |
| Preferences | Settings domain |
| Platform capabilities | Platform adapter |

Zustand is a UI projection, not a duplicate domain database.

## World and rendering
- Isometric 2D/2.5D with explicit tile dimensions, map origin, and depth convention.
- Tiled is the source of truth for authored maps.
- Visual, collision, object, and foreground layers stay separate.
- Define sprite feet/pivot anchors and hitboxes.
- Load a single small region before adding streaming.
- Use atlases/spritesheets and lazy-load region-specific assets.
- Target stable 60 FPS on agreed reference hardware; measure before optimizing.
- Touch and keyboard/mouse input use the same input abstraction.

## Persistence
Start with `SaveRepository` and IndexedDB. Use the same logical save schema on desktop; add a native adapter only if required. Saves are versioned, validated, migrated explicitly, and never overwrite the last known-good save after a failed write. Reset requires confirmation. Do not store secrets.

## Content model
NPCs, dialogues, quests, skills, regions, achievements, and portfolio projects live in typed data files. Each record has a stable ID. Validation detects duplicate IDs, missing references, invalid quest prerequisites, and broken dialogue links.

## Security and delivery
- Browser is primary; Tauri 2 wraps the same Vite frontend.
- Apply a restrictive Content Security Policy and least-privilege capabilities.
- Do not expose filesystem/shell APIs without a feature requiring them.
- External links open deliberately and safely.
- No backend, login, telemetry, or remote user data in MVP.
- Pin dependency versions in the lockfile.

## Quality gates
Lint, strict typecheck, unit tests, production web build, relevant integration/E2E tests, and browser/Tauri smoke tests for platform-sensitive changes.

## Architecture decision records
1. Phaser 4 vs Phaser 3 after the isometric spike.
2. Tauri persistence adapter decision.
3. Audio ownership (Phaser vs Howler).
4. Asset format/atlas pipeline.
5. Map streaming only when multiple regions require it.

## MVP boundary
One small plaza, one controllable player, one interactive guide NPC, short dialogue, one quest, minimal HUD/journal, and local save. No combat, multiplayer, backend, account system, procedural world, or full 3D rendering.
