export type Quality = 'low' | 'medium' | 'high'
export type Settings = { sensitivity: number; volume: number; quality: Quality; bob: boolean }
const prefix = 'after-hours.office.v1.'
export function read(key: string) {
  try {
    return JSON.parse(localStorage.getItem(prefix + key) || 'null')
  } catch {
    return null
  }
}
export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value))
  } catch {
    /* private mode */
  }
}
export function settings(mobile: boolean): Settings {
  const o = read('settings')
  return {
    sensitivity: typeof o?.sensitivity === 'number' ? Math.max(0.1, Math.min(o.sensitivity, 2.5)) : 1,
    volume: typeof o?.volume === 'number' ? Math.max(0, Math.min(o.volume, 1)) : 0.58,
    quality: ['low', 'medium', 'high'].includes(o?.quality) ? o.quality : mobile ? 'medium' : 'high',
    bob: typeof o?.bob === 'boolean' ? o.bob : true,
  }
}
export const best = () => Math.trunc(Math.max(0, Math.min(8, Number(read('best')) || 0)))
export function record(progress: number) {
  if (progress > best()) save('best', Math.min(8, Math.floor(progress)))
}
