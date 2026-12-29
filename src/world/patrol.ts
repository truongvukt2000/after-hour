import * as T from 'three'
import { Cloth } from './cloth'
import { X } from './plan'

const { smoothstep, clamp, lerp } = T.MathUtils
const length = X(571.8) - X(550)
const step = length / 6
const hip = 0.825,
  ankle = 0.086,
  thigh = 0.388,
  shin = 0.367

/** Walk six paces in the clear strip between the glass and the meeting chairs.
 * Mirror the trip, turning toward the glass between walks. Times are in seconds.
 * This is a function of the round clock so pause, restart and replays agree. */
export function patrolSample(t: number) {
  const half = 5.6
  const u = t % half
  const dir = Math.floor(t / half) % 2 === 0 ? 1 : -1
  const q = clamp((u - 0.91) / 3.36, 0, 1)
  const ramp = 0.133
  const d =
    q < ramp
      ? (q * q) / (2 * ramp)
      : q > 1 - ramp
        ? 1 - ramp - ((1 - q) * (1 - q)) / (2 * ramp)
        : q - ramp / 2
  const progress = (6 * d) / (1 - ramp)
  const edge = smoothstep(u, 0.13, 0.91) - smoothstep(u, 4.27, 5.1)
  const yaw = (dir * edge * Math.PI) / 2
  const bob = -0.026 * Math.sin(progress * Math.PI) ** 2
  const swing = Math.sin(progress * Math.PI)
  const x = lerp(X(550), X(571.8), dir > 0 ? progress / 6 : 1 - progress / 6)
  const pose = (side: number) => {
    let plant = 0,
      lift = 0
    // One heel stays fixed in the room while the opposite foot steps over it.
    for (let n = side === 1 ? 0 : 1; n <= 6; n += 2) {
      const a = Math.max(0, n - 0.5),
        b = Math.min(6, n + 0.5)
      if (progress < a) break
      const k = smoothstep(progress, a, b)
      plant = lerp(Math.max(0, n - 1), Math.min(6, n + 1), k)
      lift = 0.049 * Math.sin(Math.PI * k) * (n === 0 || n === 6 ? 0.67 : 1)
    }
    const localZ = (plant - progress) * step
    const pivot = (u < 0.91 ? u - 0.13 : u - 4.27) / (0.91 - 0.13)
    if (pivot > 0 && pivot < 1)
      lift += 0.027 * Math.sin(Math.PI * clamp(pivot * 2 - (side === dir ? 0 : 1), 0, 1)) ** 2
    const down = hip + bob - ankle - lift
    const span = Math.hypot(localZ, down)
    const thighAngle =
      -Math.atan2(localZ, down) -
      Math.acos(clamp((span * span + thigh * thigh - shin * shin) / (2 * span * thigh), -1, 1))
    const kneeAngle =
      Math.PI - Math.acos(clamp((thigh * thigh + shin * shin - span * span) / (2 * shin * thigh), -1, 1))
    return { thighAngle, kneeAngle, footAngle: -thighAngle - kneeAngle, lift, localZ }
  }
  return {
    x,
    yaw,
    bob,
    swing,
    legs: [pose(-1), pose(1)],
    direction: dir,
    stepIndex: Math.floor(t / half) * 6 + Math.floor(progress + 0.5),
  }
}

export function walkingRig(root: T.Group, mat: T.Material, pants: number, shoe: number) {
  const legs = [-1, 1].map((side) => {
    const upper = new Cloth()
      .form(
        pants,
        [
          [-0.421, 0.144, 0.135],
          [-0.38, 0.157, 0.185],
          [-0.25, 0.17, 0.188],
          [-0.06, 0.184, 0.212],
          [0.058, 0.181, 0.179],
        ],
        0,
        0.0025,
      )
      .join(root, mat, [side * 0.097, hip, 0])
    const lower = new Cloth()
      .form(
        pants,
        [
          [-0.365, 0.143, 0.145],
          [-0.325, 0.158, 0.16],
          [-0.289, 0.147, 0.149],
          [-0.174, 0.152, 0.167, -0.008],
          [-0.04, 0.158, 0.167],
          [0.018, 0.154, 0.17],
          [0.047, 0.105, 0.125],
        ],
        0,
        0.0026,
      )
      .join(upper, mat, [0, -thigh, 0])
    const sole = new Cloth()
    sole
      .orb(shoe, [0, -0.006, 0.036], [0.133, 0.132, 0.267])
      .orb(0x12161b, [0, -0.054, 0.04], [0.139, 0.056, 0.286])
    for (let j = 0; j < 4; j++)
      sole.box(0x565756, [0, 0.048 - j * 0.004, 0.036 + j * 0.015], [0.068, 0.006, 0.007])
    const foot = sole.join(lower, mat, [0, -shin, 0])
    upper.name = side < 0 ? 'Đùi phải' : 'Đùi trái'
    lower.name = 'Đầu gối'
    foot.name = side < 0 ? 'Giày phải' : 'Giày trái'
    foot.rotation.y = 0.075 * side
    return { upper, lower, foot }
  })
  // A soft contact shadow travels with the actor, independent of the main light bake.
  const data = new Uint8Array(32 * 32 * 4)
  for (let i = 0; i < 32 * 32; i++) {
    const r = Math.hypot((i % 32) - 15.5, Math.floor(i / 32) - 15.5) / 16
    data[i * 4 + 3] = Math.round(157 * Math.max(0, 1 - r * r) ** 3)
  }
  const map = new T.DataTexture(data, 32, 32)
  map.needsUpdate = true
  map.magFilter = T.LinearFilter
  const shadow = new T.Mesh(
    new T.PlaneGeometry(1.01, 1.26),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  )
  shadow.rotation.x = -Math.PI / 2
  root.add(shadow)
  const plant = patrolSample(0)
  return (step: ReturnType<typeof patrolSample> = plant) => {
    shadow.position.y = 0.009 - step.bob
    legs.forEach(({ upper, lower, foot }, i) => {
      const pose = step.legs[i]
      upper.rotation.x = pose.thighAngle
      lower.rotation.x = pose.kneeAngle
      foot.rotation.x = pose.footAngle
    })
  }
}
