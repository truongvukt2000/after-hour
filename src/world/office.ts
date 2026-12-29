import { nightShift } from './night-shift'
import type { Point } from './plan'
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
  const staffMembers = staff(s, events)
  const people = staffMembers.people
  const team = coworkers(s, events)
  const extra = nightShift(s, events)
  people.push(...team.roots, ...extra.roots)
  s.finish()
  return {
    s,
    physics,
    events,
    doors,
    people,
    activity: { keyboards: team.keyboards, walker: staffMembers.walker },
    clock: (t: number, viewer?: Point) => {
      clock(t)
      staffMembers.animate(t)
      team.animate(t, viewer)
      extra.animate(t)
    },
  }
}
