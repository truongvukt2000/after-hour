import * as T from 'three'
import { type Studio, type Model } from './studio'
import { X, Z } from './plan'
import type { Events } from './events'
import { ink, screen } from './textures'
const pi = Math.PI
const dark = 0x1b2329,
  rubber = 0x15191b

function printer(s: Studio, e: Events) {
  const px = X(316.45),
    pz = Z(198.5),
    rot = -pi / 2
  const a = s.at(px, 0, pz, rot)
  a.box(0, 0.43, 0, 0.827, 0.774, 0.49, 0xa0a6a7)
    .box(0, 0.09, 0, 0.8, 0.109, 0.487, 0x31383e)
    .box(0, 0.803, 0, 0.81, 0.038, 0.54, dark)
    .box(0, 0.93, -0.163, 0.84, 0.26, 0.236, dark)
    .box(0, 1.082, 0, 0.91, 0.132, 0.55, 0xadb7b9)
    .box(0, 1.159, 0, 0.905, 0.031, 0.553, dark)
    .box(0, 1.197, 0, 0.881, 0.068, 0.517, 0xd5d5cd)
    .box(0.236, 1.245, 0.027, 0.346, 0.087, 0.471, 0xc3c5c2)
    .box(0.243, 1.31, 0.014, 0.316, 0.033, 0.425, dark, 0, 0.09)
    .box(-0.183, 1.232, 0.017, 0.48, 0.032, 0.374, 0x51595b)
    .box(-0.239, 1.05, 0.306, 0.325, 0.147, 0.096, dark, 0, -0.251)
    .box(-0.234, 1.052, 0.358, 0.231, 0.109, 0.014, 0x28313b, 0, -0.251)
    .bulb(-0.079, 1.077, 0.349, 0.013, 0.013, 0.018, 0x48bb86)
  for (const i of [0, 1, 2]) {
    a.box(0, 0.244 + i * 0.228, 0.255, 0.804, 0.22, 0.029, 0xbec4c4).box(
      0,
      0.319 + i * 0.228,
      0.27,
      0.237,
      0.032,
      0.013,
      0x22272b,
    )
  }
  for (const i of [-1, 1]) a.box(i * 0.388, 0.957, -0.014, 0.062, 0.268, 0.46, 0xadb2b0)
  a.card(
    0,
    1.753,
    -0.207,
    0.69,
    0.242,
    s.label(
      'copy',
      512,
      184,
      (c, w, h) => {
        c.fillStyle = '#233137'
        c.fillRect(0, 0, w, h)
        ink(c, 'KHU IN ẤN', w / 2, h / 2, 64, '#d0dbde')
      },
      0.4,
    ),
  )
  s.bake.shadow(px, pz, 0.53, 0.87, 0.42, 0.86)
  const sheet = s.actor(px, 0, pz, rot),
    tray = s.actor(px, 0, pz, rot)
  sheet.box(0, 0.895, 0.299, 0.23, 0.008, 0.38, 0xffffff, 0, 0.303)
  tray
    .bulb(0, 1.278, -0.13, 0.718, 0.017, 0.013, 0x7cffff)
    .bulb(-0.23, 1.054, 0.366, 0.212, 0.093, 0.014, 0x45d1ea, 0, -0.251)
  for (let i = 0; i < 7; i++)
    tray.box(
      (s.rnd() - 0.5) * 0.36,
      0.018 + i * 0.003,
      0.59 + i * 0.064,
      0.231,
      0.002,
      0.337,
      0xf7f2e3,
      s.rnd(),
    )
  e.swap(
    [
      'print-job',
      'Khu in ấn',
      'Dễ',
      'Máy in trong sảnh tự quét, nhả giấy liên tục, giấy vương trên sàn.',
      [308, 209, 316, 198, 0.83],
    ],
    [],
    [sheet, tray],
    (t) => {
      sheet.position.x = px - 0.19 - ((t * 0.36) % 0.44)
      sheet.sync()
      e.glow(314, 1.13, 198, [0.033, 0.27 + 0.095 * Math.cos(t * 6), 0.32])
    },
  )
}

