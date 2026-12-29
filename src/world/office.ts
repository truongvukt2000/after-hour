import { coworkers } from './coworkers'
import { staff } from './staff'
import { props } from './props'
import { garden } from './garden'
import { Studio } from './studio'
import { architecture, exitDoor } from './shell'
import { fixtures } from './fixtures'
import { furniture } from './furniture'
import { Collision } from './collision'
import { Events } from './events'
export function createOffice() {
  const s = new Studio(),
    physics = new Collision(),
    events = new Events(s, physics)
  architecture(s, events)
  const doors = { A: exitDoor(s, 'A'), B: exitDoor(s, 'B') }
  fixtures(s, events)
  furniture(s, events)
  const clock = props(s, events)
  garden(s, events)
  const people = staff(s, events)
  const team = coworkers(s, events)
  people.push(...team.roots)
  s.finish()
  return {
    s,
    physics,
    events,
    doors,
    people,
    clock: (t: number) => {
      clock(t)
      team.animate(t)
    },
  }
}
