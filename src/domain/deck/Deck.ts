import type { TileTypeDefinition } from '../tiles/TileType'
import type { Tile } from '../tiles/Tile'
import type { IShuffler } from './IShuffler'
import { createFullDeck } from './DeckFactory'

export type DrawOutcome = 'ready' | 'reshuffled' | 'exhausted'

export class Deck {
  private drawPile: Tile[]
  private discardPile: Tile[] = []
  private emptyCount = 0

  constructor(
    private readonly tileTypes: TileTypeDefinition[],
    private readonly shuffler: IShuffler,
    private readonly maxReshuffles: number,
  ) {
    this.drawPile = this.shuffler.shuffle(createFullDeck(tileTypes))
  }

  get drawPileCount(): number {
    return this.drawPile.length
  }

  get discardPileCount(): number {
    return this.discardPile.length
  }

  get reshuffleEmptyCount(): number {
    return this.emptyCount
  }

  prepareDraw(count: number): DrawOutcome {
    if (this.drawPile.length >= count) {
      return 'ready'
    }

    this.emptyCount += 1
    if (this.emptyCount >= this.maxReshuffles) {
      return 'exhausted'
    }

    const freshDeck = createFullDeck(this.tileTypes)
    this.drawPile = this.shuffler.shuffle([...this.drawPile, ...this.discardPile, ...freshDeck])
    this.discardPile = []
    return 'reshuffled'
  }

  draw(count: number): Tile[] {
    return this.drawPile.splice(0, count)
  }

  discard(tiles: Tile[]): void {
    this.discardPile.push(...tiles)
  }
}
