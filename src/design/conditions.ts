import type { Rig, Values } from '../rigs/types'
import { readable } from '../rigs/format'
import type { Trial } from './trial'

/** Only controls explicitly prescribed in the brief. Qualitative targets
 * such as correcting a position channel or predicting a failure mode are
 * learner decisions. Count neither as an operating condition. */
const fixedKeys: Record<string, string[]> = {
  '01-04': ['height', 'reverse', 'out', 'back'],
  '02-04': ['duration', 'limit', 'accel'],
  '03-04': ['mass', 'speed'],
  '04-04': ['load', 'push', 'mu', 'height'],
  '05-04': ['length', 'torque', 'modulus'],
  '06-04': ['length', 'load', 'ends'],
  '07-04': ['mass', 'stiffness', 'damping', 'frequency', 'force'],
  '08-04': ['minimum', 'maximum'],
  '09-04': ['cold'],
  '10-04': ['lossA', 'lossB'],
  '11-04': ['start', 'ambient', 'duration', 'power'],
  '12-04': ['tolerance', 'hot'],
}

export function conditions(r: Rig, revised: boolean): Values {
  if (!r.challenge || !fixedKeys[r.id]) throw new RangeError('Choose a chapter review.')
  const settings = revised ? r.challenge.alternate : r.challenge.answer
  const keys = fixedKeys[r.id].slice()
  if (!revised && r.id === '08-04') keys.push('scatter')
  if (!revised && r.id === '11-04') keys.push('fins', 'emissivity', 'trace')
  return Object.fromEntries(keys.map((k) => [k, settings[k]]))
}
export function transfer(r: Rig, source: Values, revised: boolean): Values {
  return r.normalize({ ...source, ...conditions(r, revised) })
}

export type Limit = {
  name: string
  relation: '≤' | '≥' | '>'
  target: number
  value: number
  unit: string
  remaining: number
  zero: number
}
function constraint(
  name: string,
  relation: Limit['relation'],
  target: number,
  value: number,
  unit: string,
  zero?: number,
): Limit {
  const difference = relation === '≤' ? target - value : value - target
  // Omit cancellation from a unit conversion at equality. Preserve genuine
  // sub-tick differences, and keep the actual check in the calibrated model.
  const noise = zero ?? 8 * Number.EPSILON * Math.max(Math.abs(target), Math.abs(value))
  return {
    name,
    relation,
    target,
    value,
    unit,
    remaining: Math.abs(difference) <= noise ? 0 : difference,
    zero: noise,
  }
}

/** Explanatory margins, separate from grading. These use the submitted
 * operating point even when the learner picked a different load case. */
