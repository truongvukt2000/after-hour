import { EASY_ROUNDS } from '../game/engine'
import { FLOOR_NUMBER } from '../world/plan'
import { icon } from './icons'
import { mapImage } from './map'
import { best, type Settings } from '../game/settings'
export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
export type Screen = 'main' | 'pause' | 'game' | 'win'
const action = (key: string, ico: string, label: string, major = false) =>
  `<button type="button" data-do="${key}" class="item ${major ? 'cta' : ''}">${icon(ico)}<span>${label}</span>${major ? '<kbd>ENTER ' + icon('enter') + '</kbd>' : ''}</button>`
const sound = `<button type="button" id="sound" data-do="sound" title="Bật hoặc tắt âm thanh" aria-label="Âm thanh">${icon('audio')}</button>`
const option = (value: string, label: string) =>
  `<button type="button" data-quality="${value}">${label}</button>`
const rules = `<div class="rules"><p><strong>Lượt đầu để ghi nhớ.</strong> Nhớ vị trí của 5 nhân viên và đồ vật trên đường đến B. Lượt này không tính điểm.</p>
 <p><b class="seal a">A</b><span>Thấy điều bất thường? Quay lại sảnh, đi qua cổng <strong>A</strong>.</span></p>
 <p><b class="seal b">B</b><span>Mọi thứ vẫn như cũ? Đi hết hành lang, qua cổng <strong>B</strong>.</span></p>
 <p>${EASY_ROUNDS} lượt tính điểm đầu chỉ có bất thường dễ. Độ khó tăng dần. Lượt 8 có thể bình thường hoặc rất khó. Đúng <strong>8 lượt liên tiếp</strong> để thoát. Sai, chuỗi về 0.</p></div>`
