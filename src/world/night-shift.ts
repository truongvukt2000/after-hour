import * as T from 'three'
import { Cloth } from './cloth'
import type { Studio } from './studio'
import type { Events } from './events'
import { X, Z, seats, nightSeats, spareSeat } from './plan'

type V = [number, number, number]
type Style = {
  name: string
  top: number
  trim: number
  skin: number
  hair: number
  cut: 'bob' | 'part' | 'bun' | 'short'
  glasses?: boolean
  phones?: number
}
const staff: Style[] = [
  { name: 'Áo vàng', top: 0xe6a236, trim: 0xffdda6, skin: 0xcd9471, hair: 0x291c1d, cut: 'bun' },
  {
    name: 'Áo xanh ngọc',
    top: 0x209b97,
    trim: 0x145351,
    skin: 0xb87b5a,
    hair: 0x1b1b22,
    cut: 'part',
    glasses: true,
  },
  {
    name: 'Tai nghe đỏ',
    top: 0x99434b,
    trim: 0x571926,
    skin: 0xe5b291,
    hair: 0x221c23,
    cut: 'bob',
    phones: 0xfe3933,
  },
  {
    name: 'Áo tím',
    top: 0xaa86d5,
    trim: 0xe2d8ff,
    skin: 0xd7a581,
    hair: 0x37232b,
    cut: 'part',
    glasses: true,
  },
  { name: 'Áo xanh lá', top: 0x658d4a, trim: 0xc1d097, skin: 0xad6c50, hair: 0x25181b, cut: 'bun' },
  {
    name: 'Kế hoạch',
    top: 0x5778a8,
    trim: 0xe1efff,
    skin: 0xd19575,
    hair: 0x171723,
    cut: 'short',
    phones: 0x303843,
  },
  {
    name: 'Kiểm thử',
    top: 0xba8463,
    trim: 0x70574f,
    skin: 0xe6b499,
    hair: 0x39323b,
    cut: 'bob',
    glasses: true,
  },
  { name: 'Thiết kế', top: 0x637b77, trim: 0xa2b2bc, skin: 0xaf7656, hair: 0x1c1616, cut: 'short' },
  {
    name: 'Tài liệu',
    top: 0xd6d5bc,
    trim: 0x6c5957,
    skin: 0xd9997b,
    hair: 0x341c16,
    cut: 'bun',
    glasses: true,
  },
  { name: 'Vận hành', top: 0x47609d, trim: 0x283b68, skin: 0xd09874, hair: 0x16161c, cut: 'part' },
]
const chair = (key: string) => {
  const seat = seats.find((c) => c.key === key)
  if (!seat) throw Error('Unknown night shift seat: ' + key)
  return seat
}
// Small merged meshes share the same light shader. All faces here are made
// from parametric profiles, with no portraits or outside image files.
class Figure extends Cloth {
  override orb(c: number, p: V, size: V, rot?: V) {
    return this.add(new T.SphereGeometry(0.5, 10, 7).scale(...size), c, p, rot)
  }
  between(color: number, a: V, b: V, r0: number, r1: number) {
    const p = new T.Vector3(...a),
      q = new T.Vector3(...b),
      v = q.clone().sub(p)
    const cyl = new T.CylinderGeometry(r1, r0, v.length(), 12, 1)
    cyl.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()))
    return this.add(cyl, color, p.lerp(q, 0.5).toArray())
  }
}

