import type { GameConfig } from '../config/GameConfig'
import type { IShuffler } from '../deck/IShuffler'
import { Deck } from '../deck/Deck'
import type { IHandSizeStrategy } from '../hand/HandSizeStrategy'
import type { Hand } from '../hand/Hand'
import { createHand } from '../hand/Hand'
import { TileValueTable } from '../valuation/TileValueTable'
import type { BetDirection } from '../betting/BetDirection'
import type { IBetResolutionStrategy } from '../betting/IBetResolutionStrategy'
import type { IScoringStrategy } from '../scoring/IScoringStrategy'
import { nextStreak } from '../scoring/Streak'
import type { GameOverReason, GamePhase } from './GamePhase'
import { EventEmitter } from './events/EventEmitter'
import type { GameEventMap } from './events/GameEvents'

export class GameEngine {
  private phase: GamePhase = { kind: 'Landing' }
  private deck: Deck | undefined
  private valueTable: TileValueTable | undefined
  private streak = 0
  private readonly emitter = new EventEmitter<GameEventMap>()
  private readonly snapshotListeners = new Set<() => void>()

  constructor(
    private readonly config: GameConfig,
    private readonly shuffler: IShuffler,
    private readonly handSizeStrategy: IHandSizeStrategy,
    private readonly betResolutionStrategy: IBetResolutionStrategy,
    private readonly scoringStrategy: IScoringStrategy,
  ) {}

  getSnapshot = (): GamePhase => this.phase

  subscribe = (listener: () => void): (() => void) => {
    this.snapshotListeners.add(listener)
    return () => this.snapshotListeners.delete(listener)
  }

  on = <K extends keyof GameEventMap>(event: K, handler: (payload: GameEventMap[K]) => void) =>
    this.emitter.on(event, handler)

  startGame(): void {
    const deck = new Deck(this.config.tileTypes, this.shuffler, this.config.maxReshuffles)
    const valueTable = new TileValueTable(this.config.tileTypes, this.config.baseNonNumberValue)
    this.deck = deck
    this.valueTable = valueTable
    this.streak = 0

    const handSize = this.handSizeStrategy.getHandSize()
    deck.prepareDraw(handSize)
    const hand = createHand(deck.draw(handSize), valueTable)
    this.emitter.emit('HandDrawn', { hand })
    this.setPlaying(hand, [], 0, 0)
  }

  placeBet(direction: BetDirection): void {
    if (this.phase.kind !== 'Playing' || !this.deck || !this.valueTable) return
    const { currentHand, history, score } = this.phase
    const handSize = this.handSizeStrategy.getHandSize()

    const drawOutcome = this.deck.prepareDraw(handSize)
    if (drawOutcome === 'exhausted') {
      this.setGameOver(score, 'DrawPileExhausted')
      return
    }
    if (drawOutcome === 'reshuffled') {
      this.emitter.emit('PileReshuffled', { reshuffleCount: this.deck.reshuffleEmptyCount })
    }

    const newHand = createHand(this.deck.draw(handSize), this.valueTable)
    this.emitter.emit('HandDrawn', { hand: newHand })

    const outcome = this.betResolutionStrategy.resolve(currentHand.total, newHand.total, direction)
    const scoreDelta = this.scoringStrategy.computeDelta(outcome, this.streak)
    const updatedStreak = nextStreak(this.streak, outcome)
    const updatedScore = score + scoreDelta

    let boundaryHit = false
    for (const { tile } of newHand.tiles) {
      if (boundaryHit || tile.category === 'number') continue
      const value = outcome === 'Win' ? this.valueTable.increment(tile.typeId) : this.valueTable.decrement(tile.typeId)
      this.emitter.emit('TileValueChanged', { typeId: tile.typeId, value })
      if (value <= this.config.valueMin || value >= this.config.valueMax) {
        boundaryHit = true
      }
    }

    this.streak = updatedStreak
    this.deck.discard(currentHand.tiles.map((handTile) => handTile.tile))

    this.emitter.emit('BetResolved', {
      direction,
      outcome,
      previousHand: currentHand,
      newHand,
      scoreDelta,
      streak: updatedStreak,
    })

    if (boundaryHit) {
      this.setGameOver(updatedScore, 'TileValueBoundary')
      return
    }

    this.setPlaying(newHand, [...history, currentHand], updatedScore, updatedStreak)
  }

  exitToLanding(): void {
    this.phase = { kind: 'Landing' }
    this.notify()
  }

  private setPlaying(currentHand: Hand, history: Hand[], score: number, streak: number): void {
    if (!this.deck) return
    this.phase = {
      kind: 'Playing',
      currentHand,
      history,
      score,
      streak,
      drawPileCount: this.deck.drawPileCount,
      discardPileCount: this.deck.discardPileCount,
    }
    this.notify()
  }

  private setGameOver(finalScore: number, reason: GameOverReason): void {
    this.phase = { kind: 'GameOver', finalScore, reason }
    this.emitter.emit('GameOver', { finalScore, reason })
    this.notify()
  }

  private notify(): void {
    for (const listener of this.snapshotListeners) listener()
  }
}
