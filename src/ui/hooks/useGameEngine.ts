import { useSyncExternalStore } from 'react'
import { GameEngine } from '../../domain/engine/GameEngine'

export function useGameEngine(engine: GameEngine) {
  return useSyncExternalStore(engine.subscribe, engine.getSnapshot)
}
