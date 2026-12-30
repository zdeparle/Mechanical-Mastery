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
    const pads = [70, 50, 40]
    assert.deepEqual(
      [
        [1, 1, 0],
        [0, 1, 1],
        [1, 0, 1],
      ].map((r) => dot(pads, r)),
      [120, 90, 110],
    )
    const flows = [7, 7, 2]
    assert.deepEqual(
      [
        [1, 1, 0],
        [1, 0, -1],
        [0, 1, 1],
        [1, 2, 0],
      ].map((r) => dot(flows, r)),
      [14, 5, 9, 21],
    )
    return [
      (13 * -1 - 2 * 4) / (-1 - 6),
      Array.from({ length: 7 }, (_, i) => i + 1).filter((j) => ![1, 2, 4, 7].includes(j)).length,
      11 - dot([2, -1], [6, 2]),
    ]
  },
  '02'() {
    const load = (w: number) =>
      add(add(scale([2, 1, 0], 3 - w / 2), scale([0, 1, 2], 4 - w / 2)), scale([1, 1, 1], w))
    for (let i = 0; i < 4; i++) assert.deepEqual(load(i), [6, 7, 8])
    const maxAt = (w: number) => Math.max(4 - w / 2, w)
    assert(maxAt(8 / 3) < maxAt(2.66) && maxAt(8 / 3) < maxAt(2.67))
    return [(7 - 2 * 2) / 3, dot([4, 3], [1, 1]), add([2, 0, 3], scale([-1, 2, 1], 2))[1]]
  },
  '03'() {
    const S = (x: V) => [x[0] - 0.1 * x[1], x[1]],
      R = (x: V) => [-x[1], x[0]]
    const b = [0.2, -0.1],
      q = [2.2, 2.9],
      z = add(q, scale(b, -1))
    expect(R(S(z))[1], 1.7, 10)
    expect(S(R(z))[0], -3.2, 10)
    expect(-R(S(b))[1], -0.21, 10)
    return [add(scale([4, -2, 1], -2), scale([3, 5, 0], 3))[1], dot([3, 1], [1, 2]), -4 * (2 * 0 + 3) + 1]
  },
  '04'() {
    const A = [
        [1, 2, 0],
        [3, 1, 1],
        [0, -2, 4],
      ],
      x1 = [2, 1, -1],
      x2 = [-1, 2, 3]
    assert.deepEqual(
      A.map((r) => dot(r, x1)),
      [4, 6, -6],
    )
    assert.deepEqual(
      A.map((r) => dot(r, x2)),
      [3, 2, 8],
    )
    const dx = [-0.1, 0.05, 0.25]
    A.forEach((r, i) => expect(dot(r, dx), [0, 0, 0.9][i], 8))
    const U = [
      [3, 1, 1],
      [0, -2, 4],
      [0, 0, 3],
    ]
    const last = add(add(scale(U[0], 1 / 3), scale(U[1], -5 / 6)), U[2])
    last.forEach((v, i) => expect(v, A[0][i], 8))
    return [-6 / 8, (1 + (3 * 12) / 4) / 2, dot([2, -3], [0.02, -0.01])]
  },
  '05'() {
    const A = [
        [1, 0, 1, 0],
        [0, 1, 0, 1],
        [1, 1, 1, 1],
      ],
      Q = (x: V) => A.map((r) => dot(r, x))
    assert.deepEqual(Q([7, -1, -2, 4]), [5, 3, 8])
    for (const v of [
      [-1, 0, 1, 0],
      [0, -1, 0, 1],
    ])
      assert.deepEqual(Q(v), [0, 0, 0])
    return [
      Array.from({ length: 9 }, (_, i) => i).filter((i) => i > 3).length,
      2 * 1 - 3 * 0,
      [0, 1, 2, 3].filter((n) => n >= 2).length,
    ]
  },
  '06'() {
    const A = [
      [-1, 1, 0, 0],
      [0, -1, 1, 0],
      [0, 0, -1, 1],
      [-1, 0, 0, 1],
      [-1, 0, 1, 0],
    ]
    assert.deepEqual(
      A.map((r) => dot(r, [100, 102, 101, 105])),
      [2, -1, 4, 5, 1],
    )
    for (const b of [
      [2, -1, 4, 5, 1],
      [2, -1, 4.3, 5.3, 1],
    ]) {
      expect(dot([1, 1, 1, -1, 0], b), 0, 9)
      expect(dot([1, 1, 0, 0, -1], b), 0, 9)
    }
    return [add(scale([1, 2], -2), scale([4, -1], 3))[1], dot([2, -1, 3], [4, 5, -2]), 8 - (5 - 2)]
  },
  '07'() {
    expect(dot([0, 2, 1], cross([1, -1, 2], [2, 0, 3])), 4, 9)
    const S = (u: number, v: number) => [0.2 * u + 0.03 * v, 0.02 * u - 0.15 * v, 0]
    expect(norm(cross(S(100, 0), S(0, 40))), 122.4, 7)
    return [dot([-6, 0, 0], cross([0, 3, 0], [0, 0, 3])), cross([1, 4, 0], [3, 2, 0])[2], -6 / 3]
  },
  '08'() {
    const proj = (v: V, b: V) => scale(v, dot(v, b) / dot(v, v))
    expect(norm(add([5, -1, 2], scale(proj([2, 1, 2], [5, -1, 2]), -1))), sqrt(101) / 3, 8)
    const guide = scale([2, 1, 2], 1 / 3)
    const d = (s: number) => norm(add([7, 2, 6], scale(guide, -s)))
    expect(d(28 / 3), 1.374, 3)
    expect(d(7), 2.708, 3)
    return [(proj([3, 4], [4, -5])[0] * 5) / 3, norm(proj([1, 2, 2], [-1, 2, 3])), sqrt((13 + 5) * (13 - 5))]
  },
  '09'() {
    const x = [0, 1, 2, 3],
      b = [1, 3, 4, 8],
      r = b.map((u, i) => u - 0.7 - 2.2 * i)
    expect(dot(x, r), 0, 8)
    expect(dot(r, [1, 1, 1, 1]), 0, 8)
    const u = [1, 1, 0],
      v = [1, 0, 1],
      w = add([2, 1, 4], scale(v, -3))
    assert(dot(u, w) === 0 && dot(v, w) === 0)
    const a = [-2, -1, 0, 1, 2],
      b2 = [5, 7, 8, 11, 14],
      r2 = b2.map((b, i) => b - 9 - 2.2 * a[i])
    expect(norm(r2) ** 2, 1.6, 8)
    expect(dot(r2, a), 0, 8)
    return [
      dot([3, 5], [1, 2]) / norm([1, 2]) ** 2,
      norm(cross([2, 0, 0], [7, 3, 4])) / 2,
      (3 * 4 - 8 * 3) / (2 * 4),
    ]
  },
  '10'() {
    const mv = (a: V, b: V, v: V) => [dot(a, v), dot(b, v)]
    const x = (v: V) => mv([0.7, 0.1], [0.3, 0.9], v)
    let y = [80, 20]
    for (let i = 0; i < 80; i++) y = x(y)
    expect(y[0], 25, 7)
    expect(norm(add(x([80, 20]), [-58, -42])), 0, 10)
    expect(norm(mv([0.7, 0.2], [0.2, 0.7], [1, -1])), sqrt(0.5), 9)
    return [mv([1, 3], [3, 1], [1, -1])[0], 12 / 4, norm(mv([0.3, -0.4], [0.4, 0.3], [1, 0]))]
  },
  '11'() {
    function history(a: V, b: V, x: V, n: number) {
      const list = [x]
      for (let i = 0; i < n; i++) {
        x = [dot(a, x), dot(b, x)]
        list.push(x)
      }
      return list
    }
    expect(history([0.25, 0.5], [0.5, 0.25], [6, 2], 3)[3][0], 1.65625, 8)
    const test = history([0.9, 3], [0, 0.6], [0, 1], 50).map((v) => v[0])
    expect(Math.max(...test), 5.265, 8)
    assert(test.indexOf(Math.max(...test)) === 4)
    return [
      history([0.25, 0.75], [0.75, 0.25], [6, 0], 3)[3][0],
      history([1, 2], [0, 1], [1, 0.125], 10)[10][0],
      history([0.5, 1], [0, 0.5], [0, 1], 4)[4][0],
    ]
  },
  '12'() {
    const q = [17 / 7, 11 / 7],
      f = [dot(q, [10, -4]), dot(q, [-4, 10])]
    expect(f[0], 18, 7)
    expect(f[1], 6, 7)
    expect(dot(f, q) / 2, 26.57, 2)
    expect(norm(q), 2.893, 3)
    expect(dot([sqrt(2), sqrt(2)], [5 * sqrt(2) - 3 * sqrt(2), 2 * sqrt(2)]) / 2, 4, 8)
    return [(5 - 7 - 8) / 2, integrate((x) => 40 * x, 0, 0.3), -diff((x) => 2 * x * x - 12 * x, 0) / 4]
  },
  '13'() {
    const X = [
      [2, 0],
      [-2, 0],
      [0, 1],
      [0, -1],
    ]
    expect(
      X.map((r) => r[0] ** 2).reduce((a, b) => a + b) / X.map((r) => dot(r, r)).reduce((a, b) => a + b),
      0.8,
      9,
    )
    expect(norm(add([2, 4], scale([-2, 1], 3))) ** 2, 20 + 45, 7)
    expect((0.1 - 0.15) / 0.05, -1, 8)
    expect((0.1 + 0.15) / 0.05, 5, 8)
    const v = scale([1, -1], 1 / sqrt(2)),
      g = [dot([10, 6], v), dot([6, 10], v)]
    // Rotate both orthonormal input directions before measuring the reconstructed error.
    const recovered = add(scale([0.6, 0.8], 0.12 / 0.40), scale([-0.8, 0.6], -0.030 / 0.075))
    expect(dot(recovered, [0.6, 0.8]) * 0.40, 0.12, 9)
    expect(dot(recovered, [-0.8, 0.6]) * 0.075, -0.03, 9)
    return [sqrt(dot(v, g)), norm(recovered), sqrt(dot([12, 7, 4, 3], [12, 7, 4, 3]) - norm([12, 7]) ** 2)]
  },
  '14'() {
    const C = [
        [1, 0],
        [0.6, 0.8],
      ],
      q = [1, -1],
      extension = C.map((c) => dot(q, c))
    expect(12.5 * dot(extension, extension), 13, 8)
    const shapes = [
      [1, 1],
      [1, -1],
    ]
    for (let i = 0; i < 2; i++) {
      let z = shapes[i],
        K = [
          [50, 0],
          [0, 50],
        ],
        kz = add(
          K.map((r) => dot(r, z)),
          scale([1, -1], 75 * dot([1, -1], z)),
        )
      expect(norm(add(kz, scale(z, -2 * [5, 10][i] ** 2))), 0, 9)
    }
    for (const q of [[-1, 1], [4, 6], [-12, -10]]) {
      assert.deepEqual(scale([-1, 1], 6 * dot(q, [-1, 1])), [-12, 12])
    }
    const t = pi / 5
    assert.deepEqual(add(scale(shapes[0], 4 * cos(5 * t)), scale(shapes[1], 2 * cos(10 * t))), [-2, -6])
    expect(sqrt(120 * (0.5 + 1 / 3)) / (2 * pi), 1.592, 3)
    return [diff((t) => norm(add([3, 4], scale([-1, 0.25], t))), 0, 1e-5), sqrt(25), -(2 / 4)]
  },
}
