import * as T from 'three'
import { M, X, Z } from './plan'

const width = 1424,
  height = 572
export const atlasBounds = new T.Vector4(X(0), Z(0), M * 712, M * 286)
/** Light and floor contact data in plan space. RGB stores a tinted soft pool per
 * ceiling fixture. Alpha stores the product of all nearby footprint shadows. */
export class Bake {
  private pixels = new Float32Array(width * height * 4)
  private contact = new Uint8Array(width * height).fill(255)
  desk(x: number, z: number, w: number, d: number, strength: number, soft = 0.24) {
    const px = ((x - atlasBounds.x) * 2) / M,
      pz = ((z - atlasBounds.y) * 2) / M,
      rx = w / M,
      rz = d / M,
      fall = (soft * 2) / M
    for (let y = Math.max(0, Math.floor(pz - rz - fall)); y < Math.min(height, pz + rz + fall); y++) {
      for (let u = Math.max(0, Math.floor(px - rx - fall)); u < Math.min(width, px + rx + fall); u++) {
        const dx = Math.max(0, Math.abs(u + 0.5 - px) - rx),
          dz = Math.max(0, Math.abs(y + 0.5 - pz) - rz)
        const k = Math.max(0, 1 - Math.sqrt(dx * dx + dz * dz) / fall)
        this.contact[y * width + u] *= 1 - strength * k * k
      }
    }
  }
  contactMap() {
    const tex = new T.DataTexture(this.contact, width, height, T.RedFormat)
    tex.magFilter = tex.minFilter = T.LinearFilter
    tex.needsUpdate = true
    return tex
  }
  constructor() {
    for (let i = 3; i < this.pixels.length; i += 4) this.pixels[i] = 1
  }
  light(x: number, z: number, r: number, intensity: number, rgb = [0.69, 0.88, 1], aspect = 1) {
    const px = ((x - atlasBounds.x) * 2) / M,
      pz = ((z - atlasBounds.y) * 2) / M,
      rx = (r * 2) / M,
      rz = rx * aspect
    const x0 = Math.max(0, Math.floor(px - rx)),
      x1 = Math.min(width, Math.ceil(px + rx))
    const y0 = Math.max(0, Math.floor(pz - rz)),
      y1 = Math.min(height, Math.ceil(pz + rz))
    for (let y = y0; y < y1; y++)
      for (let xx = x0; xx < x1; xx++) {
        const d = ((xx - px) / rx) ** 2 + ((y - pz) / rz) ** 2
        if (d >= 1) continue
        const v = (intensity * (1 - d) ** 3) / (1 + d * 3)
        const i = (y * width + xx) * 4
        this.pixels[i] += v * rgb[0]
        this.pixels[i + 1] += v * rgb[1]
        this.pixels[i + 2] += v * rgb[2]
      }
  }
  shadow(x: number, z: number, sx: number, sz: number, soft = 0.4, opacity = 0.65) {
    const px = ((x - atlasBounds.x) * 2) / M,
      pz = ((z - atlasBounds.y) * 2) / M,
      rx = sx / M,
      rz = sz / M,
      s = (soft * 2) / M
    const x0 = Math.max(0, Math.floor(px - rx - s)),
      x1 = Math.min(width, Math.ceil(px + rx + s))
    const y0 = Math.max(0, Math.floor(pz - rz - s)),
      y1 = Math.min(height, Math.ceil(pz + rz + s))
    for (let y = y0; y < y1; y++)
      for (let xx = x0; xx < x1; xx++) {
        const dx = Math.max(0, Math.abs(xx - px) - rx),
          dy = Math.max(0, Math.abs(y - pz) - rz)
        const k = Math.min(1, Math.sqrt(dx * dx + dy * dy) / s)
        this.pixels[(y * width + xx) * 4 + 3] *= 1 - opacity * (1 - k * k * (3 - 2 * k))
      }
  }
  finish() {
    const data = new Uint8Array(this.pixels.length)
    for (let i = 0; i < data.length; i++)
      data[i] = Math.min(255, Math.max(0, this.pixels[i] * (i % 4 === 3 ? 255 : 140)))
    this.pixels = new Float32Array()
    const tex = new T.DataTexture(data, width, height, T.RGBAFormat)
    tex.magFilter = tex.minFilter = T.LinearFilter
    tex.needsUpdate = true
    return tex
  }
}

export const vertex = `
#ifdef TAILOR
 attribute vec3 tones;
#endif
#ifdef PORTRAIT
 attribute vec4 pigment;
 varying vec4 vPigment;
#endif
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec3 vC;
uniform vec3 base;
void main(){
 vec4 p=vec4(position,1.);
 vec3 n=normal;
 vC=base;
 #ifdef TAILOR
  vC=tones;
 #endif
 #ifdef PORTRAIT
  vPigment=pigment;
 #endif
 #ifdef USE_INSTANCING
   p=instanceMatrix*p;
   mat3 m=mat3(instanceMatrix);
   n=m*(n/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
 #endif
 #ifdef USE_INSTANCING_COLOR
   vC=instanceColor;
 #endif
 vec4 world=modelMatrix*p;
 vWorld=world.xyz;
 vN=normalize(mat3(modelMatrix)*n);
 vUv=uv;
 gl_Position=projectionMatrix*viewMatrix*world;
}
`

