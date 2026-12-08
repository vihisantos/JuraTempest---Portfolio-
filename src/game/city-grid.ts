import type { GridDelta, GridPosition } from './world-grid'

export const CITY_ENTRY_POSITION: GridPosition = Object.freeze({ col: 5, row: 10 })
const CITY_BLOCKED = new Set(['3,3', '4,3', '7,3', '8,3', '3,4', '4,4', '7,4', '8,4', '5,5', '6,5'])

export function moveInCity(current: GridPosition, delta: GridDelta): GridPosition | null {
  if (Math.abs(delta.col) + Math.abs(delta.row) !== 1) return null
  const next = { col: current.col + delta.col, row: current.row + delta.row }
  if (next.col < 0 || next.row < 0 || next.col >= 12 || next.row >= 12) return null
  return CITY_BLOCKED.has(`${next.col},${next.row}`) ? null : next
}
