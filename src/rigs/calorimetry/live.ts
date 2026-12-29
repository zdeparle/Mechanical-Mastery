import { advanceThermal, coolingRig, enclosureParameters, heatLoss } from '../heat'
import { finite, range, transitionGap } from '../physics'
import type { Values } from '../types'
import { temperatureStep } from './inverse'

export type Room = 'unchanged' | 'display' | 'warmer'
const power = coolingRig.controls.find((c) => c.key === 'power')!
const ambient = coolingRig.controls.find((c) => c.key === 'ambient')!

/** Compare the original 60 J/K rig with a copy at the same elapsed time.
 * The signed heater change is added to TOTAL dissipation, never clamped.
 * At a common case temperature, the ambient contribution to the change
 * in net power is independent of case temperature for both of our paths.
 */
export function liveTest(values: Values, position: number, change: number, room: Room) {
  if (!['unchanged', 'display', 'warmer'].includes(room)) throw new RangeError('Choose a room condition.')
  const base = coolingRig.normalize(values)
  const elapsed = range(position) * base.duration
  const watts = base.power + finite(change)
  const air = base.ambient + (room === 'warmer' ? 2 : 0)
  if (watts < power.min || watts > power.max)
    return {
      kind: 'power-limit',
      watts,
      min: Math.max(power.min, power.min - change),
      max: Math.min(power.max, power.max - change),
    } as const
  if (air > ambient.max) return { kind: 'room-limit', max: ambient.max - 2 } as const
  const repeat = { ...base, power: watts, ambient: air }
  const { capacity, conductance } = enclosureParameters(base)
  const extra = heatLoss({ ...repeat, power: 0 }, base.ambient).net
  const effective = transitionGap(change, -extra)
  const initial = heatLoss(base, base.start).net / capacity
  const altered = heatLoss(repeat, base.start).net / capacity
  const jump = effective / capacity
  const sample = (seconds: number) => {
    const before = advanceThermal(base, base.start, seconds)
    const after = advanceThermal(repeat, base.start, seconds)
    // The analytic linear difference avoids subtracting nearly equal
    // absolute temperatures early in the record. Keep the nonlinear pair.
    const difference = !effective
      ? 0
      : base.emissivity
        ? transitionGap(after, before, Math.abs(base.start))
        : temperatureStep(effective, seconds, capacity, conductance)
    return { seconds, before, repeat: after, difference }
  }
  return {
    kind: 'run',
    elapsed,
    change,
    watts,
    air,
    display: air + (room === 'display' ? 2 : 0),
    capacity,
    conductance,
    extra,
    effective,
    initial,
    altered,
    jump,
    inferredCapacity: room !== 'warmer' && change && jump ? change / jump : null,
    sameLinearPath: room !== 'warmer' && base.emissivity === 0,
    first: sample(elapsed / 2),
    second: sample(elapsed),
  } as const
}
