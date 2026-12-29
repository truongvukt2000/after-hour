/** Tracing coordinates in the user's original 712 × 286 px plan.
 * +x = east, +z = south. Use metres outside of this module's drawings. */
export const M = 0.11
export const X = (x: number) => (x - 296.5) * M
export const Z = (z: number) => (z - 81) * M
export const pt = (x: number, z: number) => ({ x: X(x), z: Z(z) })
export type Point = { x: number; z: number }
export type Rect = [number, number, number, number]
/** Label on office signs and plans, independent of desk IDs and the winning streak. */
export const FLOOR_NUMBER = '02'
export const H = 3.05
export const EYE = 1.62
export const entrance = pt(307.8, 250)
export const gateA = pt(307.8, 276)
export const gateB = pt(695, 81)
export const route = [
  [307.8, 250],
  [307.8, 175.5],
  [296.5, 175.5],
  [296.5, 81],
  [512, 81],
  [690, 81],
] as const
export const shell: Rect[] = [
  [26, 19, 697, 140],
  [26, 140, 521, 223],
  [297, 223, 426, 285],
]
export const contour = [
  [26, 19],
  [697, 19],
  [697, 140],
  [521, 140],
  [521, 223],
  [426, 223],
  [426, 285],
  [297, 285],
  [297, 223],
  [26, 223],
  [26, 19],
] as const
export const cores: Rect[] = [
  [319, 181, 404, 257],
  [26, 19, 73, 73],
  [26, 184, 115, 223],
  [271, 184, 297, 223],
  [677, 19, 697, 73],
  [590, 89, 605, 140],
  [605, 116, 655, 140],
  [181, 53, 202, 73],
  [350, 53, 371, 73],
  [519, 53, 539, 73],
]
export const conference: Rect[] = [
  [434, 19, 526, 73],
  [526, 19, 608, 73],
  [608, 19, 678, 73],
  [426, 184, 474, 223],
  [474, 184, 521, 223],
  [655, 89, 697, 140],
]
export const lines: Rect[] = [
  [434, 19, 434, 73],
  [526, 19, 526, 73],
  [608, 19, 608, 73],
  [426, 184, 426, 223],
  [474, 184, 474, 223],
  [655, 89, 655, 140],
  [522, 89, 522, 140],
  [605, 89, 605, 116],
  [630, 89, 630, 116],
]
export const glass: Rect[] = [
  [434, 73, 677, 73],
  [426, 184, 521, 184],
  [522, 89, 590, 89],
  [605, 89, 697, 89],
]
export const tables: Rect[] = [
  [456, 36, 502, 55],
  [554, 36, 601, 55],
  [613, 36, 659, 55],
  [442, 194, 458, 216],
  [490, 194, 506, 216],
  [668, 100, 685, 132],
  [531, 99, 547, 139],
  [565, 103, 577, 123],
  [606, 99, 619, 107],
  [641, 99, 654, 107],
]
export const islands = [109, 155, 230, 276, 322, 398]
export const desks = [
  ...[50.5, 84, 117.8, 151.5, 185, 219, 252.5].map((x) => ({ x, sides: [-1, 1] })),
  { x: 282.5, sides: [-1] },
  { x: 310.5, sides: [1] },
  ...[341, 374.5, 408.5, 442, 475.5].map((x) => ({ x, sides: [-1, 1] })),
]
export const rowZ = [99, 114, 129, 144, 159]
export const rear = [151.5, 185, 219, 252.5]
export const desktopRects = desks.map(({ x, sides }): Rect => {
  const dx = sides.length === 2 ? 7.6 : 3.8
  return [x - dx, 91, x + dx, 167]
})
export const extras: Rect[] = [
  [300, 276, 316, 285],
  [297, 276, 301, 285],
  [315, 276, 426, 285],
  [694.8, 73, 697, 89],
  [314.2, 192, 319, 204],
  [505, 67, 517, 73],
  [510, 95, 521, 108],
]
export const hardRects: Rect[] = [
  ...cores,
  ...lines,
  ...glass,
  ...tables,
  ...desktopRects,
  ...extras,
  ...islands.map((x): Rect => [x - 8, 23, x + 8, 68]),
  ...rear.map((x): Rect => [x - 8, 191, x + 8, 223]),
]
export type Seat = {
  x: number
  z: number
  yaw: number
  kind: 'desk' | 'team' | 'conference' | 'lounge'
  key: string
}
// Each seat faces local -Z. Keep the seat transform separate from its collider.
export const seats: Seat[] = []
function seat(x: number, z: number, yaw: number, kind: Seat['kind'], key = '') {
  seats.push({ x, z, yaw, kind, key })
}
for (const [i, d] of desks.entries())
  for (const s of d.sides)
    for (const [j, z] of rowZ.entries())
      seat(
        d.x + s * (d.sides.length === 1 ? 10 : 13.6),
        z,
        (s * Math.PI) / 2,
        'desk',
        'desk-' + i + '-' + s + '-' + j,
      )
