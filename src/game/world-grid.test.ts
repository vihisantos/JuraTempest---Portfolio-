import { describe, expect, it } from 'vitest'
import {
  ANCIENT_MARKER_POSITION,
  BLOCKED_TILES,
  GRID_SIZE,
  START_POSITION,
  isWalkable,
  moveOnGrid,
  toIsometricPosition,
} from './world-grid'

describe('Tiled isometric forest map', () => {
  it('keeps the starting tile inside the walkable map', () => {
    expect(isWalkable(START_POSITION)).toBe(true)
    expect(GRID_SIZE).toBe(40)
  })

  it('derives tree collision from the Tiled object layer', () => {
    expect(BLOCKED_TILES.length).toBeGreaterThan(70)
    expect(BLOCKED_TILES.length).toBeGreaterThan(70)
    expect(isWalkable(BLOCKED_TILES[0])).toBe(false)
    expect(isWalkable(START_POSITION)).toBe(true)
  })

  it('reads the ancient marker position from Tiled metadata', () => {
    expect(ANCIENT_MARKER_POSITION).toEqual({ col: 6, row: 1 })
  })

  it('blocks movement outside the map and into obstacles', () => {
    expect(moveOnGrid({ col: 0, row: 0 }, { col: -1, row: 0 })).toBeNull()
    expect(moveOnGrid({ col: 1, row: 2 }, { col: 1, row: 0 })).toBeNull()
  })

  it('only allows one-tile orthogonal movement', () => {
    expect(moveOnGrid(START_POSITION, { col: 0, row: -1 })).toEqual({ col: 6, row: 8 })
    expect(moveOnGrid(START_POSITION, { col: 1, row: 1 })).toBeNull()
  })

  it('projects grid coordinates into isometric screen coordinates', () => {
    expect(toIsometricPosition({ col: 5, row: 23 })).toEqual({ x: 704, y: 520 })
    expect(toIsometricPosition({ col: 6, row: 23 })).toEqual({ x: 736, y: 536 })
  })
})
