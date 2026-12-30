import type { Studio, Brush } from './studio'
import { FLOOR_NUMBER, X, Z, M, occupiedSeats } from './plan'
import { randomStream } from '../game/engine'

export type WorkContent = 'editor' | 'metrics' | 'sheets' | 'layout'

export function editorDocument(active: 'office.ts' | 'board.ts') {
  const board = active === 'board.ts'
  const files = ['timeline.ts', 'office.ts', 'colors.ts', 'board.ts']
  const tree = [
    '▾  nightshift',
    '   ▾  app',
    ...files.map((file) => '      ' + (file === active ? '◆' : '◇') + '  ' + file),
    '   ▸  assets',
    '   ▸  ui',
    '   ▸  reports',
    '   ◆  index.html',
    '   ◆  notes.md',
  ]
  const selected = 2 + files.indexOf(active)
  // Share one line template, including the two blank rows and line 22.
  const item = board ? 'task' : 'room'
  const render = board ? 'renderBoard' : 'renderOffice'
  const code = [
    "import { schedule } from './timeline'",
    "import { palette } from './colors'",
    '',
    'const shifts = schedule.active',
    'const today = new Date()',
    '',
    `export function ${render}(${item}s) {`,
    `  return ${item}s.map((${item}, index) => {`,
    `    const status = shifts.get(${item}.id)`,
    '    return {',
    '      id: index + 1,',
    `      title: ${item}.name,`,
    '      color: palette[status],',
    '      date: today.toLocaleDateString(),',
    '    }',
    '  })',
    '}',
  ]
  return { active, tree, selected, render, code }
}

