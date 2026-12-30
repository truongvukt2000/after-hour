import { M, X, Z, seats, desks, rowZ, rear, islands, tables, type Rect } from './plan'
import type { Model, Studio } from './studio'
import { workScreen, activeAt, keyboardPose, laptop, type WorkContent } from './displays'
import { ink, screen } from './textures'
import type { Events } from './events'

const black = 0x161d24,
  metal = 0x64717a,
  chairColor = 0x354351,
  white = 0xd4d2c8
export function taskChair(m: Model, col = chairColor, arms = true, detail = true) {
  // -Z points forwards. Five-star base, split cushion and mesh back.
  m.box(0, 0.459, 0, 0.49, 0.096, 0.475, col).box(0, 0.405, 0.025, 0.38, 0.042, 0.35, black)
  m.box(0, 0.776, 0.236, 0.453, 0.55, 0.065, black, 0, 0.134)
  m.box(0, 0.773, 0.207, 0.417, 0.499, 0.047, col, 0, 0.134)
  m.box(0, 0.837, 0.276, 0.392, 0.346, 0.018, col, 0, 0.134)
  m.box(0, 0.549, 0.249, 0.081, 0.31, 0.044, metal, 0, 0.06)
  if (arms)
    for (const j of [-1, 1]) {
      m.box(j * 0.266, 0.554, 0.063, 0.028, 0.205, 0.062, black).box(
        j * 0.266,
        0.66,
        0.031,
        0.058,
        0.037,
        0.254,
        black,
      )
    }
  m.cyl(0, 0.25, 0, 0.076, 0.33, 0.076, black)
  if (detail) {
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 0.4,
        x = Math.cos(a) * 0.274,
        z = Math.sin(a) * 0.274
      m.box(x / 2, 0.1, z / 2, 0.289, 0.04, 0.033, metal, -a, 0, -0.09).box(
        x,
        0.055,
        z,
        0.06,
        0.079,
        0.055,
        black,
        -a,
      )
    }
  } else {
    for (const a of [0, Math.PI / 2]) m.box(0, 0.06, 0, 0.553, 0.073, 0.034, metal, a)
  }
}
function seatsAndEvents(s: Studio, e: Events) {
  const slidingSeat = 'desk-8-1-0'
  const turnSeat = 'desk-8-1-4'
  let slide!: Model, chair!: Model
  for (const a of seats) {
    const close = a.x >= 260 && a.x < 510 && a.z <= 168 && (a.z < 115 || a.x < 353 || a.z > 153)
    const dyn = a.key === slidingSeat || a.key === turnSeat
    const yaw = a.yaw + (s.rnd() - 0.5) * (['desk-7--1-4', 'desk-11-1-0'].includes(a.key) ? 0 : 0.14)
    const m = dyn ? s.actor(X(a.x), 0, Z(a.z), yaw) : s.at(X(a.x), 0, Z(a.z), yaw)
    if (a.key === slidingSeat) slide = m
    if (a.key === turnSeat) chair = m
    const col =
      a.kind === 'lounge'
        ? a.x < 558
          ? 0x608647
          : 0x3d658e
        : a.kind === 'conference'
          ? 0x415362
          : a.kind === 'team'
            ? 0x857a6f
            : chairColor
    taskChair(m, a.key === turnSeat ? 0x91b3ab : col, a.kind !== 'team', close)
    if (a.key !== slidingSeat) s.bake.shadow(X(a.x), Z(a.z), 0.34, 0.36, 0.41, 0.74)
  }
  e.transform(
    [
      'backwards',
      'Đầu dãy D 09',
      'Khó',
      'Ghế xanh nhạt ở đầu dãy D 09 quay lưng về phía bàn.',
      [309, 175.5, 320.5, 159, 0.78],
    ],
    [chair],
    () => {
      chair.rotation.y += Math.PI
    },
  )
  const sx = slide.position.x,
    sz = slide.position.z,
    sy = slide.rotation.y
  const body = e.physics.chairs.get(slidingSeat)!
  const restore = () => {
    body.l = sx - 0.32
    body.r = sx + 0.32
    body.t = sz - 0.32
    body.b = sz + 0.32
  }
  e.track(slide)
  e.add(
    [
      'restless',
      'Cuối lối giữa',
      'Dễ',
      'Một ghế bên phải tự trượt ra sát hành lang rồi lùi vào.',
      [296.5, 81, 320.5, 94, 0.69],
    ],
    () => {},
    () => {
      restore()
      slide.position.z = sz
      slide.rotation.y = sy
      slide.sync()
    },
    (t) => {
      const k = 0.5 + 0.5 * Math.cos(t * 1.66)
      slide.position.z = sz - 1.34 * k
      slide.rotation.y = sy + 1.7 * k
      slide.sync()
      body.t = slide.position.z - 0.32
      body.b = slide.position.z + 0.32
    },
  )
}

