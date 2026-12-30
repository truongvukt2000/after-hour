import * as T from 'three'
import type { Cloth } from './cloth'

type V = [number, number, number]
type Row = [height: number, halfWidth: number, front: number, back: number, shade: number]

/** The occipital joint is behind the jaw, just below the ears. Rotating
 * around the centre of the photograph used to swing the chin off the neck. */
export const neckJoint: V = [0, 1.577, 0.013]
export const skullOffset: V = [0, 0.057, 0.018]

/** One continuous surface from the sternum to inside the skull. The front
 * follows the slope of the open shirt instead of adding a detached triangle.
 * The final column bakes a soft contact shadow under the jaw. */
const rows: Row[] = [
  [1.371, 0.077, 0.117, -0.066, 0.83],
  [1.395, 0.08, 0.121, -0.068, 0.91],
  [1.41, 0.08, 0.12, -0.068, 0.92],
  [1.414, 0.081, 0.119, -0.069, 0.93],
  [1.419, 0.081, 0.118, -0.069, 0.94],
  [1.427, 0.081, 0.116, -0.069, 0.94],
  [1.433, 0.081, 0.114, -0.071, 0.95],
  [1.442, 0.081, 0.11, -0.071, 0.95],
  [1.451, 0.079, 0.106, -0.07, 0.94],
  [1.46, 0.077, 0.1, -0.069, 0.93],
  [1.474, 0.073, 0.093, -0.066, 0.93],
  [1.48, 0.071, 0.088, -0.065, 0.91],
  [1.502, 0.063, 0.079, -0.055, 0.81],
  [1.521, 0.059, 0.076, -0.049, 0.735],
  [1.543, 0.058, 0.076, -0.047, 0.68],
  [1.568, 0.059, 0.079, -0.046, 0.69],
  [1.599, 0.06, 0.082, -0.041, 0.75],
]
function throat(torso: Cloth, skin: number, bottom: number) {
  const pos: number[] = [],
    index: number[] = []
  const sides = 72
  for (const [j, [y, w, front, back]] of rows.entries()) {
    for (let i = 0; i < sides; i++) {
      const a = (i * Math.PI * 2) / sides,
        c = Math.cos(a)
      const x = Math.sin(a) * w
      const tendon =
        0.0024 * Math.exp(-(((Math.abs(x) - (0.024 + (y - 1.43) * 0.205)) / 0.009) ** 2)) * Math.max(c, 0)
      const larynx = 0.0027 * Math.exp(-((x / 0.016) ** 2) - ((y - 1.49) / 0.022) ** 2) * Math.max(c, 0)
      let z = (front + back) / 2 + ((front - back) * c) / 2 + tendon + larynx
      if (y < 1.48 && c > 0) {
        // Keep the clavicles behind the placket except inside its V opening.
        const opening = ((y - bottom) / (1.48 - bottom)) * 0.053
        const over = Math.max(0, Math.abs(x) - opening + 0.004)
        const cover = Math.min(0.035, over * 0.92) * T.MathUtils.smoothstep(c, 0.15, 0.8)
        z -= cover
      }
      pos.push(x, y, z)
      if (j) {
        const l = (j - 1) * sides + i,
          r = (j - 1) * sides + ((i + 1) % sides)
        index.push(l, r, l + sides, l + sides, r, r + sides)
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setIndex(index)
  geo.computeVertexNormals()
  torso.add(geo, skin)
  const tones = torso.pieces[torso.pieces.length - 1].getAttribute('tones')
  index.forEach((id, i) => {
    const underJaw = rows[Math.floor(id / sides)][4]
    const shade = T.MathUtils.lerp(
      underJaw,
      1,
      0.8 * T.MathUtils.smoothstep(-Math.cos((id / sides) * Math.PI * 2), 0, 1),
    )
    tones.setXYZ(i, tones.getX(i) * shade, tones.getY(i) * shade * 0.94, tones.getZ(i) * shade * 0.95)
  })
}

export function collar(torso: Cloth, pass: Cloth | null, shirt: number, trim: number, skin: number) {
  const polo = !!pass
  const bottom = polo ? 1.412 : 1.428
  throat(torso, skin, bottom)
  const fold = polo ? 0x30353c : 0xe6ebef
  const edge = polo ? 0x141921 : 0x9aaeb8

  for (const side of [-1, 1]) {
    const p = (x: number, y: number, z: number): V => [x * side, y, z]
    const quad = (col: number, a: V, b: V, c: V, d: V) => torso.patch(col, a, b, c).patch(col, a, c, d)
    // Follow the collar stand from the back seam, around the shoulder to the lapel.
    const band: [V, V][] = [
      [p(0, 1.518, -0.066), p(0, 1.476, -0.084)],
      [p(0.051, 1.516, -0.052), p(0.067, 1.473, -0.069)],
      [p(0.072, 1.505, -0.011), p(0.102, 1.472, -0.026)],
      [p(0.073, 1.491, 0.031), p(0.122, 1.462, 0.039)],
      [p(0.061, 1.476, 0.066), p(0.117, 1.439, 0.091)],
    ]
    for (let i = 1; i < band.length; i++) {
      const [a, b] = band[i - 1],
        [d, c] = band[i]
      quad(shirt, a, b, c, d)
    }
    const stand = band[3][0],
      shoulder = band[3][1]
    const lip = p(0.049, 1.478, 0.085)
    const rim = p(0.028, 1.45, 0.109)
    const base = p(0, bottom, polo ? 0.124 : 0.116)
    const outer = p(0.116, 1.451, 0.081)
    const tip = p(polo ? 0.095 : 0.091, polo ? 1.411 : 1.404, 0.121)
    // The turned edge covers the join between the stand and the front panels.
    quad(trim, stand, shoulder, outer, lip)
    torso.patch(shirt, lip, outer, tip)
    torso.patch(fold, lip, tip, rim)
    quad(shirt, rim, tip, p(0.056, bottom - 0.008, polo ? 0.118 : 0.113), base)
    quad(
      shirt,
      base,
      p(0.056, bottom - 0.008, polo ? 0.118 : 0.113),
      p(0.061, 1.379, 0.117),
      p(0, 1.38, 0.122),
    )
    const binding = p(0.057, 1.479, 0.086)
    const seam = p(0.035, 1.45, 0.11)
    quad(edge, lip, binding, seam, rim)
    quad(edge, seam, rim, base, p(0.006, bottom, polo ? 0.123 : 0.116))
    torso.strip(polo ? 0xb4914a : 0xcedae1, lip, rim, 0.0025)
    torso.strip(polo ? 0xb4914a : 0xcedae1, rim, base, 0.0025)
    if (pass) {
      const ribbon = (col: number, a: V, b: V, c: V, d: V) => pass.patch(col, a, b, c).patch(col, a, c, d)
      // The lanyard emerges from under the collar, then lies against the chest.
      const path = [
        p(0.09, 1.439, 0.087),
        p(0.097, 1.417, 0.108),
        p(0.088, 1.392, 0.118),
        p(0.067, 1.333, 0.129),
        p(0.037, 1.264, 0.137),
        p(0.017, 1.203, 0.14),
        p(0.004, 1.165, 0.145),
      ]
      const border = (a: V, dx: number): V => [a[0] + side * dx, a[1], a[2] - 0.24 * dx]
      for (let j = 1; j < path.length; j++) {
        const a = path[j - 1],
          b = path[j]
        ribbon(
          j < 3 ? 0xb52b41 : 0xc42e4a,
          border(a, -0.009),
          border(a, 0.009),
          border(b, 0.009),
          border(b, -0.009),
        )
        ribbon(0x822238, border(a, 0.009), border(a, 0.01), border(b, 0.01), border(b, 0.009))
      }
    }
  }
  torso.strip(
    polo ? 0x1c2229 : 0xd3dbdf,
    [0, bottom - 0.002, polo ? 0.123 : 0.117],
    [0, 1.316, 0.134],
    0.023,
  )
  torso.orb(polo ? 0x90999e : 0xb3c3c8, [0, bottom - 0.022, polo ? 0.13 : 0.126], [0.011, 0.011, 0.005])
}
