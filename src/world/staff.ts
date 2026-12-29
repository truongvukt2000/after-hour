import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { head } from './portrait'
import { type Studio } from './studio'
import { type Events } from './events'
import { X, Z } from './plan'

type V = [number, number, number]
type Section = [height: number, width: number, depth: number, offset?: number]
const black = 0x1c2025
// One merged mesh per articulated segment. Profiles start at the lower end.
export class Cloth {
  pieces: T.BufferGeometry[] = []
  add(g: T.BufferGeometry, c: number, p: V = [0, 0, 0], rot: V = [0, 0, 0]) {
    const geo = g.index ? g.toNonIndexed() : g
    const rgb = new T.Color().setRGB(((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255)
    const cols = new Float32Array(geo.getAttribute('position').count * 3)
    for (let i = 0; i < cols.length; i += 3) {
      cols[i] = rgb.r
      cols[i + 1] = rgb.g
      cols[i + 2] = rgb.b
    }
    geo.setAttribute('tones', new T.BufferAttribute(cols, 3))
    geo.deleteAttribute('uv')
    geo.applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(...rot, 'YXZ')))
    geo.translate(...p)
    this.pieces.push(geo)
    return this
  }
  orb(c: number, p: V, size: V, rot?: V) {
    return this.add(new T.SphereGeometry(0.5, 14, 10).scale(...size), c, p, rot)
  }
  box(c: number, p: V, size: V, rot?: V) {
    return this.add(new T.BoxGeometry(...size), c, p, rot)
  }
  strip(c: number, a: V, b: V, w: number) {
    const d = new T.Vector3(...b).sub(new T.Vector3(...a))
    const h = d.length(),
      m = new T.Vector3(...a).lerp(new T.Vector3(...b), 0.5)
    const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())
    return this.add(new T.BoxGeometry(w, h + 0.004, 0.005).applyQuaternion(q), c, m.toArray())
  }
  patch(c: number, a: V, b: V, d: V) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute([...a, ...b, ...d, ...a, ...d, ...b], 3))
    geo.computeVertexNormals()
    return this.add(geo, c)
  }
  form(c: number, rows: Section[], x = 0, wrinkle = 0) {
    const geo = new T.BufferGeometry(),
      pos: number[] = [],
      inds: number[] = [],
      sides = 30
    rows.forEach(([y, w, d, z], j) => {
      for (let i = 0; i < sides; i++) {
        const u = (i / sides) * 2 * Math.PI
        const fold = (Math.sin(11 * u + 4 * y) + 0.4 * Math.sin(17 * u - 13 * y)) * wrinkle
        pos.push(x + Math.sin(u) * (w * 0.5 + fold), y, (z || 0) + Math.cos(u) * (d * 0.5 + fold))
        if (j > 0) {
          const l = (j - 1) * sides + i,
            r = (j - 1) * sides + ((i + 1) % sides)
          inds.push(l, r, l + sides, l + sides, r, r + sides)
        }
      }
    })
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geo.setIndex(inds)
    geo.computeVertexNormals()
    return this.add(geo, c)
  }
  join(parent: T.Object3D, mat: T.Material, p: V = [0, 0, 0]) {
    const g = mergeGeometries(this.pieces, false)
    const mesh = new T.Mesh(g, mat)
    mesh.position.set(...p)
    parent.add(mesh)
    return mesh
  }
}

