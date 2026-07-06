import { describe, expect, it } from 'vitest'
import { TileValueTable } from './TileValueTable'
import { DEFAULT_TILE_TYPES } from '../tiles/TileTypeRegistry'

describe('TileValueTable', () => {
  it('sets number tile values to their face value', () => {
    const table = new TileValueTable(DEFAULT_TILE_TYPES, 5)
    expect(table.getValue('number-7')).toBe(7)
  })

  it('sets non-number tile values to the base value', () => {
    const table = new TileValueTable(DEFAULT_TILE_TYPES, 5)
    expect(table.getValue('dragon-red')).toBe(5)
    expect(table.getValue('wind-east')).toBe(5)
  })

  it('shares a value across every copy of a tile type', () => {
    const table = new TileValueTable(DEFAULT_TILE_TYPES, 5)
    table.increment('dragon-red')
    table.increment('dragon-red')
    expect(table.getValue('dragon-red')).toBe(7)
  })

  it('never changes number tile values', () => {
    const table = new TileValueTable(DEFAULT_TILE_TYPES, 5)
    table.increment('number-3')
    table.decrement('number-3')
    expect(table.getValue('number-3')).toBe(3)
  })

  it('decrements non-number tile values', () => {
    const table = new TileValueTable(DEFAULT_TILE_TYPES, 5)
    table.decrement('wind-north')
    expect(table.getValue('wind-north')).toBe(4)
  })
})
