export const cases: Record<string, (rows: number[][]) => number[]> = {
  '02': (r) => {
    const slope = (r[4][1] - r[0][1]) / (r[4][0] - r[0][0])
    const residual = r.slice(-2).map(([v, y]) => Math.abs(y - r[2][1] - slope * (v - r[2][0])))
    return [slope, 0.006 / slope, Math.max(...residual)]
  },
  '07': (r) => {
    const a = r.filter((v) => !v[0]),
      z = a.find((v) => v[2] === v[3])!,
      w = a.find((v) => v[4] === -180)!,
      x = a.find((v) => v[1] === 8)!
    const amp = x[3] / x[2],
      re = amp * Math.cos((x[4] * Math.PI) / 180),
      im = amp * Math.sin((x[4] * Math.PI) / 180)
    return [180 + z[4], w[2] / (2 * w[3]), Math.hypot(re, im) / Math.hypot(1 + re, im)]
  },
  '09': (r) => {
    const h = (r[1][0] - r[0][0]) / 1000
    const force = (m: number) =>
      r.map(([, x, y], i) => 3 * (x - y) + (0.2 * (m * x - y - (i ? m * r[i - 1][1] - r[i - 1][2] : 0))) / h)
    const E = force(1),
      M = force(0)
    return [E[1], E[5] - M[5], h * E.reduce((s, v) => s + Math.abs(v - Math.min(5, Math.max(v, -5))), 0)]
  },
  '13': (r) => {
    const data = r.map(([, a, b, x, y]) => ({
      n: [x - a, y - b],
      d: [a + x + 2 * y, b + y - 2 * x],
      z: [a, b],
    }))
    const norm = (a: number[]) => a[0] ** 2 + a[1] ** 2
    const mixed = data[4],
      d = mixed.d
    return [
      Math.sqrt(norm(data[0].d)),
      (norm(data[2].z) + norm(data[3].z)) / (norm(data[2].n) + norm(data[3].n)),
      Math.hypot(mixed.z[0] - (d[0] - d[1]) / 8, mixed.z[1] - (d[0] + d[1]) / 8),
    ]
  },
}
