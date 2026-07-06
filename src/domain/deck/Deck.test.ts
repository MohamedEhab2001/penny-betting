import { describe, expect, it } from 'vitest'
import { Deck } from './Deck'
import { DeterministicShuffler } from '../../test/DeterministicShuffler'
import type { TileTypeDefinition } from '../tiles/TileType'

const SINGLE_TILE_TYPE: TileTypeDefinition[] = [
  { id: 'x', category: 'number', label: 'x', copies: 1, faceValue: 1 },
]

describe('Deck', () => {
  it('is ready when the draw pile has enough tiles', () => {
    const deck = new Deck(SINGLE_TILE_TYPE, new DeterministicShuffler(), 3)
    expect(deck.prepareDraw(1)).toBe('ready')
    expect(deck.drawPileCount).toBe(1)
  })

  it('draws tiles off the top and tracks discard separately', () => {
    const deck = new Deck(SINGLE_TILE_TYPE, new DeterministicShuffler(), 3)
    const [tile] = deck.draw(1)
    expect(deck.drawPileCount).toBe(0)

    deck.discard([tile!])
    expect(deck.discardPileCount).toBe(1)
  })

  it('reshuffles the 1st and 2nd time the draw pile empties, then reports exhausted on the 3rd', () => {
    const deck = new Deck(SINGLE_TILE_TYPE, new DeterministicShuffler(), 3)

    const drainOnce = () => {
      const [tile] = deck.draw(deck.drawPileCount)
      if (tile) deck.discard([tile])
    }

    drainOnce()
    expect(deck.prepareDraw(1)).toBe('reshuffled')
    expect(deck.reshuffleEmptyCount).toBe(1)
    expect(deck.discardPileCount).toBe(0)

    drainOnce()
    expect(deck.prepareDraw(1)).toBe('reshuffled')
    expect(deck.reshuffleEmptyCount).toBe(2)

    drainOnce()
    expect(deck.prepareDraw(1)).toBe('exhausted')
    expect(deck.reshuffleEmptyCount).toBe(3)
  })

  it('combines the discard pile with a fresh deck on reshuffle', () => {
    const deck = new Deck(SINGLE_TILE_TYPE, new DeterministicShuffler(), 3)
    const [tile] = deck.draw(1)
    deck.discard([tile!])

    deck.prepareDraw(1)
    expect(deck.drawPileCount).toBe(2)
  })
})
