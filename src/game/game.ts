import { AnomalyEngine } from './engine'
import { Ambience } from './audio'
import { Controls } from './controls'
import { Player } from './player'
import { Run } from './run'
import { Gates, type Gate } from './gates'
import { record, save, settings, type Settings } from './settings'
import { createOffice } from '../world/office'
import { Renderer } from '../world/renderer'
import { FLOOR_NUMBER, gateA, gateB, EYE } from '../world/plan'
import { $, applyUI, display, notify, panel, progress, renderBest, type Screen } from '../ui/interface'
import * as T from 'three'

export class Game {
  readonly office = createOffice()
  readonly renderer = new Renderer($<HTMLCanvasElement>('world'), this.office.s)
  readonly prefs = settings(matchMedia('(pointer:coarse)').matches)
  readonly player = new Player(this.office.physics, this.prefs)
  readonly engine = new AnomalyEngine(this.office.events.list, Math.floor(Math.random() * 2 ** 32))
  readonly sound = new Ambience()
  readonly run = new Run()
  readonly gates = new Gates()
  screen: Screen = 'main'
  modal?: 'instructions' | 'settings'
  readonly controls: Controls
  private last = 0
  private advised = false
  private lastVolume = 0.58
  private fade: { kind: string; gate: Gate; time: number; swapped: boolean } | null = null
  private target = new T.Quaternion()
  private source = new T.Quaternion()
  private origin = new T.Vector3()
  private painted = false
  private sampleStart = 0
  private rendered = 0
  fps = 0
  debugScene?: T.Scene
  debugOpen = false
  debugHold = false
  debugUpdate?: () => void
  get active() {
    return this.screen === 'game' && !this.modal && !this.debugOpen
  }
  get transition() {
    return this.fade?.kind ?? null
  }
  constructor() {
    this.controls = new Controls(
      this.renderer.canvas,
      this.player,
      () => this.active,
      () => this.pause(),
    )
    applyUI(this.prefs)
    this.sound.volume(this.prefs.volume)
    display('main')
    this.resize()
    window.addEventListener('resize', this.resize)
    document.addEventListener('click', (ev) => {
      const b = (ev.target as Element).closest<HTMLElement>('[data-do],[data-quality]')
      if (b?.dataset.do) this.command(b.dataset.do)
      if (b?.dataset.quality) this.change({ quality: b.dataset.quality as Settings['quality'] })
      if (ev.target === $('shade')) this.dialog()
    })
    window.addEventListener('keydown', (ev) => {
      if (ev.repeat || ev.defaultPrevented) return
      if (ev.key === 'Escape') {
        if (this.debugOpen) return
        if (this.modal) this.dialog()
        else if (this.screen === 'game') this.pause()
        else if (this.screen === 'pause') this.resume()
      }
      if (
        ev.key === 'Enter' &&
        !this.modal &&
        !this.debugOpen &&
        !(
          ev.target instanceof HTMLButtonElement ||
          ev.target instanceof HTMLInputElement ||
          ev.target instanceof HTMLSelectElement
        )
      ) {
        if (this.screen === 'main' || this.screen === 'win') this.start()
        else if (this.screen === 'pause') this.resume()
      }
    })
    for (const id of ['volume', 'sensitivity', 'bob'])
      $(id).addEventListener('input', () => {
        const el = $<HTMLInputElement>(id)
        this.change({ [id]: id === 'bob' ? el.checked : Number(el.value) / 100 })
      })
    this.renderer.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault()
      this.pause()
      $('problem').hidden = false
      $('problem').textContent = 'Đang khôi phục đồ họa…'
    })
    this.renderer.canvas.addEventListener('webglcontextrestored', () => {
      $('problem').hidden = true
      this.resize()
    })
    requestAnimationFrame(this.frame)
  }
  private change(part: Partial<Settings>) {
    Object.assign(this.prefs, part)
    this.sound.volume(this.prefs.volume)
    save('settings', this.prefs)
    applyUI(this.prefs)
    if (part.quality) this.resize()
  }
  resize = () => {
    this.renderer.resize(this.prefs.quality)
    if (this.painted && this.screen === 'pause') this.draw()
  }
  dialog(name?: 'instructions' | 'settings') {
    this.modal = name
    panel(name)
  }
  command(id: string) {
    switch (id) {
      case 'instructions':
      case 'settings':
        this.dialog(id)
        break
      case 'close':
        this.dialog()
        break
      case 'play':
      case 'restart':
        this.start()
        break
      case 'pause':
        this.pause()
        break
      case 'continue':
        this.resume()
        break
      case 'quit':
        this.home()
        break
      case 'sound':
        if (this.prefs.volume > 0) {
          this.lastVolume = this.prefs.volume
          this.change({ volume: 0 })
        } else this.change({ volume: this.lastVolume })
        break
      case 'full':
        if (document.fullscreenElement) void document.exitFullscreen().catch(() => {})
        else void document.documentElement.requestFullscreen().catch(() => {})
        break
    }
  }
  private setScreen(name: Screen) {
    this.screen = name
    if (this.modal) this.dialog()
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    display(name)
    if (name === 'game' && !this.debugOpen) {
      this.controls.request()
      this.sound.play(true)
    } else {
      this.controls.release()
      this.sound.play(false)
    }
  }
  private setFade(k: number, white = false) {
    const v = $('veil')
    v.style.opacity = String(Math.max(0, Math.min(1, k)))
    v.style.backgroundColor = white ? '#fff5d9' : '#020609'
  }
  private prepare() {
    this.advised = false
    this.fade = null
    this.setFade(0)
    this.office.doors.A.open(0)
    this.office.doors.B.open(0)
    this.engine.clear()
    this.engine.last = null
    this.office.clock(0)
    this.run.reset()
    this.controls.release(false)
    this.gates.reset()
    this.player.reset()
    this.player.sync(this.renderer.camera)
    this.debugHold = false
    progress(0, true)
  }
  start() {
    this.prepare()
    this.setScreen('game')
    notify(
      'Lượt ghi nhớ   ·   Văn phòng bình thường\nNhớ vị trí của 5 người và đồ vật trên đường tới B. Lượt này không tính điểm.',
      6600,
    )
    this.draw()
  }
  pause() {
    if (!this.active) return
    this.setScreen('pause')
    if (this.fade) this.setFade(0)
  }
  resume() {
    if (this.screen !== 'pause') return
    this.setScreen('game')
  }
  home() {
    this.prepare()
    this.setScreen('main')
    renderBest()
  }
  // Invoked only from the explicit developer panel.
  scenario(id: string | null | undefined, level = 0) {
    this.prepare()
    this.run.phase = 'round'
    this.run.progress = Math.min(7, Math.max(0, level))
    this.run.startRound(
      id === undefined
        ? this.engine.next({ round: 1, progress: this.run.progress })
        : this.engine.activate(id),
    )
    progress(this.run.progress, false)
    this.setScreen('game')
  }
  private decide(gate: Gate) {
    const kind = this.run.choose(gate)
    if (!kind) return
    this.controls.release(false)
    if (!this.debugUpdate) {
      record(this.run.progress)
      renderBest()
    }
    this.fade = { kind, gate, time: 0, swapped: false }
    this.origin.copy(this.renderer.camera.position)
    this.source.copy(this.renderer.camera.quaternion)
    this.target.setFromEuler(new T.Euler(0, gate === 'A' ? Math.PI : -Math.PI / 2, 0, 'YXZ'))
    this.sound.transition(kind === 'win')
    if (kind === 'win') progress(8, false)
  }
  private transitionFrame(dt: number) {
    const f = this.fade!,
      cam = this.renderer.camera
    f.time += dt
    const k = f.time,
      win = f.kind === 'win'
    const ease = (t: number) => T.MathUtils.smoothstep(t, 0, 1)
    if (!f.swapped) {
      const p = f.gate === 'A' ? gateA : gateB
      const blend = ease(k / (win ? 0.83 : 0.47))
      cam.quaternion.slerpQuaternions(this.source, this.target, blend)
      cam.position.copy(this.origin).lerp(new T.Vector3(p.x, EYE, p.z), blend * (win ? 0.84 : 0.53))
      this.office.doors[f.gate].open(ease((k - 0.08) / (win ? 1.02 : 0.44)))
      this.setFade(win ? ease((k - 0.63) / 1.15) : ease((k - 0.12) / 0.36), win)
    }
    if (win) {
      if (k > 2.07) {
        this.setScreen('win')
        this.fade = null
        this.setFade(0)
        renderBest()
      }
      return
    }
    if (!f.swapped && k >= 0.51) {
      f.swapped = true
      this.advised = false
      this.office.doors[f.gate].open(0)
      this.engine.clear()
      const id =
        this.run.phase === 'intro'
          ? null
          : this.engine.next({ progress: this.run.progress, round: this.run.round + 1 })
      this.run.startRound(id)
      this.office.clock(0)
      this.gates.reset()
      this.player.reset()
      this.player.sync(cam)
      progress(this.run.progress, this.run.phase === 'intro')
    }
    if (f.swapped) this.setFade(1 - ease((k - 0.61) / 0.45))
    if (k >= 1.08) {
      this.fade = null
      this.setFade(0)
      if (f.kind === 'learned') notify('Thấy bất thường, quay về A. Nếu bình thường, đi tới B.', 5500)
      if (f.kind === 'repeat') notify('Lượt ghi nhớ   ·   Đi theo biển chỉ dẫn đến B để bắt đầu.', 4800)
    }
  }
  update(dt: number) {
    if (this.fade) {
      this.transitionFrame(dt)
      return
    }
    const p = this.player
    const old = p.update(dt, (r) => this.sound.foot(r))
    this.engine.update(dt)
    this.office.clock(this.engine.elapsed, p.position)
    this.sound.update(p.position, p.yaw, this.engine.current?.id === 'print-job')
    this.sound.activity(p.position, p.yaw, this.engine.elapsed, this.office.activity)
    if (this.engine.current?.id === 'knock') this.sound.knock(p.position, p.yaw, this.engine.elapsed)
    p.sync(this.renderer.camera)
    const gate = this.gates.detect(old, p.position)
    if (gate) this.decide(gate)
    else if (
      !this.gates.armed &&
      !this.advised &&
      p.position.z > gateA.z - 0.91 &&
      Math.abs(p.position.x - gateA.x) < 1
    ) {
      this.advised = true
      notify(`Cổng A chưa kích hoạt. Hãy đi qua biển tầng ${FLOOR_NUMBER} rồi quay lại.`, 4200)
    }
  }
  draw() {
    this.renderer.draw(this.engine.elapsed, this.debugScene)
    this.painted = true
  }
  private frame = (ms: number) => {
    const dt = Math.min(Math.max(0, (ms - this.last) / 1000), 0.15)
    this.last = ms
    if (this.active && !this.debugHold) {
      this.update(dt)
      this.draw()
      this.rendered++
    }
    if (ms - this.sampleStart > 950) {
      this.fps = (1000 * this.rendered) / (ms - this.sampleStart)
      this.rendered = 0
      this.sampleStart = ms
    }
    this.debugUpdate?.()
    requestAnimationFrame(this.frame)
  }
}
