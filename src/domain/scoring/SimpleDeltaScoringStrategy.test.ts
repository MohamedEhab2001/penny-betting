import { describe, expect, it } from 'vitest'
import { SimpleDeltaScoringStrategy } from './SimpleDeltaScoringStrategy'
import { nextStreak } from './Streak'

describe('SimpleDeltaScoringStrategy', () => {
  const scoring = new SimpleDeltaScoringStrategy()

  it('awards +1 on a win', () => {
    expect(scoring.computeDelta('Win', 0)).toBe(1)
  })

  it('deducts 1 on a loss', () => {
    expect(scoring.computeDelta('Loss', 0)).toBe(-1)
  })
})

describe('nextStreak', () => {
  it('increments on a win', () => {
    expect(nextStreak(2, 'Win')).toBe(3)
  })

  it('resets to zero on a loss', () => {
    expect(nextStreak(5, 'Loss')).toBe(0)
  })
})
