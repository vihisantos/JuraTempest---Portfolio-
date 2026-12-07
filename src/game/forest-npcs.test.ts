import { describe, expect, it } from 'vitest'
import { findNearbyForestNpc, FOREST_NPCS, isForestNpcTile } from './forest-npcs'
import { BLOCKED_TILES, isWalkable, START_POSITION } from './world-grid'

describe('forest NPCs', () => {
  it('places each NPC on a walkable, unoccupied map tile', () => {
    for (const npc of FOREST_NPCS) {
      expect(isWalkable(npc.position)).toBe(true)
      expect(isForestNpcTile(npc.position)).toBe(true)
      expect(BLOCKED_TILES).not.toContainEqual(npc.position)
      expect(npc.dialogueId).toBeTruthy()
    }
  })

  it('keeps the starting position clear and finds the guide from an adjacent tile', () => {
    expect(isForestNpcTile(START_POSITION)).toBe(false)
    const guide = FOREST_NPCS[0]
    expect(findNearbyForestNpc({ col: 6, row: 8 })?.id).toBe(guide.id)
  })

  it('does not offer interaction when the player is too far away', () => {
    expect(findNearbyForestNpc(START_POSITION)).toBeNull()
  })

  it('does not offer interaction from a diagonal tile', () => {
    expect(findNearbyForestNpc({ col: 5, row: 6 })).toBeNull()
  })
})