// Only the D 09 arm monitor can request the alternate editor texture.
// Its own cache key keeps all other code displays on office.ts.
export function workScreen(s: Studio, mode: WorkContent | 'board') {
  const board = mode === 'board'
  return s.label(
    'work/' + mode,
    960,
    540,
    (c, w, h) => {
      const r = randomStream(120)
      const box = (x: number, y: number, w: number, h: number, fill: string) => {
        c.fillStyle = fill
        c.fillRect(x, y, w, h)
      }
      const type = (
        message: string,
        x: number,
        y: number,
        size: number,
        fill = '#b0c3d8',
        mono = false,
      ) => {
        c.fillStyle = fill
        c.font =
          (mono ? '500 ' : '600 ') +
          size +
          'px ' +
          (mono ? 'Consolas,monospace' : '"Manrope Variable",Arial')
        c.textBaseline = 'middle'
        c.fillText(message, x, y)
      }
      const dot = (x: number, y: number, size: number, col: string) => {
        c.fillStyle = col
        c.beginPath()
        c.arc(x, y, size, 0, 7)
        c.fill()
      }
      const border = '#314458',
        aqua = '#68d8c4',
        blue = '#65aaff',
        gold = '#e5b378',
        lilac = '#bc91ef'
      box(0, 0, w, h, '#101c2b')
      box(0, 0, w, 32, '#1d3045')
      for (const [i, col] of [aqua, '#ebaf73', '#818cac'].entries()) dot(17 + i * 20, 16, 5, col)
      type(
        {
          editor: 'nightshift   /   workspace',
          metrics: 'North Studio    /    Hoạt động',
          sheets: 'Kế hoạch công việc   •   Tháng 12',
          layout: `Mặt bằng văn phòng   /   Tầng ${FLOOR_NUMBER}`,
        }[board ? 'editor' : mode],
        365,
        16,
        14,
      )
      if (mode === 'editor' || board) {
        box(0, 32, 191, 484, '#142235')
        box(191, 32, 769, 36, '#182736')
        type('PROJECT', 21, 54, 14, '#e7eff9', true)
        const { active, tree, selected, render, code } = editorDocument(board ? 'board.ts' : 'office.ts')
        box(0, 75 + 20 * selected - 11, 190, 22, '#29455d')
        tree.forEach((f, i) => type(f, 13, 75 + 20 * i, 14, i === selected ? aqua : '#99b3ca', true))
        box(191, 32, 152, 2, aqua)
        type(`TS    ${active}   ×`, 211, 49, 14, aqua, true)
        type('TS    colors.ts', 357, 49, 14, '#97adbb', true)
        box(191, 68 + 8 * 19, 705, 20, '#1c3149')
        code.forEach((line, j) => {
          type(String(14 + j), 211, 79 + j * 19, 15, '#58728d', true)
          let x = 253
          for (const frag of line.split(/(\s+|[{}().,:=])/)) {
            const col = /^(import|from|export|return|function|const|new)$/.test(frag)
              ? lilac
              : frag.startsWith("'")
                ? gold
                : /^[{}().,:=]$/.test(frag)
                  ? '#9cb0c7'
                  : frag === render || /^(map|get|Date|schedule)$/.test(frag)
                    ? aqua
                    : blue
            type(frag, x, 79 + j * 19, 16, col, true)
            x += c.measureText(frag).width
          }
        })
        for (let i = 0; i < 76; i++) box(887, 79 + i * 4, 9 + r() * 52, 2, i % 5 ? border : aqua)
        box(192, 401, 768, 2, border)
        type('TERMINAL   OUTPUT   TASKS', 211, 421, 13, '#9badbd', true)
        type('›  workspace  /  npm run build', 211, 451, 15, '#cddce5', true)
        type('✓  compiled successfully   •   1.82s', 211, 478, 15, aqua, true)
        box(0, h - 23, w, 23, '#155e80')
        type('main        0 errors       0 warnings', 19, 529, 12, '#d8f9fc', true)
      } else if (mode === 'metrics') {
        box(0, 32, 152, 508, '#182a3c')
        type('NORTH', 21, 68, 23, aqua)
        box(9, 107, 134, 40, '#254557')
        ;['Tổng quan', 'Thống kê', 'Báo cáo', 'Lịch sử', 'Thiết lập'].forEach((v, i) =>
          type(v, 25, 128 + i * 44, 16, i ? '#a9c3d9' : aqua),
        )
        type('Báo cáo vận hành', 180, 74, 30, '#ecfaf8')
        const series = ['8.452', '93,6%', '2.187']
        for (let i = 0; i < 3; i++) {
          const x = 182 + i * 251
          box(x, 111, 235, 95, '#1b3349')
          type(['Lượt xử lý', 'Hoàn thành', 'Đã kiểm tra'][i], x + 15, 134, 15)
          type(series[i], x + 15, 174, 31, '#e5f1ff')
          for (let j = 0; j < 12; j++) {
            const t = 8 + Math.sin(j * 0.6 + i) * 7 + j * 1.7 + r() * 15
            box(x + 134 + j * 7, 188 - t, 4, t, [blue, aqua, gold][i])
          }
        }
        box(182, 225, 476, 285, '#182c3f')
        type('Lưu lượng trong ngày', 202, 251, 17, '#dfe8f0')
        for (let j = 0; j < 7; j++) box(204, 284 + j * 29, 433, 1, border)
        for (let k = 0; k < 2; k++) {
          c.beginPath()
          for (let j = 0; j < 22; j++) {
            const x = 204 + j * 20.4,
              y = 425 + Math.cos(j * 0.57 + k) * 21 + 22 * r() - j * (k ? 3 : 5.2)
            c.lineTo(x, y)
          }
          c.strokeStyle = k ? blue : aqua
          c.lineWidth = 4
          c.stroke()
        }
        ;['00:00', '06:00', '12:00', '18:00', '24:00'].forEach((v, i) => type(v, 204 + 97 * i, 485, 12))
        box(676, 225, 244, 285, '#182c3f')
        type('Phân bổ', 698, 251, 17)
        for (let k = 0; k < 3; k++) {
          c.beginPath()
          c.arc(799, 357, 73, [0, 3.58, 5.27][k] + 0.04, [3.58, 5.27, 6.28][k])
          c.strokeStyle = [aqua, blue, gold][k]
          c.lineWidth = 22
          c.stroke()
        }
        type('100%', 761, 357, 28, '#e8fbf9')
        for (let k = 0; k < 3; k++) {
          dot(714 + 67 * k, 474, 5, [aqua, blue, gold][k])
          type(['57%', '27%', '16%'][k], 724 + 67 * k, 474, 13)
        }
      } else if (mode === 'sheets') {
        box(0, 32, w, 43, '#25655a')
        type(
          'Tệp       Sửa       Xem       Chèn       Định dạng       Dữ liệu       Công cụ',
          18,
          54,
          16,
          '#d2f1ed',
        )
        box(0, 75, w, 452, '#96b8ba')
        box(23, 106, 915, 42, '#295a68')
        ;['Dự án', 'Nhóm', 'Đã xử lý', 'Trạng thái', 'Tiến độ', 'Ngày cập nhật'].forEach((v, i) =>
          type(v, 34 + i * 151, 127, 15, '#d6efee'),
        )
        for (let j = 0; j < 13; j++) {
          const y = 149 + 27 * j
          box(23, y, 915, 26, j % 2 ? '#8caeb3' : '#b3c8ca')
          const row = [
            'VP-' + (281 + j),
            ['Thiết kế', 'Dữ liệu', 'Vận hành'][j % 3],
            String(30 + Math.trunc(r() * 91)),
            j % 4 ? 'Đang làm' : 'Đã xong',
            '',
            '' + (12 + j) + '/12',
          ]
          row.forEach((v, i) => {
            type(v, 35 + 151 * i, y + 13, 14, '#173746')
            box(23 + i * 151, y, 1, 26, '#719aa4')
          })
          box(639, y + 8, 32 + r() * 95, 11, j % 3 ? '#27637f' : '#268666')
        }
        c.lineWidth = 3
        c.strokeStyle = '#0c7059'
        c.strokeRect(323, 257, 152, 27)
      } else {
        box(0, 33, 147, 507, '#142437')
        type('LAYERS', 16, 62, 16, aqua, true)
        ;['Lối đi', 'Vách kính', 'Bàn ghế', 'Đèn trần', 'Cửa sổ'].forEach((v, i) => {
          box(17, 96 + i * 40, 9, 9, i % 2 ? aqua : blue)
          type(v, 43, 100 + i * 40, 15)
        })
        for (let i = 0; i < 35; i++) box(148 + i * 24, 32, 1, 510, '#1c3247')
        for (let j = 0; j < 22; j++) box(148, 33 + j * 24, 812, 1, '#1c3247')
        c.save()
        c.translate(177, 112)
        c.strokeStyle = '#93d5ea'
        c.lineWidth = 4
        c.stroke(new Path2D('M26 19H697V140H521V223H426V285H297V223H26Z'))
        for (let i = 0; i < 14; i++) {
          const x = i * 33 + 51
          box(x, 94, 15, 72, '#5596a1')
          for (let j = 0; j < 5; j++) {
            box(x - 7, 95 + j * 15, 5, 8, '#82cfc5')
            box(x + 17, 95 + j * 15, 5, 8, '#82cfc5')
          }
        }
        c.lineWidth = 2
        for (let x = 72; x < 428; x += 48) c.strokeRect(x, 27, 24, 43)
        for (let x = 435; x < 678; x += 81) c.strokeRect(x, 19, 81, 55)
        c.strokeRect(319, 181, 82, 76)
        c.strokeRect(522, 89, 175, 51)
        c.restore()
        type(`MẶT BẰNG    /    ${FLOOR_NUMBER}`, 200, 72, 18, aqua)
        type('1 : 100', 812, 500, 16)
      }
    },
    mode === 'sheets' ? 0.79 : 0.91,
  )
}

