export type Difficulty = 'Dễ' | 'Vừa' | 'Khó'
/** Number of scored rounds after the unscored memory walk. */
export const EASY_ROUNDS = 4
export interface Context {
  progress: number
  round: number
}
export interface Anomaly {
  id: string
  zone: string
  difficulty: Difficulty
  description: string
  condition: (state: Context) => boolean
  apply: () => void
  reset: () => void
  tick?: (time: number) => void
}
export function randomStream(seed: number) {
  let n = seed | 0
  return () => {
    n = (n + 0x6d2b79f5) | 0
    let t = Math.imul(n ^ (n >>> 15), n | 1)
    t = (t + Math.imul(t ^ (t >>> 7), t | 61)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export class AnomalyEngine {
  current: Anomaly | null = null
  last: string | null = null
  private rng: () => number
  elapsed = 0
  constructor(
    readonly items: Anomaly[],
    seed: number,
    public chance = 0.55,
  ) {
    if (new Set(items.map((a) => a.id)).size !== items.length) throw Error('Duplicate anomaly id')
    this.rng = randomStream(seed)
  }
  reseed(seed: number) {
    this.clear()
    this.last = null
    this.rng = randomStream(seed)
  }
  clear() {
    this.current?.reset()
    this.current = null
    this.elapsed = 0
  }
  activate(id: string | null) {
    this.clear()
    if (!id) return null
    const a = this.items.find((a) => a.id === id)
    if (!a) throw Error('Unknown anomaly: ' + id)
    this.current = a
    a.apply()
    a.tick?.(0)
    this.last = a.id
    return a.id
  }
  next(state: Context) {
    this.clear()
    if (state.round < 1 || this.rng() >= this.chance) return null
    const pool = this.items.filter(
      (a) =>
        a.id !== this.last && (state.round > EASY_ROUNDS || a.difficulty === 'Dễ') && a.condition(state),
    )
    return this.activate(pool[Math.floor(this.rng() * pool.length)]?.id ?? null)
  }
  update(dt: number) {
    this.elapsed += dt
    this.current?.tick?.(this.elapsed)
  }
}
