import type { Player } from './player'
import { $ } from '../ui/interface'

export class Controls {
  mobile = matchMedia('(pointer:coarse)').matches
  private dragging = false
  private last = { x: 0, y: 0 }
  private stickId = -1
  private panId = -1
  private lockTime = 0
  private lockTask = 0
  constructor(
    private canvas: HTMLCanvasElement,
    private player: Player,
    private active: () => boolean,
    private pause: () => void,
  ) {
    const mobile = () => {
      this.mobile = true
      document.body.classList.add('mobile')
    }
    if (this.mobile) mobile()
    window.addEventListener(
      'pointerdown',
      (ev) => {
        if (ev.pointerType === 'touch') mobile()
      },
      { capture: true },
    )
    window.addEventListener('keydown', (ev) => {
      if (!active() || ev.metaKey || ev.ctrlKey || ev.altKey) return
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft', 'ShiftRight'].includes(ev.code)) {
        player.keys.add(ev.code)
        ev.preventDefault()
      }
    })
    window.addEventListener('keyup', (e) => player.keys.delete(e.code))
    window.addEventListener('blur', () => {
      if (active()) pause()
    })
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && active()) pause()
    })
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement === canvas) {
        this.lockTime = performance.now()
        this.dragging = false
        if (!active()) document.exitPointerLock()
      } else if (active() && !this.mobile && this.lockTime > 0) {
        this.lockTime = 0
        pause()
      }
    })
    document.addEventListener('mousemove', (ev) => {
      if (active() && document.pointerLockElement === canvas && performance.now() - this.lockTime > 65)
        player.look(ev.movementX, ev.movementY)
    })
    canvas.addEventListener('contextmenu', (e) => e.preventDefault())
    canvas.addEventListener('pointerdown', (ev) => {
      if (!active()) return
      ev.preventDefault()
      if (ev.pointerType === 'mouse') {
        if (document.pointerLockElement !== canvas) {
          this.dragging = true
          this.request()
        }
      } else {
        if (this.panId >= 0 || ev.clientX < innerWidth * 0.36) return
        this.panId = ev.pointerId
      }
      this.last = { x: ev.clientX, y: ev.clientY }
      try {
        canvas.setPointerCapture(ev.pointerId)
      } catch {}
    })
    canvas.addEventListener('pointermove', (ev) => {
      if (!active() || document.pointerLockElement === canvas) return
      if (ev.pointerType !== 'mouse' ? this.panId !== ev.pointerId : !this.dragging) return
      player.look(ev.clientX - this.last.x, ev.clientY - this.last.y, ev.pointerType !== 'mouse')
      this.last = { x: ev.clientX, y: ev.clientY }
    })
    const stick = $('joystick')
    const moveStick = (ev: PointerEvent) => {
      if (!active() || ev.pointerId !== this.stickId) return
      const b = stick.getBoundingClientRect(),
        r = b.width * 0.37
      const dx = ev.clientX - b.left - b.width / 2,
        dy = ev.clientY - b.top - b.height / 2
      const d = Math.max(r, Math.hypot(dx, dy))
      player.joy.x = dx / d
      player.joy.y = dy / d
      stick.querySelector('i')!.style.transform = 'translate(' + (dx * r) / d + 'px,' + (dy * r) / d + 'px)'
    }
    stick.addEventListener('pointerdown', (ev) => {
      if (this.stickId >= 0 || !active()) return
      ev.preventDefault()
      ev.stopPropagation()
      this.stickId = ev.pointerId
      stick.setPointerCapture(ev.pointerId)
      moveStick(ev)
    })
    stick.addEventListener('pointermove', moveStick)
    const stop = (ev: PointerEvent) => {
      if (ev.pointerId === this.stickId) {
        this.stickId = -1
        player.joy = { x: 0, y: 0 }
        stick.querySelector('i')!.style.transform = ''
      }
      if (ev.pointerId === this.panId) this.panId = -1
      if (ev.pointerType === 'mouse') this.dragging = false
    }
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
    stick.addEventListener('lostpointercapture', stop)
    $('mobile-pause').addEventListener('pointerdown', (ev) => {
      if (!active()) return
      ev.preventDefault()
      ev.stopPropagation()
      this.pause()
    })
    $('run').addEventListener('pointerdown', (ev) => {
      if (!active()) return
      ev.preventDefault()
      player.sprint = !player.sprint
      $('run').classList.toggle('on', player.sprint)
    })
  }
  request() {
    if (
      this.mobile ||
      !this.active() ||
      document.pointerLockElement === this.canvas ||
      !this.canvas.requestPointerLock
    )
      return
    const task = ++this.lockTask
    try {
      const out = this.canvas.requestPointerLock()
      if (out)
        out.catch(() => {
          if (task === this.lockTask) this.lockTime = 0
        })
    } catch {
      this.lockTime = 0
    }
  }
  release(exit = true) {
    this.lockTask++
    this.stickId = this.panId = -1
    this.dragging = false
    this.player.release()
    $('joystick').querySelector('i')!.style.transform = ''
    $('run').classList.remove('on')
    if (exit) {
      this.lockTime = 0
      if (document.pointerLockElement) document.exitPointerLock()
    }
  }
}
