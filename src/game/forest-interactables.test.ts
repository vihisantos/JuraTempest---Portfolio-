import { describe, expect, it } from 'vitest'
import { ANCIENT_MARKER_POSITION } from './world-grid'
import { findNearbyForestInteractable, isForestInteractableTile } from './forest-interactables'

describe('forest interactables', () => {
  it('keeps the ancient marker on its Tiled map position and blocks its tile', () => {
    expect(isForestInteractableTile(ANCIENT_MARKER_POSITION)).toBe(true)
    expect(isForestInteractableTile({ col: 6, row: 2 })).toBe(false)
  })

  it('finds the marker only from an adjacent tile', () => {
    expect(findNearbyForestInteractable({ col: 6, row: ANCIENT_MARKER_POSITION.row + 1 })?.id).toBe('ancient-marker')
    expect(findNearbyForestInteractable({ col: 6, row: ANCIENT_MARKER_POSITION.row + 2 })).toBeNull()
  })
})
