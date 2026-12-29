import * as T from 'three'
import { Cloth } from './cloth'
import type { Studio } from './studio'
import type { Events } from './events'
import { head } from './portrait'
import { entrance, X, Z, type Point } from './plan'
import { Attention, elbowBetween, lookAtVisitor, type Reaction } from './attention'
import { keyboardPose } from './displays'

type V = [number, number, number]
type Actor = 2 | 3 | 4
const pi = Math.PI
const colors = {
  2: { skin: 0xcd9880, shirt: 0x2f454f, trim: 0x1b2833, pants: 0x272d36 },
  3: { skin: 0xab7356, shirt: 0xa56948, trim: 0x704330, pants: 0x34363b },
  4: { skin: 0xe5ae97, shirt: 0x243456, trim: 0x18233b, pants: 0x31343e },
}
const at = (parent: T.Object3D, name: string, p: V) => {
  const group = new T.Group()
  group.name = name
  group.position.set(...p)
  parent.add(group)
  return group
}

function face(s: Studio, id: Actor, parent: T.Group, mat: T.Material) {
  const { skin } = colors[id]
  const femme = id === 4
  const pivot = at(parent, 'Đầu', [0, id === 3 ? 0.69 : femme ? 0.666 : 0.697, 0.031])
  pivot.add(head(s, id))
  const details = new Cloth()
  for (const side of [-1, 1]) {
    details.orb(skin, [0.081 * side, -0.016, 0.001], [0.028, 0.057, 0.037], [0, 0, -0.146 * side])
    details.orb(id === 3 ? 0x844e3a : 0xb37b69, [0.087 * side, -0.017, 0.012], [0.016, 0.033, 0.018])
  }
  if (femme) {
    // Layered bob cut with tapered locks down to the shoulders.
    details.form(0x16192a, [
      [-0.226, 0.18, 0.036, -0.068],
      [-0.202, 0.222, 0.069, -0.064],
      [-0.125, 0.23, 0.091, -0.062],
      [-0.041, 0.201, 0.108, -0.064],
      [0.045, 0.192, 0.117, -0.056],
      [0.092, 0.165, 0.099, -0.043],
      [0.119, 0.105, 0.059, -0.029],
      [0.129, 0.032, 0.017, -0.021],
    ])
    for (const side of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        const shift = i * 0.006,
          d = side * (0.08 + shift * 0.49)
        details.orb(
          [0x131624, 0x1e2338, 0x1a1d31][i % 3],
          [d, -0.069 + i * 0.003, 0.016 - i * 0.014],
          [0.035, 0.297 + 0.013 * Math.cos(i * 1.8207), 0.095],
          [0.17 - i * 0.05, 0.16 * side, 0.09 * side],
        )
      }
      details.orb(0x131529, [side * 0.072, 0.039, 0.02], [0.051, 0.136, 0.108], [0, 0, side * 0.33])
    }
    details.orb(0x1a1c2b, [0.02, 0.085, 0.063], [0.158, 0.055, 0.066], [0.18, 0.02, -0.396])
  } else if (id === 3) {
    // The glasses in the photograph continue into the three-dimensional temples.
    for (const side of [-1, 1]) {
      details.strip(0x18191c, [side * 0.069, 0.008, 0.071], [side * 0.084, 0.011, -0.019], 0.006)
      details.orb(0x473736, [side * 0.072, 0.007, 0.059], [0.011, 0.008, 0.009])
    }
    details.orb(0x201815, [0.003, 0.097, -0.012], [0.159, 0.071, 0.159], [0, 0.1, -0.109])
    for (let i = 0; i < 6; i++)
      details.orb(
        0x1f1917,
        [-0.035 + i * 0.013, 0.103, 0.031 + i * 0.003],
        [0.112, 0.051, 0.043],
        [0.025, 0, -0.19 + i * 0.044],
      )
  } else {
    details.orb(0x191a1e, [0, 0.093, 0], [0.186, 0.092, 0.185])
    for (let i = 0; i < 9; i++)
      details.orb(
        i % 2 ? 0x1b1a1d : 0x17171b,
        [-0.068 + i * 0.017, 0.089, 0.057 - 0.016 * Math.abs(i - 4)],
        [0.053, 0.085, 0.087],
        [0.22, 0.14, 0.31],
      )
  }
  details.join(pivot, mat)
  return pivot
}

