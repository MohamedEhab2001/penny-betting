import { beforeEach, describe, expect, it } from 'vitest'
import { LocalStorageLeaderboardRepository } from './LocalStorageLeaderboardRepository'

describe('LocalStorageLeaderboardRepository', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('round-trips submitted scores through storage', () => {
    const repo = new LocalStorageLeaderboardRepository()
    repo.submitScore({ score: 10, achievedAt: 1 })
    repo.submitScore({ score: 20, achievedAt: 2 })

    expect(repo.getTopScores(5).map((e) => e.score)).toEqual([20, 10])
  })

  it('returns only the top N scores', () => {
    const repo = new LocalStorageLeaderboardRepository()
    for (let i = 0; i < 8; i++) {
      repo.submitScore({ score: i, achievedAt: i })
    }

    expect(repo.getTopScores(5)).toHaveLength(5)
  })

  it('starts empty when nothing has been submitted', () => {
    const repo = new LocalStorageLeaderboardRepository()
    expect(repo.getTopScores(5)).toEqual([])
  })
})
