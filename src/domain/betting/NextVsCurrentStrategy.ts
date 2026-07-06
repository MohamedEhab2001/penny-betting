import type { BetDirection } from './BetDirection'
import type { BetOutcome, IBetResolutionStrategy } from './IBetResolutionStrategy'

export class NextVsCurrentStrategy implements IBetResolutionStrategy {
  resolve(currentTotal: number, nextTotal: number, direction: BetDirection): BetOutcome {
    if (direction === 'Higher') {
      return nextTotal > currentTotal ? 'Win' : 'Loss'
    }
    return nextTotal < currentTotal ? 'Win' : 'Loss'
  }
}
