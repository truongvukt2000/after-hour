import { STAGES, DEFAULT_CHANCE } from '../game/engine'
import { type Game } from '../game/game'
import { viewpoint } from '../world/events'
import { makeGreybox } from '../world/greybox'
import { mapImage } from './map'
import { $ } from './interface'
import { M } from '../world/plan'
import * as T from 'three'

declare global {
  interface Window {
    afterHours?: Game
  }
}

export function debugTools(game: Game) {
  window.afterHours = game
  document.body.insertAdjacentHTML(
    'beforeend',
    `<style>
 #dev{position:fixed;top:12px;right:12px;z-index:50;background:#081519f5;padding:15px;color:#ddecee;max-height:93dvh;overflow:auto;width:min(365px,94vw);font:13px/1.43 monospace;touch-action:pan-y;border:1px solid #42646a}
 #dev button,#dev select,#dev input{background:#213939;color:#e7fbf8;border:1px solid #416366;padding:6px 8px;margin:4px 0}
 #dev a{color:#a1efd5}#dev input{width:83px}#dev [type=checkbox]{width:18px;height:18px;vertical-align:middle}#dev [type=checkbox]:after{display:none}#dev [type=checkbox]:checked{background:#66c6bf}
 #dev select{width:100%}#dev pre{white-space:pre-wrap;user-select:text}#dev .plan{margin:8px auto}
 #dev-toggle{position:fixed;top:6px;left:50%;color:white;z-index:52;background:#070f12c9;border:1px solid #68858b;padding:6px;font:12px monospace}
 </style>
 <button id="dev-toggle">F2 · DEV</button>
 <aside id="dev" hidden>
  <strong>AFTER HOURS / DEBUG</strong>
  <select id="event-id" aria-label="Hiện tượng"><option value="random">Ngẫu nhiên</option><option value="">Bình thường</option>${game.engine.items.map((a) => '<option value="' + a.id + '">' + a.difficulty + ' · ' + a.id + ' · ' + a.zone + '</option>').join('')}</select>
  Seed <input id="seed" type="number" value="818"> Tỷ lệ % <input id="chance" type="number" value="${Math.round(DEFAULT_CHANCE * 100)}" min="0" max="100"><br>
  Chuỗi <input id="level" type="number" min="0" max="7" value="0"> <label><input type="checkbox" id="box-mode"> Khối xám</label><br>
  <button id="use">Áp dụng</button> <button id="jump">Góc quan sát</button> <button id="resumeDev">Đóng</button>
  <pre id="sample"></pre>
  ${mapImage()}
  <div id="detail"></div>
 </aside>`,
  )
  const panel = $('dev')
  function close() {
    panel.hidden = true
    game.debugOpen = false
    if (game.active) {
      game.controls.request()
      game.sound.play(true)
    }
  }
  function toggle() {
    if (!panel.hidden) {
      close()
      return
    }
    game.debugOpen = true
    game.controls.release()
    game.sound.play(false)
    panel.hidden = false
  }
  window.addEventListener('keydown', (ev) => {
    if (ev.code === 'F2') {
      ev.preventDefault()
      toggle()
    }
    if (ev.code === 'Escape' && !panel.hidden) close()
  })
  $('dev-toggle').onclick = toggle
  $('resumeDev').onclick = close
  let grey: T.Scene | undefined
  function set(jump: boolean) {
    const value = (id: string) => $<HTMLInputElement>(id).value
    const id = value('event-id')
    game.engine.chance = T.MathUtils.clamp(+value('chance') / 100, 0, 1)
    game.engine.reseed(+value('seed'))
    if ($<HTMLInputElement>('box-mode').checked) {
      if (!grey) {
        grey = new T.Scene()
        grey.add(makeGreybox())
      }
      game.debugScene = grey
    } else game.debugScene = undefined
    game.scenario(id === 'random' ? undefined : id || null, Math.trunc(+value('level')))
    if (jump) {
      const v = game.office.events.views.get(game.run.anomaly ?? id)
      if (v) {
        const { x, z, yaw, pitch } = viewpoint(v)
        Object.assign(game.player, { position: { x, z }, yaw, pitch })
        game.gates.armed = true
      }
    }
    close()
  }
  $('use').onclick = () => set(false)
  $('jump').onclick = () => set(true)
  game.debugUpdate = () => {
    if (panel.hidden) return
    const pos = game.player.position,
      a = game.engine.current
    const { triangles, calls, width, height } = game.renderer.stats
    const x = 296.5 + pos.x / M,
      z = 81 + pos.z / M
    $('sample').textContent = [
      game.run.phase + ' · lần chơi ' + game.run.round + ' · ' + game.run.progress + '/8',
      game.run.phase === 'round'
        ? 'Lượt ' +
          (game.run.progress + 1) +
          ' · ' +
          Object.entries(STAGES[game.run.progress])
            .map(([d, p]) => d + ' ' + Math.round(p * 100) + '%')
            .join(' / ')
        : '—',
      'Cổng A ' + (game.gates.armed ? 'sẵn sàng' : 'khóa') + ' · ' + (game.transition ?? '—'),
      'Hiện tượng ' + (a?.id ?? '—') + ' · ' + game.engine.elapsed.toFixed(2) + ' s',
      'x ' + x.toFixed(1) + '   z ' + z.toFixed(1) + '   yaw ' + game.player.yaw.toFixed(2),
      width + '×' + height + ' · ' + triangles + ' tris · ' + calls + ' draw calls',
    ].join('\n')
    $('detail').textContent = a ? a.difficulty + ' · ' + a.description : 'Văn phòng bình thường'
    const p = panel.querySelector('#map-player')!
    p.setAttribute('visibility', 'visible')
    p.setAttribute('cx', String(x))
    p.setAttribute('cy', String(z))
  }
  if (new URLSearchParams(location.search).get('debug') === '1') toggle()
}
