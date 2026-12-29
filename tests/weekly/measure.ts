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
function evolve(f: (t: number, y: V) => V, t: number, y: V, end: number, n = 400) {
  const h = (end - t) / n
  for (let i = 0; i < n; i++) {
    const k1 = f(t, y),
      k2 = f(t + h / 2, add(y, scale(k1, h / 2))),
      k3 = f(t + h / 2, add(y, scale(k2, h / 2))),
      k4 = f(t + h, add(y, scale(k3, h)))
    y = add(
      y,
      k1.map((a, j) => (h * (a + 2 * k2[j] + 2 * k3[j] + k4[j])) / 6),
    )
    t += h
  }
  return y
}

type Complex = [number, number]
const cadd = ([a, b]: Complex, [u, v]: Complex): Complex => [a + u, b + v]
const mul = ([a, b]: Complex, [u, v]: Complex): Complex => [a * u - b * v, b * u + a * v]
const div = ([a, b]: Complex, [u, v]: Complex): Complex => [
  (a * u + b * v) / (u * u + v * v),
  (b * u - a * v) / (u * u + v * v),
]
const poly = (coef: V, s: Complex) => coef.reduce<Complex>((x, v) => cadd(mul(x, s), [v, 0]), [0, 0])
const mag = (z: Complex) => hypot(...z)
const phase = ([x, y]: Complex) => (Math.atan2(y, x) * 180) / pi
const db = (a: number) => 20 * Math.log10(a)
function root(f: (x: number) => number, a: number, b: number) {
  assert(f(a) * f(b) <= 0)
  for (let i = 0; i < 64; i++) {
    const m = (a + b) / 2
    if (f(m) * f(a) > 0) a = m
    else b = m
  }
  return (a + b) / 2
}
export const values: Record<string, () => number[]> = {
  '01'() {
    const r = 100.0004 * (1 + 11.5e-6 * 5)
    const p = root((x) => x * (1 + 23e-6 * 5) - r - 0.011, 99, 101)
    expect(r, 100.00615, 6)
    expect(r + 0.011, 100.01715, 6)
    expect(p, 100.005649, 6)
    expect(1000 * (100.0114 - p), 5.75, 2)
    expect(norm([0, 4, 8, 4]) / 2, 4.899, 3)
    return [1000 * (30 - 30.004), root((x) => x + 0.3 - 49, 47, 50), 0.3 * 0.5]
  },
  '02'() {
    const fit = regress([0, 10, 20, 30], [104, 298, 498, 704])
    expect(fit.slope, 20, 6)
    expect(fit.intercept, 101, 6)
    expect(fit.s, 4.243, 3)
    const up = [500, 1490, 2480, 3490, 4500],
      down = [500, 1510, 2520, 3510, 4500],
      levels = [0, 25, 50, 75, 100]
    const p = regress(
      levels,
      up.map((x, i) => (x + down[i]) / 2),
    )
    expect(p.slope, 40, 6)
    assert.deepEqual(
      up.map((y, i) => (y - p.intercept) / p.slope - levels[i]),
      [0, -0.25, -0.5, -0.25, 0],
    )
    expect((2900 - p.intercept) / p.slope - 60.4, -0.4, 6)
    expect((4520 - 512) / 100, 40.08, 3)
    return [root((x) => 0.2 + 0.04 * x - 1.2, 0, 100), (100 * (237 - 231)) / 400, (690 - 700) / 20]
  },
  '03'() {
    const rect = (a: number) => integrate((x) => (x * x) / (2 * a), -a, a)
    expect(sqrt(2 * 0.2 ** 2 + rect(0.3)), 0.3317, 4)
    expect(
      hypot(
        2 * diff((x) => x / 50, 200),
        diff((x) => 200 / x, 50),
      ),
      0.08944,
      5,
    )
    for (const [i, n] of [4, 9].entries()) {
      const v = 0.3 ** 2 / n + 0.6 ** 2 + 0.4 ** 2 / n + 0.6 ** 2 - 2 * 0.6 ** 2 + 2 * rect(0.05)
      expect(sqrt(v), [0.25331, 0.17159][i], 5)
      expect(102.1 + 2 * sqrt(v), [102.60662, 102.44319][i], 5)
    }
    return [sqrt(rect(0.06)), hypot(0.3, 0.4), root((x) => x + 2 * 0.3 - 80, 79, 80)]
  },
  '04'() {
    const tau = root((t) => exp(-0.4 / t) - 0.5, 0.1, 2)
    expect(tau, 0.57708, 5)
    expect(tau * log(50), 2.2575, 4)
    const G = (f: number) => div([1, 0], [1, 2 * pi * f * tau])
    expect(
      root((f) => mag(G(f)) - 0.95, 0, 0.3),
      0.09065,
      5,
    )
    expect(
      root((f) => phase(G(f)) + 20, 0, 0.3),
      0.10038,
      5,
    )
    for (const [i, f] of [0.2, 0.08].entries()) {
      expect(mag(G(f)), [0.80954, 0.96041][i], 5)
      expect(-phase(G(f)), [35.95, 16.18][i], 2)
    }
    return [
      root((t) => 12 * exp(-0.5 / t) - 6, 0.1, 1),
      mag(div([1, 0], [1, 0.75])),
      mag(div([1, 0], [0, 2 * 0.25])),
    ]
  },
  '05'() {
    expect(1 / (2 * pi * 9e-5), 1768, 0)
    expect(1e3 * 2 * pi * 200 * 0.5 * 2e-6, 1.257, 3)
    for (const [i, dt] of [0, 1 / 480, -1 / 480].entries()) {
      const p = mean(
        Array.from(
          { length: 240 },
          (_, j) =>
            (2 + 0.4 * cos((2 * pi * j) / 240)) * (100 + 10 * cos(2 * pi * (j / 240 + 40 * dt) + pi / 3)),
        ),
      )
      expect(p, [201, 200, 201.732][i], 3)
    }
    return [
      root((v) => (5 - v) / 1000 - v / 9000, 0, 5),
      3000 / 10 ** (60 / 20),
      phase([cos(0.1 * pi), sin(0.1 * pi)]),
    ]
  },
  '06'() {
    const gain = (n: number, r: number) =>
      1 /
      Array.from({ length: n }, (_, k) => (pi * (2 * k + 1 + n)) / (2 * n)).reduce(
        (p, a) => p * hypot(-cos(a), r - sin(a)),
        1,
      )
    for (const [i, n] of [2, 4, 6].entries()) {
      expect(gain(n, 120 / 200), [0.94089, 0.99171, 0.99891][i], 5)
      expect(500 * gain(n, 950 / 200), [22.139, 0.982, 0.044][i], 3)
      expect(gain(n, 120 / 190), [0.92883, 0.98758, 0.99799][i], 5)
      expect(500 * gain(n, 950 / 210), [24.403, 1.194, 0.058][i], 3)
    }
    expect(200 * gain(2, 8), 3.125, 3)
    expect(100 * gain(3, 2), 12.403, 3)
    return [
      Math.min(...[0, 1, 2, 3].map((k) => abs(1850 - k * 1000))),
      (2 * 4096) / (1 << 12),
      100 * gain(3, 2),
    ]
  },
  '07'() {
    const ix = Array.from({ length: 128 }, (_, j) => j),
      x = ix.map((j) => 1.5 * cos((2 * pi * 10 * j) / 128) + 0.4 * cos((2 * pi * 17 * j) / 128))
    for (const win of [0, 1]) {
      const w = ix.map((j) => 1 - 0.5 * win * (1 + cos((2 * pi * j) / 128)))
      const transform = (k: number) =>
        mag(
          ix.reduce<Complex>(
            (a, j) =>
              cadd(a, [
                x[j] * w[j] * cos((2 * pi * j * k) / 128),
                -x[j] * w[j] * sin((2 * pi * j * k) / 128),
              ]),
            [0, 0],
          ),
        )
      expect(transform(10), 96 / 2 ** win, 6)
      expect(transform(17), 25.6 / 2 ** win, 6)
      const psd = ix
        .slice(0, 65)
        .map((k) => ((k === 0 || k === 64 ? 1 : 2) * transform(k) ** 2) / 1024 / dot(w, w))
      if (win) {
        expect(psd[10], 0.09375, 6)
        expect(psd[17], 0.006667, 6)
        for (const k of [10, 17]) {
          expect(psd[k - 1], psd[k] / 4, 8)
          expect(psd[k + 1], psd[k] / 4, 8)
        }
      }
      expect(sum(psd) * 8, 1.205, 5)
      expect(sqrt(dot(x, x) / 128), 1.098, 3)
    }
    const wt = Array.from({ length: 500 }, (_, j) => sin((pi * j) / 500) ** 2)
    return [
      1 / (4096 / 5120),
      root((a) => a * 128 - 80, 0, 1),
      (4 * mean(wt.map((x) => x * x))) / mean(wt) ** 2,
    ]
  },
  '08'() {
    const T = (d: number, us: number) =>
      integrate((r) => 2 * pi * r ** 2 * ((80e9 * us * 1e-6 * r) / (d / 2)), 0, d / 2)
    expect(T(0.02, -300), -37.7, 2)
    expect(T(0.025, 400), 98.175, 3)
    expect((T(0.025, 400) * 40 * pi) / 1e3, 12.337, 3)
    const g = 270 / 1.02 + 130
    expect(g, 394.706, 3)
    expect(T(0.025, g), 96.875, 3)
    expect((T(0.025, g) * 40 * pi) / 1000, 12.174, 3)
    expect(100 * (T(0.0251, 400) / T(0.025, 400) - 1), 1.205, 3)
    expect(5e3 * (1.002 / 2.002 - 0.5), 2.4975, 4)
    return [
      root((e) => 350 * (1 + 2e-6 * e) - 350.35, 0, 1000),
      root((f) => 5 * (0.4 + 0.8 * f) - 14, 0, 6),
      integrate((t) => 12, 0, 20 * pi),
    ]
  },
  '09'() {
    const E = (t: number) => 0.04 * t + 0.00002 * t * t
    expect(E(100) - E(20), 3.392, 3)
    expect(
      root((t) => E(t) - 3.392, 0, 150),
      81.48,
      2,
    )
    const fit = regress(
      [1, 4],
      [130.8385, 130.954].map((y) => root((t) => 100 + 0.385 * t - y, 0, 150)),
    )
    expect(fit.intercept, 80, 5)
    expect(fit.slope, 0.1, 6)
    for (const [i, k] of [15, 19, 25].entries())
      expect(
        root((t) => k * (t - fit.intercept) - (fit.intercept - 20), 79, 100),
        [84, 83.158, 82.4][i],
        3,
      )
    return [
      root((dt) => 0.4 * dt - 0.4 - 0.4, 0, 5),
      root((t) => 0.05 * (t - 20) - 3, 0, 150),
      root((t) => 0.08 * (t - 70) + 0.02 * (22 - 70), 70, 92),
    ]
  },
  '10'() {
    const q = (d: number, c: number, p: number, D = 40) =>
      c *
      60000 *
      root(
        (x) =>
          0.5 * 1000 * (((x * 4) / pi / (d * 0.001) ** 2) ** 2 - ((x * 4) / pi / (D * 0.001) ** 2) ** 2) -
          p * 1000,
        0,
        0.1,
      )
    expect(q(10, 0.975, 3, 20), 11.623, 3)
    const Q = q(20, 0.97, 12),
      u = hypot(
        0.02 * diff((x) => q(x, 0.97, 12), 20),
        0.006 * diff((x) => q(20, x, 12), 0.97),
        0.2 * diff((x) => q(20, 0.97, x), 12),
      )
    expect(Q, 92.511, 3)
    expect(u, 0.98, 3)
    const c = (m: number, t: number) => (m / t) * 60
    const uc = hypot(0.2 * diff((m) => c(m, 30), 45), 0.1 * diff((t) => c(45, t), 30))
    expect(uc, 0.5, 3)
    expect(2 * hypot(u, uc), 2.201, 3)
    assert(Q - c(45, 30) > 2 * hypot(u, uc))
    return [
      root((p) => p + 98 - 84, -98, 5),
      root((Q) => 4 + Q * 0.5 - 16, 0, 40),
      (100 * 0.24 * diff(sqrt, 8)) / sqrt(8),
    ]
  },
  '11'() {
    const X = (t: number, f: number, x: number) => x * cos(2 * pi * f * t)
    const peak = (f: number, x: number) => -diff((t) => diff((u) => X(u, f, x), t, 1e-6), 0, 1e-6)
    expect(peak(25, 1e-4), 2.467, 3)
    expect(peak(60, 2e-5), 2.842, 3)
    const rms = sqrt(integrate((t) => ((2 * pi * 60) ** 2 * X(t, 60, 2e-5)) ** 2, 0, 1 / 60) * 60)
    expect(rms, 2.01, 3)
    const x = (20 * 1.9) / 0.95 / rms
    expect(x, 19.901, 3)
    expect((100 * (x - 20)) / 20, -0.493, 3)
    return [
      root((x) => 1600 * (x / 6) + 400, -6, 0),
      root((n) => (n / 60) * 0.2 * 600 - 90, 0, 100),
      1e3 * evolve((_, y) => [y[1], 0.005], 0, [0, 0], 2)[0],
    ]
  },
  '12'() {
    const raw = [
      [
        [4, 6],
        [14, 16],
      ],
      [
        [26, 28],
        [32, 34],
      ],
      [
        [48, 50],
        [50, 52],
      ],
    ]
    const cells = raw.map((p) => p.map(mean)),
      part = cells.map(mean),
      op = [0, 1].map((j) => mean(cells.map((x) => x[j]))),
      grand = mean(part)
    const e = sum(raw.flat().map(ss)),
      p = 4 * ss(part),
      o = 6 * ss(op),
      total = ss(raw.flat(2)),
      i = total - e - p - o
    assert.deepEqual([total, e / 6, i / 2, o, p / 2], [3352, 2, 16, 108, 1600])
    const ri = (i / 2 - e / 6) / 2,
      ro = (o - i / 2) / 6,
      rp = (p / 2 - i / 2) / 4
    expect(ri, 7, 3)
    expect(ro, 15.333, 3)
    expect(rp, 396, 3)
    const g = sqrt(e / 6 + ri + ro)
    expect(g, 4.933, 3)
    expect(6 * g, 29.6, 2)
    return [6 * 3 * 3 - 6 * 3, root((x) => 3 * x + 6 - 18, 0, 20), 20 + 3 * norm(Array(9).fill(3 / 9))]
  },
  '13'() {
    const d = [82, 75, 90, 85, 80, 77].map((a, i) => a - [78, 70, 87, 79, 78, 73][i])
    const ci = (x: V, t: number) => [
      mean(x) - (t * sd(x)) / sqrt(x.length),
      mean(x) + (t * sd(x)) / sqrt(x.length),
    ]
    for (const [i, x] of [d, d.filter((_, j) => j !== 3), [1, 2, 2, 3]].entries()) {
      const [l, u] = ci(x, [2.571, 2.776, 3.182][i])
      expect(l, [2.516, 2.185, 0.701][i], 3)
      expect(u, [5.484, 5.015, 3.299][i], 3)
    }
    expect(integrate((t) => (t < 1 ? 10 + 4 * t : 14), 0, 5, 1000) / 5, 13.6, 2)
    return [
      Array(8).fill(1).slice(0, -1).length,
      mean([42, 39, 44, 45]) - mean([39, 41, 40, 40]),
      root((l) => ((4.5 - l) * 5) / 2 - 2.064, 0, 5),
    ]
  },
  '14'() {
    expect(0.003 * (100000 + 1000 * 9.81 * 0.5 + (1000 * (9 - 4)) / 2), 322.215, 3)
    const p = (v: number) => root((x) => 0.2 + (4 * x) / 200 - v, 0, 200),
      T = (v: number) => root((x) => 0.1 + (2 * x) / 10 - v, 0, 10)
    expect(p(2.21) - 100, 0.5, 3)
    expect(T(1.104) - 5, 0.02, 3)
    const v = [p(3.4), 5, T(1.66), 1200],
      sigma = [2, 0.04, 0.05, 2]
    const calc = ([p, q, t, n]: V) => (p * q) / ((t * n * pi) / 30)
    const u = sigma.map((s, i) => s * diff((x) => calc(v.map((b, k) => (k === i ? x : b))), v[i]))
    const eta = calc(v)
    expect(eta * 100, 81.618, 3)
    expect((800 / 1230) * 100, 65.041, 3)
    expect(800 / eta, 980.177, 3)
    expect(norm(u), 0.01326, 5)
    expect(eta - 2 * norm(u), 0.78965, 5)
    expect(eta - 2 * norm(u.slice(1)), 0.79923, 5)
    expect(((2.5 * 120) / ((3 * 1200 * pi) / 30)) * 100, 79.58, 2)
    return [
      180e3 * (3 / 1000),
      root((t) => integrate(() => t, 0, 30 * 2 * pi) - 600, 0, 10),
      100 * hypot(diff((x) => x / 100, 80) * 0.03 * 80, diff((x) => 80 / x, 100) * 0.04 * 100),
    ]
  },
}
