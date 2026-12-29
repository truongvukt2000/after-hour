import {
  contour,
  cores,
  lines,
  tables,
  desktopRects,
  rear,
  islands,
  glass,
  route,
  type Rect,
} from '../world/plan'
export function mapImage() {
  const rect = ([x, z, b, d]: Rect) =>
    '<rect x="' + x + '" y="' + z + '" width="' + (b - x) + '" height="' + (d - z) + '" rx="1"/>'
  const line = ([x, z, b, d]: Rect) => '<path d="M' + x + ' ' + z + 'L' + b + ' ' + d + '"/>'
  return `<svg viewBox="5 0 716 301" class="plan" role="img" aria-label="Sơ đồ đi từ A, sang trái một đoạn, đi lên giữa hai cụm bàn, rẽ phải tới B">
  <polygon points="${contour.map((p) => p.join(',')).join(' ')}" fill="#1c3034" stroke="#6b8986" stroke-width="2"/>
  <g fill="#101c21">${cores.map(rect).join('')}</g>
  <g fill="#496568">${[...tables, ...desktopRects, ...rear.map((x): Rect => [x - 8, 191, x + 8, 223]), ...islands.map((x): Rect => [x - 8, 22, x + 8, 67])].map(rect).join('')}</g>
  <g stroke="#91a9a6" stroke-width="2">${[...glass, ...lines].map(line).join('')}</g>
  <polyline stroke="#91f2d6" stroke-width="5.5" fill="none" stroke-linejoin="round" points="${route.map((p) => p.join(',')).join(' ')}"/>
  <g fill="#92f2da"><path d="M285 134l11.5-22 11 22zM454 69l22 12-22 12z"/><circle cx="689" cy="81" r="19"/></g>
  <circle cx="308" cy="255" r="19" fill="#ffc28a"/>
  <g font-size="24" fill="#0d1c20" text-anchor="middle" font-weight="800"><text x="308" y="263">A</text><text x="689" y="89">B</text></g>
  <circle id="map-player" r="6" cx="308" cy="240" fill="white" visibility="hidden"/>
 </svg>`
}
