import { describe, expect, it } from 'vitest'
import { directionFromGridDelta } from './character-direction'

describe('isometric character facing', () => {
  it('maps grid movement to the four screen-space directions', () => {
    expect(directionFromGridDelta({ col: 0, row: -1 })).toBe('ne')
    expect(directionFromGridDelta({ col: 1, row: 0 })).toBe('se')
    expect(directionFromGridDelta({ col: 0, row: 1 })).toBe('sw')
    expect(directionFromGridDelta({ col: -1, row: 0 })).toBe('nw')
  })

  it('returns null when there is no movement', () => {
    expect(directionFromGridDelta({ col: 0, row: 0 })).toBeNull()
  })

  it('does not guess a facing for unsupported non-isometric deltas', () => {
    expect(directionFromGridDelta({ col: 1, row: 1 })).toBeNull()
    expect(directionFromGridDelta({ col: 1, row: -1 })).toBeNull()
    expect(directionFromGridDelta({ col: 2, row: 0 })).toBeNull()
  })
})