function chest(parent: T.Group, id: Actor, mat: T.Material) {
  const { shirt, skin, trim } = colors[id]
  const woman = id === 4
  const body = new Cloth()
  const w = woman ? 0.885 : 1
  body.form(
    shirt,
    [
      [0, 0.353 * w, 0.228],
      [0.046, 0.365 * w, 0.234],
      [0.119, 0.361 * w, 0.239],
      [0.175, 0.349 * w, 0.223],
      [0.271, 0.38 * w, 0.24],
      [0.334, 0.403 * w, 0.254],
      [0.428, 0.428 * w, 0.227],
      [0.478, 0.406 * w, 0.199],
      [0.514, 0.306 * w, 0.165],
      [0.544, 0.148, 0.125],
      [0.547, 0.086, 0.087],
    ],
    0,
    0.0023,
  )
  body.form(skin, [
    [0.439, 0.15, 0.133],
    [0.512, 0.133, 0.137, 0.006],
    [0.59, 0.118, 0.121, 0.01],
    [0.67, 0.114, 0.107, 0.021],
  ])
  if (id === 2) {
    body.form(0x182630, [
      [0.519, 0.192, 0.166],
      [0.538, 0.187, 0.155],
      [0.55, 0.15, 0.147],
    ])
    for (const l of [-1, 1])
      body.strip(0x586f77, [l * 0.156, 0.486, 0.063], [l * 0.203, 0.415, 0.055], 0.008)
    body.box(0x203341, [0.094, 0.347, 0.12], [0.103, 0.119, 0.013], [0, 0.25, 0])
    body.box(0x66847e, [0.1, 0.386, 0.129], [0.071, 0.007, 0.002], [0, 0.25, 0])
  } else {
    body.patch(
      woman ? 0x814735 : skin,
      [-0.072, 0.508, 0.102],
      [0.072, 0.508, 0.102],
      [0, woman ? 0.243 : 0.423, 0.152],
    )
    for (const side of [-1, 1]) {
      const a: V = [0, woman ? 0.2 : 0.413, 0.141],
        b: V = [side * 0.081, 0.552, 0.034],
        d: V = [side * 0.12, 0.433, 0.114]
      body.patch(trim, a, b, d)
      if (!woman) body.patch(0xb5754e, b, d, [side * 0.114, 0.509, 0.033])
      if (woman) body.strip(0x57617b, [side * 0.092, 0.477, 0.101], [side * 0.021, 0.214, 0.131], 0.008)
    }
    if (id === 3) {
      body.strip(trim, [0, 0.425, 0.135], [0, 0.051, 0.13], 0.021)
      for (let j = 0; j < 4; j++) body.orb(0xebc39d, [0, 0.406 - j * 0.072, 0.135], [0.01, 0.01, 0.008])
    } else {
      body.patch(0x884834, [-0.062, 0.41, 0.151], [0.062, 0.41, 0.151], [0, 0.196, 0.148])
      body.orb(0xc6b292, [0.115, 0.399, 0.112], [0.021, 0.021, 0.008])
    }
  }
  body.join(parent, mat)
}

