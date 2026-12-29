import { X, Z, type Point } from '../world/plan'
import { randomStream } from './engine'

/** Air handlers, electrical noise, footsteps and mechanical cues. All buffers are
 * made from scratch in memory. There are no recordings or music tracks. */
export class Ambience {
  private ctx?: AudioContext
  private main!: GainNode
  private air!: AudioBuffer
  private fan!: GainNode
  private room!: GainNode
  private printer!: GainNode
  private printerPan!: StereoPannerNode
  private active = false
  private gain = 0.55
  private rng = randomStream(7789)
  private footSide = false
  private lastTap = -1
  private lastKey = [-1, -1]
  private lastStep = 0
  get state() {
    return this.ctx?.state ?? 'idle'
  }
  unlock() {
    try {
      if (!this.ctx) {
        const ctx = (this.ctx = new AudioContext())
        const gain = (this.main = ctx.createGain())
        gain.gain.value = 0
        gain.connect(ctx.destination)
        const air = (this.air = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate))
        const data = air.getChannelData(0)
        for (let i = 0; i < data.length; i++) data[i] = this.rng() * 2 - 1
        const band = (freq: number, q: number, vol: number, type: BiquadFilterType = 'bandpass') => {
          const noise = ctx.createBufferSource(),
            eq = ctx.createBiquadFilter(),
            g = ctx.createGain()
          noise.buffer = air
          noise.loop = true
          eq.type = type
          eq.frequency.value = freq
          eq.Q.value = q
          g.gain.value = vol
          noise.connect(eq).connect(g).connect(gain)
          noise.start(0, this.rng() * 2)
          return g
        }
        band(152, 0.81, 0.19, 'lowpass')
        band(675, 0.48, 0.014)
        this.fan = band(1170, 7, 0.01)
        this.room = band(288, 11, 0.006)
        const motor = ctx.createOscillator()
        motor.type = 'triangle'
        motor.frequency.value = 82
        const g = ctx.createGain()
        g.gain.value = 0.008
        motor.connect(g).connect(gain)
        motor.start()
        const servo = ctx.createOscillator()
        this.printer = ctx.createGain()
        this.printer.gain.value = 0
        this.printerPan = ctx.createStereoPanner()
        servo.type = 'sawtooth'
        servo.frequency.value = 245
        const lfo = ctx.createOscillator(),
          pitch = ctx.createGain()
        lfo.frequency.value = 0.81
        pitch.gain.value = 118
        lfo.connect(pitch).connect(servo.frequency)
        lfo.start()
        servo.connect(this.printer).connect(this.printerPan).connect(gain)
        servo.start()
      }
      void this.ctx.resume().catch(() => {})
      this.volume(this.gain)
    } catch {
      /* The game also works without Web Audio. */
    }
  }
  volume(value: number) {
    this.gain = value
    if (this.ctx) this.main.gain.setTargetAtTime(this.active ? value : 0, this.ctx.currentTime, 0.062)
  }
  play(active: boolean) {
    this.active = active
    if (active) this.unlock()
    this.volume(this.gain)
  }
  update(pos: Point, yaw: number, printing: boolean) {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    const desk = Math.max(0, 1 - Math.abs(pos.z - Z(129)) / 8)
    const boardroom = Math.min(1, Math.max(0, (pos.x - X(418)) / 5)) * Math.max(0, 1 - Math.abs(pos.z) / 4)
    this.fan.gain.setTargetAtTime(0.002 + 0.072 * desk, t, 0.24)
    this.room.gain.setTargetAtTime(0.002 + 0.19 * boardroom, t, 0.35)
    const x = X(316) - pos.x,
      z = Z(198) - pos.z,
      d = Math.hypot(x, z)
    this.printer.gain.setTargetAtTime(
      printing ? 0.023 * Math.max(0, 1 - d / 5) * (0.62 + 0.38 * Math.cos(t * 5.1)) : 0,
      t,
      0.06,
    )
    this.printerPan.pan.setTargetAtTime((Math.cos(yaw) * x - Math.sin(yaw) * z) / Math.max(d, 1), t, 0.06)
  }
  /** Quiet keyboard transients and the sound of shoes behind glass. The
   animation supplies contacts, so an employee who stops working falls silent. */
  activity(
    pos: Point,
    yaw: number,
    t: number,
    sources: {
      keyboards: { position: Point; typing: boolean }[]
      walker: { position: Point; stepIndex: number }
    },
  ) {
    if (!this.ctx || !this.active) return
    const playAt = (target: Point, range: number, type: number) => {
      const x = target.x - pos.x,
        z = target.z - pos.z,
        d = Math.hypot(x, z)
      if (d >= range) return
      const pan = (0.82 * (Math.cos(yaw) * x - Math.sin(yaw) * z)) / Math.max(1, d)
      const v = (1 - d / range) ** 1.42
      if (type === 2) {
        this.burst(133, 0.255 * v, 0.204, pan)
        this.burst(390, 0.058 * v, 0.105, pan, 0.031, 1.27)
      } else {
        this.burst((type ? 2350 : 1760) + 180 * this.rng(), 0.079 * v, 0.037, pan, 0, 2.3)
        this.burst(type ? 735 : 512, 0.096 * v, 0.061, pan, 0.009, 1.43)
      }
    }
    for (const [i, desk] of sources.keyboards.entries()) {
      const n = Math.floor(t * (i ? 3.32 : 6.12) + 0.43 * Math.sin(4 * t + i))
      if (this.lastKey[i] === n) continue
      this.lastKey[i] = n
      if (desk.typing && n % 11 < 8) playAt(desk.position, 4.8, i)
    }
    const { position, stepIndex } = sources.walker
    if (stepIndex > this.lastStep && stepIndex > 0) playAt(position, 5, 2)
    this.lastStep = stepIndex
  }
  knock(pos: Point, yaw: number, t: number) {
    const beat = Math.floor(((t + 0.035) * 3.92) / (Math.PI * 2))
    if (beat === this.lastTap) return
    this.lastTap = beat
    const x = X(555.5) - pos.x,
      z = Z(73) - pos.z,
      d = Math.hypot(x, z)
    if (d > 5.5) return
    const pan = (Math.cos(yaw) * x - Math.sin(yaw) * z) / Math.max(1, d)
    const level = 0.92 * Math.min(1, (5.5 - d) * 0.26)
    this.burst(585, level, 0.166, pan, 0, 7)
    this.burst(1460, level * 0.28, 0.11, pan, 0.004, 11)
  }
  private burst(hz: number, amp: number, sec: number, pan: number, delay = 0, q = 0.82) {
    if (!this.ctx) return
    const ctx = this.ctx,
      src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      g = ctx.createGain()
    const at = ctx.currentTime + delay
    const side = ctx.createStereoPanner()
    src.buffer = this.air
    filter.type = 'bandpass'
    filter.frequency.value = hz
    filter.Q.value = q
    side.pan.value = pan
    g.gain.setValueAtTime(0.0001, at)
    g.gain.exponentialRampToValueAtTime(amp, at + 0.006)
    g.gain.exponentialRampToValueAtTime(0.0001, at + sec)
    src.connect(filter).connect(g).connect(side).connect(this.main)
    src.start(at, this.rng() * 2)
    src.stop(at + sec + 0.04)
  }
  foot(run: boolean) {
    this.footSide = !this.footSide
    const side = this.footSide ? 0.16 : -0.16
    this.burst(127 + this.rng() * 37, run ? 0.94 : 0.74, 0.215, side)
    this.burst(620 + this.rng() * 250, 0.095, 0.159, side, 0.038)
    this.burst(2300, 0.022, 0.123, side, 0.065)
    this.burst(344, 0.045, 0.245, -side, 0.13)
  }
  transition(win = false) {
    this.burst(113, 0.87, 0.74, 0)
    this.burst(win ? 1100 : 389, win ? 0.235 : 0.135, win ? 1.8 : 0.53, 0, 0.125)
    this.burst(1735, 0.069, 0.21, 0.13, 0.165)
  }
}
