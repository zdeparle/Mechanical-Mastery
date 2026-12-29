export const cases: Record<string, (rows: number[][]) => number[]> = {
  '03': (r) => {
    const v = (k: number) => r.filter(([a]) => a === k).map(([, d, n]) => [d, n * d ** 3])
    const area = (k: number) => {
      const a = v(k),
        z = a.reduce((s, x) => s + x[1], 0)
      return a.reduce((s, [d, u]) => s + (3000 / d) * (u / z), 0)
    }
    return [(100 * v(1)[2][1]) / v(1).reduce((s, x) => s + x[1], 0), area(1), area(3)]
  },
  '05': (r) => {
    const [a, b, c] = [r[0], r[2], r[6]]
    const slope = (x: number[], y: number[]) => (1000 * (x[2] - y[2])) / (y[1] - x[1])
    const j = slope(a, b) * 2e-4,
      d = slope(a, b) / slope(b, c)
    const ja = slope(r[7], r[8]) * 2e-4
    return [j, d, ja]
  },
  '08': (r) => {
    const [, F, x] = r[3],
      ec = x / F - 0.01
    const work = r.slice(1).reduce((s, [, f, u], j) => s + ((f + r[j][1]) * (u - r[j][2])) / 2, 0)
    return [50 / (10 * ec), (100 * (r[9][2] - r[0][2])) / 50, work]
  },
  '13': (r) => {
    const E = [0, 2, 4, 6].map(
      (i) =>
        r.slice(i, i + 2).reduce((s, [, , e, f]) => s + 1000 * f * e, 0) /
        r.slice(i, i + 2).reduce((s, [, , e]) => s + e * e, 0),
    )
    const mix = (k: number) => E[1] + ((E[0] - E[1]) * k) / 10
    const n = [0, 2, 4, 6, 8, 10].find((n) => mix(n) >= 50 && mix(10 - n) >= 35)!
    return [E[0] / E[1], n, 100 * Math.max(Math.abs(E[2] / mix(n) - 1), Math.abs(E[3] / mix(10 - n) - 1))]
  },
}
