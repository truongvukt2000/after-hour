import * as T from 'three'
import { M, X, Z, H, cores, shell, hardRects, seats, contour, route, gateA, gateB, type Rect } from './plan'
export function makeGreybox() {
  const group = new T.Group(),
    geom = new T.BoxGeometry(1, 1, 1)
  const mesh = new T.InstancedMesh(geom, new T.MeshNormalMaterial({ flatShading: true }), 1000)
  let i = 0
  function box([x, z, r, b]: Rect, h: number, y = 0) {
    mesh.setMatrixAt(
      i++,
      new T.Matrix4()
        .makeScale(Math.max(0.09, Math.abs(x - r) * M), h, Math.max(0.09, Math.abs(z - b) * M))
        .setPosition(X((x + r) / 2), h / 2 + y, Z((z + b) / 2)),
    )
  }
  shell.forEach((r) => box(r, 0.05, -0.05))
  hardRects.forEach((r) => box(r, cores.includes(r) || r[0] === r[2] || r[1] === r[3] ? H : 0.77))
  seats.forEach(({ x, z }) => box([x - 2.75, z - 2.75, x + 2.75, z + 2.75], 0.93))
  contour.slice(1).forEach(([x, z], j) => box([...contour[j], x, z], H))
  mesh.count = i
  group.add(mesh)
  for (const p of [gateA, gateB]) {
    const g = new T.Mesh(new T.BoxGeometry(1, 2.3, 1), new T.MeshBasicMaterial({ color: 0xff9966 }))
    g.position.set(p.x, 1.15, p.z)
    group.add(g)
  }
  const path = route.map(([x, z]) => new T.Vector3(X(x), 0.03, Z(z)))
  group.add(
    new T.Line(new T.BufferGeometry().setFromPoints(path), new T.LineBasicMaterial({ color: 0xffffff })),
  )
  return group
}
