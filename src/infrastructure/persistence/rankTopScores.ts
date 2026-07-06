import type { LeaderboardEntry } from './LeaderboardEntry'

export function rankTopScores(entries: LeaderboardEntry[], limit: number): LeaderboardEntry[] {
  return [...entries].sort((a, b) => b.score - a.score || a.achievedAt - b.achievedAt).slice(0, limit)
}
