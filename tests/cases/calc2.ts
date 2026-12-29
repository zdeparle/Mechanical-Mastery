// Composite Simpson integration supplies direct quadrature without the authored primitives.
function integrate(upper: number, f: (x: number) => number) {
  const n = 8192,
    h = upper / n
  let total = f(0) + f(upper)
  for (let i = 1; i < n; i++) total += (i % 2 ? 4 : 2) * f(i * h)
  return (total * h) / 3
}

export const answers: Record<string, () => number[]> = {
  '07': () => {
    const length = (x: number) => Math.hypot(1, x / 0.64)
    const m = integrate(0.96, (x) => 0.8 * length(x))
    const q = integrate(0.96, (x) => 0.8 * x * length(x))
    // The right extreme balances when the tip and tapered rail moments cancel.
    const rail = integrate(0.96, (x) => (0.548 - x) * length(x) * 0.8 * (1 - (0.28 * x) / 0.64))
    return [m, (1000 * q) / m, (1000 * rail) / (0.96 - 0.548)]
  },
  '14': () => {
    const exact = (a: number) => integrate(0.3 * a, (x) => 200 / (1 - (x / 0.3) ** 2))
    function terms(a: number) {
      const reference = exact(a)
      let force = 0
      for (let n = 0; n < 100; n++) {
        force += (60 * a ** (2 * n + 1)) / (2 * n + 1)
        if (Math.abs(force - reference) <= 0.005) return n + 1
      }
      throw Error('series did not reach tolerance')
    }
    return [exact(0.5), terms(0.5), terms(0.6), (exact(0.6) - exact(0.5998)) / 2]
  },
}
