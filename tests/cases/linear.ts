// Reconstruct the polynomial through subsets of unaltered data by
// Lagrange interpolation, with no second-difference fault signatures.
function possible(degree: 1 | 2) {
  const y = [41, 48, 44, 62]
  const candidates: { error: number; atCenter: number }[] = []
  for (let omitted = 0; omitted < 4; omitted++) {
    const keep = [0, 1, 2, 3].filter((i) => i !== omitted)
    const use = keep.slice(0, degree + 1)
    const p = (s: number) =>
      use.reduce(
        (a, i) =>
          a + y[i] * use.filter((j) => j !== i).reduce((b, j) => (b * (s - j)) / (i - j), 1),
        0,
      )
    if (!keep.every((i) => Math.abs(p(i) - y[i]) < 1e-10)) continue
    const c = (p(1) + p(-1)) / 2 - p(0)
    if (c >= -2 && c <= 6) candidates.push({ error: y[omitted] - p(omitted), atCenter: p(1.5) })
  }
  return candidates
}
// Search directly over the physical ellipse. The squared radius after a
// linear update is a single sinusoid in twice the angle plus a constant.
// Positive cross terms put the maximum in the first quadrant.
function gain(k: number, reverse?: number) {
  const a = 0.6,
    b = 0.6
  function radius(theta: number) {
    const x = Math.cos(theta),
      y = Math.sin(theta) / 3
    const first = a * x + k * y,
      second = b * y
    return reverse === undefined
      ? Math.hypot(first, 3 * second)
      : Math.hypot(a * first, 3 * (reverse * first + b * second))
  }
  let low = 0,
    high = Math.PI / 2
  for (let j = 0; j < 96; j++) {
    const p = (2 * low + high) / 3,
      q = (low + 2 * high) / 3
    if (radius(p) < radius(q)) low = p
    else high = q
  }
  return radius((low + high) / 2)
}

export const answers: Record<string, () => number[]> = {
  '07': () => {
    const lines = possible(1),
      curves = possible(2)
    if (lines.length !== 1 || curves.length !== 2) throw Error('Fault ambiguity changed')
    return [lines[0].error, lines[0].atCenter, Math.min(...curves.map((p) => p.atCenter))]
  },
  '14': () => {
    let low = 0,
      high = 4
    for (let i = 0; i < 60; i++) {
      const k = (low + high) / 2
      if (gain(k) <= 1) low = k
      else high = k
    }
    // For B with equal diagonals 6/10, a unit singular gain requires
    // |k/3| = 1 - (6/10)^2. Preserve integer coefficients to the last division.
    const boundary = (3 * (100 - 6 ** 2)) / 100
    if (Math.abs(low - boundary) > 1e-12) throw Error('Gain boundary disagrees with search')
    return [75 * gain(1.8), boundary, gain(2.25, 0.25)]
  },
}
