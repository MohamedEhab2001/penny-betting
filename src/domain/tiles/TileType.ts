export type TileCategory = 'number' | 'dragon' | 'wind'

export interface TileTypeDefinition {
  id: string
  category: TileCategory
  label: string
  copies: number
  faceValue?: number
}
