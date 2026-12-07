import { ANCIENT_MARKER_POSITION, BLOCKED_TILES, START_POSITION, type GridPosition } from './world-grid'

export type ForestDecoration = GridPosition & {
  kind: 'flower' | 'fern' | 'stone'
  variant: number
}

const CANDIDATES: readonly ForestDecoration[] = [
  { col: 1, row: 1, kind: 'fern', variant: 0 },
  { col: 5, row: 1, kind: 'flower', variant: 0 },
  { col: 8, row: 1, kind: 'stone', variant: 0 },
  { col: 11, row: 1, kind: 'flower', variant: 1 },
  { col: 4, row: 3, kind: 'flower', variant: 1 },
  { col: 7, row: 3, kind: 'fern', variant: 0 },
  { col: 11, row: 5, kind: 'stone', variant: 0 },
  { col: 1, row: 6, kind: 'flower', variant: 0 },
  { col: 5, row: 6, kind: 'fern', variant: 0 },
  { col: 8, row: 7, kind: 'flower', variant: 1 },
  { col: 1, row: 9, kind: 'stone', variant: 0 },
  { col: 6, row: 11, kind: 'fern', variant: 0 },
  { col: 10, row: 11, kind: 'flower', variant: 0 },
]

const blocked = new Set(
  BLOCKED_TILES.map(({ col, row }) => `${col},${row}`),
)
const reserved = new Set([
  `${START_POSITION.col},${START_POSITION.row}`,
  `${ANCIENT_MARKER_POSITION.col},${ANCIENT_MARKER_POSITION.row}`,
])

export const FOREST_DECORATIONS: readonly ForestDecoration[] = Object.freeze(
  CANDIDATES.filter(({ col, row }) => {
    const key = `${col},${row}`
    return !blocked.has(key) && !reserved.has(key)
  }),
)