function clock(s: Studio, e: Events) {
  // The dial is perpendicular to the long aisle, ahead after turning right.
  const px = X(350) - 0.093,
    pz = Z(64),
    yaw = -pi / 2
  const caseM = s.at(px, 1.805, pz, yaw)
  caseM
    .cyl(0, 0, -0.002, 1.062, 0.132, 1.062, 0x23262a, pi / 2)
    .cyl(0, 0, 0.051, 1, 0.07, 1, 0xc3c7be, pi / 2)
    .card(
      0,
      0,
      0.089,
      1,
      1,
      s.label(
        'dial',
        512,
        512,
        (c, w, h) => {
          c.translate(256, 256)
          c.fillStyle = '#e8e6dd'
          c.beginPath()
          c.arc(0, 0, 256, 0, pi * 2)
          c.fill()
          for (let i = 0; i < 60; i++) {
            const a = (i * pi) / 30
            c.save()
            c.rotate(a)
            c.fillStyle = '#122432'
            c.fillRect(-2, -238, i % 5 ? 3 : 6, i % 5 ? 9 : 22)
            c.restore()
            if (i % 5 === 0)
              ink(c, String(i === 0 ? 12 : i / 5), Math.sin(a) * 189, -Math.cos(a) * 189, 43, '#142329')
          }
          ink(c, 'N O R T H', 0, 92, 16, '#304048')
        },
        0.5,
        true,
      ),
    )
  const hands = [0, 1, 2].map((i) => {
    const a = s.actor(px, 1.805, pz, yaw)
    const size = [0.225, 0.31, 0.409][i]
    a.box(
      0,
      size * 0.425,
      0.106 + i * 0.014,
      i === 2 ? 0.019 : 0.024,
      size * 1.15,
      0.01,
      i === 2 ? 0xff392e : dark,
      0,
      0,
      0,
      i === 2,
    )
    if (i === 2) a.cyl(0, 0, 0.143, 0.048, 0.028, 0.048, 0x9b2421, pi / 2)
    a.obj.rotation.order = 'YXZ'
    return a
  })
  let reversed = false
  function tick(t: number) {
    const mins = reversed ? -t * 0.078 : 0
    const secs = reversed ? -t * 5 - 15 : t
    hands[0].rotation.z = (-(mins / 60) * pi) / 6
    hands[1].rotation.z = (-mins * pi) / 30
    hands[2].rotation.z = (-secs * pi) / 30
    for (const m of hands) m.sync()
  }
  e.add(
    [
      'counterclock',
      'Cột cạnh lối rẽ',
      'Vừa',
      'Kim giây đỏ của đồng hồ ở chỗ rẽ phải chạy ngược rất nhanh.',
      [332, 81, 350, 64, 1.82],
    ],
    () => {
      reversed = true
      tick(0)
    },
    () => {
      reversed = false
      tick(0)
    },
    tick,
  )
  return tick
}
function human(s: Studio, e: Events) {
  const m = s.actor(X(478.9), 0, Z(31))
  const suit = 0x181c22,
    skin = 0xad9282,
    shirt = 0xe1e3dd
  // Seated figure faces +Z, hands on the far edge of the conference table.
  m.ell(0, 0.834, 0, 0.476, 0.727, 0.286, suit)
    .ell(0, 1.03, 0, 0.55, 0.275, 0.277, suit)
    .ell(0, 0.921, 0.118, 0.219, 0.393, 0.069, shirt)
    .cyl(0, 1.147, 0.016, 0.146, 0.174, 0.15, skin)
    .ell(0, 1.347, 0.046, 0.228, 0.317, 0.246, skin, 0, 0.183)
    .ell(0, 1.405, 0.013, 0.257, 0.252, 0.264, 0x161416, 0, 0.248)
    .ell(0, 1.342, 0.147, 0.203, 0.137, 0.062, 0x201d1b, 0, 0.17)
    .ell(0, 1.28, 0.164, 0.035, 0.058, 0.036, skin)
    .box(0, 1.022, 0.163, 0.036, 0.204, 0.02, 0x42262a)
  for (const k of [-1, 1]) {
    m.ell(0.243 * k, 0.926, 0.049, 0.155, 0.429, 0.206, suit, 0, -0.53, -0.09 * k)
      .ell(0.206 * k, 0.802, 0.36, 0.146, 0.139, 0.411, suit, -k * 0.199)
      .ell(0.171 * k, 0.804, 0.539, 0.142, 0.115, 0.082, shirt)
      .ell(0.146 * k, 0.798, 0.655, 0.114, 0.063, 0.195, skin, -k * 0.38)
      .ell(0.139 * k, 0.544, 0.256, 0.208, 0.193, 0.546, suit)
      .ell(0.14 * k, 0.334, 0.426, 0.19, 0.486, 0.17, suit)
      .ell(0.14 * k, 0.088, 0.477, 0.146, 0.139, 0.323, 0x101315)
  }
  e.swap(
    [
      'visitor',
      'Phòng Mộc',
      'Dễ',
      'Một người mặc vest ngồi bất động đối diện kính phòng Mộc.',
      [479, 81, 479, 31, 1.28],
    ],
    [],
    [m],
  )
  const face = s.actor(X(575), 1.622, Z(21) + 0.097)
  face.card(0, 0, 0, 3.59, 1.89, screen(s, 'face'))
  e.swap(
    ['eyes', 'Phòng Vân', 'Dễ', 'Một đôi mắt mở to trên màn hình phòng Vân.', [566, 81, 575, 21, 1.6]],
    [],
    [face],
  )
}

