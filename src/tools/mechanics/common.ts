import type { Case, Input, Reading, Values } from '../types'
import { readable } from '../../rigs/format'
import { transitionGap } from '../../rigs/physics'

export const field = (key: string, label: string, unit: string, initial: number, hint?: string): Input => ({
  key,
  label,
  unit,
  initial,
  ...(hint ? { hint } : {}),
})

/** Expand every named example at definition time. No preset inherits a
 * previous learner edit, and no solver silently supplies a missing field. */
export function examples(inputs: Input[], trials: [string, Values, string][]): Case['examples'] {
  const base = Object.fromEntries(inputs.map((c) => [c.key, c.initial]))
  return trials.map(([label, patch, question]) => ({ label, question, values: { ...base, ...patch } }))
}

/** At subnormal magnitudes the displayed result can lose nearly every
 * significant digit. Do not let underflow create an apparent zero-load case. */
const minimumNormal = 2 ** -1022
export function checked(value: number, mustBeNonzero = false) {
  if (!Number.isFinite(value) || (mustBeNonzero && !value) || (!!value && Math.abs(value) < minimumNormal))
    throw new RangeError(
      'These magnitudes exceed the numerical range of this calculation. Check the units and powers of ten.',
    )
  return value || 0
}

export function amount(
  value: number,
  name: string,
  scale = 1,
  domain: 'positive' | 'signed' | 'nonnegative' = 'positive',
) {
  if (!Number.isFinite(value)) throw new RangeError('Enter a finite value for ' + name + '.')
  if (domain === 'positive' && value <= 0) throw new RangeError(name + ' must be greater than zero.')
  if (domain === 'nonnegative' && value < 0) throw new RangeError(name + ' cannot be negative.')
  return checked(value * scale, value !== 0)
}

export function reading(key: string, label: string, unit: string, value: number, note?: string): Reading {
  return { key, label, unit, value: checked(value), ...(note ? { note } : {}) }
}
export function absent(key: string, label: string, unit: string, note: string): Reading {
  return { key, label, unit, value: null, note }
}

/** Remove arithmetic cancellation only at the scale of floating point
 * representation. A display round-off or an engineering allowance has no
 * role in this comparison. */
export const exceeds = (value: number, limit: number) => transitionGap(value, limit) > 0
export const attention = (...notes: (false | string)[]) => notes.filter(Boolean).join(' ') || undefined

/** Use dimensionless proportions in commentary so a unit preference never
 * leaves contradictory reference numbers behind. Omit a rounded percentage
 * when it would imply a zero response or exact equality with a limit. */
export function share(part: number, whole: number) {
  if (whole <= 0) return
  const percent = (Math.abs(part) / whole) * 100
  if (!Number.isFinite(percent) || percent >= 1000) return
  const text = readable(percent, 1)
  if (text !== '0' && text !== '100') return text + '%'
}
