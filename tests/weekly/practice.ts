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
const sum = (v: V) => v.reduce((a, b) => a + b, 0)
const D = (rate: number, t: number) => exp(-t * Math.log1p(rate))
const seq = (n: number, f: (i: number) => number) => Array.from({ length: n }, (_, k) => f(k + 1))
// Reduce dated flows from the end, keeping the start date at index zero.
const pv = (i: number, c: V) => c.reduceRight((s, h) => h + s / (1 + i), 0)
const fv = (i: number, c: V) => c.reduce((s, h) => s * (1 + i) + h, 0)
const level = (i: number, n: number, p: number) => p / sum(seq(n, (t) => D(i, t)))
const annual = (i: number, v: V) => level(i, v.length - 1, pv(i, v))
function root(f: (x: number) => number, a: number, b: number) {
  assert(f(a) * f(b) <= 0)
  if (f(a) === 0) return a
  if (f(b) === 0) return b
  for (let k = 0; k < 65; k++) {
    const m = (a + b) / 2
    if (f(m) * f(a) > 0) a = m
    else b = m
  }
  return (a + b) / 2
}
const std = (v: V) => sqrt(sum(v.map((x) => (x - sum(v) / v.length) ** 2)) / (v.length - 1))
export const values: Record<string, () => number[]> = {
  '01'() {
    const groups = 920 / 92,
      starts = groups * 100,
      reject = starts - 920,
      h = starts / 10
    const C = (m: number) => 2000 + 8 * starts - reject + Math.max(0, h - 70) * m
    assert(h <= 110)
    expect(C(60), 11720, 2)
    expect(920 * 12 + 400 - C(60), -280, 2)
    expect(
      root((m) => C(m) - 11440, 0, 100),
      50.67,
      2,
    )
    expect((120 * 9 + 360 - (120 - 108) * 3) / 108, 13, 2)
    return [
      sum([1700, 500, 250, 800]) - 800,
      10 * seq(720, (i) => i * 9).findIndex((x) => x === 720) + 10,
      70 * (48 - 16) - 40 * (48 - 16),
    ]
  },
  '02'() {
    const i = 0.06 / 4,
      cash = [3000, ...Array(7).fill(0), 12100]
    expect(pv(i, cash), 13741.3, 2)
    expect(fv(i, cash), 15479.48, 2)
    expect(fv(i, [14500, ...Array(8).fill(0)]), 16334.14, 2)
    expect(11500 / D(i, 8), 12954.66, 2)
    expect(100 * root((r) => 11500 * (1 + r) ** 2 - 12100, 0, 0.1), 2.5755, 4)
    expect(18000 * D(0.01, 6), 16956.81, 2)
    expect((1 + 0.1025 / 2) ** 2, 1.10513, 5)
    return [
      fv(0.02, [2000, ...Array(8).fill(0)]),
      pv(0.08, [0, 0, 5000]),
      100 * integrate((t) => 0.06 * exp(0.06 * t), 0, 1),
    ]
  },
  '03'() {
    const i = 0.08
    expect(pv(i, [0, 500, 500, 500, 500]), 1656.06, 2)
    expect(pv(i, [500, 500, 500, 500]), 1788.55, 2)
    expect(pv(0.1, [0, 0, 0, 1000, 1000, 1000]), 2055.25, 2)
    expect(pv(0.05, [0, 1000, 1030, 1060.9]), 2803.07, 2)
    expect(pv(i, [-17000, 4000, 4300, 2800, 4900, 6400]), 570.37, 2)
    expect(pv(i, [0, ...seq(5, (k) => 300 * (k - 1))]), 2211.73, 2)
    return [
      pv(0.06, [0, 1500, 1500, 1500, 1500]),
      pv(0.1, [-5000, 1800, 1800, 1800, 1800]),
      pv(0.05, [0, ...seq(3, (k) => 1000 * 1.05 ** k)]),
    ]
  },
  '04'() {
    const i = 0.08
    expect(annual(i, [12000, 700, 700, 700, -1300]), 3879.21, 2)
    expect(annual(0.1, [10000, 0, 0, 0, 0]), 3154.71, 2)
    expect(pv(0.1, [4000, 500, 500, 3900, 500, -1300]), 7332.21, 2)
    const a6 = [6200, 1200, 1200, 6900, 1200, 1200, 700],
      b6 = [10800, 850, 850, 850, 850, 850, -50]
    expect(annual(i, a6), 3451.79, 2)
    expect(annual(i, b6), 3063.52, 2)
    expect(pv(i, a6), 15957.21, 2)
    expect(pv(i, b6), 14162.3, 2)
    const a = (s: number) => pv(i, [6200, 1200, 1200, 6900, 1200 - s]),
      b = pv(i, [10800, 850, 850, 850, -2550])
    expect(a(5100), 10950.74, 2)
    expect(b, 11116.21, 2)
    expect(
      root((s) => a(s) - b, 4000, 6000),
      4874.89,
      2,
    )
    return [
      root((x) => pv(0.1, [-2100, x, x]), 0, 2000),
      annual(0.1, [5000, 800, 800, -200]),
      annual(0.08, [6000, 0, 0, 0, -6000]),
    ]
  },
  '05'() {
    const a = [-8000, 3600, 3600, 3600],
      b = [-15000, 6450, 6450, 6450],
      d = add(b, scale(a, -1)),
      f = (v: V, i: number) => fv(i, v)
    expect(100 * root((r) => f(a, r), 0, 1), 16.65, 2)
    expect(100 * root((r) => f(b, r), 0, 1), 13.9, 2)
    assert(f(d, 0.107) > 0 && f(d, 0.1071) < 0)
    expect(pv(0.1, d), 87.53, 2)
    expect(level(0.1, 3, 7000), 2814.8, 2)
    expect(pv(0.1, a), 952.67, 2)
    expect(pv(0.1, b), 1040.2, 2)
    expect(pv(0.12, a), 646.59, 2)
    expect(pv(0.12, b), 491.81, 2)
    for (const r of [0.12, 0.4]) expect(pv(r, [-100, 252, -156.8]), 0, 5)
    expect(pv(0.2, [-100, 252, -156.8]), 1.111, 3)
    const amounts = [-5000, 2000, 2000, 2000]
    return [
      100 * root((r) => fv(r, [-2500, 2800]), 0, 1),
      pv(0.1, [-7000, 8920]) - pv(0.1, [-5000, 6500]),
      amounts.findIndex((_, i) => sum(amounts.slice(0, i + 1)) >= 0),
    ]
  },
  '06'() {
    expect(100 * (1.082 / 1.04 - 1), 4.0385, 4)
    expect(5000 * D(0.03, 3), 4575.71, 2)
    expect(2184 / 1.02, 2141.18, 2)
    const a = [0, ...seq(4, (t) => 12000 * 1.055 ** t)],
      b = [0, ...seq(4, (t) => 12000 * 1.025 ** t)]
    for (const v of [a, b])
      expect(
        pv(0.066, v),
        pv(
          0.04,
          v.map((c, t) => c * D(0.025, t)),
        ),
        7,
      )
    expect(pv(0.066, a), 46774.44, 2)
    expect(pv(0.066, b), 43558.74, 2)
    expect(pv(0.04, a), 49755.91, 2)
    expect(pv(0.066, a) - pv(0.066, b), 3215.7, 2)
    return [
      100 * root((r) => 1 + r - 1.05 * 1.03, 0, 0.2),
      100 * root((r) => (1 + r) * 1.02 - 1.05, 0, 0.1),
      pv(0.0815, [0, 0, 8000 * 1.03 ** 2]),
    ]
  },
  '07'() {
    const ledger = (d: V, loss = true) => {
      let B = 30000
      const inflows = d.map((x) => {
        B -= x
        return (12000 - x) * 0.75 + x
      })
      inflows[2] += 3000 + 6000 - 0.25 * (loss ? 6000 - B : Math.max(6000 - B, 0))
      return [-33000, ...inflows]
    }
    const a = ledger([6000, 6000, 6000]),
      b = ledger([12000, 6000, 3000])
    assert.equal(sum(a), 9000)
    assert.equal(sum(b), 9000)
    expect(pv(0.1, a), 1000.75, 2)
    expect(pv(0.1, b), 1237.42, 2)
    expect(pv(0.1, b) - pv(0.1, a), 236.66, 2)
    expect(pv(0.1, ledger([6000, 6000, 6000], false)), -126.22, 2)
    expect(-pv(0.1, [-5000, 0, 5000]), 867.77, 2)
    return [4000 + (24000 - 4000) * 0.5, 0.7 * (10000 - 2000) + 2000, 8000 + (12000 - 8000) * 0.75]
  },
  '08'() {
    const i = 0.08
    const evaln = (c: number, m: V, v: V, n: number, r: number) =>
      annual(r, [c, ...m.slice(0, n).map((x, j) => (j === n - 1 ? x - v[j] : x))])
    const compute = (n: number) => evaln(12000, [900, 1300, 1800, 3000], [8800, 6500, 5000, 3500], n, i)
    for (let k = 1; k <= 4; k++) {
      expect(compute(k), [5060, 4696.54, 4426.54, 4531.61][k - 1], 2)
      expect(
        pv(i, [0, ...[5060, 4304, 3820, 4900].slice(0, k)]),
        [4685.19, 8375.17, 11407.61, 15009.26][k - 1],
        2,
      )
    }
    const a = compute(3)
    expect(pv(i, [3200, 2800 - a - 2000]), -157.9, 2)
    expect(pv(i, [3200, 2800 - a, 3800 - a - 1300]), 42.26, 2)
    expect(a - 1.08 * 3200 + 2000, 2970.54, 2)
    for (let k = 1; k <= 3; k++)
      expect(evaln(9000, [2000, 2800, 4900], [7000, 5800, 4200], k, 0.1), [4900, 4804.76, 5492.15][k - 1], 2)
    return [
      fv(0.1, [6000, 1600 - 5000]),
      annual(0.1, [0, 4700, 4280]),
      pv(0.1, [0, 3850]) - pv(0.1, [0, 4400]),
    ]
  },
  '09'() {
    const c = [
        [24, 60],
        [32, 44],
      ],
      p = [0.6, 0.4]
    const optimum = (v: V) => Math.min(...c.map((x) => dot(v, x)))
    const prior = optimum(p),
      perfect = dot(p, [24, 44])
    const plus = [0.18, 0.32],
      minus = [0.42, 0.08],
      si = optimum(plus) + optimum(minus)
    expect(prior, 36.8, 2)
    expect(perfect, 32, 2)
    expect(si, 34.72, 2)
    expect((prior - si) * 1000 - 1800, 280, 2)
    expect(plus[1] / sum(plus), 0.64, 2)
    expect(minus[1] / sum(minus), 0.16, 2)
    assert(prior >= si && si >= perfect)
    expect((0.25 * 0.9) / (0.25 * 0.9 + 0.75 * 0.2), 0.6, 2)
    return [
      root((x) => 6000 + 9 * x - 12000 - 5 * x, 0, 4000),
      dot([0.7, 0.3], [4000, 10000]),
      100 / (1 + (0.8 * 0.2) / (0.2 * 0.8)),
    ]
  },
  '10'() {
    const i = 0.04
    const val = (c: number, annual: number) => pv(i, [c, ...Array(4).fill(annual)])
    const a = val(100, 15),
      b = val(160, 18),
      A = val(0, 50),
      B = val(0, 71)
    expect(a, 154.448, 3)
    expect(b, 225.338, 3)
    expect(A, 181.495, 3)
    expect(B, 257.723, 3)
    expect(A / a, 1.175, 3)
    expect(B / b, 1.144, 3)
    expect((B - A) / (b - a), 1.075, 3)
    expect(B - b - (A - a), 5.338, 3)
    expect(
      root((x) => val(-60, x - 3), 0, 40),
      19.529,
      3,
    )
    return [
      90000 - 30000 + 30000 + 4000,
      ((4 * 18) / 60) * 15000,
      root((v) => v * (148 - 100) + 150 - 210, 0, 5),
    ]
  },
  '11'() {
    const campaign = (n: number) => [
      (1200 / n) * 12.6 + 1200 * (0.12 * 0.5 + 0.03) + 24 * 30 * 0.75,
      (1200 / n) * 5 + 2 * 1200,
    ]
    assert.deepEqual(campaign(24), [1278, 2650])
    assert.deepEqual(campaign(16), [1593, 2775])
    assert.equal(
      seq(30, (x) => x).find((n) => 12.6 + n * 0.54 < n * 1.2),
      20,
    )
    expect(9 / 13 + 0.25, 0.942, 3)
    expect(108 / 180, 0.6, 4)
    return [
      root((x) => x * 0.8 * 250 - 500, 0, 8),
      36 - (36 * 40) / 60,
      seq(20, (x) => x).find((n) => 80 + 3 * n < 11 * n)!,
    ]
  },
  '12'() {
    const finish = (order: string, b: number, c: number) => {
      const release = { D: 2 + b, E: 2 + c },
        duration = { D: 3, E: 2 }
      let t = 0
      for (const task of order.split('') as Array<'D' | 'E'>) t = Math.max(release[task], t) + duration[task]
      return t + 3
    }
    const cases = [
      [4, 3, 0],
      [3, 3, 200],
      [4, 2, 500],
    ]
    const dates = cases.flatMap(([b, c]) => ['DE', 'ED'].map((order) => finish(order, b, c)))
    assert.deepEqual(dates, [14, 13, 13, 13, 14, 12])
    assert.equal(
      Math.min(...dates.map((t, j) => 800 * Math.max(0, t - 12) + cases[Math.floor(j / 2)][2])),
      500,
    )
    return [Math.max(3 + 4, 8 + 4), Math.min(10, 13) - (4 + 3), 1500 / (18 - Math.max(15, 16))]
  },
  '13'() {
    const bound = (n: number) => root((x) => x ** n - 0.05, 0, 1)
    expect(100 * bound(12), 77.91, 2)
    expect(bound(28), 0.8985, 4)
    expect(bound(29), 0.9019, 4)
    expect(100 * (28 / 30), 93.33, 2)
    expect((100 * 30) / 32, 93.75, 2)
    expect((100 * 20) / 23, 86.96, 2)
    return [40 - sum([33, 3]), 100 * bound(24), seq(100, (n) => n).find((n) => 0.9 ** n <= 0.05)!]
  },
  '14'() {
    const methods = [
      [7000, 120, 2, 0.4, 1500, 500],
      [10500, 160, 3, 0.8, 1200, 800],
    ]
    const worth = (k: number, q: number) => {
      const [C, w, e, h, F, S] = methods[k]
      return pv(0.08, [-C, ...seq(4, (t) => q * (w * 0.04 - e * 0.2 - h) - F + (t === 4 ? S : 0))])
    }
    for (const k of [0, 1]) {
      expect(worth(k, 1000), [1647.83, 2674.11][k], 2)
      expect(worth(k, 700), [-2326.72, -2294.08][k], 2)
      expect(
        root((q) => worth(k, q), 0, 1500),
        [875.62, 838.53][k],
        2,
      )
    }
    const si = (q: number) =>
      0.75 * Math.max(0, worth(0, q), worth(1, q)) +
      0.25 * Math.max(0, worth(0, q)) -
      Math.max(0, worth(0, q)) -
      500
    expect(si(1000), 269.71, 2)
    expect(si(700), -500, 2)
    expect(pv(0.1, [-12000, 5000, 5000, 5000]), 434.26, 2)
    return [
      12000 / 5 - 600,
      fv(0.1, [-4000, 1800, 1800, 2100]) * D(0.1, 3),
      100 * root((p) => p * (3000 - 900) - (1 - p) * 900, 0, 1),
    ]
  },
}
