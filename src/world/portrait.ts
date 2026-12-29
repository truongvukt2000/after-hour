import * as T from 'three'
import polo from '../art/polo.png'
import shirt from '../art/shirt.png'
import type { Studio } from './studio'

import developer from '../art/developer.png'
import mentor from '../art/mentor.png'
import analyst from '../art/analyst.png'
export type Identity = 0 | 1 | 2 | 3 | 4
const originals = [polo, shirt, developer, mentor, analyst].map((src) => {
  const img = new Image()
  img.src = src
  return img
})
export const portraitsReady = Promise.all(originals.map((img) => img.decode()))

// Each row gives height fraction, three cranial dimensions in mm, then
// image centre, row and half-width in the photograph's local pixel coordinates.
type Sample = [number, number, number, number, number, number, number]
const black: Sample[] = [
  [0, 6, 69, 32, 80, 103, 7],
  [0.043, 35, 89, 4, 80, 100, 13],
  [0.116, 61, 96, -24, 81, 94, 21],
  [0.221, 74, 94, -51, 81, 84, 27],
  [0.336, 84, 91, -79, 81, 73, 30.5],
  [0.425, 86, 92, -101, 81, 65, 30.5],
  [0.505, 85, 88, -113, 81.5, 55, 30],
  [0.594, 86, 94, -118, 82.3, 46, 30],
  [0.742, 87, 92, -113, 84, 31, 32],
  [0.838, 84, 84, -103, 85, 21, 30],
  [0.906, 76, 73, -91, 86, 15, 26],
  [0.965, 54, 49, -65, 87, 10, 19],
  [1, 5, -6, -13, 87, 7, 4],
]
const white: Sample[] = [
  [0, 6, 71, 38, 3, 66, 7],
  [0.051, 36, 96, 3, 3, 63, 14],
  [0.113, 52, 99, -21, 3, 54, 25],
  [0.212, 69, 96, -56, 2, 41, 34],
  [0.32, 79, 91, -83, 1, 27, 40],
  [0.436, 84, 92, -102, 1, 11, 41],
  [0.502, 83, 89, -111, 1, 0, 41],
  [0.59, 84, 94, -117, 2, -13, 42],
  [0.74, 85, 91, -113, 3, -34, 43],
  [0.837, 79, 83, -103, 6, -48, 39],
  [0.913, 66, 69, -92, 7, -59, 32],
  [0.969, 42, 37, -66, 9, -68, 21],
  [1, 4, -7, -14, 10, -72, 4],
]
// These three longitudinal calibrations keep the supplied photos unmodified.
// The close-up needs a wider effective focal length and the sunglasses are tilted.
const shortHair: Sample[] = [
  [0, 4, 65, 40, 253, 549, 26],
  [0.05, 36, 91, 12, 254, 522, 84],
  [0.115, 59, 97, -22, 260, 483, 102],
  [0.217, 71, 95, -51, 271, 410, 137],
  [0.33, 81, 93, -84, 274, 362, 161],
  [0.406, 85, 94, -102, 275, 307, 175],
  [0.505, 84, 89, -112, 273, 225, 170],
  [0.596, 84, 94, -117, 272, 162, 168],
  [0.71, 87, 98, -115, 266, 98, 192],
  [0.79, 89, 90, -111, 262, 52, 194],
  [0.908, 74, 71, -92, 259, 14, 159],
  [0.968, 49, 43, -60, 256, 6, 93],
  [1, 4, -6, -13, 254, 5, 4],
]
const shades: Sample[] = [
  [0, 4, 69, 42, 136, 176, 7],
  [0.043, 36, 90, 4, 136, 170, 21],
  [0.119, 57, 95, -23, 136, 157, 30],
  [0.216, 68, 95, -57, 134, 138, 40],
  [0.34, 80, 94, -80, 129, 117, 46],
  [0.414, 83, 91, -99, 127, 107, 48],
  [0.505, 84, 88, -112, 126, 92, 49],
  [0.603, 83, 96, -118, 127, 74, 47],
  [0.74, 85, 95, -118, 132, 45, 51],
  [0.831, 90, 93, -114, 137, 30, 53],
  [0.906, 77, 72, -91, 141, 18, 43],
  [0.967, 52, 48, -68, 142, 9, 30],
  [1, 4, -4, -13, 142, 6, 4],
]
const longHair: Sample[] = [
  [0, 5, 68, 39, 89, 102, 3],
  [0.064, 34, 90, -2, 89, 99, 9],
  [0.128, 48, 95, -24, 89, 95, 13],
  [0.214, 63, 93, -51, 88.5, 88, 16],
  [0.341, 74, 91, -80, 87.8, 80, 18],
  [0.424, 79, 91, -101, 87.5, 74, 19.5],
  [0.505, 78, 88, -108, 87.6, 68.8, 19],
  [0.594, 79, 92, -115, 87, 64, 19.8],
  [0.743, 85, 98, -116, 87, 54, 22.7],
  [0.847, 83, 91, -110, 87.2, 44.7, 21],
  [0.913, 72, 72, -86, 86.7, 39, 17],
  [0.963, 46, 46, -65, 86, 35, 11],
  [1, 4, -4, -14, 84, 33, 2],
]
function profile(rows: Sample[], t: number) {
  let i = 1
  while (i < rows.length - 1 && rows[i][0] < t) i++
  const a = rows[i - 1],
    b = rows[i]
  return a.map((v, k) => T.MathUtils.lerp(v, b[k], (t - a[0]) / (b[0] - a[0])))
}
const sq = (x: number) => x * x
/** The original photos are kept intact. Corresponding rows follow jaw, cheeks, brow
 * and hair. At the sides UV projection blends into the coloured skull geometry. */
