export interface IHandSizeStrategy {
  getHandSize(): number
}

export class FixedHandSizeStrategy implements IHandSizeStrategy {
  constructor(private readonly size: number) {}

  getHandSize(): number {
    return this.size
  }
}
