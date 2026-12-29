import * as T from 'three'
import type { Quality } from '../game/settings'
import { Studio } from './studio'

/** GPU-only mirror pass for polished tile. The camera is reflected vertically.
 * Sampling is disabled while rendering this pass, to avoid a texture feedback loop. */
export class Renderer {
  readonly gpu: T.WebGLRenderer
  readonly camera = new T.PerspectiveCamera(68, 1, 0.035, 102)
  private mirrored = this.camera.clone()
  private reflection = new T.WebGLRenderTarget(1, 1, { depthBuffer: true })
  private target = new T.WebGLRenderTarget(1, 1, { depthBuffer: true })
  private orthographic = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private overlay = new T.Scene()
  private highlights = new T.WebGLRenderTarget(1, 1, {
    depthBuffer: false,
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  })
  private downsample = new T.Scene()
  private selectLights = new T.ShaderMaterial({
    depthWrite: false,
    depthTest: false,
    uniforms: { frame: { value: this.target.texture }, texel: { value: new T.Vector2() } },
    vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `varying vec2 u;uniform sampler2D frame;uniform vec2 texel;
   vec3 bright(vec2 p){
    vec3 col=texture2D(frame,p).rgb;
    return col*smoothstep(.43,.93,max(max(col.r,col.g),col.b));
   }
   void main(){
    vec2 d=texel*1.04;
    gl_FragColor=vec4(.25*(bright(u-d)+bright(u+d)+bright(u+vec2(d.x,-d.y))+bright(u+vec2(-d.x,d.y))),1.);
   }`,
  })
  private quad = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      frame: { value: this.target.texture },
      glow: { value: this.highlights.texture },
      clock: { value: 0 },
      shape: { value: new T.Vector2() },
      intensity: { value: 1 },
    },
    vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
   uniform sampler2D frame;
   uniform sampler2D glow;
   uniform float clock;
   uniform vec2 shape;
   uniform float intensity;
   varying vec2 u;
   float rand(vec2 p){return fract(52.982 * fract(dot(p,vec2(.06711056,.00583715))));}
   void main(){
    vec3 c=texture2D(frame,u).rgb;
    vec2 frag=u-.5;
    float d=dot(frag,frag);
    if(intensity>.45){
     vec3 b=textureLod(glow,u,1.25).rgb*.175+textureLod(glow,u,2.87).rgb*.31
        +textureLod(glow,u,4.29).rgb*.52+textureLod(glow,u,5.4).rgb*.62;
     c+=b*vec3(.61,.91,.95);
    }
    c=max(c-.019,0.)*1.062+vec3(.004,.011,.015);
    c*=1.018-.75*d;
    c+=.022*(rand(gl_FragCoord.xy+fract(clock)*234.)-.5);
    gl_FragColor=vec4(c,1.);
   }`,
  })
  private frames = 0
  private lastCam = ''
  private quality: Quality = 'high'
  private lowPower = false
  stats = { triangles: 0, calls: 0, width: 0, height: 0 }
  constructor(
    readonly canvas: HTMLCanvasElement,
    readonly studio: Studio,
  ) {
    this.gpu = new T.WebGLRenderer({
      canvas,
      powerPreference: 'high-performance',
      alpha: false,
      antialias: false,
    })
    this.gpu.info.autoReset = false
    const screen = new T.PlaneGeometry(2, 2)
    this.overlay.add(new T.Mesh(screen, this.quad))
    this.downsample.add(new T.Mesh(screen, this.selectLights))
    const ctx = this.gpu.getContext(),
      ext = ctx.getExtension('WEBGL_debug_renderer_info')
    this.lowPower = !!(ext && /swiftshader|llvmpipe/i.test(ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL)))
  }
  resize(q: Quality) {
    this.quality = q
    const w = innerWidth,
      h = innerHeight
    const v = q === 'high' ? 1 : q === 'medium' ? 0.82 : 0.62
    const max = q === 'high' ? 2073600 : q === 'medium' ? 1152000 : 580000
    const ratio = Math.min(devicePixelRatio * v, Math.sqrt(max / (w * h)), 1.5)
    this.camera.aspect = w / h
    this.camera.fov = this.camera.aspect < 1 ? 79 : 68
    this.camera.updateProjectionMatrix()
    this.gpu.setSize(w * ratio, h * ratio, false)
    const a = this.canvas.width,
      b = this.canvas.height
    this.highlights.setSize(Math.max(32, Math.floor(a / 4)), Math.max(32, Math.floor(b / 4)))
    this.selectLights.uniforms.texel.value.set(1 / a, 1 / b)
    this.target.setSize(a, b)
    this.target.samples = q === 'high' && !this.lowPower ? 2 : 0
    this.reflection.setSize(Math.max(16, Math.floor(a * 0.39)), Math.max(16, Math.floor(b * 0.39)))
    this.studio.common.res.value.set(a, b)
    this.studio.common.high.value = +(q === 'high')
    this.quad.uniforms.shape.value.set(a, b)
    this.quad.uniforms.intensity.value = q === 'low' ? 0 : 1
    this.lastCam = ''
    this.frames = 0
    this.stats.width = a
    this.stats.height = b
  }
  draw(time: number, scene = this.studio.scene) {
    const { camera, gpu, studio: s } = this
    gpu.info.reset()
    const mirror = scene === s.scene && this.quality !== 'low' && camera.rotation.x < 0.47
    const key = mirror ? [...camera.position, ...camera.quaternion].map((n) => n.toFixed(3)).join('|') : ''
    if (mirror && (key !== this.lastCam || this.frames % 12 === 0)) {
      this.mirrored.copy(camera)
      this.mirrored.position.y = -camera.position.y
      this.mirrored.rotation.set(-camera.rotation.x, camera.rotation.y, -camera.rotation.z, 'YXZ')
      s.floors.visible = false
      s.common.mirror.value = null
      s.common.reflection.value = 0
      gpu.setRenderTarget(this.reflection)
      gpu.render(scene, this.mirrored)
      s.floors.visible = true
      this.lastCam = key
    }
    s.common.reflection.value = mirror ? 1 : 0
    s.common.mirror.value = this.reflection.texture
    gpu.setRenderTarget(this.target)
    gpu.render(scene, camera)
    if (this.quality !== 'low') {
      gpu.setRenderTarget(this.highlights)
      gpu.render(this.downsample, this.orthographic)
    }
    this.quad.uniforms.clock.value = time
    gpu.setRenderTarget(null)
    gpu.render(this.overlay, this.orthographic)
    this.stats.calls = gpu.info.render.calls
    this.stats.triangles = gpu.info.render.triangles
    this.frames++
  }
}
