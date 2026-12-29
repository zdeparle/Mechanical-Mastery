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
    for (const [i, [k, u0]] of [
      [4, 0],
      [8, 0],
      [4, 4.5],
    ].entries()) {
      const u = root((u) => u - (u0 + k * (9 - 0.2 - 2 * (u - 0.5))), -5, 5)
      expect(u, [4.356, 4.612, 4.856][i], 3)
      expect(2 * (u - 0.5), [7.711, 8.224, 8.711][i], 3)
    }
    expect(0.5 * (6 * (8 - 5.5) - 4), 5.5, 4)
    return [5 - (4.8 + 0.5), 0.002 * 2000, root((x) => x - 0.4 * (-5 - 10 * x), -1, 1)]
  },
  '02'() {
    const f = (x: number) => 200 * x + 40000 * x ** 3
    const k = diff(f, 0.05, 1e-7)
    expect(k, 500, 5)
    expect(sqrt(k / 2), 15.811, 3)
    for (const [i, d] of [0.005, -0.005, 0.0025, -0.0025].entries())
      expect(f(0.05 + d) - f(0.05), [2.655, -2.355, 1.288125, -1.213125][i], 6)
    expect(sqrt(9.81 / 0.5), 4.429, 3)
    expect(2 * 2 + 0.15 * 20, 7, 6)
    return [
      root((u) => u - 3 - 200 * 0.05, 0, 20),
      1000 * root((t) => exp((-3 * t) / 0.006) - 1 / Math.E, 0, 0.01),
      (-0.02 * 100) / 5,
    ]
  },
  '03'() {
    expect(evolve((_t, [x, v]) => [v, -3 * v - 2 * x], 0, [0.1, 0], 1)[0], 0.2 / Math.E - 0.1 * exp(-2), 8)
    for (const s of [0, 2, 4]) expect((s + 2) / ((s - 1) * (s + 3)), 0.75 / (s - 1) + 0.25 / (s + 3), 9)
    expect(
      diff((t) => 1 - exp(-t) * (1 + 2 * t), 0),
      -1,
      6,
    )
    return [
      1000 * root((x) => 500 * x - 1, 0, 1),
      root((s) => s + 4 + 5, -10, 0),
      root((y) => y + 3 * y - 1, 0, 1),
    ]
  },
  '04'() {
    for (const [i, k] of [25, 36].entries()) {
      const t = pi / sqrt(k - 9)
      const peak = evolve((_t, [x, v]) => [v, k * (1 - x) - 6 * v], 0, [0, 0], t)
      expect(peak[1], 0, 6)
      expect(t, [0.7854, 0.6046][i], 4)
      expect(100 * (peak[0] - 1), [9.478, 16.303][i], 3)
    }
    expect(
      root((k) => exp((-3 * pi) / sqrt(k - 9)) - 0.12, 10, 60),
      28.759,
      3,
    )
    expect(0.2 * log(9), 0.4394, 4)
    expect(pi / (5 * sqrt(3)), 0.3628, 4)
    const ramp = evolve((t, [x, v]) => [v, 12 * (2 * t - x) - 3 * v], 0, [0, 0], 18, 3000)
    return [root((t) => exp(-4 * t) - 1 / Math.E, 0, 2), 2 / hypot(2, sqrt(21)), 36 - ramp[0]]
  },
  '05'() {
    expect(mag(poly([1, 3, 5, 9, 6], [0, sqrt(3)])), 0, 8)
    expect(mag(poly([1, 6, 8, 48], [0, sqrt(8)])), 0, 8)
    expect(mag(poly([1, 6, 8, 15], [-0.5, sqrt(2.75)])), 0, 8)
    expect(mag(poly([1, 6, 8, 2.625], [-0.5, 0])), 0, 8)
    const p = (s: number) => s ** 3 + 3 * s ** 2 + 2 * s + 12
    const neg = root(p, -6, -3)
    assert(-3 - neg > 0 && (-3 - neg) ** 2 + 48 / neg < 0)
    return [2, -poly([1, 6, 3, 0], [0, sqrt(3)])[0], root((w) => 9 - w * w, 1, 8)]
  },
  '06'() {
    const s: Complex = [-2, sqrt(8)],
      K = div(poly([-1, -8, -12, 0], s), poly([1, 3], s))
    expect(K[0], 16, 8)
    expect(K[1], 0, 8)
    expect(mag(poly([1, 8, 28, 48], s)), 0, 8)
    expect(mag(poly([1, 8, 28, 48], [-4, 0])), 0, 8)
    const angle = div(poly([1], [-3, 2]), poly([1, 6, 5], [-3, 2]))
    expect(1 / mag(angle), 8, 7)
    expect(mag(poly([1, 6, 5, 30], [0, sqrt(5)])), 0, 8)
    return [mag(mul([-1, 3], [1, 3])), (-10 + 2) / (3 - 1), root((k) => 12 ** 2 - 4 * (20 + k), 0, 50)]
  },
  '07'() {
    const L = (w: number) => div([2 * sqrt(2), 0], poly([1, 3, 3, 1], [0, w]))
    const wc = root((w) => mag(L(w)) - 1, 0, 2),
      wp = root((w) => L(w)[1], 1, 2)
    expect(wc, 1, 8)
    expect(wp, sqrt(3), 8)
    expect(180 + phase(L(wc)), 45, 7)
    expect(db(1 / mag(L(wp))), 9.031, 3)
    expect(45 - (0.2 * 180) / pi, 33.54, 2)
    expect(mag(div([1, 0], [1, 1])), 0.7071, 4)
    return [
      180 + phase([cos((138 * pi) / 180), -sin((138 * pi) / 180)]),
      root((g) => 0.4 * g - 1, 0, 3),
      1000 * root((t) => cos(8 * t) - 0.5, 0, 0.3),
    ]
  },
  '08'() {
    const w: Complex = [0, 4],
      P = div([1, 0], poly([1, 3, 0], w))
    const lead = div([1, 2], [1, 0.5]),
      lag = div([0.4, 4], [0.1, 4])
    const bare = mul(P, lead),
      combined = mul(bare, lag),
      k = 1 / mag(combined)
    expect(1 / mag(bare), 10, 8)
    expect(phase(bare) + 180, 73.74, 3)
    expect(phase(combined) + 180, 69.461, 3)
    expect(k, 9.95348, 5)
    const u = 25.1 + 4 * k - (2.4 + 9.6 * k) / 11.1
    expect(u, 56.089, 3)
    expect(2.4 + 9.6 * k - (11.1 * 3.2 * k) / u, 91.65, 3)
    expect(phase(div([1, 10], [0.2, 10])), -4.565, 3)
    return [
      root((x) => 2 / (4 + x * x) - 18 / (324 + x * x), 2, 18),
      root((k) => 0.125 * k * 2 - 1, 0, 10),
      mag(div([0.8, 0], [0.1, 0])),
    ]
  },
  '09'() {
    const sequence = [3, 3, 3, 3, -0.5, -0.5, 0]
    for (let j = 0; j < 3; j++) {
      let i = 0
      const rows = sequence.map((e) => {
        const v = 2 * e + i,
          u = Math.sign(v) * Math.min(5, abs(v))
        i += j === 0 ? e : j === 1 ? ((v - u) * e > 0 ? 0 : e) : e + 0.5 * (u - v)
        return { i, v, u }
      })
      assert.deepEqual(
        rows.slice(0, 4).map((r) => r.u),
        [5, 5, 5, 5],
      )
      assert.deepEqual(
        rows.slice(0, 4).map((r) => r.i),
        [
          [3, 6, 9, 12],
          [0, 0, 0, 0],
          [2.5, 3.75, 4.375, 4.6875],
        ][j],
      )
      for (const k of [4, 6]) expect(rows[k].v, [11, -1, 3.6875][j], 5)
    }
    expect(6 / (2 * sqrt(9 + 7)), 0.75, 7)
    return [
      integrate(() => 3 * 2, 0, 0.1),
      integrate(() => (10 - 14) / 0.1, 0, 0.05),
      mag(div([0, -0.24 * 1e8], [1, 0.02 * 1e8])),
    ]
  },
  '10'() {
    const K = [20, 8],
      F = (x: number, v: number, r: number) => 24 * r - dot(K, [x, v])
    expect(F(0.075, 0, 0.1), 0.9, 6)
    for (const r of [-3, -4]) expect(2 * r * r + (6 + K[1]) * r + 4 + K[0], 0, 6)
    expect(
      evolve((_t, [x, v]) => [v, (F(x, v, 0.1) - 0.6 - 4 * x - 6 * v) / 2], 0, [0.1, 0], 7, 1200)[0],
      0.075,
      6,
    )
    expect(poly([1, 7, 10], [-5, 0])[0], 0, 6)
    return [
      cross([0, 1, 0], [1, -3, 0])[2],
      root((k) => (4 + k) / 2 - 9, 0, 20),
      1000 * root((x) => 800 * x + 4, -1, 1),
    ]
  },
  '11'() {
    const trace = -11 - 3,
      det = 11 * 3 + (2 + 13)
    for (const s of [-6, -8]) assert.equal(s * s - trace * s + det, 0)
    for (const s of [-3, -4]) assert.equal(s * s + (3 + 8 * 0.5) * s + (2 + 20 * 0.5), 0)
    expect((1 - 4) * 0.5, -1.5, 4)
    expect((3 - 7) * 0.5, -2, 6)
    const detObs = 1 * 1 - 0 * 0
    return [detObs === 0 ? 1 : 2, -5 * -6, integrate(() => 20 * 0.01, 0, 0.02)]
  },
  '12'() {
    let now = 0,
      late = 0,
      old = 0
    for (let i = 0; i < 4; i++) {
      const next = 15 * (1 - late)
      now += 0.05 * 15 * (1 - now)
      late += 0.05 * old
      old = next
      expect(late, [0, 0.75, 1.5, 1.6875][i], 6)
    }
    expect(now, 0.99609375, 8)
    expect(mag(poly([1, -1, 0.75], [0.5, sqrt(0.5)])), 0, 7)
    expect(evolve((_t, [x]) => [-4 * x + 2], 0, [0], 0.1)[0], 0.16484, 6)
    for (let k = 0; k < 100; k++) expect(cos((2 * pi * 62 * k) / 80), cos((2 * pi * 18 * k) / 80), 8)
    return [evolve((_t, [x]) => [-5 * x], 0, [1], 0.04)[0], 1 + integrate(() => -30, 0, 0.05), 80 - 62]
  },
  '13'() {
    const L: Complex[] = [
      [9, 0],
      [-0.6, -0.8],
      [-0.1, -0.1],
    ]
    for (const [i, l] of L.entries()) {
      const s = div([1, 0], cadd([1, 0], l)),
        t = mul(l, s)
      expect(mag(s), [0.1, 1.118, 1.1043][i], 4)
      expect(mag(t), [0.9, 1.118, 0.1562][i], 4)
      expect(mag(t) * [0.1, 0.9, 2][i], [0.09, 1.0062, 0.3123][i], 4)
      if (i === 2) {
        expect(mag(t) * 0.02, 0.00312, 5)
        expect(5 * mag(s) * 0.02, 0.1104, 4)
      }
    }
    return [
      mag(div([1, 0], [0.5, 0])),
      0.02 * (0.8 * 30),
      Math.max(
        ...Array.from({ length: 101 }, (_, i) =>
          hypot(0.03 + 0.04 * cos((i * pi) / 100), 0.04 * sin((i * pi) / 100)),
        ),
      ),
    ]
  },
  '14'() {
    const assess = (k: number, b: number, d: number, a: number, delay: number) => {
      let position = 0,
        peak = 0,
        tail = 0,
        effort = 0
      const requests = [0]
      for (let i = 0; i <= 25; i++) {
        peak = Math.max(peak, position)
        if (i >= 15) tail = Math.max(tail, abs(1 - position))
        if (i === 25) break
        const desired = k * (1 - position - (i % 2 ? -a : a))
        requests.push(Math.sign(desired) * Math.min(abs(desired), 10))
        const u = requests[requests.length - 1 - delay]
        if (i >= 15) effort = Math.max(effort, abs(u))
        position += 0.02 * b * u + 0.02 * d
      }
      return [peak, tail, effort]
    }
    const design = [
      [1, 0, 0, 0],
      [0.8, -0.1, 0.004, 0],
      [1.2, 0, 0.004, 1],
    ]
    for (const k of [15, 18, 20]) {
      const all = design.map(([b, d, a, h]) => assess(k, b, d, a, h))
      const printed = [
        [
          [0.99984, 0.00581, 0.0872],
          [0.99059, 0.02808, 0.48122],
          [1.04233, 0.00084, 0.06462],
        ],
        [
          [0.99998, 0.00189, 0.034],
          [0.99331, 0.01642, 0.36749],
          [1.0905, 0.00245, 0.09727],
        ],
        [
          [0.99999, 0.00087, 0.01741],
          [0.99435, 0.01222, 0.32446],
          [1.1136, 0.00647, 0.14317],
        ],
      ][[15, 18, 20].indexOf(k)]
      all.forEach((row, i) => row.forEach((value, j) => expect(value, printed[i][j], 5)))
      const [p, e, u] = [0, 1, 2].map((i) => Math.max(...all.map((z) => z[i])))
      assert.equal(p <= 1.1 && e <= 0.02 && u <= 0.4, k === 18)
      if (k === 15) {
        expect(e, 0.02808, 5)
        expect(u, 0.48122, 5)
      }
      if (k === 18) {
        expect(p, 1.0905, 5)
        expect(e, 0.01642, 5)
        expect(u, 0.36749, 5)
      }
      if (k === 20) expect(p, 1.1136, 5)
    }
    assess(18, 1.15, -0.05, -0.005, 1).forEach((v, i) => expect(v, [1.07393, 0.00344, 0.15905][i], 5))
    return [
      integrate(() => 0.8 * 10 - 0.1, 0, 0.02),
      Math.max(...[2.02, 1.97, 2, 1.99].map((x) => abs(x - 2))),
      integrate(() => 0.8 * 9, 0, 0.1),
    ]
  },
}
