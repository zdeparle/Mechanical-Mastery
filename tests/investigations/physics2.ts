export const cases: Record<string, (rows: number[][]) => number[]> = {
  '02': (r) => {
    const pair = (v: number[][]) => v.reduce((s, [, a, b]) => s + (a + b), 0) / (2 * v.length)
    const jump = r.slice(0, 4).reduce((s, [, a, b]) => s + a - b, 0) / 4
    return [jump, jump * 8850 * 2e-5, pair(r.slice(4)) - pair(r.slice(0, 4))]
  },
  '06': (r) => {
    const [[a, , , x], [b, , , y], [c]] = r
    const invS = (b / y - a / x) / (b - a)
    const R = a * (1 / (x * invS) - 1),
      tau = 2 / (1 / R + 1 / c)
    let lo = 0,
      hi = 200
    for (let k = 0; k < 60; k++) {
      const t = (lo + hi) / 2
      if (-Math.expm1(-t / tau) < 0.98) lo = t
      else hi = t
    }
    return [R, tau, hi]
  },
  '09': (r) => {
    const b = (r[3][1] + r[4][1]) / 2
    let raw = 0,
      out = 0
    for (let i = 1; i < r.length; i++) {
      const [t, y] = r[i],
        [x, z] = r[i - 1]
      raw += (t - x) * (z + (y - z) / 2)
      if (i <= 3) out = raw - (t - r[0][0]) * b
    }
    return [out, -out / 80, -raw / 80]
  },
  '13': (r) => {
    const [a, b, c, d] = r.map((v) => v[1])
    const floor = (a + c - Math.hypot(a - c, b - d)) / 2
    const phi = Math.asin(Math.sqrt((c - floor) / (a + c - 2 * floor)))
    const err = r
      .slice(4)
      .map(([t, y]) => Math.abs(y - floor - (a + c - 2 * floor) * Math.cos((t * Math.PI) / 180 - phi) ** 2))
    return [floor, (phi * 180) / Math.PI, Math.max(...err)]
  },
}
