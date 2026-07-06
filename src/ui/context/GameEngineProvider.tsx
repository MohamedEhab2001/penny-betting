import { useState, type ReactNode } from 'react'
import { GameEngine } from '../../domain/engine/GameEngine'
import { DEFAULT_GAME_CONFIG } from '../../domain/config/GameConfig'
import { FixedHandSizeStrategy } from '../../domain/hand/HandSizeStrategy'
import { NextVsCurrentStrategy } from '../../domain/betting/NextVsCurrentStrategy'
import { SimpleDeltaScoringStrategy } from '../../domain/scoring/SimpleDeltaScoringStrategy'
import { RandomShuffler } from '../../infrastructure/random/RandomShuffler'
import { LocalStorageLeaderboardRepository } from '../../infrastructure/persistence/LocalStorageLeaderboardRepository'
import { GameContext, type GameContextValue } from './GameContext'

export function GameEngineProvider({ children }: { children: ReactNode }) {
  const [value] = useState<GameContextValue>(() => ({
    engine: new GameEngine(
      DEFAULT_GAME_CONFIG,
      new RandomShuffler(),
      new FixedHandSizeStrategy(DEFAULT_GAME_CONFIG.handSize),
      new NextVsCurrentStrategy(),
      new SimpleDeltaScoringStrategy(),
    ),
    leaderboard: new LocalStorageLeaderboardRepository(),
  }))

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