function person(s: Studio, e: Events, i: 0 | 1) {
  const front = i === 0
  const x = front ? 286.3 : 555.5,
    z = front ? 84.35 : 67.15
  const shirt = front ? 0x272b32 : 0xd4dce2,
    trim = front ? 0x161b21 : 0xb0bfc9
  const skin = front ? 0xa87555 : 0xd5977e,
    shoe = 0x232426,
    pants = front ? 0x323942 : 0x384555
  const mat = s.shader(null, 0.085, 0, { TAILOR: 1 })
  const root = new T.Group()
  root.name = front ? 'Ca đêm · D08' : 'Ca đêm · Vân'
  root.position.set(X(x), 0.012, Z(z))
  root.rotation.y = front ? 0.481 : -0.45
  s.scene.add(root)
  const torso = new Cloth()
  torso.form(
    shirt,
    [
      [0.925, 0.374, 0.242],
      [0.946, 0.401, 0.252],
      [0.982, 0.392, 0.244],
      [1.014, 0.403, 0.246],
      [1.07, 0.381, 0.253],
      [1.19, 0.398, 0.254],
      [1.306, 0.428, 0.259],
      [1.369, 0.441, 0.244],
      [1.424, 0.435, 0.216],
      [1.468, 0.34, 0.165],
      [1.492, 0.166, 0.125],
      [1.499, 0.057, 0.062],
    ],
    0,
    0.0035,
  )
  torso.form(skin, [
    [1.398, 0.148, 0.146],
    [1.471, 0.152, 0.156],
    [1.538, 0.126, 0.115, 0.011],
    [1.589, 0.115, 0.114, 0.019],
  ])
  torso.form(pants, [
    [0.76, 0.267, 0.168],
    [0.808, 0.366, 0.206],
    [0.93, 0.363, 0.241],
    [0.967, 0.376, 0.228],
  ])
  torso.form(black, [
    [0.907, 0.375, 0.244],
    [0.944, 0.381, 0.248],
  ])
  torso.box(0x8e9496, [0, 0.924, 0.127], [0.066, 0.033, 0.009])
  for (const side of [-1, 1]) {
    const x = side * 0.098
    torso.form(
      pants,
      [
        [0.087, 0.144, 0.15, -0.006],
        [0.124, 0.158, 0.164, 0.004],
        [0.153, 0.147, 0.142, -0.002],
        [0.31, 0.15, 0.169, -0.008],
        [0.417, 0.152, 0.165, 0.018],
        [0.454, 0.153, 0.189, 0.014],
        [0.487, 0.162, 0.188],
        [0.611, 0.166, 0.191],
        [0.787, 0.186, 0.209],
        [0.84, 0.179, 0.184],
      ],
      x,
      0.0034,
    )
    torso
      .orb(shoe, [x, 0.08, 0.036], [0.133, 0.132, 0.267], [0, side * 0.14, 0])
      .orb(0x12161b, [x, 0.033, 0.04], [0.139, 0.056, 0.286], [0, side * 0.14, 0])
    for (let j = 0; j < 4; j++)
      torso.box(0x565756, [x, 0.134 - j * 0.004, 0.036 + j * 0.015], [0.068, 0.006, 0.007])
    const a: V = [side * 0.022, 1.408, 0.141],
      b: V = [side * 0.071, 1.512, 0.031]
    const c: V = [side * 0.114, 1.396, 0.131],
      d: V = [side * 0.089, 1.47, -0.04]
    torso.patch(trim, a, b, c).patch(shirt, b, d, c)
    if (front) {
      torso
        .strip(0xb52b41, [side * 0.088, 1.484, 0.034], [side * 0.092, 1.414, 0.12], 0.018)
        .strip(0xc42e4a, [side * 0.092, 1.414, 0.12], [side * 0.037, 1.264, 0.145], 0.019)
        .strip(0xab223e, [side * 0.037, 1.264, 0.145], [0, 1.163, 0.141], 0.018)
    }
  }
  torso.patch(skin, [-0.042, 1.47, 0.086], [0.042, 1.47, 0.086], [0, 1.39, 0.132])
  if (front)
    torso
      .strip(0xb68b2c, [-0.047, 1.468, 0.095], [0, 1.378, 0.137], 0.007)
      .strip(0xb68b2c, [0.048, 1.468, 0.095], [0, 1.378, 0.137], 0.007)
  if (front) {
    torso
      .box(0x9da9af, [0, 1.15, 0.149], [0.021, 0.041, 0.012])
      .box(0x11181b, [0, 1.092, 0.153], [0.11, 0.087, 0.012])
      .box(0xe3e4e0, [0, 1.093, 0.161], [0.099, 0.074, 0.005])
      .box(0x344258, [-0.026, 1.095, 0.165], [0.032, 0.046, 0.006])
    for (let j = 0; j < 3; j++) torso.box(0x576064, [0.017, 1.11 - j * 0.012, 0.166], [0.041, 0.005, 0.005])
  } else {
    torso.strip(0xd3dbdf, [0, 1.371, 0.135], [0, 0.953, 0.129], 0.028)
    torso.box(0xc3cdd4, [0.111, 1.302, 0.117], [0.108, 0.018, 0.016], [0, 0.305, 0])
  }
  for (let j = 0; j < (front ? 2 : 6); j++)
    torso.orb(front ? 0xa6aaad : 0xc1cace, [0, 1.355 - j * 0.071, 0.14], [0.012, 0.012, 0.008])
  torso.join(root, mat)
  const pivot = new T.Group()
  pivot.position.set(0, 1.625, 0.035)
  root.add(pivot)
  pivot.add(head(s, i))
  const ears = new Cloth()
  for (const side of [-1, 1]) {
    ears
      .orb(skin, [side * 0.085, -0.016, -0.001], [0.027, 0.064, 0.039], [0.08, 0, -side * 0.098])
      .orb(front ? 0x875442 : 0xb76d58, [side * 0.093, -0.015, 0.009], [0.013, 0.044, 0.018])
  }
  ears.join(pivot, mat)
  const arms: { side: number; arm: T.Mesh; fore: T.Mesh; hand: T.Mesh }[] = []
  for (const side of [-1, 1]) {
    const upper = new Cloth()
    upper.form(
      shirt,
      [
        [front ? -0.222 : -0.315, 0.129, 0.135],
        [-0.199, 0.14, 0.147],
        [-0.084, 0.157, 0.164],
        [-0.012, 0.151, 0.164],
        [0.031, 0.132, 0.133],
        [0.061, 0.093, 0.102],
        [0.074, 0.015, 0.018],
      ],
      0,
      0.002,
    )
    upper.form(
      trim,
      [
        [front ? -0.217 : -0.295, 0.134, 0.144],
        [front ? -0.2 : -0.272, 0.142, 0.148],
      ],
      0,
      0.002,
    )
    if (front)
      upper.form(skin, [
        [-0.315, 0.076, 0.098],
        [-0.263, 0.104, 0.109],
        [-0.191, 0.115, 0.128],
      ])
    upper.orb(front ? skin : shirt, [0, -0.303, 0], [0.11, 0.107, 0.12])
    const arm = upper.join(root, mat, [side * 0.219, 1.371, 0])
    const sleeve = new Cloth()
    sleeve.form(
      front ? skin : shirt,
      [
        [-0.276, 0.078, 0.063],
        [-0.204, 0.081, 0.084],
        [-0.056, 0.115, 0.113],
        [0, 0.104, 0.107],
      ],
      0,
      front ? 0 : 0.003,
    )
    if (!front)
      sleeve.form(trim, [
        [-0.269, 0.091, 0.087],
        [-0.213, 0.091, 0.082],
      ])
    if (front && side === 1)
      sleeve.form(0x10191d, [
        [-0.257, 0.092, 0.089],
        [-0.228, 0.094, 0.093],
      ])
    const fore = sleeve.join(arm, mat, [0, -0.301, 0])
    const fingers = new Cloth()
    fingers.orb(skin, [0, -0.044, 0], [0.088, 0.125, 0.047])
    for (let j = 0; j < 4; j++) {
      const ht = [0.084, 0.094, 0.089, 0.073][j]
      fingers.orb(
        skin,
        [(j - 1.5) * 0.022, -0.079 - ht * 0.44, -0.006],
        [0.019, ht, 0.022],
        [0.11, 0, (j - 1.5) * 0.08],
      )
    }
    fingers.orb(skin, [-side * 0.043, -0.05, 0.005], [0.026, 0.079, 0.032], [0, 0, -side * 0.491])
    const hand = fingers.join(fore, mat, [0, -0.264, 0])
    arms.push({ side, arm, fore, hand })
  }
  const phone = new Cloth()
  if (front) {
    phone
      .box(0x121921, [0, -0.074, 0.018], [0.083, 0.166, 0.014])
      .box(0x4e5a5e, [0, -0.074, 0.026], [0.073, 0.157, 0.005])
      .orb(0x12191a, [-0.021, -0.126, 0.031], [0.024, 0.025, 0.012])
    phone.join(arms[1].hand, mat)
  }
  const placard = new T.Group()
  if (!front) {
    const base = new Cloth()
    base.box(0x183b43, [0, 0, 0], [0.327, 0.239, 0.021]).box(0xb1bcc1, [0, 0, 0.015], [0.302, 0.213, 0.008])
    base.box(0x2b3339, [0, 0.106, 0.029], [0.123, 0.047, 0.015])
    for (let i = 0; i < 7; i++)
      base.box(0x748188, [-0.015, 0.054 - i * 0.017, 0.019], [0.193 - i * 0.007, 0.003, 0.008])
    base.join(placard, mat)
    placard.position.set(0.015, 1.2, 0.196)
    placard.rotation.set(-0.15, 0.05, 0.13)
    root.add(placard)
  }
  const normal = () => {
    pivot.rotation.set(front ? 0.119 : 0.045, front ? 0.042 : 0.117, front ? 0 : 0.081, 'YXZ')
    for (const { side, arm, fore, hand } of arms) {
      const held = front ? side === 1 : side === -1
      arm.rotation.set(held ? -0.37 : 0.063, held ? -side * 0.31 : 0, side * (held ? 0.116 : 0.125), 'YXZ')
      fore.rotation.set(held ? (front ? -1.701 : -1.889) : -0.162, 0, held ? -side * 0.36 : 0)
      hand.rotation.set(held ? -0.52 : 0.055, held ? -0.152 : side * 0.94, held && !front ? 0.359 : 0)
    }
  }
  normal()
  const acting = (t: number) => {
    normal()
    const { arm, fore, hand, side } = arms[front ? 0 : 1]
    if (front) {
      // Deliberately slow, repeating wave. The arm is hinged at shoulder, elbow and wrist.
      arm.rotation.set(-0.859, -0.181, -0.76)
      fore.rotation.set(-2.14, 0.035, -0.45 + 0.34 * Math.cos(3.1 * t))
      hand.rotation.set(-0.192, 0.018, 0.296 * Math.cos(3.1 * t + 0.38))
      pivot.rotation.set(-0.043, 0.137, 0.28 + 0.086 * Math.sin(1.6 * t), 'YXZ')
    } else {
      const k = 0.5 + 0.5 * Math.cos(t * 3.92)
      arm.rotation.set(-1.076 - 0.21 * k, -0.162, 0.36)
      fore.rotation.set(-1.048 + 0.26 * k, 0.066, -0.1)
      hand.rotation.set(-0.87, 0, 0.05 * side)
      pivot.rotation.set(0.064 * k, 0.262, -0.156, 'YXZ')
    }
  }
  const meta = front
    ? ['wave', 'Cuối dãy D 08', 'Người mặc áo đen nghiêng đầu và vẫy tay chậm, lặp đi lặp lại.']
    : ['knock', 'Kính phòng Vân', 'Người mặc áo trắng giơ bàn tay lên gõ vào kính liên tục.']
  e.add(
    [meta[0], meta[1], 'Dễ', meta[2], front ? [296.5, 100, x, z, 1.41] : [549, 81, x, z, 1.45]],
    () => acting(0),
    normal,
    acting,
  )
  e.checks.push(() => [
    pivot.rotation.x,
    pivot.rotation.y,
    pivot.rotation.z,
    ...arms.flatMap(({ arm, fore, hand }) => [...arm.quaternion, ...fore.quaternion, ...hand.quaternion]),
  ])
  s.bake.light(X(x), Z(z), 2.2, front ? 0.134 : 0.402, [1, 0.815, 0.765])
  s.bake.shadow(X(x), Z(z), 0.38, 0.24, 0.47, 0.71)
  for (const side of [-1, 1]) s.bake.shadow(X(x) + side * 0.087, Z(z), 0.092, 0.18, 0.134, 0.78)
  e.physics.dynamic(x, z, 0.24, 0.24)
  return root
}
export function staff(s: Studio, e: Events) {
  return [person(s, e, 0), person(s, e, 1)]
}
