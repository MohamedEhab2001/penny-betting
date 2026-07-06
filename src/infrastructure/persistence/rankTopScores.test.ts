import { describe, expect, it } from 'vitest'
import { rankTopScores } from './rankTopScores'

describe('rankTopScores', () => {
  it('sorts by score descending and truncates to the limit', () => {
    const entries = [
      { score: 3, achievedAt: 1 },
      { score: 9, achievedAt: 2 },
      { score: 5, achievedAt: 3 },
      { score: 7, achievedAt: 4 },
    ]

    expect(rankTopScores(entries, 3).map((e) => e.score)).toEqual([9, 7, 5])
  })

  it('breaks ties by earlier achievedAt first', () => {
    const entries = [
      { score: 5, achievedAt: 200 },
      { score: 5, achievedAt: 100 },
    ]

    expect(rankTopScores(entries, 2).map((e) => e.achievedAt)).toEqual([100, 200])
  })
})
