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
    const ln = (h: number) => 1e9 * integrate((x) => x / hypot(2, x), 0, h)
    expect(ln(200e-6), 10, 3)
    expect(ln(195e-6), 9.506, 3)
    expect(ln(205e-6), 10.506, 3)
    expect(1.005 ** -3, 0.985149, 6)
    assert(sqrt(1 + 1e-16) - 1 === 0)
    const data = new DataView(new ArrayBuffer(8))
    data.setFloat64(0, 2 ** 55)
    data.setBigUint64(0, data.getBigUint64(0) + 1n)
    return [(1250 - 1243) / 1000, (4 * diff((x) => sqrt(x), 4)) / sqrt(4), data.getFloat64(0) - 2 ** 55]
  },
  '02'() {
    const K = [
        [4, -1, 0],
        [-1, 4, -1],
        [0, -1, 3],
      ],
      x = [1, 2, 3],
      a = [1, 1.98, 3.01]
    const r = K.map((k) => dot(k, add(x, scale(a, -1))))
    expect(Math.max(...r.map(abs)) / 0.05, 1.8, 8)
    expect(Math.max(...r.map(abs)) / 2, 0.045, 8)
    const rows = [
      [3, -2, 1],
      [-4, 5, 0],
      [1, 1, -1],
    ]
    const test = Array.from({ length: 8 }, (_, i) => [1, 2, 4].map((m) => (i & m ? 1 : -1)))
    return [
      Math.max(...test.flatMap((v) => rows.map((row) => abs(dot(row, v))))),
      Math.max(abs(10 - 9.8), abs(4 - 4.3)),
      0.08 / Math.min(6 - 2, 4 - 2),
    ]
  },
  '03'() {
    let x = 0,
      y = 0
    const limits = [1.25, 0.41667, 0.10417, 0.03472, 0.00868]
    for (let i = 0; i < 5; i++) {
      const u = (10 + y) / 4,
        v = (3 + x) / 3
      expect(0.5 * Math.max(abs(x - u), abs(y - v)), limits[i], 5)
      x = u
      y = v
    }
    expect(Math.max(3 - x, 2 - y), 0.00694, 5)
    expect(norm([-0.8, 2.4]) / sqrt(10), 0.8, 7)
    return [
      2 + 8 / 4 / 2,
      0.02 * Array.from({ length: 100 }, (_, i) => 0.75 ** (i + 1)).reduce((a, b) => a + b),
      dot([1, 2], [6, 4]) / norm([1, 2]) ** 2,
    ]
  },
  '04'() {
    const f = (q: number) => 24 - 0.08 * q * q - 6 - 0.12 * q * q
    let a = 8,
      b = 12
    for (let i = 0; i < 6; i++)
      if (f((a + b) / 2) > 0) a = (a + b) / 2
      else b = (a + b) / 2
    expect(a, 9.4375, 6)
    expect(b, 9.5, 6)
    expect(f((a + b) / 2), 0.06855, 5)
    assert(f((a + b) / 2) / 3.2 < 0.02143)
    expect(sqrt(90) - sqrt(85), 0.2673, 4)
    let n = 0
    while (10 / 2 ** (n + 1) > 0.04) n++
    return [16 * 2 ** -7, 0.12 / diff((x) => 4 * x, 0), n]
  },
  '05'() {
    let x = 4,
      y = 3
    for (let i = 0; i < 3; i++) {
      let u = x * x + y * y - 25,
        v = (x - 6) ** 2 + y * y - 25,
        d = 24 * y
      const dy = ((2 * x - 12) * u - 2 * x * v) / d
      x += (-u * 2 * y + 2 * y * v) / d
      y += dy
    }
    expect(x, 3, 9)
    expect(y, 4.0000205, 7)
    expect(hypot(x, y) - 5, 0.0000164, 7)
    expect((19 / 6) ** 2 + (7 / 6) ** 2 - 10, 25 / 18, 9)
    return [(1 + 2 / 1) / 2, (3 * 5 + 7 * 3) / 8, (7 - 4 ** 4 / (4 * 4 ** 3) - 3) / 4]
  },
  '06'() {
    const x = [-2, -1, 0, 1, 2],
      b = [3.8, 4.1, 4.3, 4.55, 4.7]
    const a = b.reduce((u, v) => u + v) / 5,
      g = dot(x, b) / dot(x, x),
      r = x.map((v, i) => b[i] - a - g * v)
    expect(dot(r, r), 0.00575, 8)
    expect(5.1 - a - 3 * g, 0.135, 8)
    expect(norm([3, 6]) * 0.75, norm([-2.25, -4.5]), 8)
    return [(1 / 0.1 ** 2 + 2 / 0.2 ** 2) / (1 / 0.1 ** 2 + 1 / 0.2 ** 2), 20 ** 2 / 0.2 ** 2, 2.35 - 2 - 0.5]
  },
  '07'() {
    const L = (x: number) => [0.5 * (x - 1) * (x - 2), -x * (x - 2), 0.5 * x * (x - 1)]
    expect(dot(L(0.5), [2, 3, 8]), 2, 8)
    expect(dot(L(1.5), [0, 4, 4]), 4.5, 8)
    const S = (z: number) => 4 + 2 * z - 3 * z * z + z ** 3
    expect(S(0.5), 4.375, 8)
    expect(S(1), 4, 8)
    return [30 + ((46 - 30) * 2) / 8, (0.5 * (2 / 2) ** 2) / 2, L(0.5)[1]]
  },
  '08'() {
    const h = [0.1, 0.05, 0.025]
    for (let i = 0; i < 3; i++) {
      const x = (t: number) => 2 + 30 * t + 80 * t ** 3,
        d = h[i]
      expect((x(d) - x(-d)) / (2 * d), [30.8, 30.2, 30.05][i], 7)
      expect(abs((x(d) - x(-d)) / (2 * d) - 30) + 0.01 / d, [0.9, 0.4, 0.45][i], 7)
    }
    expect((-3 * 2 + 4 * 2.21 - 2.44) / 0.2, 2, 8)
    return [(4 - 3.2) / (0.52 - 0.48), 0.01 / 0.02, (4 * 5.1 - 5.4) / 3]
  },
  '09'() {
    const times = [0, 0.02, 0.05, 0.09],
      press = [0, 30, 20, 0]
    const impulse = times.slice(1).reduce((v, t, i) => v + (t - times[i]) * (press[i] + press[i + 1]), 0)
    expect(impulse, 2.9, 2)
    expect(
      integrate((x) => 1 + 3 * x * x, 0, 2),
      10,
      8,
    )
    const f = (t: number) => -120 * (1 - t / 0.4) ** 4
    for (let n = 2, i = 0; n <= 8; n *= 2, i++)
      expect(integrate(f, 0, 0.4, n), [-10, -9.625, -9.6015625][i], 7)
    expect(1 + integrate(f, 0, 0.4) / 12, 0.2, 9)
    return [
      integrate((x) => (8 * x) / 0.15, 0, 0.15) + integrate((x) => 8 - 50 * (x - 0.15), 0.15, 0.35),
      integrate((x) => 2 + 52 * x - 48 * x * x, 0, 1),
      (5.2 - 5.5) / 15,
    ]
  },
  '10'() {
    const forward = (u: number, h: number, f: (v: number) => number) => {
      const a = f(u),
        b = f(u + (h * a) / 2),
        c = f(u + (h * b) / 2),
        d = f(u + h * c)
      return u + (h * (a + 2 * (b + c) + d)) / 6
    }
    expect(
      forward(1, 0.5, (x) => -x),
      0.6067708,
      7,
    )
    expect(4 * 0.51 ** 2 + 0.004 ** 2, 1.040416, 6)
    expect(0.1 * 0.9 * 4 ** -0.2, 0.06821, 5)
    for (const [i, n] of [1, 2, 4].entries()) {
      let y = 100
      for (let j = 0; j < n; ++j) y = forward(y, 2 / n, (x) => (20 - x) / 2)
      expect(y, [50, 49.453668, 49.431536][i], 6)
      expect(y - 20 - 80 / Math.E, [0.569645, 0.023312, 0.001181][i], 6)
    }
    return [integrate((t) => 2 + 2 * t, 0, 0.2), 2.048 - 2.045, 0.004 / (0.001 + 0.0005 * 2)]
  },
  '11'() {
    expect(exp(-0.8), 0.4493, 4)
    expect(3 - 2 * exp(-4), 2.9634, 4)
    expect(1 - 0.5 / 2 - 1 + 0.5 * (1 - 0.5 / 2) ** 2, 0.03125, 5)
    for (const [i, n] of [5, 10].entries()) {
      for (const [j, theta] of [1, 0.5].entries()) {
        function advance(y: number, k: number) {
          for (let l = 0; l < n; ++l) {
            const q = (0.1 * k) / n
            y = (y - (1 - theta) * q * y) / (1 + theta * q)
          }
          return y
        }
        expect(
          advance(1, 1) + advance(0.05, 1000),
          [
            [0.9057308, 0.905287],
            [0.886502, 0.9057037],
          ][j][i],
          7,
        )
      }
    }
    return [((1 - -1) * 1000) / 250, 18 / (1 + 10 * 0.2), hypot(1, 10 * 0.02)]
  },
  '12'() {
    const rod = (n: number, q: (x: number) => number, left: number, right: number, L = 1) => {
      const h = L / n,
        b = Array.from({ length: n - 1 }, (_, i) => h * h * q((i + 1) * h)),
        a = b.map(() => 2)
      b[0] += left
      b[n - 2] += right
      for (let i = 1; i < b.length; ++i) {
        a[i] -= 1 / a[i - 1]
        b[i] += b[i - 1] / a[i - 1]
      }
      for (let i = b.length - 1; i >= 0; --i) b[i] = (b[i] + (b[i + 1] ?? 0)) / a[i]
      return b
    }
    const x = rod(3, () => 4, 10, 22, 3)
    expect(x[0], 18, 8)
    expect(x[1], 22, 8)
    for (const [i, n] of [2, 4, 8].entries())
      expect(rod(n, (t) => 128 + 192 * t * (1 - t), 20, 20)[n / 2 - 1], [42, 41.25, 41.0625][i], 7)
    assert.equal(-100 * (60 - 80), 50 * (60 - 20))
    return [rod(2, () => 12, 20, 40, 2)[0], (1 + 5) / 2, (4 * 100.5 - 102) / 3]
  },
  '13'() {
    const transfer = (t: number[], r: number) =>
      t.map((v, i) => v + r * ((t[i - 1] ?? v) + (t[i + 1] ?? v) - 2 * v))
    assert.deepEqual(transfer([0, 100, 0], 0.6), [60, -20, 60])
    let u = [0, 100, 0]
    for (let j = 0; j < 24; ++j)
      u = u.map(
        (v, i) => ([0, 100, 0][i] + 0.6 * ((u[i - 1] ?? 0) + (u[i + 1] ?? 0))) / (i === 1 ? 2.2 : 1.6),
      )
    expect(u[0], 21.429, 3)
    expect(u[1], 57.143, 3)
    expect((100 / 3) * (1 - exp(-1.8)), 27.823, 3)
    expect((100 / 3) * (1 + 2 * exp(-1.8)), 44.353, 3)
    expect((0.4 * 0.0015 ** 2) / 1.2e-5, 0.075, 3)
    expect((10 * 68 + 30 * 24) / 40, 35, 6)
    return [(8e-6 * 0.1) / 2e-3 ** 2, transfer([28, 60, 44], 0.25)[1], 1 / (2 + 2)]
  },
  '14'() {
    const rho = (sqrt(5) - 1) / 2
    expect(100 * rho ** 10, 0.813, 3)
    expect(100 * rho ** 9, 1.316, 3)
    const costs = (r: number, w: number) => {
      const h = (400 * pi) / (pi * r * r)
      return 2 * pi * r * h + 2 * w * pi * r * r
    }
    for (const [i, r] of [4.5, 4.9, 5.2, 6, 6.5].entries()) {
      expect(400 / r ** 2, [19.753, 16.66, 14.793, 11.111, 9.467][i], 3)
      if (i < 4) {
        expect(costs(r, 1.6), [762.081, 754.288, 755.158, 780.79][i], 3)
        expect(costs(r, 1), [685.74, 663.772, 653.219, 645.074][i], 3)
      }
    }
    let a = sqrt(20),
      b = sqrt(40)
    for (let n = 0; n < 36; n++) {
      const c = b - rho * (b - a),
        d = a + rho * (b - a)
      if (costs(c, 1.6) < costs(d, 1.6)) b = d
      else a = c
    }
    expect((a + b) / 2, 5, 6)
    expect(costs(4.9, 1.6) - costs(5, 1.6), 0.306, 3)
    const quadratic = (x: number) => x * x - 6 * x + 11
    const first = (quadratic(1) - quadratic(-1)) / 2,
      second = quadratic(1) - 2 * quadratic(0) + quadratic(-1)
    return [
      [8, 9, 10, 11, 12, 13, 14].sort((x, y) => (x - 5) ** 2 - (y - 5) ** 2)[0],
      -first / second,
      (2 * (1 - 0.25 * 2)) ** 2,
    ]
  },
}
