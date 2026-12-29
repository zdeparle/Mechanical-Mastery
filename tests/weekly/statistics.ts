import assert from 'node:assert/strict'
const { PI: pi, cos, sin, tan, atan, asin, exp, log, hypot, sqrt, abs } = Math
function integrate(f: (x: number) => number, a: number, b: number, n = 1024) {
  let v = f(a) + f(b)
  for (let i = 1; i < n; i++) v += (i % 2 === 1 ? 4 : 2) * f(a + ((b - a) * i) / n)
  return ((b - a) * v) / (3 * n)
}
function expect(actual: number, printed: number, digits: number) {
  assert(
    Math.abs(actual - printed) < 0.500001 * 10 ** -digits,
    'calculated ' + actual + ' vs printed ' + printed,
  )
}
type V = number[]
const dot = (a: V, b: V) => a.reduce((s, x, i) => s + x * b[i], 0)
const add = (a: V, b: V) => a.map((x, i) => x + b[i])
const scale = (a: V, s: number) => a.map((x) => x * s)
const norm = (v: V) => hypot(...v)
const cross = (a: V, b: V) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const diff = (f: (x: number) => number, x: number, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h)
const sum = (v: V) => v.reduce((s, x) => s + x, 0)
const mean = (v: V) => sum(v) / v.length
const center = (v: V) => v.map((x) => x - mean(v))
const ss = (v: V) => dot(center(v), center(v))
const sd = (v: V) => sqrt(ss(v) / (v.length - 1))
const cov = (v: V, w: V) => dot(center(v), center(w)) / (v.length - 1)
const fact = (n: number): number => (n === 0 ? 1 : n * fact(n - 1))
const choose = (n: number, k: number) => fact(n) / fact(k) / fact(n - k)
const pdf = (x: number) => exp((-x * x) / 2) / sqrt(2 * pi)
const phi = (x: number) => 0.5 + integrate(pdf, 0, x)
function quantile(p: number, cdf: (x: number) => number) {
  let a = -10,
    b = 10
  for (let i = 0; i < 50; i++) {
    const m = (a + b) / 2
    if (cdf(m) < p) a = m
    else b = m
  }
  return (a + b) / 2
}
function tCDF(t: number, df: number) {
  const kernel = (x: number) => Math.cos(x) ** (df - 1)
  return 0.5 + (0.5 * integrate(kernel, 0, Math.atan(t / sqrt(df)))) / integrate(kernel, 0, pi / 2)
}
const tcrit = (df: number, p = 0.975) => quantile(p, (x) => tCDF(x, df))
function chiUpper(x: number, df: number): number {
  if (df === 1) return 2 * (1 - phi(sqrt(x)))
  if (df === 2) return exp(-x / 2)
  let coeff = df % 2 === 0 ? 1 : sqrt(pi) / 2
  for (let i = df % 2 === 0 ? 1 : 1.5; i < df / 2; i++) coeff *= i
  return chiUpper(x, df - 2) + (exp(-x / 2) * (x / 2) ** (df / 2 - 1)) / coeff
}
function regress(x: V, y: V) {
  const slope = dot(center(x), center(y)) / ss(x),
    intercept = mean(y) - slope * mean(x)
  const e = y.map((v, i) => v - (intercept + slope * x[i]))
  return { slope, intercept, e, sse: dot(e, e), s: sqrt(dot(e, e) / (x.length - 2)) }
}
export const values: Record<string, () => number[]> = {
  '01'() {
    const p = [
        [-4, -2],
        [0, 2],
        [2, 4],
        [6, 8],
        [-8, -6],
      ],
      x = p.map(mean)
    assert(p.every(([u, v]) => v - u === 2))
    expect(mean(x), 0.2, 1)
    expect(sd(x) ** 2, 29.2, 1)
    expect(sd([3, 5, 7]), 2, 8)
    expect(mean([4, 4, 5, 6, 6, 7, 24]), 8, 8)
    return [sd([9, 12, 15]), mean([20, 20, 20, 32]), mean([8, 9]) - mean([3, 4])]
  },
  '02'() {
    expect(1 - choose(6, 3) / choose(8, 3), 0.6429, 4)
    expect((0.98 * 0.005) / (0.98 * 0.005 + 0.02 * 0.995), 0.1976, 4)
    const counts = [70, 6930, 180, 2820],
      flags = counts.map((n, i) => n * (i % 2 ? 0.02 : 0.92))
    expect(sum(flags), 425, 7)
    expect((100 * (flags[0] + flags[2])) / sum(flags), 54.12, 2)
    expect((100 * sum(flags.slice(2))) / sum(flags), 52.24, 2)
    let samples = 0
    for (let m = 0; m < 64; m++) if (m.toString(2).replaceAll('0', '').length === 3) samples++
    return [0.15 + 0.09 + 0.05, samples, 48 / 144]
  },
  '03'() {
    const bin = (n: number, p: number, k: number) => choose(n, k) * p ** k * (1 - p) ** (n - k)
    const risk = sum(Array.from({ length: 11 }, (_, j) => bin(12, 0.05, j + 2)))
    expect(risk, 0.11836, 5)
    expect(0.01 + 0.99 * risk, 0.12718, 5)
    expect(1 - 1.6 * exp(-0.6), 0.1219, 5)
    expect(exp(-1.5) * (1 + 1.5 + 1.5 ** 2 / 2), 0.808847, 6)
    assert(0.97 ** 98 > 0.05 && 0.97 ** 99 <= 0.05)
    return [bin(6, 0.1, 1), sum(Array.from({ length: 300 }, (_, j) => 0.875 ** j)), exp(-0.2) ** 3]
  },
  '04'() {
    expect(
      integrate((x) => (x * x) / 2, 0, 2),
      4 / 3,
      8,
    )
    expect(phi(1) - phi(-2), 0.81859, 5)
    const S = (x: number) => 1 - integrate((u) => 2 * u * exp(-u * u), 0, x)
    expect(S(0.25), 0.93941, 5)
    expect(S(0.75) / S(0.5), 0.73162, 5)
    for (const [p, t] of [
      [0.1, 324.59],
      [0.5, 832.55],
    ])
      expect(1000 * quantile(p, (v) => (v <= 0 ? 0 : 1 - S(v))), t, 2)
    return [integrate(() => 0.5, -0.3, 0.3), (8.06 - 8) / 0.04, exp(-1000 / 400) / exp(-800 / 400)]
  },
  '05'() {
    const X = [0, 0, 1, 1],
      Y = [0, 1, 0, 1],
      p = [0.5, 0.1, 0.2, 0.2]
    expect(
      dot(
        X.map((v, i) => v * Y[i]),
        p,
      ) -
        dot(X, p) * dot(Y, p),
      0.08,
      2,
    )
    expect(integrate((y) => 2, 0, 0.25) / integrate((y) => 2, 0, 0.5), 0.5, 6)
    expect(sqrt(2 ** 2 + 5 ** 2 + 8), 6.08, 2)
    for (const [i, r] of [0.6, 0, -0.6].entries()) {
      const s = hypot(0.02 - 0.015 * r, 0.015 * sqrt(1 - r * r))
      expect(s, [0.016279, 0.025, 0.031385][i], 6)
      expect(phi(-0.05 / s), [0.001065, 0.02275, 0.05557][i], i === 0 ? 6 : 5)
    }
    return [15 / 20, hypot(3 - 4 * 0.5, 4 * sqrt(1 - 0.5 ** 2)), -0.3 * 10 * 0.2]
  },
  '06'() {
    expect(1 - phi(2), 0.02275, 5)
    expect(0.625 * sqrt(36 / 99), 0.37689, 5)
    expect(0.99 ** 50, 0.60501, 5)
    for (const [i, n] of [100, 25].entries()) {
      const v = n * (6 / n) ** 2 + 100 * (4 / 100) ** 2
      expect(sqrt(v), [0.7211, 1.2649][i], 4)
      expect(sqrt(v + 0.25), [0.8775, 1.3601][i], 4)
    }
    const v = sum(Array(36).fill((9 / 36) ** 2))
    return [sqrt(v), sqrt(100 * 0.25 * 0.75) / 100, (3 * sqrt(16)) ** 2]
  },
  '07'() {
    const d = [8.4, 8.2, 8, 8.3, 7.9, 8.1, 8.2, 8.5, 8, 8.4]
    expect(tcrit(9), 2.262, 3)
    expect(tcrit(4), 2.776, 3)
    expect(tcrit(8), 2.306, 3)
    expect(chiUpper(2.7, 9), 0.975, 4)
    expect(chiUpper(19.023, 9), 0.025, 4)
    expect(mean(d), 8.2, 1)
    expect(ss(d), 0.36, 2)
    expect(mean(d) + (2.262 * sd(d)) / sqrt(10), 8.343, 3)
    expect(sqrt(ss(d) / 19.023), 0.138, 3)
    expect(sqrt(ss(d) / 2.7), 0.365, 3)
    expect((2.776 * 2) / sqrt(5), 2.483, 3)
    for (const x of [0.05236779195949584, 0.36042329588695743])
      expect(abs(0.15 - x) / sqrt((x * (1 - x)) / 20), 1.96, 6)
    return [6 / (6 + 42), 50 - (1.96 * sqrt(64 * 8 ** 2)) / 64, (2.306 * sqrt(9 * 0.6 ** 2)) / 9]
  },
  '08'() {
    expect(phi(1.8), 0.96407, 5)
    expect(1 - 0.95 ** 5, 0.2262, 4)
    expect((2.487 * 2) ** 2, 24.74, 2)
    expect(phi(0.855), 0.80372, 5)
    expect(phi(sqrt(24) / 2 - 1.645), 0.78944, 5)
    expect(1 - phi(1.375), 0.08457, 5)
    let n = 1
    while (phi((4 * sqrt(n)) / 6 - 1.645) < 0.9) n++
    return [((58 - 60) * sqrt(25)) / 5, 100 + 1.645 * sqrt(10 ** 2 / 25), n]
  },
  '09'() {
    expect(tcrit(26), 2.056, 3)
    expect(tcrit(7), 2.365, 3)
    expect(2 - (2.776 * sd([1, 2, 2, 3, 2])) / sqrt(5), 1.122, 3)
    const p = 66 / 500
    expect((36 / 200 - 30 / 300) / sqrt(p * (1 - p) * (1 / 200 + 1 / 300)), 2.589, 3)
    expect(0.08 + 1.96 * hypot(sqrt((0.18 * 0.82) / 200), sqrt((0.1 * 0.9) / 300)), 0.14315, 5)
    const d = [2, 1, 0, 3, 2, 4, 1, 3]
    expect(sd(d), 1.3093, 4)
    expect(mean(d) - (2.365 * sd(d)) / sqrt(8), 0.9052, 4)
    return [mean([12, 16, 9, 20]) - mean([11, 14, 9, 17]), hypot(3 / 3, 8 / 4), 0.6 * 0.1 + 0.4 * 0.2]
  },
  '10'() {
    const rows = [
      [6, 114],
      [16, 64],
      [8, 92],
    ]
    const totals = rows.map(sum),
      n = sum(totals),
      col = [30, 270]
    const criterion = sum(
      rows.flatMap((a, i) =>
        a.map((v, j) => {
          const e = (totals[i] * col[j]) / n
          return (v - e) ** 2 / e
        }),
      ),
    )
    expect(criterion, 12.667, 3)
    expect(chiUpper(criterion, 2), 0.00178, 5)
    expect(sqrt(criterion / n), 0.205, 3)
    expect(choose(4, 2) / choose(8, 2), 0.2143, 4)
    expect(-2 * log(0.05), 5.991, 3)
    return [(60 * 50) / 200, ((24 - 32) / sqrt(32)) ** 2, 3 * 4 - 1 - 2 - 3]
  },
  '11'() {
    const r = regress([1, 2, 3, 4, 5], [4, 5, 9, 9, 13])
    expect(r.slope, 2.2, 8)
    expect(r.sse, 3.6, 6)
    expect((3.182 * r.s) / sqrt(10), 1.102, 3)
    const x = [0, 10, 20, 30, 40, 50],
      y = [0.13, 0.28, 0.49, 0.69, 0.88, 1.13]
    const t = regress(x, y)
    expect(t.slope, 0.02, 8)
    expect(t.intercept, 0.1, 8)
    expect(1 - t.sse / ss(y), 0.996, 4)
    expect(t.s, 0.02646, 5)
    expect((2.776 * t.s) / sqrt(6), 0.02998, 5)
    expect(2.776 * t.s * sqrt(7 / 6), 0.07933, 5)
    return [regress([-3, 0, 3], [-4.5, 0, 4.5]).slope, sqrt(0.4 / 10), 1 / 8 + 4 / 32]
  },
  '12'() {
    const y = [31, 33, 35, 37, 21, 23, 33, 35],
      x = [-1, -1, 1, 1, -1, -1, 1, 1],
      z = [-1, -1, -1, -1, 1, 1, 1, 1]
    const d = [x.map(() => 1), x, z, x.map((a, i) => a * z[i])]
    const b = d.map((col) => dot(col, y) / dot(col, col))
    assert.deepEqual(b, [31, 4, -3, 2])
    const rss = (b: V) =>
      sum(
        y.map(
          (v, i) =>
            (v -
              dot(
                b,
                d.map((col) => col[i]),
              )) **
            2,
        ),
      )
    expect(rss(b), 8, 6)
    expect(rss(b.slice(0, -1)), 40, 6)
    expect(tcrit(4) ** 2, 7.709, 3)
    expect((15 / 2) * (0.05 ** (-2 / 15) - 1), 3.682, 3)
    expect(sqrt(mean([4, 1, 9, 4])), 2.121, 3)
    return [35 - 29, ((26 / 10 - 1) * 10) / 2, norm([2, -4]) / sqrt(2)]
  },
  '13'() {
    function oneWay(g: V[]) {
      const x = g.flat(),
        w = sum(g.map(ss)),
        b = ss(x) - w
      return { w, b, W: w / (x.length - g.length), B: b / (g.length - 1) }
    }
    const a = oneWay([
      [10, 11, 12],
      [10, 12, 14],
      [15, 16, 17],
    ])
    expect(a.B / a.W, 10.5, 6)
    expect(3 * (0.05 ** (-1 / 3) - 1), 5.143, 3)
    expect(tcrit(6), 2.447, 3)
    const r = oneWay([
      [-3, -1, -2],
      [2, 0, 1],
      [0, 1, -1],
      [4, 6, 5],
    ])
    expect(r.B, 26, 8)
    expect(r.W, 1, 8)
    expect(sqrt((r.B - r.W) / 3), 2.887, 3)
    expect(sqrt(r.B / 3), 2.944, 3)
    expect(sqrt((r.B - r.W) / 3 + r.W), 3.055, 3)
    return [4 * (5 - 1), (36 * 8) / (24 * 2), sqrt(52 / 3 - 4 / 3)]
  },
  '14'() {
    const rows = [
      [2.55, 5.85, 3.15, 3.25],
      [2.75, 6.55, 3.15, 3.95],
      [2.95, 6.35, 3.45, 4.05],
    ]
    const avg = mean(rows.flat()),
      m = rows[0].map((_, i) => mean(rows.map((r) => r[i])))
    const residual = rows.flatMap((r) => r.map((v, i) => v - m[i] - mean(r) + avg))
    const sse = dot(residual, residual),
      ab = dot(m, [1, -1, -1, 1]) / 2
    expect(avg, 4, 6)
    expect(ab, -1.5, 6)
    expect(sse, 0.22, 6)
    expect(ab + 2.447 * sqrt(sse / 18), -1.229, 3)
    expect(dot(m, [-1, 1, -1, 1]) / 2, 2, 6)
    expect(dot(m, [-1, -1, 1, 1]) / 2, -1, 6)
    return [mean([14 - 10, 18 - 12]), (2 - 8) / 2, 16 - 4 - 3]
  },
}
