import type { Correction } from './types'
import type { Values } from '../rigs/types'

/** Treat each control's shortest decimal as entered. Express products as
 * integer × 10^power, then test their sum at a common decimal scale. This
 * proves an identity without a "close enough" band around a transition.
 * Examples: a balance of forces or the first instant of plastic flow.
 * All factors have already passed the rig's finite-input check. */
function sharedScale(terms: number[][]) {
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
  return products.map((p) => p.coefficient * 10n ** BigInt(p.power - scale))
}

export function cancels(...terms: number[][]) {
  return sharedScale(terms).reduce((sum, term) => sum + term, 0n) === 0n
}

/** In 08-04, U is proportional to 9 Fmax − 7 Fmin. As preload rises, this
 * combination is flat when both loads open the joint, decreases when only
 * the higher one opens it, then increases when both retain clamp. A maximum
 * therefore occurs at an endpoint. Compare both ends without division. */
export function sameMountIndex(v: Values, next: number) {
  const [unit, torque, spread, low, high, first, second] = sharedScale(
    [1, v.torque, v.scatter, v.minimum, v.maximum, v.fraction, next].map((x) => [x]),
  )
  const a = 100n * unit - spread,
    b = 100n * unit + spread
  const max = (x: bigint, y: bigint) => (x > y ? x : y)
  // Fᵢ = 50 T / (100 ± spread) in kN. All forces below share scale a·b·unit².
  function index(fraction: bigint, end: bigint) {
    const preload = 50n * torque * end * unit ** 2n
    const bolt = (pull: bigint) => max(pull * unit * a * b, preload + fraction * pull * a * b)
    return 9n * bolt(high) - 7n * bolt(low)
  }
  const worst = (fraction: bigint) => max(index(fraction, a), index(fraction, b))
  return worst(first) === worst(second)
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
