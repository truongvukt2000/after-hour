import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
type V = [number, number, number]
type Section = [height: number, width: number, depth: number, offset?: number]
// One merged mesh per articulated segment. Profiles start at the lower end.
export class Cloth {
  pieces: T.BufferGeometry[] = []
  add(g: T.BufferGeometry, c: number, p: V = [0, 0, 0], rot: V = [0, 0, 0]) {
    const geo = g.index ? g.toNonIndexed() : g
    const rgb = new T.Color().setRGB(((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255)
    const cols = new Float32Array(geo.getAttribute('position').count * 3)
    for (let i = 0; i < cols.length; i += 3) {
      cols[i] = rgb.r
      cols[i + 1] = rgb.g
      cols[i + 2] = rgb.b
    }
    geo.setAttribute('tones', new T.BufferAttribute(cols, 3))
    geo.deleteAttribute('uv')
    geo.applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(...rot, 'YXZ')))
    geo.translate(...p)
    this.pieces.push(geo)
    return this
  }
  orb(c: number, p: V, size: V, rot?: V) {
    return this.add(new T.SphereGeometry(0.5, 14, 10).scale(...size), c, p, rot)
  }
  box(c: number, p: V, size: V, rot?: V) {
    return this.add(new T.BoxGeometry(...size), c, p, rot)
  }
  strip(c: number, a: V, b: V, w: number) {
    const d = new T.Vector3(...b).sub(new T.Vector3(...a))
    const h = d.length(),
      m = new T.Vector3(...a).lerp(new T.Vector3(...b), 0.5)
    const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())
    return this.add(new T.BoxGeometry(w, h + 0.004, 0.005).applyQuaternion(q), c, m.toArray())
  }
  patch(c: number, a: V, b: V, d: V) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute([...a, ...b, ...d, ...a, ...d, ...b], 3))
    geo.computeVertexNormals()
    return this.add(geo, c)
  }
  form(c: number, rows: Section[], x = 0, wrinkle = 0) {
    const geo = new T.BufferGeometry(),
      pos: number[] = [],
      inds: number[] = [],
      sides = 30
    rows.forEach(([y, w, d, z], j) => {
      for (let i = 0; i < sides; i++) {
        const u = (i / sides) * 2 * Math.PI
        const fold = (Math.sin(11 * u + 4 * y) + 0.4 * Math.sin(17 * u - 13 * y)) * wrinkle
        pos.push(x + Math.sin(u) * (w * 0.5 + fold), y, (z || 0) + Math.cos(u) * (d * 0.5 + fold))
        if (j > 0) {
          const l = (j - 1) * sides + i,
            r = (j - 1) * sides + ((i + 1) % sides)
          inds.push(l, r, l + sides, l + sides, r, r + sides)
        }
      }
    })
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geo.setIndex(inds)
    geo.computeVertexNormals()
    return this.add(geo, c)
  }
  join(parent: T.Object3D, mat: T.Material, p: V = [0, 0, 0]) {
    const g = mergeGeometries(this.pieces, false)
    const mesh = new T.Mesh(g, mat)
    mesh.position.set(...p)
    parent.add(mesh)
    return mesh
  }
}
