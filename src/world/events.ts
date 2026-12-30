import * as T from 'three'
import type { Anomaly, Difficulty } from '../game/engine'
import type { Model, Studio } from './studio'
import { pt, X, Z, EYE } from './plan'
import type { Collision } from './collision'

export type View = [number, number, number, number, number] // plan camera x,z, target x,z, target height
export function viewpoint([x, z, dx, dz, y]: View) {
  const p = pt(x, z),
    a = X(dx) - p.x,
    b = Z(dz) - p.z
  return { ...p, yaw: Math.atan2(-a, -b), pitch: Math.atan2(y - EYE, Math.hypot(a, b)) }
}
type Meta = [id: string, zone: string, difficulty: Difficulty, description: string, view: View]
export class Events {
  list: Anomaly[] = []
  views = new Map<string, View>()
  models = new Set<Model>()
  checks: (() => number[])[] = []
  constructor(
    public s: Studio,
    public physics: Collision,
  ) {}
  add(
    [id, zone, difficulty, description, view]: Meta,
    apply: () => void,
    reset: () => void,
    tick?: (t: number) => void,
  ) {
    this.views.set(id, view)
    this.list.push({
      id,
      zone,
      difficulty,
      description,
      condition: ({ round }) => round > 0,
      apply,
      reset,
      tick,
    })
  }
  track(...actors: Model[]) {
    actors.forEach((a) => this.models.add(a))
  }
  /** One-off prop changes. Restore exact transforms instead of undoing
   * successive rotations, which can introduce drift between rounds. */
  transform(meta: Meta, actors: Model[], change: () => void) {
    this.track(...actors)
    const home = actors.map((a) => ({ position: a.position.clone(), rotation: a.obj.quaternion.clone() }))
    this.add(
      meta,
      () => {
        change()
        actors.forEach((a) => a.sync())
      },
      () => {
        actors.forEach((a, i) => {
          a.position.copy(home[i].position)
          a.obj.quaternion.copy(home[i].rotation)
          a.sync()
        })
      },
    )
  }
  swap(meta: Meta, off: Model[], on: Model[], tick?: (t: number) => void) {
    this.track(...off, ...on)
    on.forEach((a) => (a.visible = false))
    const origins = on.map((a) => ({ p: a.position.clone(), q: a.obj.quaternion.clone() }))
    this.add(
      meta,
      () => {
        off.forEach((a) => (a.visible = false))
        on.forEach((a) => (a.visible = true))
      },
      () => {
        off.forEach((a) => (a.visible = true))
        on.forEach((a, i) => {
          a.position.copy(origins[i].p)
          a.obj.quaternion.copy(origins[i].q)
          a.visible = false
        })
        this.s.common.glowTint.value.set(0, 0, 0)
        this.s.common.glowPos.value.set(0, -10, 0)
      },
      tick,
    )
  }
  glow(x: number, y: number, z: number, color: T.Vector3Tuple) {
    this.s.common.glowPos.value.set(X(x), y, Z(z))
    this.s.common.glowTint.value.fromArray(color)
  }
  signature() {
    return JSON.stringify({
      pose: this.checks.map((f) => f()),
      actors: [...this.models].map((a) => [a.visible, ...a.position, ...a.obj.quaternion]),
      light: this.s.common.flash.value,
      glow: this.s.common.glowTint.value.toArray(),
    })
  }
}
