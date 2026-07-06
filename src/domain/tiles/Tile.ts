import type { TileCategory } from './TileType'

export interface Tile {
  id: string
  typeId: string
  category: TileCategory
}
