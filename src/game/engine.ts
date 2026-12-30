import { GOAL } from './run'

export type Difficulty = 'Dễ' | 'Vừa' | 'Khó' | 'Rất khó'
export const EASY_ROUNDS = 2
export const DEFAULT_CHANCE = 0.55
// The streak determines the next challenge. The attempt counter is only
// used by per-event conditions. Each tier is drawn before picking an ID,
// so adding a new event cannot change the intended medium/hard split.
type Stage = Partial<Record<Difficulty, number>>
export const STAGES: readonly Stage[] = [
  { Dễ: 1 },
  { Dễ: 1 },
  { Vừa: 1 },
  { Vừa: 1 },
  { Vừa: 0.7, Khó: 0.3 },
  { Vừa: 0.4, Khó: 0.6 },
  { Khó: 1 },
  { 'Rất khó': 1 },
]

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
    public chance = DEFAULT_CHANCE,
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
    if (state.round < 1 || state.progress < 0 || state.progress >= GOAL) return null
    const stage = STAGES[state.progress]
    if (!stage || this.rng() >= this.chance) return null

    const groups = (Object.keys(stage) as Difficulty[])
      .map((difficulty) => ({
        weight: stage[difficulty]!,
        choices: this.items.filter(
          (a) => a.difficulty === difficulty && a.id !== this.last && a.condition(state),
        ),
      }))
      .filter((group) => group.choices.length > 0)
    if (!groups.length) return null
    let selected = groups[0]
    if (groups.length > 1) {
      let roll = this.rng() * groups.reduce((sum, g) => sum + g.weight, 0)
      for (const group of groups) {
        selected = group
        roll -= group.weight
        if (roll < 0) break
      }
    }
    const choices = selected.choices
    return this.activate(choices[Math.floor(this.rng() * choices.length)].id)
  }
  update(dt: number) {
    this.elapsed += dt
    this.current?.tick?.(this.elapsed)
  }
}