export function margins(id: string, t: Trial, revised: boolean): Limit[] {
  const { read: m, values: v } = t
  switch (id) {
    case '01-04':
      return [
        constraint('Arrival after the turn', '>', v.reverse, m('arrival'), 's'),
        constraint('Center error magnitude', '≤', 100, 1000 * Math.abs(m('miss')), 'mm', 8 * Number.EPSILON * 2750),
      ]
    case '02-04':
      return [
        constraint('Stop error magnitude', '≤', 10, Math.abs(m('error')), 'mm', 8 * Number.EPSILON * 2000),
        constraint('Peak speed', '≤', revised ? 0.85 : 0.7, m('peak'), 'm/s', 0),
        constraint('Peak acceleration', '≤', revised ? 0.85 : 0.7, m('acceleration'), 'm/s²'),
      ]
    case '03-04':
      return [
        constraint('Braking peak', '≤', revised ? 90 : 78, m('peak'), 'N'),
        constraint('Stroke', '≤', revised ? 550 : 520, 1000 * m('stroke'), 'mm'),
      ]
    case '04-04':
      return [
        constraint('Lamp reach', '≥', 3.2, v.position, 'm', 0),
        constraint('Slip threshold', '>', 300, m('slide'), 'N'),
        constraint('Lift threshold', '>', 300, m('tip'), 'N'),
      ]
    case '05-04':
      return [
        constraint('Peak shear', '≤', 65, m('stress'), 'MPa'),
        constraint('Lag', '≤', 2, m('twist'), '°'),
        constraint('Outside diameter', '≤', revised ? 32 : 26, v.outer, 'mm', 0),
        constraint('Mass', '≤', revised ? 2.7 : 3, m('mass'), 'kg'),
      ]
    case '06-04':
      return [constraint('Euler threshold', '≥', 1.5 * v.load, m('critical'), 'kN')]
    case '07-04':
      return [
        constraint('Periodic amplitude', '≤', 25, m('steady') * 1000, 'µm'),
        constraint('Corner residual bound', '≤', 6, m('residual') * 1000, 'µm', 8 * Number.EPSILON * 400),
        constraint('Total command', '≤', revised ? 85.8 : 85.2, m('duration'), 'ms', 1e-9),
      ]
    case '08-04':
      return [
        constraint('Clamp at low preload', '≥', 0.5, m('clamp'), 'kN', 1e-11),
        constraint('Peak tensile stress', '≤', 360, m('peak'), 'MPa'),
        constraint('Fatigue index U', '≤', 0.7, m('index'), ''),
        ...(revised
          ? [
              constraint('Spread floor', '≥', 10, v.scatter, '%', 0),
              constraint('Spread ceiling', '≤', 20, v.scatter, '%', 0),
            ]
          : []),
      ]
    case '09-04':
      return [
        constraint('Work per cycle', '≥', revised ? 90 : 80, m('cycle'), 'J'),
        constraint('Efficiency', '≥', revised ? 41 : 42, m('efficiency'), '%'),
        constraint('Peak absolute pressure', '≤', 220, m('peak'), 'kPa'),
        constraint('Maximum volume', '≤', revised ? 2.7 : 2.4, 1.2 * v.ratio, 'L', 1.2e-9),
        constraint('Heat recovered', '≤', 95, v.recovery, '%', 0),
      ]
    case '10-04':
      return [
        constraint('Cooler A', '≥', 6, m('A'), 'L/min'),
        constraint('Cooler B', '≥', 4, m('B'), 'L/min'),
        constraint('Bypass', '≥', 1, m('bypass'), 'L/min'),
        constraint('Pump input', '≤', revised ? 28 : 20, m('power'), 'W'),
      ]
    case '11-04':
      return revised
        ? [
            constraint('Final case', '≤', 54, m('T'), '°C', 0),
            constraint('Convection coefficient', '≤', 16, v.h, 'W/(m²·K)', 0),
            constraint('Fin area', '≤', 500, v.fins, 'cm²', 0),
          ]
        : [constraint('RMS error', '≤', 0.5, m('error'), 'K', 8 * Number.EPSILON * 80)]
    case '12-04':
      return [
        constraint('Largest fixture residual', '≤', 5, 1000 * m('error'), 'µm', 1e-6),
        constraint('Tightest gap', '≥', 100, 1000 * m('min'), 'µm', 1e-6),
        constraint('Loosest gap', '≤', 420, 1000 * m('max'), 'µm', 1e-6),
        constraint('Thinnest wall', '≥', 1.6, m('wall'), 'mm', 1e-9),
      ]
    default:
      throw new RangeError('Unknown chapter.')
  }
}

export function remaining(limit: Limit) {
  const { unit, remaining: x } = limit
  if (x === 0) return limit.relation === '>' ? 'Limit reached · fails' : 'At limit'
  const value = Math.abs(x) < 0.0001 ? Math.abs(x).toExponential(3) : readable(Math.abs(x), 4)
  return (
    (x > 0 ? '+' : '−') +
    value +
    (unit === '%' ? ' percentage points' : unit === '°C' ? ' K' : unit ? ' ' + unit : '')
  )
}
