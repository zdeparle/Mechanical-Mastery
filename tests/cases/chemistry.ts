// Invert the two gas observations as linear equations in the amounts
// of A left and B formed. Conservation fixes D = (feed - A - B)/2.
function gas(volumeRatio: number, grams: number, melted: number) {
  const initial = 0.9,
    inert = 0.3
  const total = (initial + inert) * volumeRatio
  const heat = (grams / 1e3) * melted * 180
  const halfSum = total - inert - initial / 2
  // a/2+b/2=halfSum, 16a+4b=16*initial-heat
  const deficit = 16 * initial - heat
  const a = (4 * halfSum - 0.5 * deficit) / (2 - 8)
  const b = (0.5 * deficit - 16 * halfSum) / (2 - 8)
  return { a, b, d: (initial - a - b) / 2 }
}

// Search dissolved concentration in mol/L rather than solve a quadratic in
// occupied sites. Only inventory attached to the film enters the next wash.
const half = 0.0125
function adsorbed(input: number, litres: number) {
  let lo = 0,
    hi = input / litres
  for (let i = 0; i < 64; i++) {
    const c = (lo + hi) / 2
    const total = c * litres + (0.03 * c) / (c + half)
    if (total < input) lo = c
    else hi = c
  }
  return input - litres * hi
}

export const answers: Record<string, () => number[]> = {
  '07': () => {
    const initial = gas(0.8, 65, 0.9)
    // Remaining A decreases as transferred heat rises. Bound at full melt.
    const threshold = gas(0.76, 55, 1)
    // Amounts in mmol, heat in J. At maximum leftover A there is no excess heat.
    const dimers = ((900 + 300) * (100 - 76)) / 100
    const rearranged = (55 * 180 - 32 * dimers) / 12
    const remaining = (900 - 2 * dimers - rearranged) / 1000
    if (Math.abs(remaining - threshold.a) > 1e-12) throw Error('Heat and amount balances disagree')
    return [initial.d, (initial.b / 0.9) * 100, remaining]
  },
  '14': () => {
    const b = adsorbed(0.045, 1),
      two = adsorbed(adsorbed(b, 1), 1),
      one = adsorbed(b, 2)
    if (!(two <= 0.008 && one > 0.008)) throw Error('Schedule check failed')
    return [(8.314 * 300 * Math.log(half)) / 1000, 1e3 * b, 1e3 * two]
  },
}
