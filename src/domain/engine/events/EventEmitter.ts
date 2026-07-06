export class EventEmitter<TEventMap extends object> {
  private readonly listeners = new Map<keyof TEventMap, Set<(payload: never) => void>>()

  on<K extends keyof TEventMap>(event: K, handler: (payload: TEventMap[K]) => void): () => void {
    const set = this.listeners.get(event) ?? new Set()
    set.add(handler as (payload: never) => void)
    this.listeners.set(event, set)
    return () => set.delete(handler as (payload: never) => void)
  }

  emit<K extends keyof TEventMap>(event: K, payload: TEventMap[K]): void {
    const set = this.listeners.get(event)
    if (!set) return
    for (const handler of set) {
      handler(payload as never)
    }
  }
}
