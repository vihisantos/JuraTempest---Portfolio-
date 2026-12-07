export type GridPosition = Readonly<{ col: number; row: number }>

export type GridDelta = Readonly<{ col: number; row: number }>

export const GRID_SIZE = 13

export const START_POSITION: GridPosition = Object.freeze({ col: 6, row: 9 })

export const BLOCKED_TILES: readonly GridPosition[] = Object.freeze([
  { col: 2, row: 2 }, { col: 3, row: 2 }, { col: 9, row: 2 }, { col: 10, row: 2 },
  { col: 1, row: 4 }, { col: 2, row: 4 }, { col: 10, row: 4 }, { col: 11, row: 4 },
  { col: 3, row: 6 }, { col: 9, row: 6 }, { col: 2, row: 8 }, { col: 10, row: 8 },
  { col: 4, row: 10 }, { col: 8, row: 10 },
])

const blockedKeys = new Set(BLOCKED_TILES.map(({ col, row }) => `${col},${row}`))

export function isWalkable(position: GridPosition): boolean {
  return (
    position.col >= 0 &&
    position.row >= 0 &&
    position.col < GRID_SIZE &&
    position.row < GRID_SIZE &&
    !blockedKeys.has(`${position.col},${position.row}`)
  )
}

export function moveOnGrid(
  current: GridPosition,
  delta: GridDelta,
): GridPosition | null {
  if (Math.abs(delta.col) + Math.abs(delta.row) !== 1) return null

  const next = { col: current.col + delta.col, row: current.row + delta.row }
  return isWalkable(next) ? next : null
}

export function toIsometricPosition(
  position: GridPosition,
  origin = { x: 416, y: 72 },
  tileWidth = 64,
  tileHeight = 32,
): { x: number; y: number } {
  return {
    x: origin.x + (position.col - position.row) * (tileWidth / 2),
    y: origin.y + (position.col + position.row) * (tileHeight / 2),
  }
}
