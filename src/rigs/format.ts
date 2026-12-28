/** Final display only. All physics, thresholds and grading use the raw value.
 * Allow only a small relative error around a decimal tie after SI conversion. Round
 * positive and negative magnitudes symmetrically, suppressing negative zero.
 */
export function fixed(n: number, places = 2): string {
  if (!Number.isFinite(n)) return '—'
  if (!Number.isInteger(places) || places < 0 || places > 15)
    throw new RangeError('Use 0 through 15 decimal places.')
  const step = 10 ** places,
    magnitude = Math.abs(n)
  const scaled = magnitude * step
  // Bound the correction in units of the final place. At large values or high
  // precision, an unrestricted allowance can change an exact integer.
  const epsilon = Math.min(1e-8, Number.EPSILON * scaled * 2)
  const value = scaled > Number.MAX_SAFE_INTEGER ? magnitude : Math.round(scaled + epsilon) / step
  return (n < 0 && value ? '-' : '') + value.toFixed(places)
}

/** Use a true mathematical minus in typeset UI, leaving exponent signs alone. */
export function digits(n: number, places = 2): string {
  return fixed(n, places).replace(/^-/, '−')
}

export function readable(n: number, places = 2): string {
  return digits(n, places)
    .replace(/(\.[0-9]*?)0+$/, '$1')
    .replace(/\.$/, '')
}