export function mount() {
  document.body.insertAdjacentHTML(
    'beforeend',
    `
 <div id="cover" aria-hidden="true"></div>
 <div id="shell" data-screen="main">
  <div id="hud" hidden>
   <div class="meter"><span id="score">00</span><i>/</i>08<div id="ticks">${'<b></b>'.repeat(8)}</div></div>
   <div id="touch">
    <button type="button" id="mobile-pause" aria-label="Tạm dừng" data-do="pause">${icon('pause')}</button>
    <div id="joystick"><i></i></div>
    <button type="button" id="run" aria-label="Chạy">${icon('run')}</button>
   </div>
   <div id="notice" role="status"></div>
  </div>
  <section id="main" class="page">
   <div class="intro">
    <div class="time mono"><b></b><span>00:00:00</span><i></i><span>TẦNG ${FLOOR_NUMBER}</span></div>
    <h1><span>AFTER</span><span>HOURS</span></h1>
    <div class="subtitle">VĂN PHÒNG VÔ TẬN</div>
    <div class="choices">
     ${action('play', 'play', 'Bắt đầu', true)}
     ${action('instructions', 'manual', 'Hướng dẫn')}
     ${action('settings', 'settings', 'Cài đặt')}
    </div>
   </div>
   <div class="tools">${sound}<button type="button" id="full" aria-label="Toàn màn hình" data-do="full" title="Toàn màn hình">${icon('full')}</button></div>
   <p class="phones">${icon('headset')} Nên đeo tai nghe khi chơi</p>
   <div class="personal"><span>KỶ LỤC</span><strong id="best">00</strong><i>/</i>08</div>
  </section>
  <section id="pause" class="page overlay" hidden>
   <div class="intro">
    <div class="time mono"><b></b> AFTER HOURS <i></i> <span id="run-info"></span></div>
    <h2>Tạm dừng</h2>
    <div class="choices">
     ${action('continue', 'play', 'Tiếp tục', true)}
     ${action('restart', 'reset', 'Chơi lại')}
     ${action('instructions', 'manual', 'Hướng dẫn')}
     ${action('settings', 'settings', 'Cài đặt')}
     ${action('quit', 'home', 'Menu chính')}
    </div>
   </div>
  </section>
  <section id="win" class="page overlay" hidden>
   <div class="intro">
    <div class="time mono"><b></b> 06:00:00 <i></i> 08 / 08</div>
    <h2>Đã thoát</h2>
    <p>Nắng sớm đã lên. Ca đêm kết thúc.</p>
    <div class="choices">${action('restart', 'reset', 'Chơi lại', true)}${action('quit', 'home', 'Menu chính')}</div>
   </div>
  </section>
  <div id="veil"></div>
  <div id="shade" hidden>
   <section class="sheet" id="instructions" role="dialog" aria-modal="true" aria-labelledby="manual-title" hidden>
    <h3 id="manual-title">Hướng dẫn</h3>
    <div class="how"><div>${mapImage()}<div class="legend"><span><b>A</b>Sảnh vào</span><span><b>B</b>Cuối hành lang</span></div></div>${rules}</div>
    <footer class="desktop-tips"><span><kbd>W A S D</kbd>Di chuyển</span><span><kbd>Chuột</kbd>Nhìn</span><span><kbd>Shift</kbd>Chạy</span><span><kbd>Esc</kbd>Tạm dừng</span></footer>
    <footer class="touch-tips">Dùng cần trái để đi, vuốt bên phải để nhìn. Chạm nút chạy để bật hoặc tắt. Nên xoay ngang điện thoại.</footer>
   </section>
   <section class="sheet" id="settings" role="dialog" aria-modal="true" aria-labelledby="prefs-title" hidden>
    <h3 id="prefs-title">Cài đặt</h3>
    <label class="field" for="sensitivity"><span>Độ nhạy góc nhìn</span><output id="sens-value"></output></label>
    <input id="sensitivity" type="range" min="10" max="250" step="5"/>
    <label class="field" for="volume"><span>Âm lượng</span><output id="vol-value"></output></label>
    <input id="volume" type="range" min="0" max="100"/>
    <div class="field quality"><span>Chất lượng đồ họa</span><div>${option('low', 'Thấp')}${option('medium', 'Vừa')}${option('high', 'Cao')}</div></div>
    <label class="field" for="bob"><span>Rung camera khi chạy</span><input id="bob" type="checkbox"/></label>
   </section>
   <button type="button" class="dismiss" aria-label="Đóng" data-do="close">${icon('close')}</button>
  </div>
  <div id="problem" hidden role="alert"></div>
 </div>`,
  )
  if (!document.fullscreenEnabled) $('full').hidden = true
  renderBest()
}
export function renderBest() {
  $('best').textContent = String(best()).padStart(2, '0')
}
export function applyUI(p: Settings) {
  const sens = $<HTMLInputElement>('sensitivity'),
    vol = $<HTMLInputElement>('volume')
  sens.value = String(p.sensitivity * 100)
  vol.value = String(Math.round(p.volume * 100))
  $('sens-value').textContent = p.sensitivity.toFixed(2) + '×'
  $('vol-value').textContent = vol.value + '%'
  for (const n of [sens, vol])
    n.style.setProperty('--range', (100 * (+n.value - +n.min)) / (+n.max - +n.min) + '%')
  $<HTMLInputElement>('bob').checked = p.bob
  $('sound').innerHTML = icon(p.volume === 0 ? 'mute' : 'audio')
  $('sound').setAttribute('aria-pressed', String(p.volume > 0))
  document
    .querySelectorAll<HTMLElement>('[data-quality]')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.quality === p.quality)))
}
export function display(name: Screen) {
  for (const id of ['main', 'pause', 'win', 'hud']) $(id).hidden = (name === 'game' ? 'hud' : name) !== id
  $('shell').dataset.screen = name
  $('cover').hidden = name !== 'main'
  document.body.classList.toggle('playing', name === 'game')
  clearNotice()
}
export function panel(name?: 'instructions' | 'settings') {
  $('shade').hidden = !name
  for (const i of ['settings', 'instructions']) $(i).hidden = name !== i
  $('shade').className = name || ''
  if (name) document.querySelector<HTMLButtonElement>('.dismiss')!.focus({ preventScroll: true })
}
export function progress(score: number, intro: boolean) {
  $('score').textContent = String(score).padStart(2, '0')
  Array.from($('ticks').children).forEach((t, i) => t.classList.toggle('done', i < score))
  $('run-info').textContent = intro ? 'LƯỢT GHI NHỚ' : String(score).padStart(2, '0') + ' / 08'
}
let handle = 0
export function clearNotice() {
  clearTimeout(handle)
  $('notice').classList.remove('visible')
}
export function notify(text: string, ms = 3400) {
  clearNotice()
  $('notice').textContent = text
  $('notice').classList.add('visible')
  handle = window.setTimeout(clearNotice, ms)
}
