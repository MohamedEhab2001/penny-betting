import type { BetOutcome } from '../betting/IBetResolutionStrategy'

export interface IScoringStrategy {
  computeDelta(outcome: BetOutcome, streak: number): number
}
