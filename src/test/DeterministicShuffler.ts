import type { IShuffler } from '../domain/deck/IShuffler'

export class DeterministicShuffler implements IShuffler {
  shuffle<T>(items: T[]): T[] {
    return [...items]
  }
}