function things(s: Studio, e: Events) {
  // Rotary telephone, including loose coiled lead.
  const phone = s.actor(X(282.7), 0.766, Z(136), pi * 0.36)
  phone
    .box(0, 0.061, 0, 0.325, 0.12, 0.266, 0xb91a14, 0, 0.081)
    .cyl(0, 0.128, 0.034, 0.166, 0.016, 0.166, rubber, 0.081)
    .cyl(0, 0.139, 0.034, 0.086, 0.009, 0.086, 0xe7d6ac, 0.081)
    .ell(0, 0.208, -0.063, 0.414, 0.083, 0.085, 0xcb211a)
  for (const j of [-1, 1]) {
    phone
      .ell(j * 0.165, 0.177, -0.06, 0.117, 0.088, 0.137, 0xa81813)
      .box(0.11 * j, 0.135, -0.06, 0.038, 0.09, 0.065, 0x881f15)
  }
  for (let i = 0; i < 10; i++) {
    const a = i * pi * 0.2
    phone.cyl(0.064 * Math.cos(a), 0.141, 0.034 + 0.064 * Math.sin(a), 0.024, 0.012, 0.024, white, 0.081)
  }
  for (let i = 0; i < 23; i++)
    phone.part(
      'tire',
      -0.19 - i * 0.008,
      0.079 + 0.08 * Math.cos(i * 0.119),
      -0.051 + i * 0.005,
      0.039,
      0.039,
      0.032,
      dark,
      0,
      1.54,
      0,
    )
  e.swap(
    [
      'hotline',
      'Dãy D 08',
      'Vừa',
      'Một điện thoại bàn đỏ kiểu cũ nằm giữa hai máy tính.',
      [296.5, 149, 283, 136, 0.92],
    ],
    [],
    [phone],
  )
  const tower = s.actor(X(310), 0.764, Z(121))
  for (let i = 0; i < 17; i++) {
    const x = (s.rnd() - 0.5) * 0.08,
      a = s.rnd() * 0.42
    tower
      .box(x, i * 0.086 + 0.044, 0, 0.359, 0.083, 0.379, [0x3c6068, 0xaa765b, 0xdcd6bd][i % 3], a)
      .box(x - 0.177 * Math.cos(a), i * 0.086 + 0.044, 0.177 * Math.sin(a), 0.009, 0.048, 0.23, white, a)
  }
  e.swap(
    [
      'archive',
      'Dãy D 09',
      'Dễ',
      'Chồng bìa hồ sơ cao quá đầu người giữa lối bàn.',
      [296.5, 142, 310, 121, 1.57],
    ],
    [],
    [tower],
  )
  const cup = s.actor(X(282.5), 1.406, Z(106.5))
  cup
    .cyl(0, 0, 0, 0.124, 0.157, 0.124, 0xf6e3bf)
    .cyl(0, 0.08, 0, 0.106, 0.006, 0.106, 0x332211)
    .part('tire', 0, 0, 0.078, 0.087, 0.086, 0.072, white, 0, pi / 2, 0)
  for (let i = 0; i < 4; i++) cup.ell(0.019, -0.13 - i * 0.09, 0.016, 0.02, 0.044, 0.02, 0x522718)
  e.swap(
    [
      'coffee',
      'Dãy D 08',
      'Vừa',
      'Cốc cà phê lơ lửng trên mặt bàn, những giọt nước đứng yên.',
      [296.5, 125, 282, 106, 1.46],
    ],
    [],
    [cup],
    (t) => {
      cup.position.y = 1.48 + Math.sin(1.6 * t) * 0.104
      cup.sync()
    },
  )
  const stack = s.actor(X(282.3), 0.766, Z(151), 0.11)
  for (let j = 0; j < 4; j++) {
    stack
      .box(j * 0.05 - 0.09, 0.131, 0, 0.042, 0.26, 0.235, [0x556c78, 0x77685a, 0x98a9a3, 0x616469][j])
      .box(j * 0.05 - 0.09, 0.131, 0.118, 0.024, 0.151, 0.005, 0xdcdccc)
  }
  const lam = s.at(X(310.7), 0.77, Z(137))
  lam
    .cyl(0, 0.015, 0, 0.189, 0.023, 0.189, 0x303435)
    .rod([0, 0, 0], [0, 0.265, -0.116], 0.026, 0x4a5054)
    .rod([0, 0.265, -0.116], [0, 0.58, 0.063], 0.025, 0x414749)
    .part('pot', 0, 0.535, 0.111, 0.168, 0.146, 0.168, 0x22373b, 2.6, 0, 0)
    .bulb(0, 0.483, 0.141, 0.108, 0.021, 0.092, 0xffe2b4, 0, -0.5)
  s.bake.light(X(310.7), Z(137), 1.23, 0.67, [1, 0.76, 0.44])
}
const white = 0xd4dad5
export function props(s: Studio, e: Events) {
  printer(s, e)
  human(s, e)
  things(s, e)
  return clock(s, e)
}
