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
export const values: Record<string, () => number[]> = {
  '01'() {
    const probe = evolve((t, [T]) => [(70 - T) / 5], 0, [20], 2)[0]
    expect(probe, 36.484, 3)
    const exact = evolve((t, [w]) => [-0.5 * w], 0, [40], 2)[0]
    expect(exact, 14.715, 3)
    const h = [1, 0.5, 0.25],
      estimated = h.map((dt) => {
        let w = 40
        for (let t = 0; t < 2; t += dt) w -= (dt * w) / 2
        return w
      })
    for (let i = 0; i < 3; i++) {
      expect(estimated[i], [10, 12.65625, 13.744][i], 3)
      expect(exact - estimated[i], [4.715, 2.059, 0.971][i], 3)
    }
    return [
      diff((t) => 30 + 15 * exp(-0.1 * t), 0),
      1.5 - 0.5 * (1 - 2 * 0.25) ** 2,
      -1 / (((25 - 26) * 6) / 48),
    ]
  },
  '02'() {
    expect(evolve((t, [y]) => [0.8 * y * (1 - y)], 0, [0.2], log(16) / 0.8)[0], 0.8, 7)
    expect(evolve((t, [w]) => [(-w * w) / 24], 0, [12], 2)[0], 6, 7)
    expect(
      integrate((x) => 24 / (x * x), 3, 12),
      6,
      8,
    )
    return [
      integrate((q) => 4 / q, 6, 30),
      integrate((r) => 10, 0, 0.6),
      evolve((t, [y]) => [-t * y * y], 0, [1], 2)[0],
    ]
  },
  '03'() {
    const a = evolve((t, [m]) => [0.32 - (2 * m) / (50 + 2 * t)], 0, [1], 25)[0]
    expect(a, 6.5, 8)
    const w = (end: number) => evolve((t, [v]) => [(3 - 0.25 * t - 0.25 * v) / 0.5], 0, [4], end)[0]
    expect(w(2 * log(5)), 8.781, 3)
    expect(w(8), 5.817, 3)
    expect(w(2 * log(5)) * 0.25, 2.195, 3)
    return [
      exp(integrate((t) => 2 / t, 1, 3)),
      evolve((t, [v]) => [-v / 20], 0, [8], 20)[0],
      evolve((t, [v]) => [2 - v / t], 1, [4], 2)[0],
    ]
  },
  '04'() {
    const omega = 4 * pi,
      a = 2 * log(2),
      k = 0.5 * (omega ** 2 + a ** 2)
    expect(sqrt(2 * k), 12.643, 3)
    expect(k, 79.918, 3)
    expect(evolve((t, [x, v]) => [v, -2 * (a * v + k * x)], 0, [8, 0], 1, 800)[0], 2, 7)
    expect(evolve((t, [x, v]) => [v, -4 * x - 4 * v], 0, [0.03, -0.1], 0.75)[0], 0, 9)
    return [
      2 * 3 * sqrt(48 / 3),
      sqrt(4 * 169 - 10 ** 2) / 2,
      diff((t) => (5 + 14 * t) * exp(-4 * t), 0, 1e-6) + 4 * 5,
    ]
  },
  '05'() {
    const amp = (m: number, c: number, k: number, w: number, f: number) => {
      const d = k - m * w * w,
        b = c * w,
        cosine = (f * d) / (d * d + b * b),
        sine = (f * b) / (d * d + b * b)
      expect(d * cosine + b * sine, f, 9)
      expect(d * sine - b * cosine, 0, 9)
      return hypot(cosine, sine)
    }
    expect(amp(2, 8, 200, 8, 12), 0.12457, 5)
    expect(amp(1, 6, 100, sqrt(82), 4) * 1000, 69.886, 3)
    const y = evolve((t, [x, v]) => [v, 6 * cos(3 * t) - 9 * x], 0, [0, 0], 2)[0]
    expect(y, 2 * sin(6), 7)
    return [
      amp(1, 4, 100, 10, 2),
      -diff((t) => 4 * cos(2 * t) + 3.5 * sin(2 * t), 0, 1e-5),
      integrate((t) => 2 * t * (1 - t), 0, 1),
    ]
  },
  '06'() {
    const out = evolve((t, [T]) => [(20 - 2 * T) / 10], 2, [0], 7)[0]
    expect(out, 6.321, 3)
    expect(evolve((t, [T]) => [-0.2 * T], 7, [out], 12)[0], 2.325, 3)
    expect(integrate((t) => 20 * (1 - exp(-t / 5)), 0, 5) + 10 * out, 100, 7)
    expect(evolve((t, [y]) => [6 - 2 * y], 1, [0], 2)[0], 2.594, 3)
    return [
      integrate((t) => 21 * exp(-3 * t), 0, 9, 4096),
      evolve((t, [y, v, w]) => [v, w, -6 * w - 12 * v - 8 * y], 0, [0, 0, 6], 1)[0],
      integrate((t) => 3, 2, 6),
    ]
  },
  '07'() {
    const p = evolve((t, [x, v]) => [v, 5 - 100 * x], 0, [0, 0], 0.2)
    expect(hypot(p[0], p[1] / 10), 0.08415, 5)
    expect((1 - hypot(p[0], p[1] / 10) / 0.1) * 100, 15.85, 2)
    expect(evolve((t, [x, v]) => [v, -16 * x], 0, [0, 2], pi / 4)[1], -2, 8)
    expect(evolve((t, [y]) => [t - 2 * y], 0, [0], 1)[0], 0.5 - 0.25 + 0.25 * exp(-2), 8)
    return [
      (4 - 6) / 4,
      evolve((t, [x, v]) => [v, -25 * x], 0, [0, 1], pi / 10)[0],
      integrate((t) => exp(t - 2), 0, 2),
    ]
  },
  '08'() {
    const r = evolve((t, [x, y]) => [-3 * x + 2 * y, 2 * x - 3 * y], 0, [12, 4], 1)
    expect(r[0], 2.97, 3)
    expect(r[1], 2.916, 3)
    const a = evolve((t, [x, y]) => [-3 * x + y + 6, x - 3 * y], 0, [0, 0], 0.5)
    expect(a[0], 1.597, 3)
    expect(a[1], 0.3, 3)
    const b = evolve((t, [x, y]) => [-4 * x + 2 * y + 6, 2 * x - 4 * y], 0, [0, 0], 6)
    expect(b[0] - b[1], 1, 7)
    return [
      dot([-15, -2, 1], [0.2, -0.5, 1]),
      evolve((t, [x, y]) => [-x + 2 * y, -y], 0, [0, 1], 2)[0],
      evolve((t, [x, y]) => [-0.3 * x + 0.1 * y, 0.3 * x - 0.1 * y], 0, [11, 3], 20).reduce((a, b) => a + b),
    ]
  },
  '09'() {
    const deriv = (f: (t: number) => number) => diff(f, 0, 1e-6)
    const V = (x: number, v: number) => (v * v) / 2 + (x * x - 1) ** 2 / 4
    expect(V(1, -0.6), 0.18, 8)
    const trial = evolve((t, [x, v]) => [v, x - x ** 3 - 0.5 * v], 0, [1, -0.6], 10)
    assert(trial[0] > 0 && V(trial[0], trial[1]) < 0.18)
    const x = pi / 3,
      v = -2
    const root = evolve((t, [x, y]) => [y - x, 2 * x - y * y], 0, [1.99, 2], 40)[0]
    return [
      root,
      deriv((t) => 0.5 * (v + t * (-sin(x) - 0.3 * v)) ** 2 + 1 - cos(x + t * v)),
      deriv((t) => -(2 - 2) - (1 + 2 ** 2) * t),
    ]
  },
  '10'() {
    const y = [1, 0, 0.5, -1 / 3, 7 / 24, -0.25]
    const P = (n: number) => y.slice(0, n + 1).reduce((s, a, i) => s + a * 0.25 ** i, 0)
    expect(P(4), 1.027181, 6)
    expect(P(5), 1.026937, 6)
    const truth = evolve((x, [v, w]) => [w, (v - w) / (1 + x)], 0, [1, 0], 0.25)[0]
    expect(truth, 1.02698, 6)
    expect(evolve((x, [v, w]) => [w, -x * v], 0, [1, 0], 0.2)[0], 1 - 0.2 ** 3 / 6 + 0.2 ** 6 / 180, 8)
    return [(-(2 + 0) * 3) / 2, -(2 ** 3) / (2 * 6), 1 - -2]
  },
  '11'() {
    const wave = sqrt(90 / 0.025)
    for (const k of [0, 1, 2]) {
      const f = (wave * (2 * k + 1)) / (4 * 1.2)
      expect(f, 12.5 + 25 * k, 7)
      expect(cos((2 * pi * f * 1.2) / wave), 0, 7)
    }
    expect(
      integrate((x) => (1 + x) * (x - 5 / 9), 0, 1),
      0,
      10,
    )
    const shoot = (l: number) => evolve((t, [u, v]) => [v, -l * u], 0, [0, 1], 2)[0]
    let lo = 1,
      hi = 3
    for (let i = 0; i < 38; i++) {
      const mid = (lo + hi) / 2
      if (shoot(mid) > 0) lo = mid
      else hi = mid
    }
    return [(lo + hi) / 2, integrate((x) => x * (1 + x), 0, 2) / integrate((x) => 1 + x, 0, 2), (-2 * 6) / 4]
  },
  '12'() {
    expect(2 * integrate((x) => x * (1 - x) * sin(pi * x), 0, 1), 8 / pi ** 3, 9)
    expect(2 * integrate((x) => x * cos(pi * x), 0, 1), -4 / pi ** 2, 9)
    const err = integrate((x) => (3 - (12 / pi) * sin(x)) ** 2, 0, pi) / pi
    expect(sqrt(err), 1.306, 3)
    return [
      integrate((t) => 12, 0, 0.25),
      0.5 * 6 + 0.5 * -2,
      sqrt(integrate((x) => (3 + 4 * cos(x) + 3 * sin(2 * x)) ** 2, 0, 2 * pi) / (2 * pi)),
    ]
  },
  '13'() {
    const a = 1e-4,
      L = 0.1,
      rate = a * (pi / (2 * L)) ** 2
    const tip = (t: number) =>
      evolve((s, [u, v]) => [-rate * u, -9 * rate * v], 0, [30, -10], t).reduce((a, b) => a + b)
    expect(tip(40), 11.18, 3)
    let lo = 0,
      hi = 15
    for (let i = 0; i < 23; i++) {
      let m = (lo + hi) / 2
      if (diff(tip, m) > 0) lo = m
      else hi = m
    }
    expect(lo, 5.566, 3)
    expect(tip(lo), 23.245, 3)
    expect(
      evolve((s, [u, v]) => [-4 * rate * u, -36 * rate * v], 0, [30, -6], 1).reduce((a, b) => a + b),
      24.712,
      3,
    )
    const tau = 1 / (a * (pi / L) ** 2)
    expect(evolve((t, [u]) => [-a * (pi / L) ** 2 * u], 0, [1], tau)[0], 1 / exp(1), 9)
    return [80 / 500 / 8000, tau, (2 * 24 + 48) / 3]
  },
  '14'() {
    for (const n of [1, 2]) {
      const A = 0.004 / n,
        L = 1.5,
        k = (n * pi) / L
      expect(
        integrate((x) => 36 * (A * k * cos(k * x)) ** 2, 0, L),
        0.001895,
        6,
      )
    }
    expect(4 * sin(pi / 4) * cos(40 * pi * 0.0125) + 2 * sin(pi / 2) * cos(80 * pi * 0.0125), -2, 9)
    expect((0.3 / (10 * pi)) * 1000, 9.549, 3)
    return [sqrt(80 / 0.05), 45 / ((2 * 0.9) / 3), sqrt(80 ** 2 / 20 ** 2)]
  },
}
