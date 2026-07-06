import type { BetDirection } from './BetDirection'

export type BetOutcome = 'Win' | 'Loss'

export interface IBetResolutionStrategy {
  resolve(currentTotal: number, nextTotal: number, direction: BetDirection): BetOutcome
}
