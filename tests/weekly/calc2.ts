import assert from 'node:assert/strict'
const { PI: pi, cos, sin, tan, atan, asin, exp, log, hypot, sqrt, abs } = Math
function integrate(f: (x: number) => number, a: number, b: number, n = 4096) {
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
export const values: Record<string, () => number[]> = {
  '01'() {
    expect(
      integrate((x) => 1200 * x * exp(-x / 0.05), 0, 0.1),
      1.782,
      3,
    )
    expect(integrate((t) => log((100 + 20 * t) / 100), 0, 10) / 10, 0.648, 3)
    expect(
      integrate((x) => exp(-x) * cos(x), 0, pi / 2),
      0.604,
      3,
    )
    const f = (x: number) => 150 * cos((pi * x) / 1.6),
      P = integrate(f, 0, 0.8),
      M = integrate((x) => -x * f(x), 0, 0.8)
    expect(P, 76.39, 2)
    expect(M, -22.21, 2)
    expect(-M / P, 0.291, 3)
    expect(P * 0.4 + M, 8.35, 2)
    return [
      integrate((x) => x * x * exp(x), 0, 1),
      integrate((t) => ((60 * t) / 0.2) * exp(-t / 0.2), 0.2, 0.4),
    ]
  },
  '02'() {
    expect(
      integrate((x) => sin(x) ** 3 * cos(x) ** 2, 0, pi / 2),
      2 / 15,
      9,
    )
    expect(
      integrate((x) => 12 * sin(x) ** 2 * cos(x) ** 2, 0, pi / 2),
      2.36,
      2,
    )
    expect(integrate((x) => cos(2 * x) * cos(2 * x + pi / 3), 0, 2 * pi) / (2 * pi), 0.25, 8)
    for (const [i, f] of [
      (x: number) => 8 + 3 * cos(x) + 4 * sin(2 * x),
      (x: number) => 8 + 7 * cos(x),
    ].entries()) {
      expect(integrate(f, 0, 2 * pi), 16 * pi, 8)
      const meanSq = integrate((x) => f(x) ** 2, 0, 2 * pi) / (2 * pi)
      expect(sqrt(meanSq), [8.75, 9.41][i], 2)
      expect(0.25 * meanSq, [19.125, 22.125][i], 3)
    }
    return [
      integrate((x) => sin(x) ** 4, 0, pi),
      integrate((x) => tan(x) ** 2 / cos(x) ** 4, 0, pi / 4),
      integrate((t) => 6 * cos(2 * t), 0, pi / 6) / (pi / 6),
    ]
  },
  '03'() {
    expect(
      integrate((t) => 2 * sqrt(900 - (30 - t * t) ** 2) * 2 * t, 0, sqrt(15)),
      552.77,
      2,
    )
    expect(
      integrate((x) => 1 / hypot(7, x), 0, 7),
      0.881,
      3,
    )
    const a = integrate((x) => 80 * sqrt(1 - (x / 100) ** 2), -60, 60)
    expect(a, 8988.01, 2)
    expect(a * 1.2 * 0.0027, 29.12, 2)
    expect(a * 1.26 * 0.0027, 30.58, 2)
    expect(30 / (0.0027 * a), 1.23621, 5)
    return [
      integrate((x) => (16 + x * x) ** -1.5, 0, 3),
      integrate((t) => 2 * t * sqrt(4 * t * t - t ** 4), 0, sqrt(2)),
      integrate((s) => hypot(1, s), 0, 1),
    ]
  },
  '04'() {
    expect(
      integrate((x) => (x ** 3 + 3 * x * x + x + 7) / (1 + x * x), 0, 1),
      3.5 + pi,
      9,
    )
    expect(
      integrate((x) => (3 * x * x + x + 2) / (x * x * (1 + x * x)), 1, 2),
      1.557,
      3,
    )
    expect(
      integrate((x) => 1 / (1 + x * x) ** 2, 0, 1),
      pi / 8 + 0.25,
      9,
    )
    const time = (s: number, v = 0.03) =>
      integrate((x) => 1 / ((1 - x / 0.45) * (1 + (2 * x) / 0.45) * v), 0, s * 0.45, 8192)
    expect(time(0.9), 16.66, 2)
    expect(time(0.99), 28.49, 2)
    expect(time(0.99) - time(0.9), 11.82, 2)
    expect(100 * (1 - time(0.9) / time(0.99)), 41.5, 1)
    expect((time(0.99) * 0.03) / 25, 0.0341826, 7)
    assert(time(0.99, 0.0342) < 25)
    return [
      integrate((x) => 7 / ((2 * x + 1) * (x + 3)), 0, 1),
      integrate((x) => x ** 3 / (x * x + 4), 0, 2),
      integrate((x) => (2 * x + 1) / (x * x - 2 * x + 5), 0, 2),
    ]
  },
  '05'() {
    expect(
      integrate((t) => 2, 0, sqrt(2)),
      2 * sqrt(2),
      10,
    )
    expect(
      integrate((x) => x, 0, 1 / 20),
      0.00125,
      8,
    )
    const f = (x: number) => 1 / (1 + x)
    const T = (f(0) / 2 + f(0.25) + f(0.5) + f(0.75) + f(1) / 2) / 4
    const M = (f(0.125) + f(0.375) + f(0.625) + f(0.875)) / 4
    expect(T, 0.697024, 6)
    expect(M, 0.69122, 6)
    expect(integrate(f, 0, 1, 4), 0.693254, 6)
    const power = (t: number) => 10 * exp(-0.5 * t)
    assert(integrate(power, 17, 150) < 0.005 && integrate(power, 16, 150) > 0.005)
    expect(integrate(power, 17, 150), 0.004069, 6)
    expect(integrate(power, 0, 17, 32), 19.996479, 6)
    expect((17 ** 5 * 0.625) / (180 * 32 ** 4), 0.004702, 6)
    assert((17 ** 5 * 0.625) / (180 * 30 ** 4) > 0.005)
    const v = [0, 2, 3, -1, -2]
    const quadratic = (x: number, a: number, b: number, c: number) =>
      (a * (x - 1) * (x - 2)) / 2 - b * x * (x - 2) + (c * x * (x - 1)) / 2
    let disp = 0
    for (let j = 0; j <= 2; j += 2) disp += integrate((t) => quadratic(2 * t, v[j], v[j + 1], v[j + 2]), 0, 1)
    let n = 2
    while (abs(integrate((x) => x ** 4, 0, 1, n) - 0.2) > 0.0001) n += 2
    return [integrate((t) => 2, 0, 1) + integrate((t) => 2, 0, 2), disp, n]
  },
  '06'() {
    expect(
      integrate((x) => sqrt(3) * (9 - x * x), -3, 3),
      36 * sqrt(3),
      8,
    )
    expect(
      integrate((y) => pi * (1 - y), 0, 1),
      pi / 2,
      9,
    )
    expect(
      integrate((x) => sqrt(1 + x), 0, 3),
      14 / 3,
      9,
    )
    const r = (x: number) => 15 + (15 * x) / 80
    const volume = integrate((x) => pi * (r(x) ** 2 - 100), 0, 80)
    const area =
      integrate((x) => 2 * pi * r(x) * hypot(1, 15 / 80), 0, 80) + pi * (r(0) ** 2 + r(80) ** 2 - 200)
    expect(volume, 34000 * pi, 5)
    expect(volume * 0.0027, 288.4, 2)
    expect(100 * (1 - (pi * 80 * (22.5 ** 2 - 100)) / volume), 4.41, 2)
    expect(area / 100, 144.13, 2)
    return [
      integrate((x) => abs(x - x ** 3), -1, 1),
      integrate((y) => pi * 2 ** 2, 0, 3),
      integrate((x) => 2 * pi * (1 + (3 * x) / 4) * hypot(1, 0.75), 0, 4),
    ]
  },
  '07'() {
    expect(integrate((y) => 9810 * pi * 0.25 * (3 - y), 0.5, 2) / 1000, 20.225, 3)
    expect(
      integrate((z) => 9810 * z * 1.2, 1, 3),
      47088,
      4,
    )
    expect(
      integrate((z) => 9810 * z * 1.2 * (z - 1), 1, 3),
      54936,
      4,
    )
    expect(integrate((x) => (4 - x * x) ** 2 / 2, -2, 2) / integrate((x) => 4 - x * x, -2, 2), 1.6, 6)
    const ff = (p: number) => integrate((z) => 0.9 * (p + 9810 * z), 0.4, 1.6)
    const mm = (p: number) => integrate((z) => 0.9 * (p + 9810 * z) * (z - 0.4), 0.4, 1.6)
    expect(ff(8000), 19234.8, 1)
    expect(mm(8000), 12812.256, 3)
    expect(mm(8000) / ff(8000) + 0.4, 1.0661, 4)
    expect(mm(0) / ff(0) + 0.4, 1.12, 4)
    expect(mm(8000) / 1200, 10.677, 3)
    expect(mm(0) / 1200, 6.357, 3)
    expect(mm(6746.52) / 1.2, 10000, 2)
    return [
      integrate((x) => 4000 * x, 0.02, 0.05),
      integrate((y) => 9.81 * (2 - y - Math.max(0, 1 - y)), 0, 2),
      integrate((x) => x * (2 + x * x), 0, 2) / integrate((x) => 2 + x * x, 0, 2),
    ]
  },
  '08'() {
    expect(
      integrate((u) => 2 * sin(u) * -3 * sin(u), 0, pi),
      -3 * pi,
      8,
    )
    expect(
      integrate((t) => hypot(1 - cos(t), sin(t)), 0, 2 * pi),
      8,
      8,
    )
    const point = (t: number, T = 2) => {
      const s = t / T,
        a = (pi / 2) * (3 * s * s - 2 * s ** 3)
      return [0.4 * cos(a), 0.4 * sin(a)]
    }
    const h = 1e-4
    const speed = (t: number, T = 2) =>
      hypot(...point(t + h, T).map((x, i) => (x - point(t - h, T)[i]) / (2 * h)))
    expect(speed(1), 0.4712, 4)
    expect(speed(pi / 3, (2 * pi) / 3), 0.45, 6)
    const acceleration = (t: number) =>
      hypot(...point(t).map((x, i) => (point(t + h)[i] + point(t - h)[i] - 2 * x) / (h * h)))
    expect(acceleration(1), 0.5552, 4)
    expect(acceleration(0), 0.9425, 4)
    const slope = (x: number) => (2 * log(x)) / x
    const v = (t: number) => [3 * t + 2 * t * t, 4 * t - t * t]
    return [
      hypot(...v(1 + h).map((x, i) => (x - v(1 - h)[i]) / (2 * h))),
      (slope(exp(2) + h) - slope(exp(2) - h)) / (2 * h),
      integrate((t) => 2 * abs(sin(t)), 0, 2 * pi),
    ]
  },
  '09'() {
    expect(
      integrate((t) => 2 * cos(3 * t) ** 2, -pi / 6, pi / 6),
      pi / 3,
      8,
    )
    expect(
      integrate((t) => 0.5 * (1 - abs(cos(t))) ** 2, 0, 2 * pi),
      0.7124,
      4,
    )
    const r = (t: number) => 20 + 10 * t
    const outer = integrate((t) => hypot(r(t), 10), 0, pi)
    const area = integrate((t) => 0.5 * (r(t) ** 2 - 144), 0, pi)
    expect(outer, 116.777, 3)
    expect(area, 1905.86, 2)
    expect(outer + 12 * pi + r(0) + r(pi) - 24, 201.892, 3)
    return [
      (pi * (36 - 4)) / 4,
      integrate((t) => hypot(3 * (1 + cos(t)), -3 * sin(t)), 0, 2 * pi),
      integrate((t) => 2 * t * t, 0, pi / 2),
    ]
  },
  '10'() {
    const range = (n: number) => Array.from({ length: n }, (_, i) => i)
    const sum = (a: number[]) => a.reduce((u, v) => u + v, 0)
    const tail = (a: number, q: number, n: number) => sum(range(256).map((i) => a * q ** (n + i)))
    expect(tail(12, 0.6, 11), 0.10884, 5)
    expect(tail(12, 0.6, 12), 0.0653, 5)
    expect(sum(range(50).map((i) => 1 / ((i + 1) * (i + 3)))) + 0.5 * (1 / 51 + 1 / 52), 0.75, 10)
    for (const [q, n] of [
      [0.4, 7],
      [0.45, 8],
    ]) {
      assert(abs(tail(6, -q, n)) <= 0.01 && tail(6, q, n) <= 0.02)
      assert(abs(tail(6, -q, n - 1)) > 0.01 && tail(6, q, n - 1) > 0.02)
    }
    let n = 1
    while (1 / (3 * n + 2) >= 0.005) n++
    return [n, 5 - 2 + 0.8 - 0.32, sum(range(100).map((i) => 6 / ((i + 3) * (i + 4)))) + 6 / 103]
  },
  '11'() {
    const bound = (n: number, p: number) => (90 / (p - 1)) * n ** (1 - p)
    for (const [p, N] of [
      [3, 95],
      [2.5, 525],
    ]) {
      assert(bound(N, p) <= 0.005 && bound(N - 1, p) > 0.005)
    }
    expect((bound(95, 3) + bound(96, 3)) / 2, 0.00493448, 8)
    assert((bound(95, 3) - bound(96, 3)) / 2 < 0.00005167)
    let geo = 0
    for (let i = 0; i < 80; i++) geo += (64 / 720) * (2 / 7) ** i
    expect(geo, 28 / 225, 12)
    const upper = integrate((u) => 5, 0, 1 / log(4))
    const ratio = exp((3 * log(1e13)) / 1e13 + log(0.8))
    return [upper, ratio, Math.max(0.026 - 0.022, 0.022 - 0.018)]
  },
  '12'() {
    const b = (n: number) => 40 / (n + 1) / (n + 2) + n / 10000
    let n = 1
    while (b(n) > 0.025) n++
    assert.equal(n, 43)
    expect(b(42), 0.025342, 6)
    assert(b(43) < 0.0245021)
    const sum = 40 * (2 * log(2) - 1)
    assert(sum > 15.43749 && sum < 15.4663)
    let denom = 1,
      k = 0
    while (1 / denom > 0.0001) denom *= ++k
    return [2.35 - 0.024, k - 1, 11.435 - 11.4]
  },
  '13'() {
    function poly(n: number, z: number) {
      let value = 0
      for (let i = n; i >= 0; i--) value = i + 1 + z * value
      return value
    }
    const e = (n: number, z: number) => 1 / (1 - z) ** 2 - poly(n, z)
    expect(e(4, 0.2), 0.0025, 9)
    expect(e(5, 0.2), 0.00058, 9)
    assert(e(5, 0.4) > 0.05)
    let weighted = 0,
      c = 0
    for (let n = 1; n <= 48; n++) weighted += n / 5 ** (n - 1)
    for (let i = 0; i <= 4; i++) c += 2 ** -i
    return [sqrt(9), weighted, c]
  },
  '14'() {
    expect(log(2) + 0.1 - 0.01 / 2 + 0.001 / 3, 0.78848051, 8)
    expect(
      integrate((x) => (x ? sin(x) / x : 1), 0, 0.25),
      0.24913357,
      9,
    )
    let term = 1,
      S = 1
    for (let i = 1; i <= 4; i++) {
      term *= 0.5 / i
      S += term
    }
    expect(exp(0.5) - S, 0.000284, 6)
    const P = (x: number) => 20 + 10 * x - 2.5 * x * x + 1.25 * x * x * x
    const velocity = (x: number) => 20 * sqrt(1 + x)
    let max = 0
    for (let j = 0; j <= 2000; j++) {
      const x = (j - 1000) * 0.0001
      max = Math.max(max, abs(P(x) - velocity(x)))
    }
    assert(max < 0.000113)
    assert((20 * (15 / 16) * 0.9 ** (-7 / 2) * 0.1 ** 4) / 24 < 0.000113)
    assert(abs(velocity(0.0001) - velocity(0)) > 0.00015)
    assert((10 / sqrt(0.9)) * 0.0001 + 0.000113 < 0.001168)
    let exp3 = 1
    for (let i = 3; i >= 1; i--) exp3 = 1 - (0.2 * exp3) / i
    return [4 + 0.2 * (-2 + 3 * 0.2), exp3, 1000 * (0.3 / 1) * (0.3 / 2) * (0.3 / 3) * (0.3 / 4) * (0.3 / 5)]
  },
}
