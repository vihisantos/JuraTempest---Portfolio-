import { ANCIENT_MARKER_POSITION, type GridPosition } from './world-grid'

export type ForestInteractable = Readonly<{
  id: 'ancient-marker'
  name: string
  description: string
  position: GridPosition
}>

export const FOREST_INTERACTABLES: readonly ForestInteractable[] = Object.freeze([
  Object.freeze({
    id: 'ancient-marker',
    name: 'Marco antigo',
    description: 'Um monólito coberto por inscrições que parecem reagir à sua presença.',
    position: ANCIENT_MARKER_POSITION,
  }),
])

export function isForestInteractableTile(position: GridPosition): boolean {
  return FOREST_INTERACTABLES.some(
    (item) => item.position.col === position.col && item.position.row === position.row,
  )
}

export function findNearbyForestInteractable(position: GridPosition): ForestInteractable | null {
  return FOREST_INTERACTABLES.find(
    (item) => Math.abs(item.position.col - position.col) + Math.abs(item.position.row - position.row) === 1,
  ) ?? null
}
