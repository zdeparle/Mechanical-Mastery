import type { Input, Reading, Values } from '../types'

export const eq = String.raw
export const input = (key: string, label: string, unit: string, initial: number, hint?: string): Input => ({
  key,
  label,
  unit,
  initial,
  ...(hint ? { hint } : {}),
})
export const example = (label: string, question: string, values: Values) => ({ label, question, values })

export function finite(x: number, label: string) {
  if (!Number.isFinite(x)) throw new RangeError('Enter a finite value for ' + label + '.')
  return x
}
export function positive(x: number, label: string) {
  if (finite(x, label) <= 0) throw new RangeError(label + ' must be greater than zero.')
  return x
}
export function nonnegative(x: number, label: string) {
  if (finite(x, label) < 0) throw new RangeError(label + ' cannot be negative.')
  return x
}
/** Reject underflow when the physical model requires a nonzero result. */
export function resolved(x: number, label: string, mustBeNonzero = false) {
  if (!Number.isFinite(x) || (mustBeNonzero && x === 0))
    throw new RangeError('The ' + label + ' is outside the numerical range. Check the units and magnitudes.')
  return x === 0 ? 0 : x
}
export function read(key: string, label: string, unit: string, value: number, note?: string): Reading {
  return { key, label, unit, value: resolved(value, label.toLowerCase()), ...(note ? { note } : {}) }
}
export function absent(key: string, label: string, unit: string, note: string): Reading {
  return { key, label, unit, value: null, note }
}

export const codata = {
  label: 'NIST, CODATA fundamental constants',
  url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt',
}
export const openstax = 'https://openstax.org/books/university-physics-volume-2/pages/'
