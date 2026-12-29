import { X, Z, M, hardRects, contour, seats, type Rect, type Point } from './plan'

export const RADIUS = 0.265
type Body = { l: number; r: number; t: number; b: number; active: boolean }
export const bound = (a: number, lo: number, hi: number) => Math.max(lo, Math.min(a, hi))
function makeBody([l, t, r, b]: Rect, thickness = 0): Body {
  return {
    l: X(Math.min(l, r)) - thickness,
    t: Z(Math.min(t, b)) - thickness,
    r: X(Math.max(l, r)) + thickness,
    b: Z(Math.max(t, b)) + thickness,
    active: true,
  }
}
export class Collision {
  readonly walls: Body[] = []
  readonly chairs = new Map<string, Body>()
  private cells = new Map<number, Body[]>()
  private variable: Body[] = []
  constructor() {
    for (const r of hardRects) this.insert(makeBody(r, 0.028))
    for (let i = 1; i < contour.length; i++) {
      const [a, b] = contour[i - 1],
        [x, z] = contour[i]
      this.insert(makeBody([a, b, x, z], 0.04))
    }
    for (const s of seats) {
      const b = makeBody([s.x, s.z, s.x, s.z], 0.32)
      if (s.key) this.chairs.set(s.key, b)
      if (s.key.startsWith('desk-7-') || s.key.startsWith('desk-8-') || s.key.startsWith('meet-'))
        this.variable.push(b)
      else this.insert(b)
    }
  }
  private insert(b: Body) {
    this.walls.push(b)
    for (let i = Math.floor((b.l - 0.6) / 2); i <= Math.floor((b.r + 0.6) / 2); i++)
      for (let j = Math.floor((b.t - 0.6) / 2); j <= Math.floor((b.b + 0.6) / 2); j++) {
        const h = i * 256 + j
        if (!this.cells.has(h)) this.cells.set(h, [])
        this.cells.get(h)!.push(b)
      }
  }
  dynamic(x: number, z: number, rx: number, rz: number) {
    const body = makeBody([x - rx / M, z - rz / M, x + rx / M, z + rz / M])
    this.variable.push(body)
    return body
  }
  /** Small swept steps avoid tunnelling, even after tab suspension. */
  move(p: Point, dx: number, dz: number) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.085))
    for (let k = 0; k < n; k++) {
      p.x += dx / n
      p.z += dz / n
      const near = this.cells.get(Math.floor(p.x / 2) * 256 + Math.floor(p.z / 2))
      for (let i = 0; i < 2; i++) {
        if (near) for (const b of near) this.resolve(p, b)
        for (const b of this.variable) if (b.active) this.resolve(p, b)
      }
    }
  }
  private resolve(p: Point, b: Body) {
    const dx = p.x - bound(p.x, b.l, b.r),
      dz = p.z - bound(p.z, b.t, b.b),
      d = dx * dx + dz * dz
    if (d >= RADIUS * RADIUS) return
    if (d > 1e-12) {
      const f = RADIUS / Math.sqrt(d) - 1
      p.x += dx * f
      p.z += dz * f
    } else {
      const min = Math.min(p.x - b.l, b.r - p.x, p.z - b.t, b.b - p.z)
      if (min === p.x - b.l) p.x = b.l - RADIUS
      else if (min === b.r - p.x) p.x = b.r + RADIUS
      else if (min === p.z - b.t) p.z = b.t - RADIUS
      else p.z = b.b + RADIUS
    }
  }
}
