import type { Tile } from '../tiles/Tile'
import type { TileValueTable } from '../valuation/TileValueTable'

export interface HandTile {
  tile: Tile
  value: number
}

export interface Hand {
  tiles: HandTile[]
  total: number
}

export function createHand(tiles: Tile[], valueTable: TileValueTable): Hand {
  const handTiles = tiles.map((tile) => ({ tile, value: valueTable.getValue(tile.typeId) }))
  const total = handTiles.reduce((sum, handTile) => sum + handTile.value, 0)
  return { tiles: handTiles, total }
}
