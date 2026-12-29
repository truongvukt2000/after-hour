import * as T from 'three'
import { atlasBounds, Bake, color, fragment, vertex } from './lighting'
import { X, Z, M, H, type Rect } from './plan'
import { randomStream } from '../game/engine'

export type Brush = CanvasRenderingContext2D
export function draw(w: number, h: number, fn: (c: Brush, w: number, h: number) => void, wrap = false) {
  const cv = document.createElement('canvas')
  cv.width = w
  cv.height = h
  fn(cv.getContext('2d')!, w, h)
  const tex = new T.CanvasTexture(cv)
  if (wrap) tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.anisotropy = 4
  return tex
}
const geometry = {
  box: new T.BoxGeometry(),
  cylinder: new T.CylinderGeometry(0.5, 0.5, 1, 12),
  stem: new T.CylinderGeometry(0.5, 0.5, 1, 6),
  round: new T.SphereGeometry(0.5, 12, 9),
  card: new T.PlaneGeometry(),
  pot: new T.CylinderGeometry(0.5, 0.37, 1, 16),
  leaf: new T.SphereGeometry(0.5, 6, 4),
  tire: new T.TorusGeometry(0.4375, 0.0625, 6, 24),
}
type Shape = keyof typeof geometry
type Part = { m: T.Matrix4; c: T.Color; who: Model; batch?: T.InstancedMesh; i: number }
const matrix = new T.Matrix4(),
  scl = new T.Vector3()
