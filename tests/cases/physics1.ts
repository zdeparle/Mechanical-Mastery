export const answers: Record<string, () => number[]> = {
  '07': () => {
    const m = 1.2,
      M = 2.8,
      v = 0.6,
      V = 3.4,
      F = 0.29 * 9.8 * m
    const t = (m * (V - v)) / F
    const sample = (u: number) => v * u + (F * u * u) / (2 * m)
    const work = F * V * t
    const release = 0.3
    const common = (m * v + M * V + F * release) / (m + M)
    const end = (m * (common - v)) / F
    const deck = V * end - (F * (end - release) ** 2) / (2 * M)
    return [V * t - sample(t), work, work - 0.5 * m * (V * V - v * v), common, deck - sample(end)]
  },
  '14': () => {
    const m = 0.5,
      M = 1.5,
      u = 3,
      k = 100,
      F = 2
    const p = m * u
    const compression = (impulse: number) => {
      // Complete the square in the energy equation.
      const shift = F / k
      return Math.hypot(shift, (p + impulse) / Math.sqrt(M * k)) - shift
    }
    const peak = compression(0),
      omega = Math.sqrt(k / M)
    let lo = 0,
      hi = Math.PI / omega
    for (let i = 0; i < 70; i++) {
      const t = (lo + hi) / 2
      if (F / k + (peak - F / k) * Math.cos(omega * t) > 0) lo = t
      else hi = t
    }
    const reduced = (m * (M - m)) / M
    return [-0.5 * reduced * u * u, peak * 1000, compression(0.03) * 1000, k * peak, hi]
  },
}
