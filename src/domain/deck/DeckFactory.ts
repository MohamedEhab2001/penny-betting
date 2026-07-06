import type { TileTypeDefinition } from '../tiles/TileType'
import type { Tile } from '../tiles/Tile'

export function createFullDeck(tileTypes: TileTypeDefinition[]): Tile[] {
  return tileTypes.flatMap((definition) =>
    Array.from({ length: definition.copies }, (_, i) => ({
      id: `${definition.id}#${i}`,
      typeId: definition.id,
      category: definition.category,
    })),
  )
}