function top(s: Studio, r: Rect, wood = false, meeting = false) {
  const [x, z, a, b] = r,
    w = (a - x) * M,
    d = (b - z) * M,
    xc = X((a + x) / 2),
    zc = Z((b + z) / 2)
  const at = s.at(xc, 0, zc)
  at.box(0, 0.732, 0, w, 0.058, d, wood ? 0xc6ab87 : 0xc6c6bb).box(
    0,
    0.693,
    0,
    w - 0.04,
    0.021,
    d - 0.04,
    wood ? 0x85664a : 0x6d797b,
  )
  const length = d > w ? d : w
  for (let i = 0, n = Math.max(1, Math.ceil(length / 2.6)); i <= n; i++) {
    const p = (i / n - 0.5) * (length - 0.29)
    if (meeting) {
      if (i === 0 || i === n)
        at.box(
          w > d ? p : 0,
          0.35,
          d >= w ? p : 0,
          w > d ? 0.175 : w * 0.52,
          0.695,
          d >= w ? 0.175 : d * 0.53,
          0x4e514e,
        )
    } else {
      for (const j of [-1, 1]) at.box(j * (w / 2 - 0.088), 0.347, p, 0.06, 0.7, 0.082, 0x99a5a6)
      at.box(0, 0.612, p, w - 0.13, 0.14, 0.063, metal)
    }
  }
  if (meeting) at.box(0, 0.762, 0, w > d ? w * 0.61 : 0.155, 0.019, w > d ? 0.155 : d * 0.61, metal)
  s.shade(r, 0.46, 0.54)
  return at
}
export function monitor(
  s: Studio,
  m: Model,
  mode: 'off' | 'desktop' | 'alert' | 'face' | 'count' | WorkContent,
  detail = true,
  low = false,
) {
  if (low) {
    // Lower the stand on desks in use so that the upper bezel stays below eye level.
    m.obj.scale.set(0.888, 0.821, 0.888)
    m.position.y = 0.761 * (1 - 0.821)
  }
  m.box(0, 0.772, 0, 0.246, 0.024, 0.176, black)
    .box(0, 0.933, -0.036, 0.053, 0.326, 0.05, 0x303942)
    .box(0, 1.135, 0, 0.623, 0.372, 0.041, 0x141a20)
    .card(
      0,
      1.14,
      0.021,
      0.596,
      0.337,
      mode === 'editor' || mode === 'metrics' || mode === 'sheets' || mode === 'layout'
        ? workScreen(s, mode)
        : screen(s, mode),
    )
  if (detail) {
    m.box(0, 1.13, -0.033, 0.333, 0.206, 0.048, 0x252e33)
    m.box(0, 1.125, -0.063, 0.098, 0.136, 0.021, 0x41484e)
    for (let i = 0; i < 5; i++) m.box(0, 1.204 - i * 0.012, -0.058, 0.286, 0.005, 0.006, 0x111619)
    m.bulb(0.276, 0.963, 0.023, 0.009, 0.006, 0.002, mode === 'off' ? 0xe79642 : 0xb4ffcd)
    m.rod([-0.08, 0.996, -0.037], [-0.12, 0.771, -0.11], 0.009, 0x111718)
  }
}
function deskStuff(s: Studio, m: Model, detail: boolean) {
  m.box(-0.045, 0.776, 0.33, 0.397, 0.027, 0.144, 0x242c33)
  m.box(0.242, 0.781, 0.34, 0.077, 0.043, 0.116, black)
  if (detail) {
    for (let j = 0; j < 5; j++) m.box(-0.046, 0.792, 0.281 + j * 0.024, 0.376, 0.01, 0.017, 0x4c5559)
    m.box(0.24, 0.764, 0.331, 0.239, 0.006, 0.23, 0x697376)
    if (s.rnd() < 0.44) {
      m.cyl(-0.416, 0.824, 0.244, 0.092, 0.126, 0.092, s.rnd() > 0.27 ? white : 0x3f5e67)
      m.cyl(-0.416, 0.887, 0.244, 0.078, 0.002, 0.078, 0x30251f)
      m.part('tire', -0.472, 0.818, 0.244, 0.062, 0.069, 0.049, white)
    }
    if (s.rnd() < 0.58)
      m.box(0.53, 0.778, 0.261, 0.212, 0.032, 0.28, s.rnd() > 0.5 ? 0x467373 : 0xa78b61, 0.12)
  }
}
function bankMarker(s: Studio, i: number, txt: string, at: Model) {
  at.box(0, 0.6, 0, 0.57, 0.22, 0.032, 0x293438).card(
    0,
    0.6,
    0.017,
    0.546,
    0.197,
    s.label(
      'bank' + txt,
      448,
      160,
      (c, w, h) => {
        c.fillStyle = '#1b3036'
        c.fillRect(0, 0, w, h)
        ink(c, txt, 225, 85, 99, '#c6e1dc')
      },
      0.5,
    ),
  )
}
export function furniture(s: Studio, e: Events) {
  seatsAndEvents(s, e)
  for (const [i, d] of desks.entries()) {
    const x = X(d.x),
      half = d.sides.length === 1 ? 0.418 : 0.836,
      w = half * 2
    top(s, [d.x - half / M, 91, d.x + half / M, 167])
    const at = s.at(x, 0, Z(129))
    if (d.sides.length > 1) s.bake.desk(x, Z(129), 0.043, 8.32, 0.6, 0.31)
    for (let k = 1; k < 5; k++) at.box(0, 0.761, (k - 2.5) * 1.65, w, 0.003, 0.009, 0x697278)
    if (d.sides.length === 2) at.box(0, 0.953, 0, 0.035, 0.389, 8.302, 0x607783)
    at.box(0, 0.44, 4.103, w - 0.094, 0.52, 0.079, 0x63757c).box(
      0,
      0.44,
      -4.103,
      w - 0.094,
      0.52,
      0.079,
      0x63757c,
    )
    const id = 'D ' + String(i + 1).padStart(2, '0')
    const marker = s.actor(x, 0, Z(166.75))
    bankMarker(s, i, id, marker)
    if (i === 8) {
      const alt = s.actor(x, 0, Z(166.75))
      bankMarker(s, i, 'D 99', alt)
      e.swap(
        [
          'wrong-desk',
          'Đầu dãy bên phải',
          'Khó',
          'Mã bàn D 09 trên mặt trước đổi thành D 99.',
          [304, 175.5, 310.5, 166.75, 0.62],
        ],
        [marker],
        [alt],
      )
    }
    for (const side of d.sides)
      for (const [j, z] of rowZ.entries()) {
        const detailed = (i > 5 && i < 11) || j === 0 || j === 4
        const yaw = i === 8 && j === 4 ? 0.115 : (side * Math.PI) / 2 + (s.rnd() - 0.5) * 0.11
        const baseX = i === 8 && j === 4 ? x : x + side * (d.sides.length === 1 ? -0.164 : 0.237)
        const work = activeAt(i, j, side)
        const station =
          i === 7 && j === 4 ? keyboardPose(0) : i === 11 && j === 0 && side === 1 ? keyboardPose(1) : null
        const m = station
          ? s.at(station.monitorX, 0, station.monitorZ, station.yaw - Math.PI)
          : s.at(baseX, 0, Z(z), yaw)
        const keys = station ? s.at(station.keyX, 0, station.keyZ, station.yaw - Math.PI) : m
        if (station) m.obj.rotation.y = station.monitorYaw
        if (work)
          s.bake.light(
            m.position.x,
            m.position.z,
            1.68,
            0.395,
            work === 'sheets' ? [0.41, 0.69, 0.66] : [0.3, 0.64, 1],
          )
        if (station) s.bake.desk(station.monitorX, station.monitorZ, 0.148, 0.215, 0.87, 0.22)
        const front = i === 8 && j === 4
        if (!station) s.bake.desk(baseX, Z(z), front ? 0.197 : 0.132, front ? 0.13 : 0.2, 0.81, 0.23)
        if (!station)
          s.bake.desk(
            baseX + Math.sin(yaw) * 0.33,
            Z(z) + Math.cos(yaw) * 0.33,
            front ? 0.37 : 0.116,
            front ? 0.116 : 0.37,
            0.48,
            0.085,
          )
        if (!station) s.bake.desk(baseX, Z(z), front ? 0.51 : 0.08, front ? 0.08 : 0.51, 0.25, 0.34)
        const special = (i === 8 && j === 4) || (i === 9 && j === 0 && side === -1)
        const dest = special ? s.actor(baseX, 0, Z(z), yaw) : m
        monitor(
          s,
          dest,
          work ??
            (i === 9 && special ? 'desktop' : detailed && s.rnd() < 0.042 && !special ? 'desktop' : 'off'),
          detailed,
          !!station,
        )
        deskStuff(s, keys, detailed && !station && !(i === 8 && j === 4))
        if (station) {
          for (let a = 0; a < 5; a++)
            for (let b = 0; b < 15; b++)
              keys.box(
                -0.213 + b * 0.024,
                0.792,
                0.278 + a * 0.026,
                0.021,
                0.009,
                0.021,
                (a + b) % 6 ? 0x36434b : 0x52626b,
              )
          keys.box(0.242, 0.764, 0.335, 0.221, 0.004, 0.222, 0x43565c)
          const cup = s.actor(station.keyX, 0, Z(z) + (i === 7 ? 0.453 : 0.78))
          cup
            .cyl(0, 0.836, 0, 0.105, 0.149, 0.105, 0xd6cdb5)
            .cyl(0, 0.912, 0, 0.096, 0.007, 0.096, 0x45322a)
            .part('tire', -0.065, 0.848, 0.007, 0.07, 0.069, 0.037, 0xe8dfc9)
          s.bake.desk(cup.position.x, cup.position.z, 0.095, 0.092, 0.69, 0.114)
          s.bake.desk(keys.position.x + (i === 7 ? -0.314 : 0.311), Z(z), 0.15, 0.41, 0.48, 0.08)
          const shade = i === 7 ? 0x24797b : 0x936637
          const book = s.actor(X(i === 7 ? 284.5 : 410.19), 0, Z(z) + (i === 7 ? 0.4 : 0.71), 0.172)
          book
            .box(0, 0.784, 0, 0.169, 0.044, 0.243, shade)
            .box(0, 0.785, 0.006, 0.154, 0.028, 0.24, 0xefe5cf)
            .box(0.017, 0.811, 0, 0.009, 0.009, 0.135, 0x242628, 0.28)
          if (i === 7) {
            const cupSpot = cup.position.clone()
            e.transform(
              [
                'desk-swap',
                'Đầu dãy D 08',
                'Rất khó',
                'Cốc cà phê và cuốn sổ xanh của lập trình viên đổi vị trí cho nhau.',
                [291, 174, 283, 163, 0.83],
              ],
              [cup, book],
              () => {
                cup.position.copy(book.position)
                book.position.copy(cupSpot)
              },
            )
          }
        }
        if (special) {
          const alt = s.actor(baseX, 0, Z(z), yaw)
          monitor(s, alt, i === 8 ? 'desktop' : 'alert', true)
          const y = i === 8 ? 159 : 99
          if (i === 8)
            e.swap(
              [
                'overtime',
                'Đầu dãy bên phải',
                'Vừa',
                'Máy ở đầu dãy D 09 tự sáng, hiện màn hình khóa.',
                [308, 175.5, 310.5, 159, 1.1],
              ],
              [dest],
              [alt],
              () => e.glow(314, 1.11, y, [0.06, 0.36, 0.47]),
            )
          else
            e.swap(
              [
                'warning',
                'Hành lang trên',
                'Dễ',
                'Màn hình khóa bên cạnh lối giữa đổi sang thông báo đỏ QUAY LẠI.',
                [319, 81, 336, 99, 1.1],
              ],
              [dest],
              [alt],
              () => e.glow(336, 1.14, 99, [0.69, 0.025, 0.01]),
            )
        }
        if ((j + i) % 2 === 0 && !station && !(i === 8 && j === 4))
          m.box(-0.512, 0.357, 0.226, 0.318, 0.652, 0.482, 0x899799)
      }
  }
  // A pair of shared work displays face the aisle on swivel arms.
  const panels: Model[] = [],
    switched: Model[] = []
  for (const [idx, x, z, yaw] of [
    [0, 310.2, 145, -0.91],
    [1, 282.9, 129, 0.89],
  ]) {
    const a = s.at(X(x), 0, Z(z), yaw)
    const plate = idx ? 'layout' : 'editor'
    a.box(0, 1.526, 0, 0.587, 0.347, 0.042, 0x0b1119)
      .box(0, 1.448, -0.037, 0.104, 0.09, 0.059, 0x222b31)
      .rod([0.112, 0.767, 0.011], [0.112, 1.376, 0.011], 0.037, 0x323d45)
      .rod([0.112, 1.376, 0.011], [0, 1.448, -0.045], 0.034, 0x384550)
    const panel = (content: WorkContent | 'board') =>
      s.actor(X(x), 0, Z(z), yaw).card(0, 1.53, 0.022, 0.561, 0.316, workScreen(s, content))
    const normal = panel(plate)
    panels.push(normal)
    switched.push(panel(idx ? 'editor' : 'layout'))
    if (idx === 0) {
      e.swap(
        [
          'wrong-file',
          'Màn hình trên tay đỡ ở D 09',
          'Rất khó',
          'Tệp đang mở đổi từ office.ts sang board.ts ở cả tab và danh sách bên trái. Mã vẫn có 17 dòng, từ 14 đến 30.',
          [304, 148.8, 310.2, 145, 1.53],
        ],
        [normal],
        [panel('board')],
      )
    }
    s.bake.light(X(x), Z(z), 1.53, 0.351, [0.21, 0.523, 0.82])
  }
  e.swap(
    [
      'screens-crossed',
      'Lối giữa D 08 và D 09',
      'Khó',
      'Hai màn hình trên tay đỡ đổi nội dung. Bản vẽ sang D 09, mã nguồn sang D 08.',
      [296.5, 157, 310.2, 145, 1.53],
    ],
    panels,
    switched,
  )
  laptop(s, 310.2, 151.9, -0.79, 'metrics')
  laptop(s, 282.5, 113, 0.86, 'editor')
  laptop(s, 276.3, 63.1, -0.23, 'layout')
  laptop(s, 404.14, 63, 1.31, 'metrics')
  laptop(s, 328.14, 63, 1.35, 'sheets')
  for (const x of rear) {
    top(s, [x - 8, 191, x + 8, 223])
    for (const side of [-1, 1])
      for (const z of [199, 215])
        monitor(s, s.at(X(x) + side * 0.205, 0, Z(z), (side * Math.PI) / 2), 'off', false)
  }
  for (const x of islands) {
    const m = top(s, [x - 8, 23, x + 8, 68], true, true)
    m.box(-0.382, 0.781, 0.54, 0.222, 0.04, 0.287, 0x798f90, -0.23).box(
      0.393,
      0.779,
      -0.77,
      0.244,
      0.038,
      0.26,
      0x897464,
      -0.33,
    )
    for (const o of [-1, 1]) {
      m.box(o * 0.364, 0.782, -o * 1.011, 0.354, 0.037, 0.238, 0x394048)
      m.cyl(o * 0.493, 0.856, o * 0.99, 0.077, 0.19, 0.077, 0xbae4e7)
    }
  }
  for (const [i, r] of tables.entries()) {
    const m = top(s, r, true, true)
    if (i === 0 || i === 1) {
      m.cyl(0, 0.814, 0, 0.215, 0.096, 0.215, black)
      for (const k of [-1, 1]) {
        m.box(k * 1.38, 0.782, -0.543, 0.286, 0.039, 0.237, 0x555b62)
        m.cyl(k * 1.82, 0.86, 0.455, 0.075, 0.2, 0.075, 0xadcaca)
      }
    }
  }
}
