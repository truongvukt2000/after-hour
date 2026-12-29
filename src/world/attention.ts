import * as T from 'three'
import { EYE, type Point } from './plan'

export interface Reaction {
  elapsed: number
  workTime: number
  yaw: number
  pitch: number
  eye: T.Vector3
}

/** A selected anomaly waits for a visitor. Its first trigger is latched until
 * the round ends. Looking away or stepping out of range never rerolls it. */
export class Attention {
  armed = false
  private state: Reaction | null = null
  private lastTime = 0
  private readonly c: number
  private readonly s: number
  constructor(
    private anchor: T.Vector3,
    heading: number,
    private localEyeHeight: number,
    private range: number,
  ) {
    this.c = Math.cos(heading)
    this.s = Math.sin(heading)
  }
  get engaged() {
    return this.state !== null
  }
  arm() {
    this.reset()
    this.armed = true
  }
  reset() {
    this.armed = false
    this.state = null
    this.lastTime = 0
  }
  sample(t: number, viewer: Point): Reaction | null {
    if (!this.armed) return null
    const x = viewer.x - this.anchor.x,
      z = viewer.z - this.anchor.z
    const distance = Math.hypot(x, z)
    if (!this.state && distance > this.range) return null
    // The characters are built facing their local +Z axis.
    const dx = x * this.c - z * this.s,
      dz = x * this.s + z * this.c
    const yaw = Math.atan2(dx, dz)
    const dy = EYE - this.anchor.y
    const pitch = T.MathUtils.clamp(Math.atan2(this.localEyeHeight - dy, distance), -0.55, 0.14)
    if (!this.state) {
      this.lastTime = t
      this.state = { elapsed: 0, workTime: t, yaw, pitch, eye: new T.Vector3() }
    }
    const r = this.state
    const dt = Math.max(0, t - this.lastTime)
    this.lastTime = t
    r.elapsed = Math.max(0, t - r.workTime)
    // Limit angular velocity behind the chair. Avoid flipping across +/-pi.
    const blend = -Math.expm1(-dt * 18)
    r.yaw += T.MathUtils.clamp((yaw - r.yaw) * blend, -dt * 4.7, dt * 4.7)
    r.pitch = T.MathUtils.lerp(r.pitch, pitch, blend)
    r.eye.set(dx, dy, dz)
    return r
  }
}

const { lerp, clamp, smoothstep } = T.MathUtils
/** Distribute a look across the chest and neck, never twisting a head through 180°. */
export function lookAtVisitor(
  upper: T.Group,
  head: T.Group,
  reaction: Reaction,
  role: 'developer' | 'mentor' | 'analyst',
) {
  const turn = smoothstep(
    reaction.elapsed,
    role === 'developer' ? 0.055 : 0.025,
    role === 'analyst' ? 0.54 : 0.39,
  )
  if (!turn) return
  const weight = role === 'developer' ? 0.24 : 0.43
  const twist = clamp(
    reaction.yaw * weight,
    role === 'developer' ? -0.34 : -0.82,
    role === 'developer' ? 0.34 : 0.82,
  )
  const yaw = clamp(reaction.yaw, twist - 1.225, twist + 1.225)
  const tilt = role === 'developer' ? -0.128 : role === 'analyst' ? 0.058 : -0.043
  const q = new T.Quaternion().setFromEuler(new T.Euler(reaction.pitch, yaw, tilt, 'YXZ'))
  const old = upper.quaternion.clone().multiply(head.quaternion)
  upper.rotation.set(
    lerp(upper.rotation.x, role === 'mentor' ? -0.047 : -0.054, turn),
    twist * turn,
    0,
    'YXZ',
  )
  head.quaternion.copy(upper.quaternion).invert().multiply(old.slerp(q, turn))
}

// Two-bone elbow, with a downward/outward bend. The wrist follows the moving
// face during the shushing gesture instead of tracking a world-space marker.
export function elbowBetween(shoulder: T.Vector3, wrist: T.Vector3) {
  const axis = wrist.clone().sub(shoulder)
  const span = Math.max(0.001, axis.length())
  axis.divideScalar(span)
  const u = 0.266,
    v = 0.25
  const along = (u * u - v * v + span * span) / (2 * span)
  const radius = Math.sqrt(Math.max(0, u * u - along * along))
  const pole = new T.Vector3(-0.61, -1, 0.49)
  pole.addScaledVector(axis, -pole.dot(axis)).normalize()
  return shoulder.clone().addScaledVector(axis, along).addScaledVector(pole, radius)
}
