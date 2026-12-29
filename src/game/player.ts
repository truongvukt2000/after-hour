import * as T from 'three'
import { EYE, entrance, type Point } from '../world/plan'
import { bound, Collision } from '../world/collision'
import type { Settings } from './settings'
export class Player {
  position: Point = { ...entrance }
  yaw = 0
  pitch = -0.035
  private runPhase = 0
  private stride = 0
  private bounce = 0
  private vx = 0
  private vz = 0
  readonly keys = new Set<string>()
  joy = { x: 0, y: 0 }
  sprint = false
  constructor(
    private physics: Collision,
    private prefs: Settings,
  ) {}
  release() {
    this.keys.clear()
    this.sprint = false
    this.joy = { x: 0, y: 0 }
    this.vx = this.vz = this.bounce = 0
  }
  reset() {
    this.release()
    this.position = { ...entrance }
    this.yaw = 0
    this.pitch = -0.035
    this.runPhase = this.stride = 0
  }
  look(dx: number, dy: number, touch = false) {
    const s = this.prefs.sensitivity * (touch ? 0.005 : 0.00205)
    this.yaw -= dx * s
    this.pitch = bound(this.pitch - dy * s, -1.45, 1.45)
  }
  update(dt: number, foot: (run: boolean) => void) {
    const k = (key: string) => +this.keys.has(key)
    const x = this.joy.x + k('KeyD') - k('KeyA'),
      z = this.joy.y + k('KeyS') - k('KeyW')
    const run = this.sprint || k('ShiftLeft') + k('ShiftRight') > 0
    const v = (run ? 5.1 : 2.75) / Math.max(Math.hypot(x, z), 1)
    const c = Math.cos(this.yaw),
      s = Math.sin(this.yaw)
    const targetX = (c * x + s * z) * v,
      targetZ = (-s * x + c * z) * v
    // Integrate velocity exactly over the frame. Softer start, short braking distance.
    const tau = Math.hypot(x, z) > 0.01 ? 0.082 : 0.046
    const blend = -Math.expm1(-dt / tau)
    const dx = targetX * dt + (this.vx - targetX) * blend * tau
    const dz = targetZ * dt + (this.vz - targetZ) * blend * tau
    this.vx += (targetX - this.vx) * blend
    this.vz += (targetZ - this.vz) * blend
    const old = { ...this.position }
    this.physics.move(this.position, dx, dz)
    if (Math.abs(this.position.x - old.x) < 1e-6) this.vx = 0
    if (Math.abs(this.position.z - old.z) < 1e-6) this.vz = 0
    const dist = Math.hypot(this.position.x - old.x, this.position.z - old.z)
    this.stride += dist / (run ? 1.08 : 0.84)
    if (this.stride >= 1) {
      this.stride %= 1
      foot(run)
    }
    // No procedural rotation or vertical motion during walking, blocked movement or idle.
    const moving = run && this.prefs.bob && Math.hypot(x, z) > 0.05 && dist > dt * 0.15
    if (moving) {
      const effort = T.MathUtils.smoothstep(dist / Math.max(0.0001, dt), 0.18, 4.9)
      this.runPhase += (dist / 1.08) * Math.PI
      this.bounce += (effort - this.bounce) * -Math.expm1(-dt / 0.092)
    } else {
      this.runPhase = 0
      this.bounce = 0
    }
    return old
  }
  sync(camera: T.PerspectiveCamera) {
    const b = this.prefs.bob ? this.bounce : 0
    camera.position.set(this.position.x, EYE + b * 0.021 * Math.sin(2 * this.runPhase), this.position.z)
    camera.rotation.set(this.pitch, this.yaw, b * 0.0032 * Math.sin(this.runPhase), 'YXZ')
  }
}
