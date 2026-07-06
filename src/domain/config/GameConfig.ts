import type { TileTypeDefinition } from '../tiles/TileType'
import { DEFAULT_TILE_TYPES } from '../tiles/TileTypeRegistry'

export interface GameConfig {
  tileTypes: TileTypeDefinition[]
  handSize: number
  baseNonNumberValue: number
  valueMin: number
  valueMax: number
  maxReshuffles: number
}

export const DEFAULT_GAME_CONFIG: GameConfig = {
  tileTypes: DEFAULT_TILE_TYPES,
  handSize: 2,
  baseNonNumberValue: 5,
  valueMin: 0,
  valueMax: 10,
  maxReshuffles: 3,
}
