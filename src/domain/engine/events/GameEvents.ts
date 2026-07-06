import type { BetDirection } from '../../betting/BetDirection'
import type { BetOutcome } from '../../betting/IBetResolutionStrategy'
import type { Hand } from '../../hand/Hand'
import type { GameOverReason } from '../GamePhase'

export interface GameEventMap {
  HandDrawn: { hand: Hand }
  BetResolved: {
    direction: BetDirection
    outcome: BetOutcome
    previousHand: Hand
    newHand: Hand
    scoreDelta: number
    streak: number
  }
  TileValueChanged: { typeId: string; value: number }
  PileReshuffled: { reshuffleCount: number }
  GameOver: { finalScore: number; reason: GameOverReason }
}
