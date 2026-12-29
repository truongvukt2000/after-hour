import type { Studio, Model } from './studio'
import { X, Z, H } from './plan'
import type { Events } from './events'
export function fixtures(s: Studio, e: Events) {
  const blink: Model[] = []
  const panel = (x: number, z: number, dir: number, level = 1, dim = 0, group = false) => {
    const ax = X(x),
      az = Z(z)
    const at = s.at(ax, 0, az, dir)
    at.box(0, H - 0.045, 0, 1.27, 0.09, 0.61, 0x39444b).box(0, H - 0.089, 0, 1.205, 0.012, 0.548, 0x939d9e)
    if (!level) return
    const lit = group ? s.actor(ax, 0, az, dir) : at
    if (group) blink.push(lit)
    lit.bulb(0, H - 0.098, 0, 1.165, 0.014, 0.507, dim ? 0x7696a2 : 0xcdfffa)
    for (const z1 of [-0.21, 0.21])
      lit.bulb(0, H - 0.108, z1, 1.152, 0.013, 0.04, dim ? 0x93abb2 : 0xfbfffb)
    s.bake.light(ax, az, 5.35, level, dim ? [0.45, 0.59, 0.74] : [0.715, 0.884, 0.96], dir ? 1.11 : 0.86)
  }
  for (const x of [46, 95, 146, 195, 248, 295, 340, 392, 438, 478, 527, 573, 616, 659, 688]) {
    const blink = x === 438 || x === 478 || x === 527
    panel(
      x,
      81,
      0,
      x === 295 ? 1.25 : x === 438 ? 0.78 : x === 478 ? 1.03 : x === 527 ? 0.64 : 0.74,
      x === 392 ? 1 : 0,
      blink,
    )
  }
  for (const [i, x] of [48, 100, 150, 202, 252, 296.5, 341, 396, 447, 493].entries()) {
    panel(x, 108, Math.PI / 2, i === 5 ? 1.02 : i % 3 ? 0.56 : 0.23, i % 3 ? 0 : 1)
    panel(x, 145, Math.PI / 2, i === 5 ? 0.85 : i % 3 ? 0.21 : 0.65, i % 3 ? 1 : 0)
    panel(x, 175, 0, i === 5 ? 1 : 0.65)
  }
  for (const x of [308, 415]) {
    panel(x, 200, Math.PI / 2, 1.02)
    panel(x, 237, Math.PI / 2, 0.83)
  }
  for (const x of [309, 352, 401]) panel(x, 266, 0, 0.63)
  for (const x of [105, 154, 230, 278, 323, 397, 479, 570, 637]) panel(x, 44, 0, x > 430 ? 0.79 : 0.44)
  for (const x of [153, 202, 244, 451, 493]) panel(x, 202, 0, 0.52)
  for (const x of [537, 572, 631, 675]) panel(x, 113, 0, 0.83)
  const vent = s.label(
    'vent',
    256,
    256,
    (c, w, h) => {
      c.fillStyle = '#313b43'
      c.fillRect(0, 0, w, h)
      for (let k = 0; k < 12; k++) {
        c.strokeStyle = k < 2 ? '#97a5a8' : '#748287'
        c.lineWidth = 5
        c.strokeRect(5 + k * 10, 5 + k * 10, w - 10 - 20 * k, h - 10 - 20 * k)
      }
    },
    0.08,
  )
  for (let i = 0; i < 12; i++) {
    const x = 46 + i * 53
    for (const z of [64, 124, ...(x < 509 ? [158] : [])]) {
      s.base.card(X(x), H - 0.023, Z(z), 0.57, 0.57, vent, 0, Math.PI / 2)
      s.base.cyl(X(x + 12), H - 0.045, Z(z + 6), 0.125, 0.088, 0.125, 0xc4cacc)
      s.base.bulb(X(x + 12), H - 0.09, Z(z + 6), 0.01, 0.008, 0.01, 0xd7644a)
    }
  }
  s.base.card(X(308), H - 0.024, Z(218), 0.61, 0.61, vent, 0, Math.PI / 2)
  e.track(...blink)
  e.add(
    [
      'pulse',
      'Hành lang trên',
      'Dễ',
      'Ba đèn phía phòng Mộc đồng loạt tắt rồi sáng theo nhịp chậm.',
      [390, 81, 472, 81, 2.85],
    ],
    () => {},
    () => {
      blink.forEach((m) => (m.visible = true))
      s.common.flash.value = 1
    },
    (t) => {
      const on = t % 3.3 > 1.95
      blink.forEach((m) => {
        if (m.visible !== on) m.visible = on
      })
      s.common.flash.value = on ? 1 : 0.055
    },
  )
}
