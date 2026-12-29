import { gravity, transitionGap } from '../../rigs/physics'
import type { Rig, Values } from '../../rigs/types'
import { field, move, neighbor } from './shift'

function readings(r: Rig, v: Values) {
  const { metrics } = r.solve(v, 1)
  return (key: string) => {
    const measurement = metrics.find((m) => m.key === key)
    if (!measurement) throw new RangeError('No reading ' + key + ' on ' + r.id)
    return measurement.value
  }
}

// One tick toward an interior time. At the nearest setting, try a slightly
// earlier release or shorter stop to expose its effect on the other margin.
function timing(r: Rig, v: Values, key: string, center: number) {
  const gap = transitionGap(center, v[key] + field(r, key).step / 2)
  return neighbor(r, v, key, gap > 0 ? 1 : -1)
}

function redistribute(r: Rig, v: Values) {
  // At half time, departure from half the total travel is T(v₁−v₃)/8.
  // Use the width of the stop band (20 mm) only to choose an experiment.
  // No additional midpoint requirement enters the brief.
  const delta = { v1: 1, v2: -2, v3: 1 }
  const lead = v.v1 > v.v3 ? 'v1' : 'v3',
    lag = lead === 'v1' ? 'v3' : 'v1'
  const spread = v[lead] - v[lag]
  const scale = Math.max(Math.abs(v.v1), Math.abs(v.v3))
  const tick = field(r, lead).step
  // If one tick separates the middle from the higher end, spreading the
  // center can hold peak speed constant while changing both end ramps.
  const levelPeak = transitionGap(v.v2 - v[lead], tick, Math.max(scale, Math.abs(v.v2))) === 0
  if (!levelPeak && transitionGap((spread * v.duration) / 8, 0.02, (scale * v.duration) / 8) > 0) {
    // Shift one tick from the higher outer marker to the center.
    delta[lead] = -1
    delta[lag] = 0
    delta.v2 = 1
  } else if (v.v2 > v[lead] && transitionGap(spread, tick, scale) === 0) {
    // One transfer can match the ends and reduce the central peak.
    delta[lead] = 0
    delta.v2 = -1
  }
  // Otherwise take two ticks from the middle and add one to each end.
  const together = move(r, v, delta)
  if (together) return together
  // A saturated command can block both transfers together. Keep signed
  // area by changing a single pair whenever a complete tick fits.
  for (const [i, j] of [
    ['v1', 'v2'],
    ['v2', 'v3'],
    ['v1', 'v3'],
  ]) {
    const tick = v[i] >= v[j] ? 1 : -1
    const pair = move(r, v, { [i]: -tick, [j]: tick })
    if (pair) return pair
  }
  return neighbor(r, v, 'v2', v.v2 > 0 ? -1 : 1)
}

function pulse(r: Rig, v: Values, revised: boolean) {
  // A half sine starts and ends at zero and peaks below a triangle.
  // For the original triangle, move the peak to engagement instead,
  // keeping impulse, peak and duration.
  if (revised && v.profile !== 2) return { ...v, profile: 2 }
  if (v.profile === 1) return { ...v, profile: 3 }
  // A declining ramp has half the area of a rectangle of equal height
  // and duration. Double the duration to retain both peak and impulse.
  if (!v.profile && 2 * v.duration <= field(r, 'duration').max)
    return { ...v, profile: 3, duration: 2 * v.duration }
  const read = readings(r, v)
  // At fixed shape, peak scales with 1/T and stroke with T. The window
  // midpoint makes equal allowances for positive and negative timing errors.
  const first = (v.duration * read('peak')) / (revised ? 90 : 78)
  const last = (v.duration * (revised ? 0.55 : 0.52)) / read('stroke')
  return timing(r, v, 'duration', (first + last) / 2)
}

function stage(r: Rig, v: Values, revised: boolean) {
  const read = readings(r, v)
  const retreat = move(r, v, { position: revised ? -2 : -1 })
  // Extend while slip governs, including a tie to expose the change of
  // mode. When lift governs, move back if the minimum reach still fits.
  const next =
    transitionGap(read('tip'), read('slide')) < 0 && retreat && retreat.position >= 3.2
      ? retreat
      : neighbor(r, v, 'position', revised ? 2 : 1)
  const after = readings(r, next)
  const gap = transitionGap(after('slide'), after('tip'))
  return { ...next, prediction: gap === 0 ? 3 : gap < 0 ? 1 : 2 }
}

function shaft(r: Rig, v: Values, revised: boolean) {
  if (!revised && v.bore > 0) {
    // Compare a hollow section of similar mass. Move the bore fraction
    // ten points and match annular area with the nearest stock diameter.
    const c = field(r, 'outer')
    for (const ticks of [2, -2]) {
      const trial = move(r, v, { bore: ticks })
      if (!trial) continue
      const scale = Math.sqrt((1 - (v.bore / 100) ** 2) / (1 - (trial.bore / 100) ** 2))
      const outer = Math.round((v.outer * scale) / c.step) * c.step
      if (outer >= c.min && outer <= 26) return { ...trial, outer }
    }
  }
  // At fixed bore ratio, extra diameter buys torsional stiffness at the
  // cost of mass. Test a larger size if an elastic check is tighter.
  const read = readings(r, v)
  const elastic = Math.max(read('stress') / 65, read('twist') / 2)
  const mass = read('mass') / (revised ? 2.7 : 3)
  return neighbor(r, v, 'outer', elastic > mass ? 1 : -1)
}

/** Regenerate the alternative from the entered controls and stated physical
 * limits. No search over scores, answer keys or random state. */
export function early(r: Rig, values: Values, revised: boolean): Values {
  const v = r.normalize(values)
  const choose = () => {
    switch (r.id) {
      case '01-04': {
        // If the chute lies past the turn, target the closest point the
        // tray can reach. Leave the learner's sensor selection unchanged.
        const center = v.reverse + Math.max(0, v.out * v.reverse - 2.75) / v.back
        return timing(r, v, 'release', center - Math.sqrt((2 * v.height) / gravity))
      }
      case '02-04':
        return redistribute(r, v)
      case '03-04':
        return pulse(r, v, revised)
      case '04-04':
        return stage(r, v, revised)
      case '05-04':
        return shaft(r, v, revised)
      case '06-04':
        // Move toward equal principal moments. At a square, try a shallower slot.
        return neighbor(r, v, 'height', v.height < 20 ? 1 : -1)
      default:
        throw new RangeError('This comparison requires a chapter 01–06 design.')
    }
  }
  return r.normalize(choose())
}