export const fragment = `
#ifdef PORTRAIT
 varying vec4 vPigment;
#endif
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec3 vC;
uniform vec3 base;
uniform sampler2D atlas;
uniform sampler2D deskMap;
uniform sampler2D paint;
uniform sampler2D noiseMap;
uniform sampler2D mirror;
uniform vec4 extent;
uniform vec2 res;
uniform float reflection;
uniform float flash;
uniform float power;
uniform float opacity;
uniform float frequency;
uniform float high;
uniform vec3 glowPos;
uniform vec3 glowTint;
void main(){
 vec3 n=normalize(vN);
 vec3 ray=cameraPosition-vWorld;
 float dist=length(ray);
 vec3 v=normalize(ray);
 vec2 p=(vWorld.xz-extent.xy)/extent.zw;
 vec4 a=texture2D(atlas,p);
 vec3 c=vC;
 float alpha=opacity;
 float lum=power;
 if(c.r<0.){c.r=-c.r-.001;lum=1.;}
 #ifdef PAINT
  vec4 t=texture2D(paint,vUv);
  #ifdef PORTRAIT
    c=mix(vPigment.rgb,t.rgb*base,vPigment.a);
  #else
    c*=t.rgb;
  #endif
  alpha*=t.a;
  if(alpha<.018)discard;
 #endif
 #ifdef SURFACE
  vec2 uv=vWorld.xz/frequency;
  vec3 pixel=texture2D(paint,uv).rgb;
  c*=pixel;
 #endif
 float y=clamp(vWorld.y/3.05,0.,1.);
 float ao=mix(a.a,1.,smoothstep(0.,1.0,vWorld.y));
 if(abs(vWorld.y-.759)<.004 && n.y>.97){
  ao*=texture2D(deskMap,p).r;
 }
 float nd=clamp(.78+.29*n.y+.077*n.x-.043*n.z,.35,1.1);
 float nearLamp=1.-smoothstep(1.6,5.,length((vWorld.xz-vec2(20.,0.))*vec2(.73,1.)));
 float fade=1.+(flash-1.)*nearLamp;
 vec3 pool=a.rgb*vec3(1.34,1.67,1.48)*fade;
 vec3 ambient=vec3(.107,.159,.183);
 float edge=1.-.23*smoothstep(2.81,3.05,vWorld.y);
 vec3 light=(ambient+pool*(.78+.38*y))*nd*edge;
 float noise=texture2D(noiseMap,vec2(vWorld.x+vWorld.z,vWorld.y+vWorld.z*.25)*.49).r;
 float f=1.-abs(dot(v,n));
 vec3 col=c*light*ao;
 // Glancing response of the metal and laminate, with slight cool indirect light.
 float glint=pow(max(dot(reflect(-v,n),normalize(vec3(.1,1.,-.18))),0.),13.);
 col+=glint*vec3(.029,.045,.047)*pool.g*ao;
 if(vWorld.y<.78 && n.y<-.6)col*=.48;
 col+=vec3(.032,.052,.064)*(f*f*f)*(.4+pool.g)*ao;
 col*=.955+noise*.09;
 vec3 glowDelta=vWorld-glowPos;
 col+=glowTint*max(0.,1.-length(glowDelta*vec3(.7,1.,.7))*.44)*(.18+c*.75);
 #ifdef FLOOR
  if(reflection>.01){
   vec2 s=gl_FragCoord.xy/res;s.y=1.-s.y;
   float grain=texture2D(noiseMap,vWorld.xz*.085).r;
   float rough=(.002+.004*grain)*min(1.,dist*.33);
   s+=vec2(noise-.5,grain-.5)*rough;
   vec3 ref=texture2D(mirror,s).rgb;
   if(high>.5){
    vec2 a1=vec2(rough*.33,rough*1.21);
    vec2 a2=vec2(rough*.25,-rough*1.38);
    ref=.36*ref+.16*(texture2D(mirror,s+a1).rgb+texture2D(mirror,s-a1).rgb+texture2D(mirror,s+a2).rgb+texture2D(mirror,s-a2).rgb);
   }
   col*=.80;
   col+=ref*(.15+.48*f*f)*(.48+pixel.r)*reflection*ao;
  }
 #endif
 #ifdef GLASS
  float g=pow(f,2.);
  col=vec3(.245,.385,.43)+vec3(.17,.23,.26)*g;
  alpha=(.092+.30*g);
  float bands=mod(vWorld.y,.045);
  if(vWorld.y>1.07&&vWorld.y<1.32&&bands<.019)alpha+=.25;
  if(abs(vWorld.y-1.055)<.006||abs(vWorld.y-1.338)<.006)alpha+=.45;
  vec3 r=reflect(-v,n);
  float u=vWorld.x+vWorld.z+(3.05-vWorld.y)*dot(r.xz,vec2(1.))/max(r.y,.05);
  if(r.y>0.) {
   float spot=(1.-smoothstep(.09,.27,abs(fract(u/4.75)-.5)));
   alpha+=.08*spot*smoothstep(.01,.18,r.y);
  }
 #endif
 #ifdef PANEL
  float center=1.-smoothstep(.36,.53,max(abs(vUv.x-.5),abs(vUv.y-.5)));
  c*=.87+center*.13;
 #endif
 col=mix(col,c,lum);
 #if defined(PORTRAIT) || defined(TAILOR)
  // White fabric and faces should retain detail even under the bright fixture at D08.
  float peak=max(max(col.r,col.g),col.b);
  float excess=max(0.,peak-.43);
  if(excess>0.) col*=(.43+excess/(1.+3.8*excess))/peak;
 #endif
 float fog=1.-exp(-dist*(.017+.001*min(dist,30.)));
 fog*=1.-lum*.33;
 col=mix(col,vec3(.028,.084,.099),fog);
 gl_FragColor=vec4(col,alpha);
}
`

export function color(c: number, lit = false) {
  const v = new T.Color().setRGB(((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255)
  if (lit) v.r = -v.r - 0.001
  return v
}
