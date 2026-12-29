export const cases: Record<string, (rows: number[][]) => number[]> = {
  '02': (r) => {
    const moves = r.slice(1, -1).map((p, j) => {
      const a = p[1] - r[j][1]
      return a > 128 ? a - 256 : a < -128 ? a + 256 : a
    })
    return [
      moves.filter((d, j) => r[j + 1][1] - r[j][1] !== d).length,
      moves.reduce((x, d) => x + d * 0.125, 0),
      moves.reduce((x, d) => x + Math.abs(d) * 0.125, 0),
    ]
  },
  '06': (r) => {
    const anchors = r.filter((x) => x[3] === 0),
      checks = r.filter((x) => x[3] === 1)
    const y = (x: number, d: number) => {
      const j = anchors.findIndex((p) => p[0] >= x),
        a = anchors[j - 1],
        b = anchors[j]
      return ((b[0] - x) * a[d] + (x - a[0]) * b[d]) / (b[0] - a[0])
    }
    let a = 0,
      b = 14
    for (let k = 0; k < 56; k++) {
      const m = (a + b) / 2
      if (y(m, 1) < 11) a = m
      else b = m
    }
    const error = (pooled: boolean) =>
      Math.max(
        ...checks.flatMap((p) =>
          [1, 2].map((d) => Math.abs(p[d] - (pooled ? (y(p[0], 1) + y(p[0], 2)) / 2 : y(p[0], d)))),
        ),
      )
    return [b, error(false), error(true)]
  },
  '08': (r) => {
    const values = r.map(([, a, b]) => b - a)
    const c = values.slice(0, 8),
      n = c.length,
      u = c.reduce((a, x) => a + x, 0) / n
    const sq = (x: number) => x * x
    const variance = c.reduce((s, x) => s + c.reduce((p, y) => p + sq(x - y), 0), 0) / (2 * n * n)
    return [u, Math.sqrt(variance), Math.hypot(...values.slice(8).map((x) => x - u)) / 2]
  },
  '13': (r) => {
    const train = r.filter((x) => !x[3])
    const fit = (x: number[][]) => {
      const n = x.length,
        sum = (k: number) => x.reduce((s, p) => s + p[k], 0)
      const xy = x.reduce((s, p) => s + p[0] * p[2], 0),
        xx = x.reduce((s, p) => s + p[0] ** 2, 0)
      const b = (n * xy - sum(0) * sum(2)) / (n * xx - sum(0) ** 2)
      return [(sum(2) - b * sum(0)) / n, b]
    }
    const [a, b] = fit(train)
    return [
      b,
      fit(train.filter((p) => p[1] === 1))[0] - fit(train.filter((p) => p[1] === 0))[0],
      Math.max(...r.filter((x) => x[3]).map((p) => Math.abs(a + b * p[0] - p[2]))),
    ]
  },
}
