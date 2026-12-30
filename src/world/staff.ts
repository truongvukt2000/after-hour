import { Cloth } from './cloth'
import { collar, neckJoint, skullOffset } from './collar'
import { walkingRig, patrolSample } from './patrol'
import * as T from 'three'
import { head } from './portrait'
import { type Studio } from './studio'
import { type Events } from './events'
import { X, Z } from './plan'

const black = 0x1c2025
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
    0.0013,
  )
  const pass = front ? new Cloth() : null
  collar(torso, pass, shirt, trim, skin)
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
  if (pass) {
    pass
      .box(0x9da9af, [0, 1.15, 0.149], [0.021, 0.041, 0.012])
      .box(0x11181b, [0, 1.092, 0.153], [0.11, 0.087, 0.012])
      .box(0xe3e4e0, [0, 1.093, 0.161], [0.099, 0.074, 0.005])
      .box(0x344258, [-0.026, 1.095, 0.165], [0.032, 0.046, 0.006])
    for (let j = 0; j < 3; j++) pass.box(0x576064, [0.017, 1.11 - j * 0.012, 0.166], [0.041, 0.005, 0.005])
    const badge = pass.join(root, mat)
    badge.name = 'Thẻ nhân viên'
    e.add(
      [
        'missing-pass',
        'Cuối dãy D 08',
        'Khó',
        'Người áo đen vẫn cầm điện thoại nhưng không còn dây đỏ và thẻ nhân viên.',
        [296.5, 98, 286.3, 84.35, 1.32],
      ],
      () => {
        badge.visible = false
      },
      () => {
        badge.visible = true
      },
    )
    e.checks.push(() => [+badge.visible])
  } else {
    torso.strip(0xd3dbdf, [0, 1.371, 0.135], [0, 0.953, 0.129], 0.028)
    torso.box(0xc3cdd4, [0.111, 1.302, 0.117], [0.108, 0.018, 0.016], [0, 0.305, 0])
  }
  for (let j = 0; j < (front ? 1 : 6); j++)
    torso.orb(front ? 0xa6aaad : 0xc1cace, [0, 1.355 - j * 0.071, 0.14], [0.012, 0.012, 0.008])
  torso.join(root, mat)
  // Either colleague can take the patrol. Only the person behind the glass walks.
  const step = walkingRig(root, mat, pants, shoe)
  let patrolling = !front
  const body = e.physics.dynamic(x, z, 0.24, 0.24)
  const pivot = new T.Group()
  pivot.name = 'Khớp gáy'
  pivot.position.set(...neckJoint)
  root.add(pivot)
  const skull = new T.Group()
  skull.name = 'Đầu'
  skull.position.set(...skullOffset)
  pivot.add(skull)
  skull.add(head(s, i))
  const ears = new Cloth()
  for (const side of [-1, 1]) {
    ears
      .orb(skin, [side * 0.085, -0.016, -0.001], [0.027, 0.064, 0.039], [0.08, 0, -side * 0.098])
      .orb(front ? 0x875442 : 0xb76d58, [side * 0.093, -0.015, 0.009], [0.013, 0.044, 0.018])
  }
  ears.join(skull, mat)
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
        [0.075, 0.001, 0.001],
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
    placard.name = 'Bảng hồ sơ'
    const upright = placard.rotation.z
    e.add(
      [
        'clip-down',
        'Kính phòng Vân',
        'Rất khó',
        'Người áo trắng vẫn đi lại nhưng cầm ngược bảng hồ sơ. Kẹp giấy nằm ở mép dưới.',
        [550, 80, 550, 67.15, 1.2],
      ],
      () => {
        placard.rotation.z = upright + Math.PI
      },
      () => {
        placard.rotation.z = upright
      },
    )
    e.checks.push(() => [placard.rotation.z])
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
  let unusual = false
  const walker = { position: root.position, stepIndex: 0 }
  function move(x: number, dy: number, yaw: number) {
    root.position.x = x
    root.position.y = 0.012 + dy
    root.rotation.y = yaw
    body.l = x - 0.24
    body.r = x + 0.24
  }
  function animate(t: number) {
    if (!patrolling || unusual) return
    normal()
    const pose = patrolSample(t)
    move(pose.x, pose.bob, pose.yaw)
    step(pose)
    walker.stepIndex = pose.stepIndex
    // Leave the phone or clipboard in the occupied hand.
    const free = arms[front ? 0 : 1]
    free.arm.rotation.x += (front ? -1 : 1) * 0.285 * pose.swing
    free.fore.rotation.x -= 0.055 * Math.abs(pose.swing)
    pivot.rotation.set(
      0.024 + 0.042 * Math.cos(1.45 * t),
      -0.35 * pose.yaw + 0.105 * Math.sin(t * 1.63),
      0.033,
      'YXZ',
    )
  }
  function assignPatrol(on: boolean) {
    patrolling = on
    root.position.z = Z(on ? 67.15 : 84.35)
    body.t = root.position.z - 0.24
    body.b = root.position.z + 0.24
    normal()
    if (on) animate(0)
    else {
      move(X(286.3), 0, 0.481)
      step()
      walker.stepIndex = -1
    }
  }
  function release() {
    unusual = false
    normal()
    animate(0)
  }
  assignPatrol(!front)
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
    : ['knock', 'Kính phòng Vân', 'Người áo trắng dừng đi lại và gõ liên tục lên kính phòng Vân.']
  e.add(
    [meta[0], meta[1], 'Dễ', meta[2], front ? [296.5, 100, x, z, 1.41] : [549, 81, x, z, 1.45]],
    () => {
      unusual = true
      walker.stepIndex = -1
      if (patrolling) {
        move(X(x), 0, -0.45)
        step()
      }
      acting(0)
    },
    release,
    acting,
  )
  e.checks.push(() => [
    ...root.position,
    root.rotation.y,
    body.l,
    body.r,
    body.t,
    body.b,
    +patrolling,
    +unusual,
    pivot.rotation.x,
    pivot.rotation.y,
    pivot.rotation.z,
    ...arms.flatMap(({ arm, fore, hand }) => [...arm.quaternion, ...fore.quaternion, ...hand.quaternion]),
  ])
  s.bake.light(X(x), Z(z), 2.2, front ? 0.134 : 0.402, [1, 0.815, 0.765])
  if (front) {
    s.bake.shadow(X(x), Z(z), 0.38, 0.24, 0.47, 0.71)
    for (const side of [-1, 1]) s.bake.shadow(X(x) + side * 0.087, Z(z), 0.092, 0.18, 0.134, 0.78)
  } else {
    s.bake.light(X(568), Z(z), 2.13, 0.39, [0.96, 0.89, 0.82])
  }
  return { root, animate, walker, assignPatrol }
}
export function staff(s: Studio, e: Events) {
  const polo = person(s, e, 0)
  const shirt = person(s, e, 1)
  let patrol = shirt
  function swap(on: boolean) {
    polo.assignPatrol(on)
    shirt.assignPatrol(!on)
    patrol = on ? polo : shirt
  }
  e.add(
    [
      'patrol-swap',
      'Cuối dãy D 08 và phòng Vân',
      'Vừa',
      'Áo trắng đứng ở cuối dãy D 08. Người áo đen cầm điện thoại đi sau kính phòng Vân thay anh ấy.',
      [296.5, 101, 286.3, 84.35, 1.38],
    ],
    () => swap(true),
    () => swap(false),
  )
  return {
    people: [polo.root, shirt.root],
    animate: (t: number) => patrol.animate(t),
    get walker() {
      return patrol.walker
    },
  }
}
