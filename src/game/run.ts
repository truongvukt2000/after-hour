import type { Gate } from './gates'
export type Phase = 'intro' | 'round' | 'won'
export const GOAL = 8
export class Run {
  phase: Phase = 'intro'
  progress = 0
  round = 0
  locked = false
  anomaly: string | null = null
  reset() {
    this.phase = 'intro'
    this.progress = 0
    this.round = 0
    this.anomaly = null
    this.locked = false
  }
  choose(gate: Gate) {
    if (this.locked || this.phase === 'won') return null
    this.locked = true
    if (this.phase === 'intro') {
      if (gate === 'B') this.phase = 'round'
      return gate === 'B' ? 'learned' : 'repeat'
    }
    const correct = (gate === 'A') === (this.anomaly !== null)
    this.progress = correct ? this.progress + 1 : 0
    if (this.progress === GOAL) {
      this.phase = 'won'
      return 'win'
    }
    return correct ? 'correct' : 'reset'
  }
  startRound(anomaly: string | null) {
    if (this.phase === 'won') return
    this.locked = false
    this.anomaly = this.phase === 'intro' ? null : anomaly
    if (this.phase === 'round') this.round++
  }
}
