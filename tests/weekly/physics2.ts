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
export const values: Record<string, () => number[]> = {
  '01'() {
    const m = 5e-6,
      E = 12000,
      q = -2e-9
    const offset = (v: number) => 1000 * integrate((x) => ((0.25 - x) * ((q * E) / m)) / (v * v), 0, 0.1)
    expect(offset(5), -3.84, 8)
    expect(offset(10), -0.96, 8)
    const F = [
      [0.03, 0.04],
      [-0.03, 0.04],
    ].map((v) => scale(v, (8.99e9 * 2e-9) / norm(v) ** 3))
    expect(norm(add(F[0], F[1])), 11507.2, 5)
    expect(0.008 * 3e-9 * 20000, 4.8e-7, 12)
    return [-1.602e-19 / (1e-9 / 2e10), -diff((x) => 8.99 / x, 0.1, 1e-6), 1e3 * dot([-0.2e-6], [3000])]
  },
  '02'() {
    const eps = 8.85e-12
    expect(3e-9 / (2 * pi * 0.002 * eps) / 1e3, 26.98, 2)
    expect(1e-9 / (2 * pi * 0.01 * eps) / 1e3, 1.798, 3)
    expect(dot([800, 0, 0], scale([cos((pi * 2) / 3), sin((pi * 2) / 3), 0], 30e-4)), -1.2, 7)
    return [
      (1.77e-9 - 2.655e-9) / eps,
      -4,
      (8.85e-9 / (4 * pi * eps)) * integrate((theta) => 2 * pi * sin(theta), 0, pi / 2),
    ]
  },
  '03'() {
    const K = 12 / log(4)
    expect(K / 4, 2.164, 3)
    expect(
      integrate((r) => K / r, 0.002, 0.008),
      12,
      7,
    )
    expect(integrate((r) => K / r, 0.004, 0.008) * -2, -12, 8)
    expect(
      integrate((x) => 6 * x - 4, 0, 2),
      4,
      9,
    )
    expect(sqrt((20 * 10e-9) / 1e-6), 0.4472, 4)
    return [
      8 * 3 - 20 * 3,
      -diff((x) => 2 + (6 * x) / 0.02, 0.005),
      (2 * 1.602176634e-19 * 24) / 1.602176634e-19,
    ]
  },
  '04'() {
    const eps = 8.85e-12
    const p = ((eps * 200e-6) / 0.00016) * 1e12,
      m = ((eps * 200e-6) / 0.00024) * 1e12
    expect((200 * (p - m)) / (p + m + 4), 32.87, 2)
    expect(0.5 * eps * 20000 ** 2 * 1e-4 * 2.5e-4 * 1e12, 44.25, 5)
    return [
      ((2 * eps * 500e-6) / 0.5e-3) * 1e12,
      integrate((q) => q / 5, 0, 30),
      (100 * (15 / 9 - 1)) / (15 / 9 + 1),
    ]
  },
  '05'() {
    const dT = (I: number) => {
      let t = 0
      for (let i = 0; i < 10; i++) t = 1000 * I ** 2 * 100 * (1 + 0.00385 * t)
      return t
    }
    expect(dT(0.0005), 0.025, 5)
    expect(dT(0.001), 0.10004, 5)
    expect(0.08 / (0.0005 ** 2 * 100 * (1 + 0.00385 * 0.08)), 3199, 0)
    expect(
      integrate((x) => 1 / (1 + x), 0, 1),
      log(2),
      8,
    )
    return [
      integrate((x) => -0.15, 0, 4),
      integrate((x) => 1.7e-8 / 0.5e-6, 0, 2) * 1e3,
      50e-3 * 0.5e-3 * 1e6,
    ]
  },
  '06'() {
    const Ri = 1 / (1 / 60 + 1 / 40 + 1 / 120),
      v = (Ri * 5) / 60
    expect(v * (1 - exp(-0.5 / (Ri * 0.01))), 1.53, 3)
    expect(9 / 20 / (1 / 20 + 1 / 10 + 1 / 20), 2.25, 7)
    const V = (6 / 2 + 1 / 3) / (0.5 + 1 / 3 + 1 / 6)
    expect(V, 10 / 3, 7)
    return [-(5 - 2), 1 / (1 / 10 + 1 / 15), -2 * log(0.01)]
  },
  '07'() {
    const v = (B: number, I: number) => (-I * B) / (1.25e21 * -1.6e-19 * 0.0001) + 0.0006
    expect(v(0.04, 0.002) * 1000, 4.6, 7)
    expect(v(0.04, -0.002) * 1000, -3.4, 7)
    expect(0.012 * 0.2 * sin(pi / 6), 0.0012, 8)
    return [
      norm(cross(scale([sin(pi / 6), 0, cos(pi / 6)], 1.5 * 0.08), [0, 0, 0.2])) * 1e3,
      ((5 * 5) / (400 * 5 * 0.5)) * 1e3,
      cross([0.05, 0, 0], [0, 0, 0.3])[1] * 0.004 * 1e6,
    ]
  },
  '08'() {
    const mu = 4 * pi * 1e-7,
      a = 0.05
    const integrateCoil = (z: number) =>
      (mu / (4 * pi)) *
      50 *
      integrate(
        (theta) => {
          const dl = [-a * sin(theta), a * cos(theta), 0],
            r = [-a * cos(theta), -a * sin(theta), z]
          return cross(dl, r)[2] / norm(r) ** 3
        },
        0,
        2 * pi,
        64,
      )
    const pair = (z: number) => 1000 * (integrateCoil(z - 0.025) + integrateCoil(z + 0.025))
    expect(pair(0), 0.899176, 6)
    expect(pair(0.005), 0.899074, 6)
    expect(100 * (pair(0.005) / pair(0) - 1), -0.0114, 4)
    expect((((mu * 50 * 0.2) / (2 * 0.04)) * 1e6) / sqrt(8), 55.54, 2)
    return [((mu * 3) / (2 * pi * 0.02)) * 1e6, (500 * mu * 1e3) / 0.5, integrateCoil(2 * a) / integrateCoil(a)]
  },
  '09'() {
    const v = (R: number) => (2 * R) / (R + 25),
      f = (R: number) => (5 * v(R)) / R
    expect(v(475), 1.9, 9)
    expect(f(475), 0.02, 8)
    expect(f(975) * 0.4 * 1e3, 4, 9)
    expect(150 / (2 * pi), 23.87, 2)
    expect(norm(cross([0, -0.2, 0], [0, 0, 0.5])) * 0.15 * 3, 0.045, 9)
    return [
      -diff((t) => 50 * (4e-6 + ((10e-6 - 4e-6) * t) / 0.006), 0.003) * 1e3,
      -diff((t) => 100 * 0.002 * 0.3 * cos(100 * t), pi / 200, 1e-7),
      (((8 * 0.5) / 32) ** 2 * 32) / 0.5 ** 2,
    ]
  },
  '10'() {
    const I = 2 / hypot(5, 500 * 0.05 - 1 / (500 * 20e-6))
    expect(I, 0.02661, 5)
    expect(I ** 2 * 5, 0.00354, 5)
    expect(I * 25, 0.665, 3)
    expect(I * 100, 2.661, 3)
    expect(0.5 * 0.04 * (0.5 - 0.5 / exp(1)) ** 2, 0.002, 5)
    expect(4 * sqrt(100e-6 / 0.01), 0.4, 7)
    return [
      1000 / (20 / 0.06),
      sqrt(1 / (0.005 * 50e-6)),
      integrate((theta) => 12 * (0.5 * cos(theta)) ** 2, 0, 2 * pi) / (2 * pi),
    ]
  },
  '11'() {
    const c = 3e8,
      eps = 8.85e-12,
      I = integrate((t) => eps * c * (sqrt(2) * 200 * cos(t)) ** 2, 0, 2 * pi) / (2 * pi)
    expect(I, 106.2, 6)
    expect(I * 0.001 * 0.7 * 30, 2.2302, 7)
    expect((((1 + 0.3) * I * 0.001) / c) * 1e9, 0.4602, 6)
    expect(((0.12 * (0.01 / 0.03) ** 2 * 2e-7) / 0.01) * 1e6, 0.267, 3)
    expect((eps * c * 60 ** 2) / 2, 4.779, 7)
    return [(c / 500e12) * 1e9, (30 / c) * 1e9, (2 * (0.6 * 1e9)) / c]
  },
  '12'() {
    const f = 25,
      s = 125,
      V = (f * s) / (s - f),
      m = -V / s
    expect(V, 31.25, 8)
    expect(12 / abs(m), 48, 8)
    expect(f * (1 + 100 / 24), 129.17, 2)
    expect((asin(1.33 / 1.5) * 180) / pi, 62.46, 2)
    return [(atan(1 / sqrt(8)) * 180) / pi, (50 * 150) / (150 - 50), 100 / (25 / 5)]
  },
  '13'() {
    const d = (320.25 * 632.8) / (2 * 1.00027)
    expect(d / 1000, 101.29975, 5)
    expect(d * 0.00027, 27.35, 2)
    expect(632.8 / (2 * 1.00027), 316.31, 2)
    expect(1.5 * tan(asin(0.003)) * 1000, 4.5, 3)
    return [60 * cos(pi / 3) ** 2, 9 + 4 - 2 * sqrt(9 * 4), (600 * (20 * 2 * pi)) / (4 * pi * 1000)]
  },
  '14'() {
    const k = (2 * pi) / 0.5,
      theta = asin(0.25)
    expect(
      integrate((x) => cos(k * x * sin(theta)), -1, 1),
      0,
      9,
    )
    expect(4 * tan(asin(0.005)) * 1000, 20, 2)
    expect((1.22 * 0.55 * 30) / 3, 6.71, 4)
    expect(0.3 / (40e-6 / 4), 30000, 6)
    return [(atan(0.01 / sqrt(1 - 0.01 ** 2)) * 180) / pi, 24 / (2 * 2), 0.2 / (20e-6 / 4)]
  },
}