// Each arm is a pair of tapered sleeve or forearm meshes joined at the elbow.
// Its own parent transform is solved along the segment rather than stretching a sprite.
function limb(parent: T.Group, mat: T.Material, shade: number, r1: number, r2: number, name: string) {
  const cloth = new Cloth()
  cloth.form(shade, [
    [-0.056, 0.009, 0.009],
    [0, r1 * 0.77, r1 * 0.75],
    [0.078, r1, r1],
    [0.27, r1 * 0.988, r1],
    [0.66, r2 * 1.097, r2 * 1.064],
    [0.91, r2, r2],
    [1, r2 * 0.78, r2 * 0.76],
    [1.047, 0.02, 0.02],
  ])
  const mesh = cloth.join(parent, mat)
  mesh.name = name
  const up = new T.Vector3(0, 1, 0),
    delta = new T.Vector3()
  return function between(start: V, end: V) {
    mesh.position.fromArray(start)
    delta.fromArray(end).sub(mesh.position)
    mesh.scale.y = delta.length()
    mesh.quaternion.setFromUnitVectors(up, delta.normalize())
  }
}
function hand(parent: T.Group, mat: T.Material, skin: number, side: number, point = false) {
  const palm = at(parent, point ? 'Chỉ vào màn hình' : 'Bàn tay', [0, 0, 0])
  const h = new Cloth()
  h.orb(skin, [0, 0.002, 0.045], [0.083, 0.039, 0.105])
  h.orb(skin, [-side * 0.036, 0.001, 0.067], [0.026, 0.027, 0.072], [0, -side * 0.46, 0])
  const digits: T.Object3D[] = []
  for (let k = 0; k < 4; k++) {
    const x = side * (k - 1.5) * 0.0187
    const curl = point && k > 0
    const joint = at(palm, 'Ngón ' + k, [x, 0.004, 0.078])
    const finger = new Cloth()
    finger.orb(skin, [0, 0, 0.019], [0.018, 0.02, 0.052])
    finger.orb(
      skin,
      [0, curl ? -0.014 : -0.006, 0.054],
      [0.016, 0.018, k === 3 ? 0.029 : 0.047],
      [curl ? 0.975 : point ? 0.01 : 0.21, 0, 0],
    )
    finger.join(joint, mat)
    joint.rotation.x = curl ? 1.325 : point ? 0.016 : 0.21
    digits.push(joint)
  }
  h.join(palm, mat)
  return { palm, digits }
}

function lower(parent: T.Group, id: Actor, mat: T.Material, seated: boolean) {
  const cloth = new Cloth()
  const trousers = colors[id].pants
  const shoe = 0x1a2129
  const hipY = seated ? 0.599 : 0.905
  cloth.orb(trousers, [0, hipY, 0.011], [0.383, 0.215, 0.267])
  for (const side of [-1, 1]) {
    const x = 0.104 * side
    if (seated) {
      cloth.orb(trousers, [x, 0.591, 0.185], [0.178, 0.178, 0.529], [0.048, 0.033 * side, 0])
      cloth.form(
        trousers,
        [
          [0.074, 0.136, 0.146, 0.441],
          [0.148, 0.127, 0.141, 0.454],
          [0.293, 0.152, 0.166, 0.425],
          [0.465, 0.15, 0.17, 0.395],
          [0.56, 0.165, 0.166, 0.391],
          [0.611, 0.144, 0.128, 0.385],
        ],
        x,
        0.0023,
      )
    } else {
      cloth.form(
        trousers,
        [
          [0.101, 0.154, 0.161, 0.012],
          [0.122, 0.16, 0.15, 0.011],
          [0.226, 0.139, 0.162],
          [0.424, 0.154, 0.183, 0.02],
          [0.527, 0.152, 0.158],
          [0.727, 0.174, 0.197],
          [0.862, 0.186, 0.206],
          [0.934, 0.163, 0.19],
        ],
        x,
        0.003,
      )
    }
    const z = seated ? 0.478 : 0.041
    cloth.orb(shoe, [x, 0.075, z], [0.138, 0.129, 0.272], [0, side * 0.144, 0])
    cloth.orb(
      id === 2 ? 0x8b999f : 0x111416,
      [x, 0.03, z + 0.006],
      [0.139, 0.048, 0.285],
      [0, side * 0.144, 0],
    )
  }
  cloth.join(parent, mat)
}

