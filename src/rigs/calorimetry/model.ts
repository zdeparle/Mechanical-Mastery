import { cooling, finite, nonnegative, positive, transitionGap } from '../physics'
import { inferPair, temperatureStep } from './inverse'

export const baseWatts = 6
export const heaterSettings = [0, 3, 5, 6, 7, 9, 12, 18] as const
export const spacings = [5, 15, 30, 60, 120] as const
export const readingError = 0.1
export const differenceError = 2 * readingError
export const standard = Object.freeze({ capacity: 60, conductance: 0.8 })
export const heavy = Object.freeze({ capacity: 90, conductance: 1.2 })
type Specification = { capacity: number; conductance: number }

// Synthetic instrument record, independent of all live settings. The sealed
// sample has the heavy shell. A 6 W heater plus 6 W idle electronics gives
// the same 31 °C plateau as the standard shell with 2 W idle in 21 °C air.
const air = 21,
  start = 76,
  idle = 6,
  sensorOffset = 1.7
// Fixed small per-reading residuals. The same instant in the same run always
// reports the same value, including when the sample interval changes.
const residuals: Record<number, [number, number]> = {
  5: [-0.035, 0.02],
  10: [0.01, -0.025],
  15: [-0.03, 0.025],
  30: [0.025, -0.035],
  60: [-0.025, 0.01],
  120: [0.03, -0.025],
  240: [0.015, -0.035],
}

function readings(seconds: number, heater: number) {
  const read = (watts: number, error: number) => {
    const steady = air + (idle + watts) / heavy.conductance
    const temperature = cooling(start, steady, seconds, heavy.capacity / heavy.conductance)
    // Count tenths before subtraction so displayed readings always reconcile.
    return Math.round(10 * (temperature + sensorOffset + error))
  }
  const [left, right] = residuals[seconds]
  const before = read(baseWatts, left),
    repeat = read(heater, right)
  return { seconds, before: before / 10, repeat: repeat / 10, difference: (repeat - before) / 10 }
}

export function evaluate(spec: Specification, change: number, seconds: number, d1: number, d2: number) {
  positive(seconds)
  const first = temperatureStep(change, seconds, spec.capacity, spec.conductance)
  const second = temperatureStep(change, 2 * seconds, spec.capacity, spec.conductance)
  const miss = Math.max(Math.abs(first - finite(d1)), Math.abs(second - finite(d2)))
  return {
    first,
    second,
    miss,
    possible: transitionGap(miss, differenceError, Math.max(Math.abs(first), Math.abs(second))) <= 0,
  }
}

export function bandsSeparate(gap: number) {
  return transitionGap(nonnegative(gap), 2 * differenceError) > 0
}

export function heaterTest(heater: number, seconds: number) {
  if (!heaterSettings.some((h) => h === heater) || !spacings.some((t) => t === seconds))
    throw new RangeError('Choose the heater setting and timing from the test card.')
  const change = heater - baseWatts
  const first = readings(seconds, heater),
    second = readings(2 * seconds, heater)
  const assess = (spec: Specification) => evaluate(spec, change, seconds, first.difference, second.difference)
  const a = assess(standard),
    b = assess(heavy)
  const verdict = a.possible ? (b.possible ? 'unknown' : 'standard') : b.possible ? 'heavy' : 'neither'
  // Strict separation of the *predicted* continuous acceptance intervals.
  // An overlap can still leave a particular set of readings unambiguous.
  const gap = Math.max(Math.abs(b.first - a.first), Math.abs(b.second - a.second))
  const separate = bandsSeparate(gap)
  const inverse = inferPair(change, seconds, first.difference, second.difference, differenceError)
  return {
    heater,
    change,
    first,
    second,
    a,
    b,
    verdict,
    gap,
    separate,
    goal: separate && change < 0,
    inverse,
  } as const
}
export type TestCard = ReturnType<typeof heaterTest>
