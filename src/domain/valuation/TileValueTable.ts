import type { TileTypeDefinition } from '../tiles/TileType'

export class TileValueTable {
  private readonly values = new Map<string, number>()
  private readonly mutableTypeIds = new Set<string>()

  constructor(tileTypes: TileTypeDefinition[], baseNonNumberValue: number) {
    for (const definition of tileTypes) {
      if (definition.category === 'number') {
        this.values.set(definition.id, definition.faceValue!)
      } else {
        this.values.set(definition.id, baseNonNumberValue)
        this.mutableTypeIds.add(definition.id)
      }
    }
  }

  getValue(typeId: string): number {
    return this.values.get(typeId)!
  }

  increment(typeId: string): number {
    return this.adjust(typeId, 1)
  }

  decrement(typeId: string): number {
    return this.adjust(typeId, -1)
  }

  private adjust(typeId: string, delta: number): number {
    if (!this.mutableTypeIds.has(typeId)) {
      return this.getValue(typeId)
    }
    const next = this.getValue(typeId) + delta
    this.values.set(typeId, next)
    return next
  }
}
