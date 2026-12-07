import { type GridPosition } from './world-grid'

export type ForestNpc = Readonly<{
  id: string
  name: string
  position: GridPosition
  dialogues: readonly string[]
}>

export const FOREST_NPCS: readonly ForestNpc[] = Object.freeze([
  {
    id: 'forest-guide',
    name: 'Guardião do Bosque',
    position: Object.freeze({ col: 6, row: 7 }),
    dialogues: Object.freeze([
      'Viajante... faz tempo que alguém não percorre este caminho.',
      'Ao norte repousa um marco mais antigo que as trilhas deste bosque.',
      'Observe o mundo com calma. Até os pequenos detalhes guardam histórias.',
    ]),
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