function face(data: Style, index: number) {
  const { skin, hair, cut, glasses, phones } = data
  const f = new Figure()
  const slim = cut === 'bob' || cut === 'bun'
  f.form(skin, [
    [-0.119, 0.039, 0.07, 0.045],
    [-0.109, slim ? 0.085 : 0.109, 0.118, 0.026],
    [-0.085, 0.13, 0.148, 0.015],
    [-0.046, 0.155, 0.174, 0.005],
    [-0.012, 0.166, 0.178, -0.002],
    [0.048, 0.168, 0.177, -0.009],
    [0.086, 0.135, 0.149, -0.016],
    [0.115, 0.083, 0.094, -0.02],
    [0.121, 0.017, 0.027, -0.018],
  ])
  f.orb(hair, [0, 0.067, -0.028], [0.191, 0.142, 0.203])
  f.orb(hair, [0, -0.008, -0.062], [0.174, 0.199, 0.115])
  f.orb(skin, [0, -0.024, 0.087], [0.023, 0.05, 0.024], [0.22, 0, 0])
  f.orb(0x854b42, [0, -0.064, 0.089], [0.052, 0.008, 0.005])
  f.orb(0xbb786a, [0, -0.069, 0.087], [0.042, 0.007, 0.006])
  const brows = ((index % 3) - 1) * 0.11
  for (const side of [-1, 1]) {
    f.orb(skin, [side * 0.084, -0.021, -0.002], [0.03, 0.058, 0.031])
    f.orb(0xf1dfcf, [side * 0.033, -0.005, 0.081], [0.037, 0.011, 0.006], [0, side * 0.32, 0])
    f.orb(0x332628, [side * 0.033, -0.006, 0.084], [0.013, 0.012, 0.006])
    f.orb(hair, [side * 0.033, 0.013, 0.08], [0.045, 0.008, 0.008], [0, side * 0.27, side * brows])
    f.orb(hair, [side * 0.076, 0.034, -0.007], [0.028, 0.109, 0.092])
    if (glasses) {
      f.add(
        new T.TorusGeometry(0.026, 0.0027, 5, 18).scale(1.19, 0.841, 1),
        0x232938,
        [side * 0.035, -0.004, 0.094],
        [0, side * 0.11, 0],
      )
      f.strip(0x282c35, [side * 0.068, 0, 0.092], [side * 0.09, 0, 0.001], 0.006)
    }
    if (cut === 'bob') {
      f.orb(hair, [0, -0.074, -0.078], [0.205, 0.242, 0.106])
      f.orb(hair, [side * 0.086, -0.065, -0.013], [0.046, 0.258, 0.144], [0.049, side * 0.12, -side * 0.08])
    }
    if (phones) {
      f.orb(0x24282e, [side * 0.099, -0.012, 0], [0.05, 0.112, 0.107])
      f.orb(phones, [side * 0.118, -0.012, 0.002], [0.034, 0.088, 0.085])
      f.orb(0x30313d, [side * 0.134, -0.012, 0.002], [0.006, 0.044, 0.045])
    }
  }
  if (glasses) f.box(0x222931, [0, -0.001, 0.097], [0.018, 0.005, 0.005])
  if (phones) f.add(new T.TorusGeometry(0.106, 0.012, 7, 22, Math.PI).scale(1, 1.37, 1), phones)
  if (cut === 'bun') f.orb(hair, [0, 0.079, -0.118], [0.108, 0.124, 0.116])
  if (cut === 'part' || cut === 'bob')
    f.orb(hair, [0.022, 0.072, 0.049], [0.142, 0.067, 0.081], [0.022, 0.13, -0.307])
  if (cut === 'short')
    for (let i = -3; i <= 3; i++)
      f.orb(hair, [i * 0.021, 0.085, 0.034], [0.049, 0.088, 0.083], [0.31, 0, -0.17])
  return f
}