export function keyboardPose(index: number) {
  const chair = occupiedSeats[index]
  const yaw = chair.yaw + Math.PI
  const distance = index ? 0.79 : 0.739
  const keyX = X(chair.x) + Math.sin(yaw) * distance,
    keyZ = Z(chair.z) + Math.cos(yaw) * distance
  const monitorX = keyX + (index ? -0.041 : -0.044),
    monitorZ = keyZ + (index ? 0.182 : -0.21)
  return {
    x: X(chair.x),
    z: Z(chair.z),
    yaw,
    keyX,
    keyZ,
    monitorX,
    monitorZ,
    distance,
    monitorYaw: index ? 1.602 : -1.133,
  }
}
export function activeAt(i: number, j: number, side: number): WorkContent | null {
  if (i === 9 && j === 0 && side === 1) return 'metrics'
  if (i === 12 && j === 0 && side === 1) return 'editor'
  if (i === 13 && j === 0 && side === 1) return 'layout'
  if (i === 8 && j === 2) return 'sheets'
  if (i === 7 && j === 1) return 'metrics'
  if (i === 13 && j === 2 && side === -1) return 'editor'
  if (i === 7 && j === 4) return 'editor'
  if (i === 11 && j === 0 && side === 1) return 'metrics'
  if (i === 9 && j === 1 && side === -1) return 'sheets'
  if (i === 6 && j === 4 && side === 1) return 'metrics'
  if (i === 6 && j === 2 && side === 1) return 'editor'
  if (i === 10 && j === 0 && side === 1) return 'layout'
  if (i === 12 && j === 0 && side === -1) return 'sheets'
  if (i === 13 && j === 0 && side === -1) return 'editor'
  if (i === 12 && j === 2 && side === 1) return 'metrics'
  if (i === 3 && j === 1 && side === 1) return 'layout'
  if (i === 2 && j === 4 && side === -1) return 'editor'
  if (i === 9 && j === 3 && side === -1) return 'metrics'
  return null
}

// An angled laptop leaves the central monitors and their anomaly states intact.
export function laptop(s: Studio, x: number, z: number, yaw: number, content: WorkContent) {
  const m = s.at(X(x), 0.763, Z(z), yaw)
  m.box(0, 0.011, 0, 0.364, 0.019, 0.237, 0x6a797d)
    .box(0, 0.022, -0.033, 0.328, 0.007, 0.113, 0x142026)
    .box(0, 0.021, 0.071, 0.119, 0.003, 0.067, 0x475861)
    .box(0, 0.128, -0.139, 0.358, 0.222, 0.013, 0x162029, 0, -0.201)
    .card(0, 0.129, -0.131, 0.339, 0.192, workScreen(s, content), 0, -0.201)
  for (let j = 0; j < 5; j++) m.box(0, 0.026, -0.075 + j * 0.021, 0.312, 0.004, 0.014, 0x455362)
  s.bake.desk(X(x), Z(z), 0.33, 0.2, 0.66, 0.16)
  s.bake.light(X(x), Z(z), 0.92, 0.29, [0.33, 0.73, 1])
}
