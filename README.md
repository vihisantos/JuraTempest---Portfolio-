# JuraTempest — TEMPEST: Another World

> **Status:** Phase 1 — React/Vite/TypeScript foundation, Phaser 4 runtime, and the first Tiled-authored isometric map are implemented.

## Stack
- **UI:** React + TypeScript
- **Build:** Vite
- **Game Runtime:** Phaser 4.2.1
- **Map authoring:** Tiled JSON
- **Desktop:** Tauri 2 (future)
- **Testing:** Vitest, Playwright (future)

## Scripts
```bash
npm run dev       # Development server
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # ESLint
npm run format    # Prettier formatting
npm run test      # Run tests
npm run typecheck # TypeScript type checking
```

## World map workflow
The first explorable area is `src/game/maps/forest.json`, authored in Tiled with an isometric 64×32 grid. The Bosque do Limiar currently spans 40×40 tiles, with a winding trail extending into the new woodland. Its `Ground` tile layer drives Phaser rendering; its `Objects` layer stores tree collision and the ancient marker position.

The map uses the adjacent `forest-tiles.png` atlas (with `forest-tiles.svg` as its editable vector source). Keep the tileset name, image filename, layer names, and object properties in sync when editing the map. Small flowers, ferns, and stones are rendered as non-blocking environmental details from `src/game/forest-decoration.ts`; their positions stay separate from Tiled collision objects. The first forest guide is defined in `src/game/forest-npcs.ts`; approach an NPC and press `E` (or use the dialogue action) to talk. See [the map authoring notes](docs/maps/README.md).

## Dialogue content
NPC dialogue is authored as data in `src/game/dialogues.ts`, independently from React and Phaser. Each definition has a `startNodeId` and a list of nodes. Nodes can link to another node with `nextNodeId`, or expose player choices with `choices`; each choice points to a valid `nextNodeId`. The pure runtime in `src/game/dialogue-runtime.ts` resolves transitions and validates references. Add new dialogue definitions to the `DIALOGUES` registry and reference them from an NPC's `dialogueId`.

## Team
| Role / Function | Assignment |
|-----------------|------------|
| Product Owner | Usuário |
| Tech Lead | ChatGPT |
| Developer | OpenBot |
| QA Lead | Independent QA and release verification |
| Game Designer | Gameplay, levels, and visual direction |
| Narrative Designer | Lore, campaign, and dialogue |
| Researcher | Reusable skill: `.agents/skills/researcher/SKILL.md` |
