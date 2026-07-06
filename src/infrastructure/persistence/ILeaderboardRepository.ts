import type { LeaderboardEntry } from './LeaderboardEntry'

export interface ILeaderboardRepository {
  getTopScores(limit: number): LeaderboardEntry[]
  submitScore(entry: LeaderboardEntry): void
}
