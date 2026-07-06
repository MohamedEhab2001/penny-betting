import { describe, expect, it } from 'vitest'
import { createFullDeck } from './DeckFactory'
import { DEFAULT_TILE_TYPES } from '../tiles/TileTypeRegistry'

describe('createFullDeck', () => {
  it('builds 64 tiles from the default registry', () => {
    const deck = createFullDeck(DEFAULT_TILE_TYPES)
    expect(deck).toHaveLength(64)
  })

  it('creates 36 number tiles, 12 dragons, and 16 winds', () => {
    const deck = createFullDeck(DEFAULT_TILE_TYPES)
    const byCategory = (category: string) => deck.filter((tile) => tile.category === category).length

    expect(byCategory('number')).toBe(36)
    expect(byCategory('dragon')).toBe(12)
    expect(byCategory('wind')).toBe(16)
  })

  it('creates exactly 4 copies of every tile type', () => {
    const deck = createFullDeck(DEFAULT_TILE_TYPES)
    for (const definition of DEFAULT_TILE_TYPES) {
      const copies = deck.filter((tile) => tile.typeId === definition.id)
      expect(copies).toHaveLength(4)
    }
  })

  it('gives every tile instance a unique id', () => {
    const deck = createFullDeck(DEFAULT_TILE_TYPES)
    const ids = new Set(deck.map((tile) => tile.id))
    expect(ids.size).toBe(deck.length)
  })
})