function seated(s: Studio, index: number, mat: T.Material) {
  const id = index === 0 ? 2 : 4
  const home = keyboardPose(index)
  const { x, z, yaw } = home
  let distance = home.distance
  const root = at(s.scene, index ? 'D 12 · Phân tích dữ liệu' : 'D 08 · Lập trình', [x, 0.009, z])
  root.rotation.y = yaw
  const upper = at(root, 'Thân', [0, 0.601, 0])
  chest(upper, id, mat)
  const facePivot = face(s, id, upper, mat)
  lower(root, id, mat, true)
  const { skin, shirt, trim } = colors[id]
  const armMotion: ((t: number, reaction: Reaction | null) => void)[] = []
  for (const side of [-1, 1]) {
    const mouse = id === 4 && side === -1
    const shoulder: V = [side * (id === 4 ? 0.183 : 0.203), 1.04, 0.051]
    const elbow: V = [side * (id === 4 ? 0.205 : 0.213), 0.791, 0.128]
    const sleeve = limb(root, mat, shirt, 0.135, id === 2 ? 0.12 : 0.1, 'Tay áo')
    const fore = limb(root, mat, id === 2 ? skin : shirt, 0.103, 0.074, 'Cẳng tay')
    const sleeveEnd = limb(root, mat, trim, 0.125, 0.116, 'Viền tay áo')
    const { palm, digits } = hand(root, mat, skin, side)
    const end: V = [side * 0.211, 0.845, 0.107]
    if (mouse) palm.name = 'Ra hiệu im lặng'
    const shoulderPoint = new T.Vector3()
    const foreStart = new T.Vector3()
    const rotation = new T.Quaternion()
    const shushRotation = new T.Quaternion().setFromEuler(new T.Euler(-pi / 2 - 0.235, 0.12, -0.165, 'YXZ'))
    const contact = new T.Vector3()
    const fingerPad = new T.Vector3()
    const restingShoulder = new T.Vector3(...shoulder)
    const axis = new T.Vector3(0, 1, 0)
    if (id === 2) {
      sleeve(shoulder, end)
      sleeveEnd([side * 0.211, 0.859, 0.101], end)
    } else {
      sleeve(shoulder, elbow)
      sleeveEnd(elbow, [side * 0.206, 0.793, 0.146])
    }
    armMotion.push((t, reaction) => {
      const phase = t * 3.35 + index + side
      const wrist: V = [
        mouse ? -0.243 + 0.012 * Math.sin(phase) : side * 0.085 + 0.044 + 0.019 * Math.sin(phase),
        0.816 + 0.003 * Math.sin(phase * 1.12),
        distance - (mouse ? 0.431 : 0.442) + 0.009 * Math.cos(phase * 0.86),
      ]
      palm.position.fromArray(wrist)
      palm.rotation.set(mouse ? -0.07 : 0.005, mouse ? 0 : -0.172 * side, 0, 'YXZ')
      const shush = mouse && reaction ? T.MathUtils.smoothstep(reaction.elapsed, 0.13, 0.78) : 0
      shoulderPoint.copy(restingShoulder).applyAxisAngle(axis, upper.rotation.y)
      foreStart.fromArray(id === 2 ? end : elbow)
      if (shush > 0) {
        // Place the pad of the extended index finger on the moving lower lip.
        rotation.copy(upper.quaternion).multiply(facePivot.quaternion)
        contact.set(0, -0.057, 0.111).applyQuaternion(rotation)
        contact
          .add(fingerPad.copy(facePivot.position).applyQuaternion(upper.quaternion))
          .add(upper.position)
        rotation.multiply(shushRotation)
        fingerPad.set(0.028, 0.001, 0.118).applyQuaternion(rotation)
        palm.position.lerp(contact.sub(fingerPad), shush)
        palm.position.z += 0.087 * Math.sin(shush * pi)
        palm.quaternion.slerp(rotation, shush)
        foreStart.lerp(elbowBetween(shoulderPoint, palm.position), shush)
      }
      const a = shoulderPoint.toArray() as V,
        b = foreStart.toArray() as V
      sleeve(a, b)
      sleeveEnd(shoulderPoint.lerp(foreStart, 0.928).toArray() as V, b)
      fore(b, palm.position.toArray() as V)
      for (let i = 0; i < digits.length; i++) {
        digits[i].rotation.x = mouse
          ? T.MathUtils.lerp(0.161, i === 0 ? 0.025 : 1.55 + 0.09 * i, shush)
          : 0.122 + 0.113 * Math.sin(t * (10.4 + i * 0.746) + i * 1.79 + side)
      }
    })
  }
  s.bake.light(x, z, 1.68, index ? 0.477 : 0.265, id === 2 ? [0.76, 0.82, 1] : [0.96, 0.85, 0.79])
  s.bake.shadow(x, z, 0.44, 0.44, 0.416, 0.44)
  function animate(t: number, reaction: Reaction | null = null) {
    t = reaction?.workTime ?? t
    const phase = t * (index ? 0.84 : 1.07) + index
    upper.rotation.set(0.049 + 0.009 * Math.sin(phase * 1.27), 0, 0, 'YXZ')
    facePivot.rotation.set(
      0.105 + 0.047 * Math.sin(phase * 1.118),
      index ? -0.242 + 0.178 * Math.sin(phase) : -0.124 + 0.248 * Math.sin(phase * 0.746),
      0.013 * Math.sin(phase),
      'YXZ',
    )
    if (reaction) lookAtVisitor(upper, facePivot, reaction, index ? 'analyst' : 'developer')
    armMotion.forEach((fn) => fn(t, reaction))
  }
  animate(0)
  return {
    root,
    animate,
    takeSeat(destination: number) {
      const pose = keyboardPose(destination)
      root.position.set(pose.x, 0.009, pose.z)
      root.rotation.y = pose.yaw
      distance = pose.distance
      animate(0)
    },
  }
}

