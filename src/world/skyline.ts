import * as T from 'three'
import { randomStream } from '../game/engine'
import night from '../art/night-city.png'
import { X, Z } from './plan'
import type { Studio } from './studio'
import { draw } from './studio'

const panorama = new Image()
panorama.src = night
export const nighttimeReady = panorama.decode()

/** Camera-relative projected sky beyond the actual north windows. The façade
 * below it is in world space so the balcony edges and near offices have parallax. */
export function skyline(s: Studio) {
  const map = new T.Texture(panorama)
  map.wrapS = T.MirroredRepeatWrapping
  map.anisotropy = 4
  map.needsUpdate = true
  const sky = new T.Mesh(
    new T.SphereGeometry(2, 32, 18),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { photo: { value: map } },
      vertexShader: `
  varying vec3 direction;
  void main(){
   direction=position;
   vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
   gl_Position=clip.xyww;
  }`,
      fragmentShader: `
   varying vec3 direction;
   uniform sampler2D photo;
   void main(){
    vec3 dir=normalize(direction);
    vec2 uv=vec2(.474+atan(dir.x,-dir.z)*.478+cameraPosition.x*.0023,
       .502+asin(dir.y)*1.46+cameraPosition.y*.003);
    vec3 c=texture2D(photo,uv).rgb;
    c=mix(c,vec3(.018,.068,.138),smoothstep(.891,1.19,uv.y));
    c=mix(c,vec3(.021,.047,.074),1.-smoothstep(-.175,.075,uv.y));
    gl_FragColor=vec4(c*vec3(.81,.9,.97),1.);
   }`,
    }),
  )
  sky.name = 'Bờ sông · lớp đường chân trời'
  sky.frustumCulled = false
  sky.renderOrder = 200
  s.scene.add(sky)
  const rnd = randomStream(842)
  const façade = draw(
    768,
    1024,
    (c, w, h) => {
      c.fillStyle = '#08131f'
      c.fillRect(0, 0, w, h)
      for (let y = 0; y < h; y += 32)
        for (let x = 0; x < w; x += 19.2) {
          const lit = rnd() < 0.18
          const colors = lit
            ? ['#deb681', '#abc4dc', '#718790', '#77888d', '#464c45']
            : ['#102334', '#1b3043', '#0c1b28', '#0e1f2b']
          c.fillStyle = colors[Math.floor(rnd() * colors.length)]
          c.fillRect(x + 1, y + 4, 17, 20)
          c.fillStyle = lit ? '#d7edf89c' : '#6587a42a'
          c.fillRect(x + 1, y + 4, 17, 2)
          c.fillStyle = '#08131fb5'
          c.fillRect(x + 1, y + 17, 17, 7)
          if (rnd() > 0.41) c.fillRect(x + 1, y + 8, 8, 16)
          c.fillStyle = '#4e62732f'
          c.fillRect(x, y + 29, 19.2, 2)
        }
    },
    true,
  )
  const buildings = [
    [-36, 27, 10, 9, 5.4],
    [-21, 34, 8, 9, 1.1],
    [-16, 18, 5.9, 4.7, 3.6],
    [-11, 27, 4.88, 5.2, -1.57],
    [-3, 19, 8, 3.8, -2.16],
    [6, 29, 5.1, 8.3, -3.8],
    [15, 32, 5.4, 4.2, 2.64],
    [20, 22, 3.8, 4.7, 4.63],
    [29, 23, 5.9, 8.7, -1.47],
    [36, 30, 9, 6, 2.42],
    [48, 27, 7, 6, 6.4],
    [57, 24, 8.2, 7.6, 1.4],
  ]
  const near = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.ShaderMaterial({
      uniforms: { facade: { value: façade } },
      vertexShader: `
    varying vec3 pt;varying vec3 nor;
    void main(){
     vec4 pos=instanceMatrix*vec4(position,1.);
     pt=pos.xyz;nor=normal;
     gl_Position=projectionMatrix*viewMatrix*pos;
    }`,
      fragmentShader: `
    varying vec3 pt;varying vec3 nor;uniform sampler2D facade;
    void main(){
     vec2 st=vec2(pt.x+pt.z,pt.y)*vec2(.032,.026);
     vec3 tint=texture2D(facade,st).rgb;
     tint=mix(tint,vec3(.031,.072,.102),.29+.26*abs(nor.x));
     if(nor.y>.8)tint=vec3(.069,.113,.143);
     gl_FragColor=vec4(tint,1.);
    }`,
    }),
    buildings.length,
  )
  near.name = 'Tháp văn phòng · lớp gần'
  buildings.forEach(([x, dist, w, d, y], i) => {
    const z = Z(19) - dist
    near.setMatrixAt(i, new T.Matrix4().makeScale(w, 25, d).setPosition(x, y - 12.5, z))
    const roof = s.at(x, y, z)
    roof.box(0, 0.081, 0, w + 0.15, 0.162, d + 0.15, 0x132434)
    roof.box(-w * 0.24, 0.61, 0.16, w * 0.275, 1.12, d * 0.393, 0x24354a)
    roof.box(-w * 0.21, 1.8, 0, 0.049, 2.31, 0.049, 0x131d26)
    roof.bulb(-w * 0.21, 2.96, 0, 0.115, 0.082, 0.115, 0xff4b37)
    for (const side of [-1, 1]) {
      roof.bulb(side * w * 0.47, 0.2, d * 0.465, 0.074, 0.087, 0.075, 0xf84337)
      if (i % 3 === 0) roof.bulb(side * (w * 0.5 - 0.034), -6, d / 2 + 0.014, 0.067, 12, 0.023, 0x4972a1)
    }
  })
  s.scene.add(near)
  // Blue glass, subtle indoor reflections and edge seals. No opaque wall behind it.
  const glass = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `varying vec3 pos;void main(){pos=position;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
    fragmentShader: `
    varying vec3 pos;
    void main(){
     vec3 r=normalize(pos-cameraPosition);
     float edge=pow(1.-abs(r.z),2.);
     vec3 col=vec3(.10,.21,.245);float a=.055+.28*edge;
     if(r.y>.035){
      vec2 hit=pos.xz+vec2(r.x,-r.z)*(3.02-pos.y)/r.y;
      vec2 grid=abs(fract(hit/vec2(5.,4.1))-.5);
      float strip=(1.-smoothstep(.098,.16,grid.x))*(1.-smoothstep(.047,.11,grid.y));
      col+=vec3(.49,.62,.63)*strip;a+=.12*strip;
     }
     gl_FragColor=vec4(col,a);
    }`,
  })
  const glassGeo = new T.PlaneGeometry(73.81, 2.44)
  glassGeo.translate(X(361.5), 1.614, Z(19) - 0.012)
  const window = new T.Mesh(glassGeo, glass)
  window.renderOrder = -2
  window.name = 'Kính mặt bắc'
  s.scene.add(window)
}
