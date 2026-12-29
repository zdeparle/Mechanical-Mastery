export const cases: Record<string, (rows: number[][]) => number[]> = {
  '03': (r) => {
    const [v, a, b] = r
    const D = a[0] * b[1] - b[0] * a[1]
    const pred = (x: number, y: number, k: number) =>
      v[k] + ((a[k] - v[k]) * (x * b[1] - b[0] * y)) / D + ((b[k] - v[k]) * (a[0] * y - x * a[1])) / D
    const errs = r.slice(3).flatMap((p) => [2, 3].map((k) => Math.abs(p[k] - pred(p[0], p[1], k))))
    return [pred(0, 1, 2) - v[2], pred(r[5][0], r[5][1], 2), Math.max(...errs)]
  },
  '06': (r) => {
    const a = r[0],
      b = r[1]
    const u = [a[2] / a[0], a[3] / a[0]],
      v = [b[2] / b[1], b[3] / b[1]]
    const c = u[0] * v[0] + u[1] * v[1],
      w = [a[4] / a[0], b[4] / b[1]]
    const f = [(w[0] - c * w[1]) / (1 - c * c), (w[1] - c * w[0]) / (1 - c * c)]
    return [
      c,
      f[0] * u[1] + f[1] * v[1],
      Math.max(...r.slice(3).map(([x, y, , , z]) => Math.abs(f[0] * x + f[1] * y - z))),
    ]
  },
  '10': (r) => {
    const a = r[0][3] / r[0][1],
      b = r[1][3] / r[1][2],
      c = r[0][4] / r[0][1],
      d = r[1][4] / r[1][2]
    let x = 0,
      y = 100
    for (let k = 0; k < 6; k++) [x, y] = [a * x + b * y, c * x + d * y]
    return [(100 * b) / (1 - a + b), a * d - b * c, x]
  },
  '14': (r) => {
    const tests = r.slice(2, 4),
      k = 2 * tests.reduce((w, x) => w + x[5] - x[4], 0)
    const [, , x, y] = r[4],
      last = r[5]
    const kd = (2 * r[0][4]) / r[0][0] ** 2
    return [
      k,
      -2 * k * 0.6 * 0.8 * x * y,
      0.5 *
        (kd * (last[1] ** 2 + last[3] ** 2 + (last[2] - last[0]) ** 2) +
          k * ((3 * last[2] + 4 * last[3]) / 5) ** 2),
    ]
  },
}
