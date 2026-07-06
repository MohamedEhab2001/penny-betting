import { describe, expect, it } from 'vitest'
import { createHand } from './Hand'
import { FixedHandSizeStrategy } from './HandSizeStrategy'
import { TileValueTable } from '../valuation/TileValueTable'
import { DEFAULT_TILE_TYPES } from '../tiles/TileTypeRegistry'
import type { Tile } from '../tiles/Tile'

describe('createHand', () => {
  it('sums tile values for the hand total', () => {
    const valueTable = new TileValueTable(DEFAULT_TILE_TYPES, 5)
    const tiles: Tile[] = [
      { id: 'a', typeId: 'number-4', category: 'number' },
      { id: 'b', typeId: 'dragon-red', category: 'dragon' },
    ]

    expect(createHand(tiles, valueTable).total).toBe(9)
  })
})

describe('FixedHandSizeStrategy', () => {
  it('reports whatever size it was configured with, not a hardcoded value', () => {
    expect(new FixedHandSizeStrategy(2).getHandSize()).toBe(2)
    expect(new FixedHandSizeStrategy(3).getHandSize()).toBe(3)
  })
})
