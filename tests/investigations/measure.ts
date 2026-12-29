export const cases: Record<string, (rows: number[][]) => number[]> = {
  '03': (r) => {
    const n = r.length,
      x = r.map((v) => v[1] * 1000),
      m = x.reduce((s, v) => s + v, 0) / n
    const a = Math.sqrt(x.reduce((s, v) => s + v * v, 0) - n * m * m) / Math.sqrt((n - 1) * n)
    const u = Math.sqrt(a * a + 16 + (2 * 6) ** 2 / 12),
      h = (m + 4) / 1000
    const I = (20 * h ** 3) / 12
    return [a, u, I * (1 - (6 * u) / (1000 * h))]
  },
  '07': (r) => {
    const x = r.map((v) => v[1]),
      N = x.length,
      m = x.reduce((a, b) => a + b, 0) / N
    const alt = x.reduce((a, b, i) => a + b * (i % 2 ? -1 : 1), 0) / N
    const ac = x.reduce((a, b) => a + (b - m) ** 2, 0) / N
    return [Math.sqrt(2 * (ac - alt ** 2)), Math.abs(alt), Math.sqrt(ac)]
  },
  '09': (r) => {
    const [x, y, z, w] = r.map(([i, v]) => v / i)
    const a = (z + w - x - y) / 6
    const intercept = (4 * (x + y) - (z + w)) / 6
    return [(1000 * (x - y + 2 * (z - w))) / 4, a, (intercept - 100) / 0.4]
  },
  '12': (r) => {
    const D = r.map(([, a, b, c, d]) => (d - b + (c - a)) / 2)
    const ref = D.slice(0, 6),
      m = ref.reduce((s, v) => s + v, 0) / 6
    const s = Math.sqrt(ref.reduce((s, v) => s + v * v, 0) / 5 - (6 * m * m) / 5)
    const first = D.slice(6).find((x) => Math.abs(x - m) > 3 * s)!
    return [s, m + 3 * s, (first * 1000) / (80 - 20)]
  },
}
