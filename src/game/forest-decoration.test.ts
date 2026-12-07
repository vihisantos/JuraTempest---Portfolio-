import { describe, expect, it } from 'vitest'
import { ANCIENT_MARKER_POSITION, BLOCKED_TILES, START_POSITION } from './world-grid'
import { FOREST_DECORATIONS } from './forest-decoration'

describe('forest environmental details', () => {
  it('keeps decorative details away from blocked and reserved tiles', () => {
    const blocked = new Set(BLOCKED_TILES.map(({ col, row }) => `${col},${row}`))
    const reserved = new Set([
      `${START_POSITION.col},${START_POSITION.row}`,
      `${ANCIENT_MARKER_POSITION.col},${ANCIENT_MARKER_POSITION.row}`,
    ])

    for (const detail of FOREST_DECORATIONS) {
      const key = `${detail.col},${detail.row}`
      expect(blocked.has(key)).toBe(false)
      expect(reserved.has(key)).toBe(false)
    }
  })

  it('contains a balanced mix of flowers, ferns, and stones', () => {
    expect(FOREST_DECORATIONS.some(({ kind }) => kind === 'flower')).toBe(true)
    expect(FOREST_DECORATIONS.some(({ kind }) => kind === 'fern')).toBe(true)
    expect(FOREST_DECORATIONS.some(({ kind }) => kind === 'stone')).toBe(true)
  })

  it('does not place two details on the same tile', () => {
    const keys = FOREST_DECORATIONS.map(({ col, row }) => `${col},${row}`)
    expect(new Set(keys).size).toBe(keys.length)
  })
})
