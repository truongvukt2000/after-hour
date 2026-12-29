import './ui/style.css'
import { mount, $ } from './ui/interface'
import { portraitsReady } from './world/portrait'
import { nighttimeReady } from './world/skyline'
import { Game } from './game/game'
import { debugTools } from './ui/debug'

async function boot() {
  document.getElementById('startup')?.remove()
  mount()
  const play = $<HTMLButtonElement>('main').querySelector<HTMLButtonElement>('[data-do=play]')!
  play.disabled = true
  const [faces] = await Promise.allSettled([
    portraitsReady,
    nighttimeReady,
    document.fonts.load('400 80px Anton', 'AFTER VĂN THOÁT'),
    document.fonts.load('700 32px "Manrope Variable"', 'THỨ HAI PHÒNG HỌP MỘC'),
  ])
  if (faces.status === 'rejected') {
    $('problem').hidden = false
    $('problem').textContent = 'Chưa tải đủ ảnh của 5 nhân viên. Hãy tải lại trang để thử lại.'
    return
  }
  try {
    const game = new Game()
    if (import.meta.env.MODE !== 'web') {
      const q = new URLSearchParams(location.search)
      if (q.get('debug') === '1' || location.hash === '#debug') debugTools(game)
    }
    play.disabled = false
    document.body.dataset.ready = 'true'
  } catch (err) {
    console.error(err)
    $('problem').hidden = false
    $('problem').textContent =
      'Không thể mở cảnh 3D. Hãy dùng trình duyệt có WebGL 2 và bật tăng tốc đồ họa.'
  }
}
void boot()
