import type { Hand } from '../hand/Hand'

export type GameOverReason = 'TileValueBoundary' | 'DrawPileExhausted'

export type GamePhase =
  | { kind: 'Landing' }
  | {
      kind: 'Playing'
      currentHand: Hand
      history: Hand[]
      score: number
      streak: number
      drawPileCount: number
      discardPileCount: number
    }
  | { kind: 'GameOver'; finalScore: number; reason: GameOverReason }
