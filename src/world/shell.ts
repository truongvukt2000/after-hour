import * as T from 'three'
import { type Studio, type Model } from './studio'
import { FLOOR_NUMBER, M, X, Z, H, cores, shell, lines, glass, gateA, gateB, type Rect } from './plan'
import { skyline } from './skyline'
import { arrow, buildingSign, ink, mats, officePrint, poster, roomSign, tall } from './textures'
import type { Events } from './events'

const steel = 0x465461,
  inkBlack = 0x18212a,
  wall = 0xa5afad
export function architecture(s: Studio, e: Events) {
  const m = mats(s)
  shell.forEach((r) => {
    s.ground(r, m.stone)
    s.ground(r, m.ceiling, 0, true)
  })
  for (const rect of [
    [29, 89, 286.7, 167.5],
    [306.3, 89, 504, 167.5],
    [73, 20, 433, 72],
    [116, 185, 270, 223],
    [426, 184, 521, 223],
  ] as Rect[])
    s.ground(rect, m.carpet, 0.009)
  for (const rect of [
    [434, 19, 677, 73],
    [522, 89, 697, 140],
  ] as Rect[])
    s.ground(rect, m.timber, 0.009)
  for (const r of cores) {
    s.block(r, H / 2, H, wall)
    s.block(r, 0.075, 0.15, steel, 0.03)
    s.block(r, H - 0.06, 0.12, steel, 0.025)
    s.shade(r, 0.74, 0.84)
  }
  const edge = (x: number, z: number, r: number, b: number, c = wall) => {
    const rect: Rect = [x, z, r, b]
    s.block(rect, H / 2, H, c)
    s.block(rect, 0.075, 0.15, inkBlack, 0.109)
    s.block(rect, H - 0.1, 0.2, steel, 0.101)
    s.shade(rect, 0.45, 0.72)
  }
  edge(26, 19, 26, 223)
  edge(26, 223, 297, 223)
  edge(297, 223, 297, 285)
  edge(426, 223, 426, 285)
  edge(426, 223, 521, 223)
  edge(521, 140, 521, 223)
  edge(521, 140, 697, 140)
  edge(697, 19, 697, 73)
  edge(697, 89, 697, 140)
  edge(297, 276, 426, 276)
  edge(694.95, 73, 694.95, 89)
  for (const r of lines) edge(...r, 0x8b999d)
  skyline(s)
  // A continuous glazed exterior with an original skyline and half-raised blinds.
  for (let x = 26, i = 0; x < 697; x += 67, i++) {
    const w = Math.min(697 - x, 67) * M,
      at = s.at(X(x) + w / 2, 0, Z(19))
    at.box(0, 0.21, 0, w, 0.42, 0.19, wall)
      .box(0, 0.43, 0.04, w, 0.04, 0.28, steel)
      .box(0, 2.93, 0.04, w, 0.24, 0.25, steel)
    for (let j = 0; j < 4; j++) {
      const xx = ((j - 2) * w) / 4
      at.box(xx, 1.67, 0.071, 0.064, 2.6, 0.085, inkBlack)
      for (let k = 0; k < ((i + j) % 3) + 2; k++)
        at.box(xx + w / 8, 2.79 - k * 0.062, 0.147, w / 4 - 0.01, 0.052, 0.066, 0x778491, 0, -0.54)
    }
    s.bake.light(X(x) + w / 2, Z(19), 5, 0.47, [0.32, 0.56, 1], 0.7)
  }
  // Tall lift lobby wall panels, stone reveals and guides.
  for (const x of [297, 319]) {
    const left = x === 297,
      xi = X(x) + (left ? 0.045 : -0.025)
    const a = left ? 223 : 181,
      b = left ? 276 : 257
    for (let z = a; z < b; z += 10) {
      s.base.box(xi, 1.53, Z(z), 0.018, 3.04, 0.012, steel)
    }
    s.base.box(xi, 1.01, Z((a + b) / 2), 0.02, 0.035, M * (b - a), 0x36494e)
  }
  for (let x = 319; x < 404; x += 3) s.base.box(X(x), 1.54, Z(181) - 0.022, 0.105, 3, 0.042, 0x5a5550)
  for (let x = 319; x < 404; x += 4) s.base.box(X(x), 1.54, Z(257) + 0.022, 0.135, 3, 0.042, 0x776354)
  const level = s.actor(X(297) + 0.077, 1.68, Z(234), Math.PI / 2)
  level.card(0, 0, 0, 1.15, 1.53, officePrint(s))
  const wrong = s.actor(level.position.x, 1.68, level.position.z, Math.PI / 2)
  wrong.card(0, 0, 0, 1.15, 1.53, officePrint(s, '00', 'TẦNG TRỐNG'))
  e.swap(
    [
      'floor-zero',
      'Sảnh A',
      'Vừa',
      `Biển tầng ${FLOOR_NUMBER} bên trái sảnh đổi thành tầng 00.`,
      [308, 248, 297, 234, 1.66],
    ],
    [level],
    [wrong],
  )
  const normalPrint = s.actor(X(319) - 0.055, 1.55, Z(219), -Math.PI / 2)
  const message = s.actor(X(319) - 0.055, 1.55, Z(219), -Math.PI / 2)
  normalPrint.card(0, 0, 0, 1.05, 1.54, poster(s, 1))
  message.card(
    0,
    0,
    0,
    1.05,
    1.54,
    s.label(
      'poster-ghost',
      512,
      750,
      (c, w, h) => {
        c.fillStyle = '#181d20'
        c.fillRect(0, 0, w, h)
        for (let j = 0; j < 6; j++)
          ink(c, 'ĐỪNG ĐI', w / 2, 70 + j * 120, 78, j === 3 ? '#ff522c' : '#c9d9d3')
      },
      0.55,
    ),
  )
  e.swap(
    [
      'stay',
      'Sảnh A',
      'Dễ',
      'Áp phích thứ hai bên phải chỉ còn dòng chữ ĐỪNG ĐI.',
      [308, 231, 319, 219, 1.6],
    ],
    [normalPrint],
    [message],
  )
  const lobbyArt = (eclipse: boolean) =>
    s.actor(X(319) - 0.055, 1.55, Z(238), -Math.PI / 2).card(0, 0, 0, 1.05, 1.54, poster(s, 0, eclipse))
  e.swap(
    [
      'paper-moon',
      'Sảnh A',
      'Rất khó',
      'Hình tròn sáng trên áp phích đầu tiên bên phải sảnh bị khuyết thành hình trăng lưỡi liềm.',
      [307.8, 249, 319, 238, 1.6],
    ],
    [lobbyArt(false)],
    [lobbyArt(true)],
  )
  s.base.card(X(349), 1.52, Z(181) - 0.063, 1.12, 1.49, officePrint(s), Math.PI)
  s.base.card(X(352), 1.5, Z(257) + 0.06, 1, 1.38, officePrint(s))
  for (let z = 86; z < 183; z += 25)
    s.base.card(X(26) + 0.055, 1.62, Z(z), 1.35, 1.96, poster(s, z % 4), Math.PI / 2)
  // Glass ribbons with black aluminium framing.
  for (const [l, z, r] of glass) {
    const w = (r - l) * M,
      x = X((l + r) / 2),
      yaw = z === 73 ? 0 : Math.PI
    s.base.card(x, 1.53, Z(z), w, 3.04, s.glass, yaw)
    for (const y of [0.06, 2.93, 2.72])
      s.base.box(x, y, Z(z), w, y === 2.93 ? 0.24 : 0.058, 0.093, inkBlack)
    const count = Math.ceil(w / 1.83)
    for (let i = 0; i <= count; i++)
      s.base.box(X(l) + (w * i) / count, 1.5, Z(z), 0.055, 3, 0.106, inkBlack)
    s.bake.shadow(x, Z(z), w, 0.07, 0.35, 0.68)
  }
  for (const [i, x] of [437.5, 543.2, 611.5, 658.7].entries()) {
    const yaw = i === 3 ? Math.PI : 0,
      z = i === 3 ? 89 : 73
    const at = s.at(X(x), 0, Z(z), yaw)
    at.box(0, 1.52, 0.02, 0.76, 3.04, 0.14, 0x2b373e).box(0, 1.73, 0.105, 0.717, 0.435, 0.042, inkBlack)
    const label = !i ? s.actor(X(x), 0, Z(z), yaw) : at
    label.card(0, 1.73, 0.13, 0.695, 0.413, roomSign(s, i + 1, ['MỘC', 'VÂN', 'LAM', 'HẢI'][i]))
    if (!i) {
      const alt = s.actor(X(x), 0, Z(z), yaw).card(0, 1.73, 0.13, 0.695, 0.413, roomSign(s, 0, 'MẤT'))
      e.swap(
        ['lost-name', 'Phòng Mộc', 'Khó', 'Biển phòng 01 MỘC đổi thành 00 MẤT.', [424, 81, x, 73, 1.73]],
        [label],
        [alt],
      )
    }
    at.box(0.44, 1.31, 0, 0.058, 2.62, 0.11, inkBlack)
      .box(1.54, 1.31, 0, 0.058, 2.62, 0.11, inkBlack)
      .box(0.56, 1.17, 0.119, 0.032, 0.53, 0.041, 0xc0c9c7)
    for (const y of [0.94, 1.4]) at.box(0.56, y, 0.07, 0.033, 0.033, 0.09, 0xb8c3c3)
    at.bulb(0.002, 2.09, 0.12, 0.38, 0.013, 0.02, 0x73ffda)
  }
  // Building identity, alternating framed prints, acoustic panels.
  for (const x of [181, 350, 519]) {
    s.base.card(X(x + 10), 1.57, Z(73) + 0.02, 0.88, 1.33, poster(s, x % 4))
    for (let i = 0; i < 9; i++)
      s.base.box(X(x + 1 + i * 2.3), 1.54, Z(73) + 0.006, 0.09, 3.02, 0.012, 0x605b56)
  }
  for (const x of [477, 575, 637]) {
    const w = 3.6
    s.base.box(X(x), 1.62, Z(21), w + 0.07, 1.97, 0.11, 0x191d24)
    s.base.box(X(x), 1.62, Z(21) + 0.072, w, 1.9, 0.035, 0x10191f)
    s.base.bulb(X(x), 0.658, Z(21) + 0.075, 0.039, 0.012, 0.01, 0xff7f5a)
  }
  // Hanging directions mark both turns without covering the HUD.
  function hanging(x: number, z: number, yaw: number, sign: T.ShaderMaterial, width = 1.5) {
    const a = s.at(X(x), 0, Z(z), yaw)
    a.box(0, 2.52, 0, width, 0.48, 0.101, 0x152125)
      .card(0, 2.52, 0.053, width - 0.033, 0.45, sign)
      .card(0, 2.52, -0.053, width - 0.033, 0.45, buildingSign(s, 'A', -Math.PI / 2, 'TRỞ VỀ'), Math.PI)
    for (const u of [-1, 1]) a.cyl(0.42 * width * u, 2.89, 0, 0.018, 0.38, 0.018, steel)
  }
  hanging(307.7, 184, 0, buildingSign(s, 'B', -2.36, 'ĐI TIẾP'))
  hanging(296.5, 77, 0, buildingSign(s, 'B', 0, 'ĐI TIẾP'), 1.9)
  hanging(432, 81, -Math.PI / 2, buildingSign(s, 'B', -Math.PI / 2, 'ĐI TIẾP'))
  // Opposite faces point to opposite gates.
  const back = s.at(X(296.5), 0, Z(166), Math.PI)
  back
    .box(0, 2.51, 0, 1.45, 0.46, 0.12, inkBlack)
    .card(0, 2.51, 0.063, 1.425, 0.438, buildingSign(s, 'A', -2.35, 'TRỞ VỀ'))
    .card(0, 2.51, -0.063, 1.425, 0.438, buildingSign(s, 'B', -Math.PI / 2, 'ĐI TIẾP'), Math.PI)
  for (const k of [-0.6, 0.6]) back.cyl(k, 2.9, 0, 0.021, 0.32, 0.021, steel)
  const turn = s.label(
    'mark',
    256,
    256,
    (c, w, h) => {
      c.fillStyle = '#427f79'
      c.beginPath()
      c.arc(128, 128, 120, 0, 7)
      c.fill()
      arrow(c, 128, 128, 125, -Math.PI / 2, '#d9fff6')
    },
    0.18,
    true,
  )
  for (const [x, z, yaw] of [
    [308, 202, 0],
    [308, 175, Math.PI / 4],
    [296.5, 151, 0],
    [296.5, 81, -Math.PI / 2],
    [506, 81, -Math.PI / 2],
  ]) {
    if (z === 151) {
      const disc = s.actor(X(x), 0.012, Z(z), yaw).card(0, 0, 0, 0.55, 0.55, turn, 0, -Math.PI / 2)
      e.transform(
        [
          'wrong-way',
          'Lối giữa D 08 và D 09',
          'Khó',
          'Mũi tên tròn trên sàn đầu lối giữa quay ngược về sảnh A.',
          [296.5, 165, 296.5, 151, 0.012],
        ],
        [disc],
        () => {
          disc.rotation.y = yaw + Math.PI
        },
      )
    } else s.base.card(X(x), 0.012, Z(z), 0.55, 0.55, turn, yaw, -Math.PI / 2)
  }
}
export interface Door {
  left: Model
  right: Model
  open: (k: number) => void
}
export function exitDoor(s: Studio, kind: 'A' | 'B', events: Events): Door {
  const a = kind === 'A',
    p = a ? gateA : gateB,
    yaw = a ? Math.PI : -Math.PI / 2
  const color = a ? 0xffbf82 : 0x77ffdd,
    hex = a ? '#ffd7ac' : '#a5ffe7'
  const at = s.at(p.x, 0, p.z, yaw)
  at.box(0, 1.43, -0.06, 1.81, 2.86, 0.113, 0x2f3a44)
    .box(0, 2.53, 0.13, 1.64, 0.21, 0.31, 0x20282d)
    .bulb(0, 2.425, 0.167, 1.46, 0.024, 0.062, color)
    .bulb(0, 1.21, 0, 1.55, 2.42, 0.026, 0xfff4d3)
    .box(0, 0.029, 0.14, 1.7, 0.04, 0.34, 0x535f62)
    .card(
      0,
      2.767,
      0.098,
      1.32,
      0.303,
      s.label(
        'doorHeader' + kind,
        768,
        172,
        (c, w, h) => {
          c.fillStyle = a ? '#532e1d' : '#0e4735'
          c.fillRect(0, 0, w, h)
          ink(c, a ? 'CỔNG A   /   TRỞ VỀ' : 'CỔNG B   /   ĐI TIẾP', w / 2, h / 2, 61, hex)
        },
        1,
      ),
    )
  if (!a) {
    const reader = s.actor(p.x, 0, p.z, yaw)
    reader
      .box(0.83, 1.5, 0.255, 0.09, 0.28, 0.039, 0x10161b)
      .bulb(0.83, 1.53, 0.278, 0.033, 0.038, 0.008, color)
    events.swap(
      [
        'extra-reader',
        'Cổng B',
        'Rất khó',
        'Một đầu đọc thẻ thứ hai xuất hiện phía trên đầu đọc bên phải cổng B.',
        [672, 81, 695, 81, 1.37],
      ],
      [],
      [reader],
    )
  }
  const halves: Model[] = []
  for (const side of [-1, 1]) {
    at.box(side * 0.796, 1.22, 0.11, 0.11, 2.42, 0.26, 0x35434a)
      .bulb(side * 0.742, 1.22, 0.227, 0.014, 2.39, 0.011, color)
      .box(side * 0.83, 1.13, 0.255, 0.09, 0.28, 0.039, 0x10161b)
      .bulb(side * 0.83, 1.16, 0.278, 0.033, 0.038, 0.008, color)
    const leaf = s.actor(p.x, 0, p.z, yaw)
    leaf
      .box(side * 0.374, 1.22, 0.052, 0.742, 2.42, 0.064, 0x626c72)
      .box(side * 0.39, 0.15, 0.095, 0.704, 0.182, 0.029, 0x37464e)
      .card(
        side * 0.374,
        1.34,
        0.088,
        0.742,
        1.885,
        s.label(
          'door' + kind + side,
          384,
          976,
          (c, w, h) => {
            c.translate(side < 0 ? 0 : -w, 0)
            c.fillStyle = '#44555d'
            c.fillRect(0, 0, w * 2, h)
            tall(c, kind, w, 421, 510, hex)
            c.fillStyle = hex
            c.fillRect(154, 755, 460, 8)
            ink(c, a ? 'R E T U R N' : 'E X I T', w, 851, 48, '#e0eae9')
          },
          0.43,
        ),
      )
    halves.push(leaf)
  }
  s.bake.light(p.x, p.z, 3.9, 1.2, a ? [1, 0.59, 0.32] : [0.31, 0.99, 0.83])
  return {
    left: halves[0],
    right: halves[1],
    open(k) {
      halves.forEach((a, i) => {
        const d = (i ? 1 : -1) * k * 0.75
        a.position.x = p.x + Math.cos(yaw) * d
        a.position.z = p.z - Math.sin(yaw) * d
        a.sync()
      })
    },
  }
}
