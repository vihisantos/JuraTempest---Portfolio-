import { describe, expect, it } from 'vitest'
import { CITY_ENTRY_POSITION, moveInCity } from './city-grid'

describe('Tempest city movement', () => {
  it('starts at the city gate', () => expect(CITY_ENTRY_POSITION).toEqual({ col: 5, row: 10 }))
  it('allows plaza movement and blocks map edges', () => {
    expect(moveInCity(CITY_ENTRY_POSITION, { col: 0, row: -1 })).toEqual({ col: 5, row: 9 })
    expect(moveInCity({ col: 0, row: 0 }, { col: -1, row: 0 })).toBeNull()
  })
  it('keeps buildings impassable', () => expect(moveInCity({ col: 3, row: 5 }, { col: 0, row: -1 })).toBeNull())
})