function mentor(s: Studio, e: Events, mat: T.Material) {
  const x = 273.9,
    z = 153.68
  const root = at(s.scene, 'D 08 · Hướng dẫn', [X(x), 0.011, Z(z)])
  root.rotation.y = 1.127
  const upper = at(root, 'Thân', [0, 0.922, 0])
  chest(upper, 3, mat)
  const facePivot = face(s, 3, upper, mat)
  lower(root, 3, mat, false)
  const { skin, shirt, trim } = colors[3]
  const relaxed = at(root, 'Cánh tay nghỉ', [0, 0, 0])
  const farSleeve = limb(relaxed, mat, shirt, 0.155, 0.133, 'Tay áo trái')
  const farFore = limb(relaxed, mat, skin, 0.112, 0.078, 'Tay trái')
  farSleeve([0.19, 1.342, 0.135], [0.239, 1.08, 0.151])
  farFore([0.239, 1.126, 0.149], [0.269, 0.865, 0.177])
  const right = hand(relaxed, mat, skin, 1)
  right.palm.position.set(0.269, 0.865, 0.177)
  right.palm.rotation.set(pi / 2, 0.08, 1.04)
  const sleeve = limb(root, mat, shirt, 0.146, 0.114, 'Vai phải')
  const hem = limb(root, mat, trim, 0.123, 0.116, 'Viền áo')
  const forearm = limb(root, mat, skin, 0.118, 0.07, 'Cánh tay chỉ')
  const finger = hand(root, mat, skin, -1, true)
  const spot = keyboardPose(0)
  const focus = new T.Vector3(spot.monitorX - 0.093, 1.082, spot.monitorZ - 0.151)
  root.updateMatrixWorld(true)
  root.worldToLocal(focus)
  const fwd = new T.Vector3(0, 0, 1)
  const dir = new T.Vector3(),
    origin = new T.Vector3(),
    wrist = new T.Vector3()
  e.physics.dynamic(x, z, 0.244, 0.23)
  s.bake.shadow(X(x), Z(z), 0.344, 0.315, 0.39, 0.78)
  s.bake.light(X(x), Z(z), 1.85, 0.38, [1, 0.83, 0.648])
  let away = false
  const aim = new T.Vector3(),
    shoulder = new T.Vector3()
  function animate(t: number, reaction: Reaction | null = null) {
    if (away) {
      // Both arms rest at the sides away from the monitor. No pointing at the player.
      upper.rotation.set(0.043, 0, 0, 'YXZ')
      facePivot.rotation.set(0.054, 0.085 * Math.sin(t), -0.034, 'YXZ')
      relaxed.rotation.y = 0
      sleeve([-0.19, 1.342, 0.046], [-0.24, 1.102, 0.069])
      hem([-0.233, 1.139, 0.066], [-0.24, 1.102, 0.069])
      forearm([-0.24, 1.102, 0.069], [-0.269, 0.865, 0.166])
      finger.palm.position.set(-0.269, 0.865, 0.166)
      finger.palm.rotation.set(pi / 2, -0.08, -1.04)
      return
    }
    const phase = (reaction?.workTime ?? t) * 1.129
    upper.rotation.set(0.329 + 0.023 * Math.sin(phase), 0, 0, 'YXZ')
    facePivot.rotation.set(
      0.106 + 0.022 * Math.cos(phase),
      -0.091 + 0.1 * Math.sin(phase * 0.65),
      -0.034,
      'YXZ',
    )
    origin.set(-0.176, 1.343, 0.163 + 0.012 * Math.sin(phase))
    dir.copy(focus)
    dir.y += 0.064 * Math.sin(phase)
    dir.x += 0.061 * Math.cos(phase * 0.8)
    dir.sub(origin).normalize()
    relaxed.rotation.y = 0
    if (reaction) {
      lookAtVisitor(upper, facePivot, reaction, 'mentor')
      relaxed.rotation.y = upper.rotation.y
      const k = T.MathUtils.smoothstep(reaction.elapsed, 0.07, 0.5)
      shoulder.set(-0.186, 0.421, 0.031).applyQuaternion(upper.quaternion).add(upper.position)
      origin.lerp(shoulder, k)
      aim.copy(reaction.eye).sub(origin).normalize()
      // Bound the reach if the player circles behind the worker.
      const heading =
        T.MathUtils.clamp(Math.atan2(aim.x, aim.z) - upper.rotation.y, -1.23, 1.23) + upper.rotation.y
      const horizontal = Math.hypot(aim.x, aim.z)
      aim.set(Math.sin(heading) * horizontal, aim.y, Math.cos(heading) * horizontal)
      dir.lerp(aim, k).normalize()
    }
    wrist.copy(origin).addScaledVector(dir, 0.586)
    const a = origin.toArray() as V,
      b = wrist.toArray() as V
    const joint: V = [a[0] + dir.x * 0.311 - 0.032, a[1] + dir.y * 0.311 - 0.081, a[2] + dir.z * 0.311]
    const cuff: V = [
      a[0] * 0.29 + joint[0] * 0.71,
      a[1] * 0.29 + joint[1] * 0.71,
      a[2] * 0.29 + joint[2] * 0.71,
    ]
    const seam: V = [
      a[0] * 0.345 + joint[0] * 0.655,
      a[1] * 0.345 + joint[1] * 0.655,
      a[2] * 0.345 + joint[2] * 0.655,
    ]
    sleeve(a, cuff)
    hem(seam, cuff)
    forearm(cuff, b)
    finger.palm.position.copy(wrist)
    finger.palm.quaternion.setFromUnitVectors(fwd, dir)
    finger.palm.rotateZ(-0.81)
  }
  animate(0)
  return {
    root,
    animate,
    leaveMonitor(on: boolean) {
      away = on
      finger.digits[0].rotation.x = on ? 1.06 : 0.016
      animate(0)
    },
  }
}
export function coworkers(s: Studio, e: Events, polo: T.Group) {
  const mat = s.shader(null, 0.145, 0, { TAILOR: 1 })
  const developer = seated(s, 0, mat)
  const guide = mentor(s, e, mat)
  const analyst = seated(s, 1, mat)
  const all = [developer, guide, analyst]
  // The original objects move, so the photo, clothing and positional audio stay together.
  function swapSeats(on: boolean) {
    developer.takeSeat(on ? 1 : 0)
    analyst.takeSeat(on ? 0 : 1)
  }
  e.add(
    [
      'seat-swap',
      'Dãy D 08 và D 12',
      'Khó',
      'Người gõ phím và người xem báo cáo đổi ghế giữa D 08 và D 12.',
      [292, 175.5, 276.1, 160.3, 1.235],
    ],
    () => swapSeats(true),
    () => swapSeats(false),
  )
  const corner = polo.position.clone(),
    desk = guide.root.position.clone()
  const cornerYaw = polo.rotation.y,
    deskYaw = guide.root.rotation.y
  // Both standing spots stay occupied, so their collision boxes remain in place.
  function swapGuides(on: boolean) {
    polo.position.copy(on ? desk : corner)
    polo.rotation.y = on ? deskYaw : cornerYaw
    guide.root.position.copy(on ? corner : desk)
    guide.root.rotation.y = on ? cornerYaw : deskYaw
    guide.leaveMonitor(on)
  }
  e.add(
    [
      'guide-swap',
      'Hai đầu dãy D 08',
      'Vừa',
      'Người áo đen cầm điện thoại đứng sau ghế lập trình viên. Người đeo kính đứng ở cuối dãy D 08.',
      [296.5, 155, 273.9, 153.68, 1.39],
    ],
    () => swapGuides(true),
    () => swapGuides(false),
  )
  const meta: Parameters<Events['add']>[0][] = [
    [
      'stare',
      'Đầu dãy D 08',
      'Vừa',
      'Người đang gõ phím đột ngột dừng tay, ngẩng đầu và nhìn theo bạn.',
      [293, 175.5, 276.1, 160.3, 1.245],
    ],
    [
      'point',
      'Đầu dãy D 08',
      'Dễ',
      'Người đeo kính ngừng chỉ vào màn hình, đứng thẳng và chỉ tay theo bạn.',
      [296.5, 155, 273.9, 153.68, 1.41],
    ],
    [
      'hush',
      'Dãy D 12',
      'Vừa',
      'Người xem báo cáo quay sang bạn và đưa ngón tay lên môi ra hiệu im lặng.',
      [411, 81, 418.88, 98.3, 1.204],
    ],
  ]
  const focus = all.map((actor, i) => {
    const f = new Attention(
      actor.root.position,
      actor.root.rotation.y,
      [1.3, 1.613, 1.27][i],
      [3.7, 4.15, 4.5][i],
    )
    e.add(
      meta[i],
      () => f.arm(),
      () => {
        f.reset()
        actor.animate(0)
      },
    )
    const head = actor.root.getObjectByName('Đầu')!
    const hand = actor.root.getObjectByName(['Bàn tay', 'Chỉ vào màn hình', 'Ra hiệu im lặng'][i])!
    e.checks.push(() => [
      ...actor.root.position,
      actor.root.rotation.y,
      +f.armed,
      ...head.quaternion,
      ...hand.position,
      ...hand.quaternion,
    ])
    return f
  })
  const animate = (t: number, viewer: Point = entrance) =>
    all.forEach((a, i) => a.animate(t, focus[i].sample(t, viewer)))
  const keyboards = [0, 2].map((i) => ({
    position: all[i].root.position,
    get typing() {
      return !focus[i].engaged
    },
  }))
  return { roots: all.map((a) => a.root), animate, keyboards }
}
