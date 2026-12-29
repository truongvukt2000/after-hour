import { FLOOR_NUMBER, X, Z, H } from './plan'
import { type Studio, type Model } from './studio'
import type { Events } from './events'
import { randomStream } from '../game/engine'
import { ink, poster, tall } from './textures'
const pi = Math.PI

function palm(m: Model, seed: number, red = false, scale = 1) {
  const rnd = randomStream(seed)
  m.part('pot', 0, 0.29, 0, 0.545, 0.562, 0.545, 0x909b99)
    .cyl(0, 0.56, 0, 0.56, 0.05, 0.56, 0xcbd0c6)
    .cyl(0, 0.588, 0, 0.498, 0.014, 0.498, 0x423733)
  const tones = red ? [0xeb352a, 0xa40d08, 0xe21d11, 0xfa5941] : [0x59874e, 0x468562, 0x357953, 0x78a05d]
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4,
      r = 0.086 + rnd() * 0.134
    const x = Math.cos(a) * r,
      z = Math.sin(a) * r
    const h = 0.6 + (0.42 + 1.05 * rnd()) * scale
    m.rod([x * 0.3, 0.58, z * 0.3], [x, h, z], 0.024, red ? 0x992a15 : 0x526039)
    for (let j = 0; j < 8; j++) {
      const dir = a + j * 2.37,
        length = (0.31 + rnd() * 0.264) * scale
      const y = h - (j / 9) * 0.267,
        slope = 0.57 - (j / 7) * 1.04
      const u = Math.cos(dir),
        v = Math.sin(dir),
        c = tones[Math.floor(rnd() * 4)]
      const cx = x + u * length * 0.417,
        cz = z + v * length * 0.417
      m.part('leaf', cx, y + slope * length * 0.375, cz, length, 0.032, 0.128, c, 0, -dir, slope)
      const bx = x + u * length * 0.968,
        bz = z + v * length * 0.968
      m.part(
        'leaf',
        bx,
        y + (slope * 0.82 - 0.11) * length,
        bz,
        length * 0.458,
        0.022,
        0.106,
        c,
        0,
        -dir,
        slope - 0.56,
      )
    }
  }
}
function decorations(s: Studio, e: Events) {
  const dir = s.at(X(522) - 0.043, 0, Z(112), -pi / 2)
  dir.box(0, 1.65, 0, 2.38, 1.25, 0.05, 0x162728).card(
    0,
    1.65,
    0.026,
    2.36,
    1.24,
    s.label(
      'zoneGreen',
      768,
      404,
      (c, w, h) => {
        c.fillStyle = '#1f4646'
        c.fillRect(0, 0, w, h)
        tall(c, FLOOR_NUMBER, 42, 181, 224, '#cbf7e8', 'left')
        ink(c, 'GÓC XANH', 314, 135, 59, '#d6ebe3', 'left')
        ink(c, 'T H Ư    G I Ã N', 317, 227, 35, '#c7d7c6', 'left')
        c.fillStyle = '#82d3a9'
        c.fillRect(44, 344, 677, 6)
      },
      0.38,
    ),
  )
  for (const x of [541, 564, 584]) {
    // Planter bed and pendants behind the south glass.
    const rod = s.at(X(x), 0, Z(119))
    rod
      .cyl(0, 2.731, 0, 0.017, 0.673, 0.017, 0x343333)
      .part('pot', 0, 2.323, 0, 0.425, 0.29, 0.425, 0x465953, pi, 0, 0)
      .bulb(0, 2.178, 0, 0.32, 0.018, 0.315, 0xffdca8)
    s.bake.light(X(x), Z(119), 3.5, 0.38, [1, 0.75, 0.44])
  }
  const pot = s.actor(X(515.1), 0, Z(98.5)),
    red = s.actor(X(515.1), 0, Z(98.5))
  palm(pot, 512)
  palm(red, 512, true)
  e.swap(
    [
      'scarlet',
      'Góc xanh',
      'Dễ',
      'Cây lớn trước vách kính chuyển thành màu đỏ thẫm.',
      [490, 81, 515, 99, 1.29],
    ],
    [pot],
    [red],
    () => e.glow(515, 1.52, 98.5, [0.31, 0.013, 0.006]),
  )
  const windowPot = s.actor(X(546.3), 0.014, Z(94.7))
  palm(windowPot, 487, false, 0.82)
  e.track(windowPot)
  e.add(
    ['roots', 'Góc xanh', 'Vừa', 'Chậu cây sát mặt kính mọc ngược từ trần.', [533, 81, 546, 95, 1.7]],
    () => {
      windowPot.rotation.z = pi
      windowPot.position.y = H
      windowPot.sync()
    },
    () => {
      windowPot.rotation.z = 0
      windowPot.position.y = 0.014
      windowPot.sync()
    },
  )
  for (const [i, [x, z]] of [
    [516.7, 104],
    [535, 94],
    [554, 130],
    [453, 28],
    [508, 29],
    [602, 26],
    [652, 108],
    [328, 263],
    [425, 60],
    [184, 39],
  ].entries()) {
    const pot = s.at(X(x), 0, Z(z))
    palm(pot, 35 + i, false, i === 1 ? 0.66 : i === 7 ? 0.93 : 0.81)
    s.bake.shadow(X(x), Z(z), 0.396, 0.396, 0.6, 0.87)
    e.physics.dynamic(x, z, 0.238, 0.238)
  }
  s.bake.light(X(516), Z(98), 3.8, 0.77, [0.57, 0.98, 0.71])
  s.bake.shadow(X(515), Z(98.5), 0.5, 0.5, 0.55, 0.79)
  const rack = s.at(X(511), 0, Z(71))
  // Recessed service cabinets along the meeting-room wall.
  for (let i = 0; i < 4; i++) {
    rack
      .box((i - 1.5) * 0.328, 0.49, 0, 0.32, 0.94, 0.345, 0x7d858b)
      .box((i - 1.5) * 0.328, 0.826, 0.178, 0.103, 0.025, 0.024, 0x30343a)
  }
  const n = s.actor(X(590), 0, Z(89) - 0.057, pi)
  const til = s.actor(X(590), 0, Z(89) - 0.057, pi)
  const panel = s.label(
    'suite',
    416,
    624,
    (c, w, h) => {
      c.fillStyle = '#194444'
      c.fillRect(0, 0, w, h)
      tall(c, FLOOR_NUMBER, w / 2, 260, 339, '#c9eae9')
      ink(c, 'KHU   /   ĐÔNG', w / 2, 534, 38, '#a5e0d7')
    },
    0.54,
  )
  for (const a of [n, til]) a.box(-0.804, 1.54, 0, 1.65, 3.04, 0.11, 0x969f9c)
  n.card(-0.804, 1.6, 0.062, 1.14, 1.71, panel)
  til.part('card', -0.804, 1.6, 0.062, 1.14, 1.71, 1, 0xffffff, 0, 0, pi, false, panel)
  e.swap(
    [
      'inverted',
      'Khu phía đông',
      'Vừa',
      `Biển tầng ${FLOOR_NUMBER} ở khu phía đông bị treo ngược.`,
      [576, 81, 598, 89, 1.6],
    ],
    [n],
    [til],
  )
  for (const x of [616, 642, 675]) s.base.card(X(x), 1.58, Z(116) - 0.046, 1.08, 1.52, poster(s, 3), pi)
}
function trails(s: Studio, e: Events) {
  const shoe = s.label(
    'sole',
    148,
    320,
    (c, w, h) => {
      c.fillStyle = '#482522'
      c.beginPath()
      c.ellipse(78, 98, 60, 95, 0.03, 0, 7)
      c.fill()
      c.beginPath()
      c.ellipse(75, 261, 48, 49, 0, 0, 7)
      c.fill()
      c.globalCompositeOperation = 'destination-out'
      for (let i = 0; i < 12; i++) c.fillRect(0, i * 26, w, 5)
      c.fillRect(50, 0, 6, h)
      c.fillRect(95, 0, 6, h)
      const r = randomStream(222)
      for (let i = 0; i < 500; i++) c.fillRect(w * r(), h * r(), r() * 7, r() * 5)
    },
    0.22,
    true,
  )
  const steps = s.actor(X(370), 0.015, Z(81))
  for (let i = 0; i < 9; i++)
    steps.card(
      i * 0.532,
      0,
      i % 2 ? 0.115 : -0.116,
      0.184,
      0.339,
      shoe,
      -pi / 2 + (i % 2 ? 0.117 : -0.152),
      -pi / 2,
    )
  e.swap(
    [
      'footprints',
      'Hành lang trên',
      'Vừa',
      'Dấu giày sẫm màu kéo dài từ cột đến phòng họp.',
      [354, 81, 383, 81, 0],
    ],
    [],
    [steps],
  )
  const cctv = s.at(X(677) - 0.188, 0, Z(73) + 0.125, -pi * 0.37)
  cctv
    .cyl(0, 2.687, 0, 0.186, 0.124, 0.186, 0xcacec7)
    .box(0, 2.543, 0.068, 0.185, 0.134, 0.352, 0xb8cabf, 0, 0.297)
    .cyl(0, 2.475, 0.248, 0.115, 0.08, 0.115, 0x192932, 1.855)
    .bulb(0.068, 2.442, 0.24, 0.023, 0.019, 0.018, 0xe34b36)
  const x = X(640),
    z = Z(81)
  const many = s.actor(x, 0, z)
  for (let i = 0; i < 6; i++) {
    many
      .box(i * 0.617, 2.85, 0, 0.034, 0.39, 0.034, 0x687577)
      .box(i * 0.617, 2.598, 0, 0.374, 0.153, 0.208, 0xabb8b4, 0, 0, 0.26)
      .cyl(i * 0.617 - 0.187, 2.538, 0, 0.131, 0.107, 0.131, 0x20272e, 0, 1.83)
      .bulb(i * 0.617 - 0.228, 2.519, 0.043, 0.017, 0.028, 0.038, 0xee473a)
  }
  e.swap(
    [
      'witness',
      'Gần cổng B',
      'Dễ',
      'Sáu camera an ninh chĩa vào lối đi trước cổng B.',
      [610, 81, 648, 81, 2.57],
    ],
    [],
    [many],
  )
  const emergency = s.actor(X(680), 0, Z(81))
  for (let i = 0; i < 3; i++) {
    emergency
      .box(0, 2.96, -0.44 + i * 0.44, 0.32, 0.076, 0.32, 0x4d4441)
      .bulb(0, 2.867, -0.44 + i * 0.44, 0.204, 0.148, 0.194, 0xff3631)
  }
  e.swap(
    ['lockdown', 'Cổng B', 'Dễ', 'Cụm đèn báo đỏ xuất hiện ngay trước lối B.', [651, 81, 680, 81, 2]],
    [],
    [emergency],
    (t) => {
      e.glow(680, 2.32, 81, [0.82 + 0.18 * Math.cos(t * 2), 0.008, 0.005])
    },
  )
}
export function garden(s: Studio, e: Events) {
  decorations(s, e)
  trails(s, e)
}
