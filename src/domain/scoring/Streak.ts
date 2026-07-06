import type { BetOutcome } from '../betting/IBetResolutionStrategy'

export function nextStreak(current: number, outcome: BetOutcome): number {
  return outcome === 'Win' ? current + 1 : 0
}
