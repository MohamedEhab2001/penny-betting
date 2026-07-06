import type { BetOutcome } from '../betting/IBetResolutionStrategy'
import type { IScoringStrategy } from './IScoringStrategy'

export class SimpleDeltaScoringStrategy implements IScoringStrategy {
  computeDelta(outcome: BetOutcome, _streak: number): number {
    return outcome === 'Win' ? 1 : -1
  }
}
