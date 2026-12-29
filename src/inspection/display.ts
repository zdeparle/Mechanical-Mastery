import type { Control, Rig } from '../rigs/types'
import { number, type Inspection, type Outcome } from './types'

export const predictions: Record<Outcome, string> = {
  rise: 'Rise',
  fall: 'Fall',
  tie: 'Stay the same',
  unavailable: 'Reading unavailable',
}
export const statements: Record<Outcome, string> = {
  rise: 'The reading rises.',
  fall: 'The reading falls.',
  tie: 'The reading stays the same.',
  unavailable: 'The two readings cannot be compared.',
}

// Expand the compact instrument labels where a standalone question would
// otherwise name a component without saying which quantity to predict.
const quantities: Record<string, string> = {
  '01-01': 'Raw encoder distance',
  '02-02': 'Acceleration just after the shutter',
  '03-01': 'Horizontal force sum',
  '04-02': 'Vertical reaction at pin A',
  '04-03': 'Tie tension',
  '05-04': 'Peak shear stress',
  '10-04': 'Flow through cooler A',
  '11-03': 'Net outward radiation',
  '12-02': 'Minimum gap in the tolerance stack',
  '12-04': 'Tight gap at the current temperature',
}
export const readingName = (x: Inspection) => quantities[x.id] ?? x.label

export const quantity = (n: number, unit: string, precision = 7) =>
  number(n, precision) + (unit === '%' || unit === '°' ? unit : unit ? ' ' + unit : '')

export const inputLabel = (c: Control) =>
  c.label.replace(/, ±$/, '') + (c.unit || c.options ? '' : ' (dimensionless)')
export const setting = (c: Control, value: number) =>
  c.options?.[value] ?? (c.label.endsWith('±') ? '±' : '') + quantity(value, c.unit, 12)

/** Keep enough significant figures to separate two distinct results.
 * The original solver values are retained even at an analytic zero. */
export function displayPair(x: Inspection) {
  const a = x.before.reading?.value
  const b = x.after.reading?.value
  const unit = x.unit
  const raw = (n: number | undefined) => (n === undefined ? 'Unavailable' : quantity(n, unit, 17))
  const before = x.identity?.value ?? x.before.exact?.value ?? a
  const after = x.identity?.value ?? x.after.exact?.value ?? b
  const residual = a !== before || b !== after
  const delta = before === undefined || after === undefined ? undefined : after - before
  let digits = 7
  if (before !== undefined && after !== undefined && before !== after) {
    while (digits < 17 && number(before, digits) === number(after, digits)) digits++
  }
  const show = (n: number | undefined) => (n === undefined ? 'Unavailable' : quantity(n, unit, digits))
  const interval = unit === '%' ? 'percentage points' : unit === '°C' ? 'Δ°C' : unit
  return {
    first: show(before),
    second: show(after),
    change: delta === undefined ? undefined : (delta > 0 ? '+' : '') + quantity(delta, interval),
    raw: residual ? [raw(a), raw(b)] : undefined,
    note: residual ? (x.identity ?? x.before.exact ?? x.after.exact)?.reason : undefined,
  }
}

export function changes(rig: Rig, primary: Inspection, next: Inspection) {
  const list = rig.controls.flatMap((c) => {
    const a = primary.before.values[c.key],
      b = next.before.values[c.key]
    return a === b ? [] : [inputLabel(c) + ' · ' + setting(c, b)]
  })
  if (primary.t !== next.t) list.push('Run position · ' + quantity(next.t * 100, '%'))
  return list
}

export function warnings(x: Inspection) {
  const a = x.before.warning,
    b = x.after.warning
  if (a && b === a) return [{ label: 'Both settings', message: a }]
  return [...(a ? [{ label: 'Before', message: a }] : []), ...(b ? [{ label: 'After', message: b }] : [])]
}
