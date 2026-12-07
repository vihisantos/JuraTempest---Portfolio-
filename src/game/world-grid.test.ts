import { describe, expect, it } from 'vitest'
import {
  BLOCKED_TILES,
  GRID_SIZE,
  START_POSITION,
  isWalkable,
  moveOnGrid,
  toIsometricPosition,
} from './world-grid'

describe('isometric world grid', () => {
  it('keeps the starting tile inside the walkable map', () => {
    expect(isWalkable(START_POSITION)).toBe(true)
    expect(GRID_SIZE).toBe(13)
  })

  it('blocks movement outside the map and into obstacles', () => {
    expect(moveOnGrid({ col: 0, row: 0 }, { col: -1, row: 0 })).toBeNull()
    expect(moveOnGrid({ col: 1, row: 2 }, { col: 1, row: 0 })).toBeNull()
    expect(BLOCKED_TILES.length).toBeGreaterThan(0)
  })

  it('only allows one-tile orthogonal movement', () => {
    expect(moveOnGrid(START_POSITION, { col: 0, row: -1 })).toEqual({ col: 6, row: 8 })
    expect(moveOnGrid(START_POSITION, { col: 1, row: 1 })).toBeNull()
  })

  it('projects grid coordinates into isometric screen coordinates', () => {
    expect(toIsometricPosition({ col: 6, row: 9 })).toEqual({ x: 320, y: 312 })
    expect(toIsometricPosition({ col: 7, row: 9 })).toEqual({ x: 352, y: 328 })
  })
})