function coworker(s: Studio, mat: T.Material, index: number) {
  const data = staff[index],
    { top, trim, skin } = data
  const root = new T.Group()
  root.name = 'Ca trực · ' + data.name
  s.scene.add(root)
  const home = nightSeats[index]
  const setSeat = (key: string) => {
    const target = chair(key)
    root.userData.seat = key
    root.position.set(X(target.x), 0.006, Z(target.z))
    root.rotation.y = Math.PI + target.yaw
  }
  setSeat(home)
  const clothes = new Figure(),
    pants = 0x242c3b
  clothes.orb(pants, [0, 0.596, 0.006], [0.37, 0.212, 0.273])
  clothes.form(
    top,
    [
      [0.579, 0.34, 0.219],
      [0.639, 0.365, 0.248],
      [0.747, 0.34, 0.227, 0.013],
      [0.913, 0.392, 0.25, 0.023],
      [1.042, 0.424, 0.227, 0.034],
      [1.073, 0.392, 0.195, 0.038],
      [1.112, 0.254, 0.173, 0.042],
      [1.136, 0.12, 0.096, 0.045],
    ],
    0,
    0.002,
  )
  clothes.form(skin, [
    [1.055, 0.139, 0.128, 0.048],
    [1.161, 0.124, 0.107, 0.058],
    [1.22, 0.11, 0.088, 0.062],
  ])
  clothes.patch(trim, [-0.075, 1.095, 0.141], [0.075, 1.095, 0.141], [0, 0.986, 0.164])
  clothes.box(0x242e37, [0.115, 0.943, 0.14], [0.08, 0.07, 0.012], [0, 0.37, 0])
  clothes.box(0xb7c4ca, [0.12, 0.94, 0.149], [0.057, 0.025, 0.006], [0, 0.37, 0])
  const arms: T.Mesh[] = []
  for (const side of [-1, 1]) {
    const x = side * 0.107
    clothes.orb(pants, [x, 0.589, 0.198], [0.18, 0.181, 0.56], [0.066, 0, 0])
    clothes.between(pants, [x, 0.565, 0.409], [x, 0.113, 0.443], 0.085, 0.067)
    clothes.orb(0x161b21, [x, 0.074, 0.493], [0.151, 0.139, 0.267], [0, side * 0.085, 0])
    const start: V = [side * 0.192, 1.023, 0.059],
      end: V = [side * 0.209, 0.806, 0.252]
    clothes.between(top, start, end, 0.08, 0.056).orb(top, start, [0.14, 0.132, 0.136])
    clothes.orb(trim, end, [0.119, 0.112, 0.105])
    const fore = new Figure()
    fore.between(skin, [0, 0, 0], [-side * 0.092, 0.006, 0.213], 0.047, 0.032)
    fore.orb(skin, [-side * 0.111, 0.005, 0.251], [0.086, 0.049, 0.109], [0, -side * 0.274, 0])
    for (let j = 0; j < 4; j++)
      fore.orb(
        skin,
        [-side * 0.127 + (j - 1.5) * 0.017, -0.001, 0.298],
        [0.015, 0.016, 0.066],
        [0.14, -side * 0.172, 0],
      )
    const arm = fore.join(root, mat, end)
    arm.name = 'Cổ tay'
    arms.push(arm)
  }
  clothes.join(root, mat)
  const pivot = face(data, index).join(root, mat, [0, 1.29 + 0.009 * ((index % 3) - 1), 0.078])
  pivot.name = 'Đầu'
  function animate(t: number) {
    const n = t + 1.12 * index
    const group = root.userData.seat.startsWith('team-') || root.userData.seat.startsWith('meet-')
    pivot.rotation.set(
      (group ? 0.196 : 0.106) + 0.036 * Math.sin(1.13 * n),
      0.178 * Math.sin(0.613 * n) + 0.034 * Math.cos(2 * n),
      0.034 * Math.sin(n * 0.82),
      'YXZ',
    )
    arms.forEach((arm, i) => {
      arm.rotation.set(
        -0.022 + 0.017 * Math.sin(n * (group ? 1.83 : 8.11) + i * 1.4),
        0.054 * Math.sin(1.7 * n + 3 * i),
        0,
      )
    })
  }
  animate(0)
  return { root, home, setSeat, animate }
}

export function nightShift(s: Studio, e: Events) {
  const mat = s.shader(null, 0.148, 0, { TAILOR: 1 })
  const workers = nightSeats.map((_, i) => coworker(s, mat, i))
  const targets = new Set<string>([...nightSeats, spareSeat, 'meet-0-1-1', 'meet-0--1-3'])
  for (const key of targets) {
    const a = chair(key)
    // Bake the same lamp for both possible seating plans.
    s.bake.light(X(a.x), Z(a.z), 1.77, 0.212, [0.83, 0.882, 1])
  }
  type Move = [number, string]
  const move = (meta: Parameters<Events['add']>[0], changes: Move[]) => {
    const final = workers.map((p) => p.home as string)
    for (const [i, destination] of changes) final[i] = destination
    if (new Set(final).size !== final.length) throw Error('Overlapping night shift seats')
    // All destinations already have collidable chairs, even when empty.
    e.add(
      meta,
      () => {
        for (const [i, key] of changes) workers[i].setSeat(key)
      },
      () => {
        for (const [i] of changes) workers[i].setSeat(workers[i].home)
      },
    )
  }
  move(
    [
      'seat-swap',
      'Dãy D 10 và D 11',
      'Khó',
      'Người áo vàng và người áo xanh ngọc đổi ghế cho nhau ở hai đầu dãy.',
      [368.3, 78, 368.3, 99, 1.19],
    ],
    [
      [0, workers[1].home],
      [1, workers[0].home],
    ],
  )
  move(
    [
      'one-row-over',
      'Dãy D 13 và D 14',
      'Vừa',
      'Người đeo tai nghe đỏ chuyển từ D 13 sang đầu dãy D 14.',
      [469.3, 78, 469.3, 99, 1.16],
    ],
    [[2, spareSeat]],
  )
  move(
    [
      'late-meeting',
      'Phòng Mộc',
      'Dễ',
      'Hai người áo tím và áo xanh lá rời khu bàn nhóm để họp trong phòng Mộc.',
      [481, 81, 479, 49, 1.19],
    ],
    [
      [3, 'meet-0-1-1'],
      [4, 'meet-0--1-3'],
    ],
  )
  e.checks.push(() => workers.flatMap((a) => [...a.root.position, a.root.rotation.y]))
  return { roots: workers.map((a) => a.root), animate: (t: number) => workers.forEach((a) => a.animate(t)) }
}