export function head(s: Studio, person: Identity) {
  const rows = [black, white, shortHair, shades, longHair][person]
  const tex = new T.Texture(originals[person])
  tex.anisotropy = 4
  tex.needsUpdate = true
  const mat = s.shader(tex, person === 3 ? 0.38 : 0.285, 0, { PORTRAIT: 1 })
  if (person === 2) mat.uniforms.base.value.set(0.758, 0.651, 0.574)
  if (person === 3) mat.uniforms.base.value.set(1.18, 1.15, 1.13)
  if (person === 4) mat.uniforms.base.value.set(1.11, 1.019, 0.967)
  const geo = new T.BufferGeometry()
  const pos: number[] = [],
    uv: number[] = [],
    pigment: number[] = [],
    ix: number[] = []
  const n = 72,
    h = 52,
    skin = [
      [0.619, 0.423, 0.31],
      [0.834, 0.574, 0.473],
      [0.82, 0.618, 0.514],
      [0.661, 0.438, 0.32],
      [0.78, 0.585, 0.49],
    ][person]
  for (let j = 0; j <= h; j++) {
    const t = j / h,
      [, width, f, b, cx, py, span] = profile(rows, t)
    for (let i = 0; i <= n; i++) {
      const angle = 2 * Math.PI * (i / n - 0.5)
      const x = Math.sin(angle),
        z = Math.cos(angle)
      const u = x * width * 0.001
      const face = Math.max(0, z)
      // Back of skull is deeper than forehead. Nose and lips are raised, eye sockets inset.
      const nose =
        0.021 * Math.exp(-sq(u / 0.016) - sq((t - 0.365) / 0.068)) +
        0.012 * Math.exp(-sq(u / 0.013) - sq((t - 0.455) / 0.126))
      const sockets = -0.006 * Math.exp(-sq((Math.abs(u) - 0.033) / 0.017) - sq((t - 0.502) / 0.04))
      const mouth = 0.006 * Math.exp(-sq(u / 0.035) - sq((t - 0.218) / 0.058))
      const cheeks = 0.006 * Math.exp(-sq((Math.abs(u) - 0.044) / 0.021) - sq((t - 0.39) / 0.081))
      const depth =
        (f + b) * 0.0005 +
        (f - b) * 0.0005 * (z < 0 ? z : Math.pow(z, 0.69)) +
        face * (nose + mouth + sockets + cheeks)
      pos.push(u, (t - 0.5) * [0.254, 0.247, 0.251, 0.254, 0.237][person], depth)
      const photoX = cx + x * span * (person && x > 0 ? 1.081 : 1)
      if (person >= 2) {
        const lens = person === 2 ? 1 + 0.128 * (1 - x * x) : person === 3 ? (x > 0 ? 1.264 : 0.833) : 1.025
        const dx = x * span * lens
        const tilt = person === 3 ? -0.169 : person === 4 ? -0.095 : 0.014
        const img = originals[person]
        uv.push((cx + dx) / img.naturalWidth, 1 - (py + dx * tilt) / img.naturalHeight)
      } else if (person === 1) {
        const px = 58.7 + 0.929 * photoX + 0.37 * py,
          y = 87.5 + 0.929 * py - 0.37 * photoX
        uv.push(px / 160, 1 - y / 188)
      } else uv.push(photoX / 162, 1 - py / 191)
      const crown = [0.718, 0.778, 0.64, 0.744, 0.56][person]
      const edge = crown - (z < 0 ? 0.38 : 0.18) * Math.min(1, 1 - z)
      const hair = T.MathUtils.smoothstep(t, edge - 0.048, edge + 0.042)
      const scalp =
        person === 1
          ? T.MathUtils.smoothstep(t, 0.914 - 0.205 * (1 - face), 0.955 - 0.195 * (1 - face)) * 0.86
          : 0
      const hairline =
        person === 4 ? 0.86 - 0.15 * Math.abs(x) : person === 3 ? 0.831 : 0.73 - 0.124 * Math.abs(x)
      const edgeMask = person >= 2 ? 1 - T.MathUtils.smoothstep(t, hairline, hairline + 0.113) : 1
      // The two standing photos end near the jawline. Fade to skin before
      // their background or shirt collar can curve around the side of the chin.
      const jaw = person < 2 ? 1 - T.MathUtils.smoothstep(t, 0.14, 0.43) : 0
      const k =
        T.MathUtils.smoothstep(
          z,
          person >= 2 ? 0.01 : 0.04 + jaw * 0.32,
          person >= 2 ? 0.55 : 0.53 + jaw * 0.27,
        ) *
        (1 - scalp) *
        edgeMask
      const hairCol = [
        [0.095, 0.098, 0.097],
        [0.17, 0.151, 0.129],
        [0.075, 0.071, 0.076],
        [0.078, 0.065, 0.062],
        [0.051, 0.053, 0.08],
      ][person]
      for (let q = 0; q < 3; q++) pigment.push(T.MathUtils.lerp(skin[q], hairCol[q], hair))
      pigment.push(k)
      if (j < h && i < n) {
        const p = j * (n + 1) + i
        ix.push(p, p + 1, p + n + 1, p + 1, p + n + 2, p + n + 1)
      }
    }
  }
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setAttribute('pigment', new T.Float32BufferAttribute(pigment, 4))
  geo.setIndex(ix)
  geo.computeVertexNormals()
  const mesh = new T.Mesh(geo, mat)
  mesh.name =
    ['Áo polo', 'Áo sơ mi', 'Lập trình viên', 'Người hướng dẫn', 'Chuyên viên dữ liệu'][person] + ' · đầu'
  return mesh
}
