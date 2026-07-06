import type { TileTypeDefinition } from './TileType'

const NUMBER_TILES: TileTypeDefinition[] = Array.from({ length: 9 }, (_, i) => ({
  id: `number-${i + 1}`,
  category: 'number',
  label: `${i + 1}`,
  copies: 4,
  faceValue: i + 1,
}))

const DRAGON_TILES: TileTypeDefinition[] = [
  { id: 'dragon-red', category: 'dragon', label: 'Red Dragon', copies: 4 },
  { id: 'dragon-green', category: 'dragon', label: 'Green Dragon', copies: 4 },
  { id: 'dragon-white', category: 'dragon', label: 'White Dragon', copies: 4 },
]

const WIND_TILES: TileTypeDefinition[] = [
  { id: 'wind-east', category: 'wind', label: 'East Wind', copies: 4 },
  { id: 'wind-south', category: 'wind', label: 'South Wind', copies: 4 },
  { id: 'wind-west', category: 'wind', label: 'West Wind', copies: 4 },
  { id: 'wind-north', category: 'wind', label: 'North Wind', copies: 4 },
]

export const DEFAULT_TILE_TYPES: TileTypeDefinition[] = [
  ...NUMBER_TILES,
  ...DRAGON_TILES,
  ...WIND_TILES,
]
