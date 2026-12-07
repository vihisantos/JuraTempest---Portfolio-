import { type GridPosition } from './world-grid'

export type ForestNpc = Readonly<{
  id: string
  name: string
  position: GridPosition
  dialogueId: string
}>

export const FOREST_NPCS: readonly ForestNpc[] = Object.freeze([
  {
    id: 'forest-guide',
    name: 'Guardião do Bosque',
    position: Object.freeze({ col: 6, row: 7 }),
    dialogueId: 'forest-guide-introduction',
  },
])

export function isForestNpcTile(position: GridPosition): boolean {
  return FOREST_NPCS.some(
    (npc) => npc.position.col === position.col && npc.position.row === position.row,
  )
}

export function findNearbyForestNpc(position: GridPosition): ForestNpc | null {
  return (
    FOREST_NPCS.find(
      (npc) =>
        Math.abs(npc.position.col - position.col) +
          Math.abs(npc.position.row - position.row) ===
        1,
    ) ?? null
  )
}
