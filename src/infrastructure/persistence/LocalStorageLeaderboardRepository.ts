import type { ILeaderboardRepository } from './ILeaderboardRepository'
import type { LeaderboardEntry } from './LeaderboardEntry'
import { rankTopScores } from './rankTopScores'

const STORAGE_KEY = 'hand-betting-game:leaderboard'

export class LocalStorageLeaderboardRepository implements ILeaderboardRepository {
  constructor(private readonly storage: Storage = window.localStorage) {}

  getTopScores(limit: number): LeaderboardEntry[] {
    return rankTopScores(this.readAll(), limit)
  }

  submitScore(entry: LeaderboardEntry): void {
    const entries = [...this.readAll(), entry]
    this.storage.setItem(STORAGE_KEY, JSON.stringify(entries))
  }

  private readAll(): LeaderboardEntry[] {
    const raw = this.storage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as LeaderboardEntry[]) : []
  }
}
