import { describe, expect, it } from 'vitest'
import { GameEngine } from './GameEngine'
import { DeterministicShuffler } from '../../test/DeterministicShuffler'
import { FixedHandSizeStrategy } from '../hand/HandSizeStrategy'
import { NextVsCurrentStrategy } from '../betting/NextVsCurrentStrategy'
import { SimpleDeltaScoringStrategy } from '../scoring/SimpleDeltaScoringStrategy'
import type { GameConfig } from '../config/GameConfig'
import type { TileTypeDefinition } from '../tiles/TileType'

function buildEngine(tileTypes: TileTypeDefinition[], overrides: Partial<GameConfig> = {}) {
  const config: GameConfig = {
    tileTypes,
    handSize: 2,
    baseNonNumberValue: 5,
    valueMin: 0,
    valueMax: 10,
    maxReshuffles: 3,
    ...overrides,
  }
  return new GameEngine(
    config,
    new DeterministicShuffler(),
    new FixedHandSizeStrategy(config.handSize),
    new NextVsCurrentStrategy(),
    new SimpleDeltaScoringStrategy(),
  )
}

describe('GameEngine — first hand', () => {
  it('deals a current hand with no bet resolution', () => {
    const engine = buildEngine([{ id: 'number-1', category: 'number', label: '1', copies: 4, faceValue: 1 }])

    let betResolved = false
    engine.on('BetResolved', () => {
      betResolved = true
    })

    engine.startGame()
    const phase = engine.getSnapshot()

    expect(phase.kind).toBe('Playing')
    if (phase.kind !== 'Playing') throw new Error('expected Playing')
    expect(phase.history).toEqual([])
    expect(phase.score).toBe(0)
    expect(phase.streak).toBe(0)
    expect(betResolved).toBe(false)
  })
})

describe('GameEngine — Hi-Lo resolution', () => {
  const TILE_TYPES: TileTypeDefinition[] = [
    { id: 'dragon-red', category: 'dragon', label: 'Red Dragon', copies: 2 },
    { id: 'number-9', category: 'number', label: '9', copies: 2, faceValue: 9 },
    { id: 'wind-east', category: 'wind', label: 'East Wind', copies: 2 },
    { id: 'number-1', category: 'number', label: '1', copies: 2, faceValue: 1 },
  ]

  it('scores wins and losses, decrements tile values on a loss, and moves hands to history', () => {
    const engine = buildEngine(TILE_TYPES)
    const valueChanges: number[] = []
    engine.on('TileValueChanged', (payload) => valueChanges.push(payload.value))

    engine.startGame()
    const first = engine.getSnapshot()
    if (first.kind !== 'Playing') throw new Error('expected Playing')
    expect(first.currentHand.total).toBe(10)

    engine.placeBet('Higher')
    const afterWin = engine.getSnapshot()
    if (afterWin.kind !== 'Playing') throw new Error('expected Playing')
    expect(afterWin.currentHand.total).toBe(18)
    expect(afterWin.score).toBe(1)
    expect(afterWin.streak).toBe(1)
    expect(afterWin.history).toHaveLength(1)

    engine.placeBet('Higher')
    const afterLoss = engine.getSnapshot()
    if (afterLoss.kind !== 'Playing') throw new Error('expected Playing')
    expect(afterLoss.currentHand.total).toBe(10)
    expect(afterLoss.score).toBe(0)
    expect(afterLoss.streak).toBe(0)
    expect(valueChanges).toEqual([4, 3])

    engine.placeBet('Lower')
    const afterSecondWin = engine.getSnapshot()
    if (afterSecondWin.kind !== 'Playing') throw new Error('expected Playing')
    expect(afterSecondWin.score).toBe(1)
    expect(afterSecondWin.streak).toBe(1)
    expect(afterSecondWin.history).toHaveLength(3)
  })
})

describe('GameEngine — draw pile exhaustion', () => {
  it('reshuffles on the 1st and 2nd empty, and ends the game on the 3rd', () => {
    const engine = buildEngine([{ id: 'x', category: 'number', label: 'x', copies: 1, faceValue: 1 }], {
      handSize: 1,
    })

    let reshuffleCount = 0
    engine.on('PileReshuffled', () => {
      reshuffleCount += 1
    })

    engine.startGame()

    for (let i = 0; i < 10 && engine.getSnapshot().kind === 'Playing'; i++) {
      engine.placeBet('Higher')
    }

    const finalPhase = engine.getSnapshot()
    expect(finalPhase.kind).toBe('GameOver')
    if (finalPhase.kind !== 'GameOver') throw new Error('expected GameOver')
    expect(finalPhase.reason).toBe('DrawPileExhausted')
    expect(reshuffleCount).toBe(2)
  })
})

describe('GameEngine — tile value boundary', () => {
  it('ends the game the instant a tile value hits exactly 0, without overshooting', () => {
    const engine = buildEngine([{ id: 'dragon-red', category: 'dragon', label: 'Red Dragon', copies: 4 }])

    const valueChanges: number[] = []
    engine.on('TileValueChanged', (payload) => valueChanges.push(payload.value))

    engine.startGame()

    for (let i = 0; i < 10 && engine.getSnapshot().kind === 'Playing'; i++) {
      engine.placeBet('Higher')
    }

    const finalPhase = engine.getSnapshot()
    expect(finalPhase.kind).toBe('GameOver')
    if (finalPhase.kind !== 'GameOver') throw new Error('expected GameOver')
    expect(finalPhase.reason).toBe('TileValueBoundary')
    expect(valueChanges[valueChanges.length - 1]).toBe(0)
    expect(valueChanges.every((v) => v >= 0 && v <= 10)).toBe(true)
  })
})
