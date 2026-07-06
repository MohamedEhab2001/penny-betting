import { createContext } from 'react'
import type { GameEngine } from '../../domain/engine/GameEngine'
import type { ILeaderboardRepository } from '../../infrastructure/persistence/ILeaderboardRepository'

export interface GameContextValue {
  engine: GameEngine
  leaderboard: ILeaderboardRepository
}

export const GameContext = createContext<GameContextValue | null>(null)
