import { FLOOR_NUMBER } from './plan'
import { draw, type Studio, type Brush } from './studio'
import { randomStream } from '../game/engine'
import * as T from 'three'
function grain(c: Brush, w: number, h: number, amp: number, speck = 0) {
  const r = randomStream(w + amp)
  const img = c.getImageData(0, 0, w, h)
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (r() + r() - 1) * amp + (r() < speck ? -r() * 75 : 0)
    for (let j = 0; j < 3; j++) img.data[i + j] += n
  }
  c.putImageData(img, 0, 0)
}
export function mats(s: Studio) {
  const stone = draw(
    1024,
    1024,
    (c, w, h) => {
      const rnd = randomStream(713)
      c.fillStyle = '#909ba0'
      c.fillRect(0, 0, w, h)
      for (let i = 0; i < 2600; i++) {
        const v = rnd() * 255
        c.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',.017)'
        c.beginPath()
        c.ellipse(w * rnd(), h * rnd(), rnd() * 50, rnd() * 19, rnd() * 3, 0, 7)
        c.fill()
      }
      grain(c, w, h, 30, 0.026)
      for (let x = 0; x < w; x += 256) {
        c.fillStyle = '#53626a'
        c.fillRect(x, 0, 1.5, h)
        c.fillRect(0, x, w, 1.5)
        c.fillStyle = '#aebabe'
        c.fillRect(x + 2, 0, 0.8, h)
        c.fillRect(0, x + 2, w, 0.8)
      }
    },
    true,
  )
  const carpet = draw(
    512,
    512,
    (c, w, h) => {
      const rnd = randomStream(44)
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 4; j++) {
          c.save()
          c.translate(i * 128 + 64, j * 128 + 64)
          c.rotate((((i + j) % 2) * Math.PI) / 2)
          for (let k = -64; k < 64; k++) {
            const v = 62 + rnd() * 18 + (k % 3 ? 0 : -7)
            c.fillStyle = 'rgb(' + v + ',' + (v + 12) + ',' + (v + 19) + ')'
            c.fillRect(k, -64, 1, 128)
          }
          c.restore()
        }
      grain(c, w, h, 45)
    },
    true,
  )
  const ceiling = draw(
    512,
    512,
    (c, w, h) => {
      c.fillStyle = '#bfc4c4'
      c.fillRect(0, 0, w, h)
      grain(c, w, h, 17, 0.042)
      for (let x = 0; x < w; x += 128) {
        c.fillStyle = '#444b53'
        c.fillRect(x, 0, 5, h)
        c.fillRect(0, x, w, 5)
        c.fillStyle = '#a2a8a8'
        c.fillRect(x + 1.2, 0, 2.8, h)
        c.fillRect(0, x + 1.2, w, 2.8)
      }
    },
    true,
  )
  const timber = draw(
    512,
    512,
    (c, w, h) => {
      const rnd = randomStream(51)
      for (let i = 0; i < 8; i++) {
        const v = 90 + rnd() * 36
        for (let j = 0; j < 64; j++) {
          const l = v + rnd() * 15
          c.fillStyle = 'rgb(' + l + ',' + l * 0.82 + ',' + l * 0.67 + ')'
          c.fillRect(i * 64 + j, 0, 1, h)
        }
        c.fillStyle = '#553930'
        c.fillRect(i * 64, 0, 1, h)
        c.fillRect(i * 64, rnd() * h, 64, 1)
      }
      grain(c, w, h, 14)
    },
    true,
  )
  const floor = (t: T.Texture, f: number, ref: boolean) => s.shader(t, 0, f, ref ? { FLOOR: 1 } : {})
  return {
    stone: floor(stone, 4.8, true),
    carpet: floor(carpet, 2.4, false),
    timber: floor(timber, 2.8, false),
    ceiling: floor(ceiling, 2.4, false),
  }
}
export function ink(
  c: Brush,
  str: string,
  x: number,
  y: number,
  size: number,
  col: string,
  align: CanvasTextAlign = 'center',
  font = 'Manrope Variable',
  weight = 700,
) {
  c.fillStyle = col
  c.textAlign = align
  c.textBaseline = 'middle'
  c.font = weight + ' ' + size + 'px "' + font + '", Arial, sans-serif'
  c.fillText(str, x, y)
}
export function tall(
  c: Brush,
  s: string,
  x: number,
  y: number,
  h: number,
  col: string,
  align: CanvasTextAlign = 'center',
) {
  ink(c, s, x, y, h, col, align, 'Anton', 400)
}
export function arrow(c: Brush, x: number, y: number, size: number, angle: number, col: string) {
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.scale(size / 100, size / 100)
  c.strokeStyle = col
  c.lineWidth = 11
  c.beginPath()
  c.moveTo(-48, 0)
  c.lineTo(45, 0)
  c.moveTo(5, -40)
  c.lineTo(45, 0)
  c.lineTo(5, 40)
  c.stroke()
  c.restore()
}
export function buildingSign(s: Studio, gate: 'A' | 'B', angle: number, sub = 'LỐI RA') {
  const col = gate === 'B' ? '#abffeb' : '#ffd4a2'
  return s.label(
    'gate' + gate + angle + sub,
    768,
    248,
    (c, w, h) => {
      c.fillStyle = '#0b1920'
      c.fillRect(0, 0, w, h)
      c.fillStyle = col
      c.fillRect(14, 14, 218, h - 28)
      tall(c, gate, 123, 132, 171, '#102329')
      ink(c, sub, 270, 96, 47, col, 'left')
      ink(c, gate === 'B' ? 'EXIT' : 'RETURN', 270, 160, 30, col, 'left')
      arrow(c, 655, 122, 124, angle, col)
    },
    0.87,
  )
}
export function roomSign(s: Studio, index: number, name: string) {
  return s.label(
    'room' + index + name,
    512,
    304,
    (c, w, h) => {
      c.fillStyle = '#19262c'
      c.fillRect(0, 0, w, h)
      tall(c, '0' + index, 28, 155, 165, '#def2e8', 'left')
      c.fillStyle = '#809e9d'
      c.fillRect(224, 38, 2, 227)
      ink(c, 'PHÒNG HỌP', 250, 84, 30, '#b1c6c7', 'left')
      ink(c, name, 250, 155, 51, '#f2fcf8', 'left')
      c.fillStyle = '#6ef5bf'
      c.fillRect(253, 216, 73, 7)
    },
    0.68,
  )
}
export function officePrint(s: Studio, text: string = FLOOR_NUMBER, sub = 'VĂN PHÒNG') {
  return s.label(
    'level' + text + sub,
    512,
    680,
    (c, w, h) => {
      c.fillStyle = '#243b40'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#9dc6bf'
      c.fillRect(45, 40, 80, 9)
      ink(c, 'T Ầ N G', 45, 105, 31, '#aec6c9', 'left')
      tall(c, text, w / 2, 347, 392, '#e3f4f1')
      ink(c, sub, w / 2, 615, 41, '#b4cfd3')
    },
    0.26,
  )
}
export function screen(s: Studio, image: 'off' | 'desktop' | 'alert' | 'face' | 'count') {
  return s.label(
    'pc' + image,
    512,
    288,
    (c, w, h) => {
      const g = c.createLinearGradient(0, 0, w * 0.25, h)
      g.addColorStop(0, image === 'off' ? '#1c2830' : image === 'alert' ? '#e13139' : '#177078')
      g.addColorStop(1, image === 'off' ? '#05090d' : image === 'alert' ? '#57020e' : '#071637')
      c.fillStyle = g
      c.fillRect(0, 0, w, h)
      if (image === 'desktop') {
        for (let i = 0; i < 4; i++) {
          c.strokeStyle = 'rgba(100,248,226,.56)'
          c.lineWidth = 2
          c.beginPath()
          c.arc(395, 200, 110 + i * 16, 0, Math.PI * 2)
          c.stroke()
        }
        ink(c, '00:00', 29, 203, 69, '#f2ffff', 'left', undefined, 500)
        ink(c, 'THỨ HAI   /   01.01', 35, 256, 16, 'white', 'left')
      } else if (image === 'alert') {
        tall(c, 'QUAY LẠI', w / 2, 144, 92, '#ffe8ce')
      } else if (image === 'face') {
        c.fillStyle = '#081118'
        c.fillRect(0, 0, w, h)
        for (const x of [156, 356]) {
          c.fillStyle = '#bfd1c5'
          c.beginPath()
          c.ellipse(x, 127, 60, 16, 0, 0, 7)
          c.fill()
          c.fillStyle = '#101515'
          c.beginPath()
          c.arc(x, 127, 15, 0, 7)
          c.fill()
        }
      } else if (image === 'count') tall(c, '08:08', 256, 143, 138, '#ffd5b4')
      for (let y = 0; y < h; y += 4) {
        c.fillStyle = '#0002'
        c.fillRect(0, y, w, 1)
      }
    },
    image === 'off' ? 0.1 : 0.96,
  )
}
export function poster(s: Studio, i: number, eclipse = false) {
  return s.label(
    'art' + i + (eclipse ? '-eclipse' : ''),
    512,
    750,
    (c, w, h) => {
      const pal = i % 2 ? ['#d8dbcb', '#26535c', '#d97250'] : ['#172e3e', '#76bcb0', '#ffe0b8']
      c.fillStyle = pal[0]
      c.fillRect(0, 0, w, h)
      for (let j = 0; j < 21; j++) {
        c.lineWidth = 6
        c.strokeStyle = pal[1]
        c.beginPath()
        c.arc(245, 347, 98 + 9 * j, 0.19 + j * 0.11, 5.64 + j * 0.06)
        c.stroke()
      }
      c.fillStyle = pal[2]
      c.beginPath()
      c.arc(241, 346, 78, 0, 7)
      c.fill()
      if (eclipse) {
        c.fillStyle = pal[0]
        c.beginPath()
        c.arc(266, 328, 55, 0, Math.PI * 2)
        c.fill()
      }
      ink(c, 'N O R T H     /     0 ' + (i + 1), 255, 700, 25, pal[1])
      grain(c, w, h, 18)
    },
    0.13,
  )
}