// Orient the two occupied swivel chairs towards their keyboards.
const rowEight = seats.find((s) => s.key === 'desk-7--1-4')!
Object.assign(rowEight, { x: 276.1, z: 160.3, yaw: -1.42 })
const rowTwelve = seats.find((s) => s.key === 'desk-11-1-0')!
Object.assign(rowTwelve, { x: 418.88, z: 98.3, yaw: 1.286 })
export const occupiedSeats = [rowEight, rowTwelve]
for (const x of rear)
  for (const s of [-1, 1]) for (const z of [199, 215]) seat(x + s * 13.6, z, (s * Math.PI) / 2, 'desk')
for (const [i, x] of islands.entries())
  for (const s of [-1, 1])
    for (const [j, z] of [28, 46, 63].entries())
      seat(x + s * 14, z, (s * Math.PI) / 2, 'team', 'team-' + i + '-' + s + '-' + j)

// These stations have chairs pulled up to the keyboard. Their rendering and
// collision share a single placement, including the alternate seat at D 14.
export const nightSeats = [
  'desk-9-1-0',
  'desk-10-1-0',
  'desk-12-1-0',
  'team-4-1-2',
  'team-5-1-2',
  'desk-8-1-2',
  'desk-7--1-1',
  'desk-6-1-4',
  'team-3--1-1',
  'desk-13--1-2',
] as const
export const spareSeat = 'desk-13-1-0'
for (const key of [...nightSeats, spareSeat]) {
  const chair = seats.find((p) => p.key === key)!
  const single = key.startsWith('desk-8-') || key.startsWith('desk-7-')
  chair.x -= Math.sign(chair.yaw) * (chair.kind === 'team' ? 2.8 : single ? 3.35 : 3.05)
}
for (const [i, [x, z, r, b]] of tables.entries()) {
  const k = i >= 6 ? 'lounge' : 'conference'
  if (i <= 2) {
    const n = i === 0 ? 5 : 6
    for (const s of [-1, 1])
      for (let j = 0; j < n; j++)
        seat(
          x + ((j + 0.5) * (r - x)) / n,
          s === 1 ? b + 5 : z - 5,
          s === 1 ? 0 : Math.PI,
          k,
          'meet-' + i + '-' + s + '-' + j,
        )
    if (!i)
      for (const s of [-1, 1])
        for (const a of [41, 50]) seat(s === 1 ? r + 5 : x - 5, a, (s * Math.PI) / 2, k)
  } else if (i < 8) {
    const n = i < 5 ? 3 : i === 6 ? 5 : 3
    for (const s of [-1, 1])
      for (let j = 0; j < n; j++)
        seat(s === 1 ? r + 5 : x - 5, z + ((j + 0.5) * (b - z)) / n, (s * Math.PI) / 2, k)
  } else seat((x + r) / 2, 111, 0, k)
}
