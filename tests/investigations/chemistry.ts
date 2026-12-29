export const cases: Record<string, (rows: number[][]) => number[]> = {
  '01': (r) => {
    const units = r.map(([, tare, wet, dry]) => {
      const total = (dry - tare) / 120,
        high = (wet - tare - 138 * total) / (246 - 138)
      return [total, high, wet - tare]
    })
    const totals = [0, 1, 2].map((i) => units.slice(0, 4).reduce((s, x) => s + x[i], 0))
    return [totals[0], (100 * totals[1]) / totals[0], (100 * 246 * totals[1]) / totals[2]]
  },
  '05': (r) => {
    const d = (r[3][1] * r[3][3] - r[0][1] * r[0][3]) / (r[0][3] - r[3][3])
    const n = r.map(([, v, t, p]) => (1000 * (v + d) * p) / (8.314 * t)),
      ref = (n[1] + n[2]) / 2
    return [d, ref, (100 * (n[5] - ref)) / ref]
  },
  '09': (r) => {
    const c = r.map(([, t, s]) => (s - 20) / 80000)
    const first = -Math.log(c[3] / c[0]) / r[3][1]
    const second = (c[0] - c[3]) / (c[0] * c[3] * r[3][1])
    return [first, second, 1000 * (c[6] - c[4] * (c[3] / c[0]) ** (r[6][1] / r[3][1]))]
  },
  '13': (r) => {
    const E = r.map(([, , x, y]) => (x - y) / 2),
      s = (E[2] - E[0]) / (Math.log10(r[2][1]) - Math.log10(r[0][1]))
    const invert = (v: number) => {
      let lo = 0.001,
        hi = 200
      for (let k = 0; k < 60; k++) {
        const m = (lo + hi) / 2
        if (s * Math.log10(m) > v) hi = m
        else lo = m
      }
      return hi
    }
    return [s, invert(E[4]), invert(E[4] + 0.1)]
  },
}
