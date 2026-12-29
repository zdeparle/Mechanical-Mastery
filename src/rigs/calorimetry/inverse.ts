import { finite, nonnegative, positive, transitionGap } from '../physics'

/** Linear one-node experiment. The repeat differs only by an exact power
 * change. Time in seconds, ΔP in W, C in J/K, G in W/K and ΔT in K. */
export function temperatureStep(change: number, seconds: number, capacity: number, conductance: number) {
  return (
    (finite(change) / positive(conductance)) *
    -Math.expm1((-nonnegative(seconds) * conductance) / positive(capacity))
  )
}

/** x and y have been oriented with the power change. For a finite positive C
 * and G, x < y < 2x. Use log1p near unity and a direct log near zero. */
function solve(power: number, seconds: number, x: number, y: number) {
  const ratio = (y - x) / x
  const loss = (2 * x - y) / x
  const tau = -seconds / (loss < 0.5 ? Math.log1p(-loss) : Math.log(ratio))
  const conductance = positive((power * loss) / x)
  return { ratio, tau: positive(tau), conductance, capacity: positive(tau * conductance) }
}

/** Each difference has its own independent absolute error bound in K,
 * including the errors of both readings in that subtraction. No shared
 * additive offset remains. The stated intervals assume exact time and power. */
export function inferPair(change: number, seconds: number, first: number, second: number, error: number) {
  const power = Math.abs(finite(change)),
    sign = Math.sign(change)
  positive(seconds)
  finite(first)
  finite(second)
  nonnegative(error)
  if (!power) {
    const larger = Math.max(Math.abs(first), Math.abs(second))
    return transitionGap(larger, error) > 0 ? ({ kind: 'inconsistent' } as const) : ({ kind: 'no-step' } as const)
  }
  const x = sign * first,
    y = sign * second
  const xLo = transitionGap(x, error),
    xHi = transitionGap(x, -error)
  const yLo = transitionGap(y, error),
    yHi = transitionGap(y, -error)
  // Intersect [xLo,xHi] with the open interval max(0,yLo/2) < x < yHi.
  if (xHi <= 0 || transitionGap(yHi, Math.max(0, xLo)) <= 0 || transitionGap(yLo, 2 * xHi) >= 0)
    return { kind: 'inconsistent' } as const
  if (xLo <= 0) return { kind: 'small' } as const
  const flat = transitionGap(yLo, xHi) <= 0
  const straight = transitionGap(yHi, 2 * xLo) >= 0
  if (flat && straight) return { kind: 'unresolved' } as const
  if (flat) return { kind: 'plateau' } as const
  if (straight) return { kind: 'early' } as const

  // Preserve the dependence of r=y/x−1 on x. Throughout this physical box,
  // G=p(2x−y)/x² increases in x and decreases in y. C=(pt/x) ∫₀¹ r^u du
  // has the opposite monotonicity. The two opposite input corners suffice.
  const lowG = solve(power, seconds, xLo, yHi)
  const highG = solve(power, seconds, xHi, yLo)
  return { kind: 'bounded', center: solve(power, seconds, x, y), lowG, highG } as const
}
