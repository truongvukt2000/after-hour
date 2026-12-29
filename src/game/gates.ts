import { gateA, gateB, Z, type Point } from '../world/plan'
export type Gate = 'A' | 'B'
export class Gates {
  armed = false
  latched = false
  reset() {
    this.armed = false
    this.latched = false
  }
  detect(old: Point, current: Point): Gate | null {
    if (this.latched) return null
    if (current.z < Z(234)) this.armed = true
    const a = gateA.z - 1.14,
      b = gateB.x - 1.16
    const hitA = this.armed && Math.abs(current.x - gateA.x) < 1.02 && old.z < a && current.z >= a
    const hitB = Math.abs(current.z - gateB.z) < 0.91 && old.x < b && current.x >= b
    if (!hitA && !hitB) return null
    this.latched = true
    return hitA ? 'A' : 'B'
  }
}
