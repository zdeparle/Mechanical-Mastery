import type { Correction } from './types'

/** Treat each control's shortest decimal as entered. Express products as
 * integer × 10^power, then test their sum at a common decimal scale. This
 * proves an identity without a "close enough" band around a transition.
 * Examples: a balance of forces or the first instant of plastic flow.
 * All factors have already passed the rig's finite-input check. */
export function cancels(...terms: number[][]) {
  const products = terms.map((term) => {
    let coefficient = 1n,
      power = 0
    for (const factor of term) {
      const [decimal, exponent = '0'] = String(factor).split('e')
      coefficient *= BigInt(decimal.replace('.', ''))
      const dot = decimal.indexOf('.')
      power += Number(exponent) - (dot < 0 ? 0 : decimal.length - 1 - dot)
    }
    return { coefficient, power }
  })
  const scale = Math.min(...products.map((p) => p.power))
  return products.reduce((sum, p) => sum + p.coefficient * 10n ** BigInt(p.power - scale), 0n) === 0n
}

export function zero(reason: string, ...terms: number[][]): Correction | undefined {
  if (cancels(...terms)) return { value: 0, reason }
}

/** At a zero-clearance boundary the width terms can be tens of mm larger
 * than their difference. Test exact contact at the current temperature.
 * Rates are in micrometers per meter per kelvin and lengths in mm. */
export function exactContact(
  slot: number,
  slotTol: number,
  width: number[],
  tol: number,
  rate: number,
  temperature: number,
  t: number,
) {
  const sizes = [[slot], [-slotTol], [-1, ...width], [-tol]]
  const slopes = sizes.map((term, i) => [...term, i < 2 ? 23 : rate, 1e-6])
  return zero(
    'The largest tongue just matches the smallest opening at this temperature. Subtracting the converted widths leaves a numerical residual.',
    ...sizes,
    ...slopes.flatMap((term) => [
      [...term, t, temperature],
      [...term, t, -20],
    ]),
  )
}