const blank = new T.Matrix4().makeScale(0, 0, 0).setPosition(0, -100, 0)
export class Model {
  readonly obj = new T.Object3D()
  private parts: Part[] = []
  constructor(
    private studio: Studio,
    x = 0,
    y = 0,
    z = 0,
    yaw = 0,
    readonly dynamic = false,
  ) {
    this.obj.position.set(x, y, z)
    this.obj.rotation.y = yaw
  }
  get position() {
    return this.obj.position
  }
  get rotation() {
    return this.obj.rotation
  }
  get visible() {
    return this.obj.visible
  }
  set visible(v: boolean) {
    this.obj.visible = v
    this.sync()
  }
  sync() {
    this.obj.updateMatrix()
    for (const p of this.parts) {
      if (p.batch) {
        p.batch.setMatrixAt(p.i, this.obj.visible ? matrix.multiplyMatrices(this.obj.matrix, p.m) : blank)
        p.batch.instanceMatrix.needsUpdate = true
      }
    }
  }
  part(
    shape: Shape,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
    ax = 0,
    ay = 0,
    az = 0,
    lit = false,
    mat?: T.ShaderMaterial,
  ) {
    const q = new T.Quaternion().setFromEuler(new T.Euler(ax, ay, az, 'YXZ'))
    const m = new T.Matrix4().compose(new T.Vector3(x, y, z), q, scl.set(w, h, d))
    const p: Part = { who: this, m, c: color(c, lit), i: 0 }
    this.parts.push(p)
    this.studio.enqueue(shape, p, mat)
    return this
  }
  box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
    ay = 0,
    ax = 0,
    az = 0,
    lit = false,
  ) {
    return this.part('box', x, y, z, w, h, d, c, ax, ay, az, lit)
  }
  bulb(x: number, y: number, z: number, w: number, h: number, d: number, c: number, ay = 0, ax = 0) {
    return this.box(x, y, z, w, h, d, c, ay, ax, 0, true)
  }
  ell(x: number, y: number, z: number, w: number, h: number, d: number, c: number, ay = 0, ax = 0, az = 0) {
    return this.part('round', x, y, z, w, h, d, c, ax, ay, az)
  }
  cyl(x: number, y: number, z: number, w: number, h: number, d: number, c: number, ax = 0, az = 0) {
    return this.part('cylinder', x, y, z, w, h, d, c, ax, 0, az)
  }
  card(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    mat: T.ShaderMaterial,
    yaw = 0,
    ax = 0,
    c = 0xffffff,
  ) {
    return this.part('card', x, y, z, w, h, 1, c, ax, yaw, 0, false, mat)
  }
  rod(a: number[], b: number[], rad: number, c: number) {
    const v = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2])
    const len = v.length()
    const e = new T.Euler().setFromQuaternion(
      new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()),
      'YXZ',
    )
    return this.part(
      'stem',
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      rad,
      len,
      rad,
      c,
      e.x,
      e.y,
      e.z,
    )
  }
}
type Bucket = { shape: Shape; mat: T.ShaderMaterial; parts: Part[] }
export class Studio {
  readonly scene = new T.Scene()
  readonly bake = new Bake()
  readonly rnd = randomStream(1986)
  readonly common = {
    deskMap: { value: null as null | T.DataTexture },
    atlas: { value: null as null | T.DataTexture },
    extent: { value: atlasBounds },
    flash: { value: 1 },
    mirror: { value: null as null | T.Texture },
    reflection: { value: 0 },
    res: { value: new T.Vector2(1, 1) },
    high: { value: 1 },
    glowPos: { value: new T.Vector3(0, -10, 0) },
    glowTint: { value: new T.Vector3() },
    noiseMap: {
      value: draw(
        256,
        256,
        (c, w, h) => {
          const d = c.createImageData(w, h)
          for (let i = 0; i < d.data.length; i += 4) {
            d.data[i] = d.data[i + 1] = d.data[i + 2] = this.rnd() * 255
            d.data[i + 3] = 255
          }
          c.putImageData(d, 0, 0)
        },
        true,
      ),
    },
  }
  readonly floors = new T.Group()
  readonly glass = this.shader(null, 0, 0, { GLASS: 1 }, true)
  readonly standard = this.shader()
  readonly base = new Model(this)
  private buckets = new Map<string, Bucket>()
  private textures = new Map<string, T.ShaderMaterial>()
  constructor() {
    this.scene.background = new T.Color(0x0b131e)
    this.scene.add(this.floors)
  }
  shader(
    tex: T.Texture | null = null,
    lum = 0,
    freq = 0,
    flags: Record<string, number> = {},
    transparent = false,
  ) {
    const defines = { ...(tex ? (freq ? { SURFACE: 1 } : { PAINT: 1 }) : {}), ...flags }
    return new T.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      defines,
      transparent,
      depthWrite: !transparent,
      side: flags.GLASS ? T.DoubleSide : T.FrontSide,
      forceSinglePass: true,
      uniforms: {
        ...this.common,
        paint: { value: tex },
        base: { value: new T.Vector3(1, 1, 1) },
        power: { value: lum },
        opacity: { value: 1 },
        frequency: { value: freq || 1 },
      },
    })
  }
  label(
    key: string,
    w: number,
    h: number,
    fn: (c: Brush, w: number, h: number) => void,
    lum = 0.4,
    transparent = false,
  ) {
    if (!this.textures.has(key))
      this.textures.set(key, this.shader(draw(w, h, fn), lum, 0, {}, transparent))
    return this.textures.get(key)!
  }
  actor(x: number, y: number, z: number, yaw = 0) {
    return new Model(this, x, y, z, yaw, true)
  }
  at(x: number, y: number, z: number, yaw = 0) {
    return new Model(this, x, y, z, yaw)
  }
  block([x, z, r, b]: Rect, y: number, h: number, c: number, margin = 0) {
    this.base.box(
      X((x + r) / 2),
      y,
      Z((z + b) / 2),
      Math.max(0.065, M * (r - x) + margin),
      h,
      Math.max(0.065, M * (b - z) + margin),
      c,
    )
  }
  ground(rect: Rect, mat: T.ShaderMaterial, y = 0, ceil = false) {
    const [x, z, r, b] = rect
    const g = new T.Mesh(geometry.card, mat)
    g.position.set(X((x + r) / 2), ceil ? H : y, Z((z + b) / 2))
    g.rotation.x = ceil ? Math.PI / 2 : -Math.PI / 2
    g.scale.set(M * (r - x), M * (b - z), 1)
    if (ceil) this.scene.add(g)
    else this.floors.add(g)
  }
  shade([x, z, r, b]: Rect, soft = 0.48, intensity = 0.78) {
    this.bake.shadow(X((x + r) / 2), Z((z + b) / 2), M * (r - x), M * (b - z), soft, intensity)
  }
  enqueue(shape: Shape, p: Part, mat = this.standard) {
    const v = p.who.position,
      center = p.m.elements
    const region = p.who.dynamic
      ? 'dyn'
      : mat === this.standard
        ? Math.floor((v.x + center[12]) / 13) + ',' + Math.floor((v.z + center[14]) / 14)
        : 'labels'
    const key = shape + ':' + mat.uuid + ':' + region
    if (!this.buckets.has(key)) this.buckets.set(key, { shape, mat, parts: [] })
    this.buckets.get(key)!.parts.push(p)
  }
  finish() {
    this.common.atlas.value = this.bake.finish()
    this.common.deskMap.value = this.bake.contactMap()
    for (const { shape, mat, parts } of this.buckets.values()) {
      const batch = new T.InstancedMesh(geometry[shape], mat, parts.length)
      const dynamic = parts[0].who.dynamic
      if (dynamic) {
        batch.frustumCulled = false
        batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
      }
      parts.forEach((p, i) => {
        p.who.obj.updateMatrix()
        batch.setMatrixAt(i, p.who.visible ? matrix.multiplyMatrices(p.who.obj.matrix, p.m) : blank)
        batch.setColorAt(i, p.c)
        if (dynamic) {
          p.i = i
          p.batch = batch
        }
      })
      if (!dynamic) batch.computeBoundingSphere()
      this.scene.add(batch)
    }
    this.buckets.clear()
  }
}
