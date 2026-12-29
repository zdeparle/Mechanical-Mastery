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
    expect((Math.acos(12 / 13) * 180) / pi, 22.62, 2)
    expect(norm([150, 200, 600]), 650, 9)
    expect(dot([80, -30, 40], [0.003, 0.004, -0.002]), 0.04, 9)
    expect(norm([80, -30, 40]) * norm([0.003, 0.004, -0.002]), 0.508, 3)
    const d = [0.3, -0.15, 0.3],
      F = [120, -60, 150],
      u = scale(d, 1 / norm(d))
    expect(dot(F, d), 90, 8)
    expect(norm(cross(F, u)), 22.36, 2)
    return [
      dot([12, -6, 4], scale([-2, 1, 2], 1 / 3)),
      -sin(Math.acos(hypot(0.36, 0.48))),
      130 * sin(Math.acos(-120 / 130)),
    ]
  },
  '02'() {
    const torque = cross([0.3, -0.1, 0.2], [20, 80, -10])
    expect(dot(torque, [0, 0.6, 0.8]), 25, 8)
    expect(norm(torque), 30.82, 2)
    const AB = [30, 60, 0],
      AC = [0, 40, 20],
      A = [0, 0, 20]
    const Q = add(A, add(scale(AB, 5 / 18), scale(AC, 7 / 12)))
    const offset = add(Q, [-25, -40, -65])
    expect(norm(cross(AB, AC)) / 2, 900, 9)
    expect(norm(offset), 37.268, 3)
    return [(3 * 4) / 2, dot(cross([0.12, 0.04, 0.03], [0, 50, -20]), [1, 0, 0]), norm([6, 0, -3])]
  },
  '03'() {
    expect(hypot(2, 7, 12), 14.04, 2)
    const v = [1, 2, 3],
      a = [0, 2, 6],
      t = scale(v, 1 / norm(v))
    const normal = add(a, scale(t, -dot(t, a)))
    expect(norm(normal), 2.33, 3)
    expect(norm(normal) / dot(v, v), 0.1664, 4)
    const d = hypot(0.03, 0.04 / (2 * pi)),
      w = sqrt(5 / 0.03)
    expect(hypot(5, (d * w) / 0.2), 5.378, 3)
    expect((w * 30) / pi, 123.28, 2)
    assert(hypot(0.03 * 12 * 12, (d * 12) / 0.2) < 4.7)
    return [
      2.5 * (4 / 2.5) ** 2,
      dot([0.6, 0.8, 0], [-6, 2, 3]),
      integrate((u) => hypot(-2 * sin(u), 2 * cos(u), 1), 0, pi),
    ]
  },
  '04'() {
    const h = (x: number, y: number) => 40 + 6 * (x / 50) ** 2 - (4 * x * y) / 1500 + 9 * (y / 30) ** 2
    expect(h(30, -15), 45.61, 2)
    expect(h(31, -17) - h(30, -15), 0.991733, 6)
    expect(h(31, -17) - h(31, -15) - h(30, -17) + h(30, -15), 0.005333, 6)
    expect(
      diff((x) => h(x, -15), 30),
      0.184,
      6,
    )
    expect(
      diff((y) => h(30, y), -15),
      -0.38,
      6,
    )
    return [
      diff((y) => 8 * y - 6 * y * y, -1),
      3 / (1 + 3 ** 2),
      diff((x) => 3 * x * x - 0.6 * x * 5 + 50, 1) - diff((x) => 3 * x * x, 1),
    ]
  },
  '05'() {
    const T = (t: number) => {
      const x = 1 + 0.12 * t,
        y = 2 + 0.16 * t
      return 25 + 6 * x - 4 * y + x * y + (y * y) / 2 + 2 * t
    }
    expect(T(0.5), 28.408, 3)
    expect(diff(T, 0), 2.8, 6)
    expect(2 - 0.2 * hypot(8, 1), 0.388, 3)
    expect(sqrt((6 - 1.03 ** 2 - 2 * 0.985 ** 2) / 3), 0.999775, 6)
    const root = (x: number) => (sqrt(1 + 4 * (7 - x * x)) - 1) / 2
    return [
      diff((t) => (3 * t * 2) / 3 - (4 * t) / 3, 0),
      diff(root, 1, 1e-5),
      diff((t) => 12 * t - 30 * 0.4 * t - 10 * 0.3 * t, 0),
    ]
  },
  '06'() {
    expect((-3) ** 3 - 3 * -3 + 2 ** 2 - 4 * 2, -22, 10)
    const b = Math.cbrt(16),
      A = (x: number) => x * x + 32 / x
    expect(A(b), 19.0488, 4)
    expect(A(sqrt(8)), 19.3137, 4)
    expect(100 * (A(sqrt(8)) / A(b) - 1), 1.39, 2)
    const qs = Array.from({ length: 601 }, (_, i) => i / 100)
    return [
      Math.max(...qs.map((x) => x * (6 - x))),
      Math.min(...qs.map((x) => x * x + (2 * x - 10) ** 2)),
      -5 * norm([3, 4]),
    ]
  },
  '07'() {
    expect(
      integrate((y) => y * exp(-y * y), 0, 1),
      0.3161,
      4,
    )
    const a = 0.02,
      R = 0.06
    const Q = integrate(
      (t) => integrate((r) => 8000 * (1 - (r * r) / (2 * R * R)) * (1 + 0.25 * cos(t)) * r, a, R, 64),
      -pi / 3,
      pi / 3,
      256,
    )
    const A = (pi * (R * R - a * a)) / 3
    expect(Q, 23.3645, 4)
    expect(Q / A, 6972.3, 1)
    expect(Q * 0.18, 4.2056, 4)
    expect(A * 1e4 * (1 - 0.04 ** 2 / (2 * R ** 2)) * 0.18, 4.69, 2)
    return [6 * 3.5, integrate((r) => 2 * r ** 3, 0, 3) / 9, integrate((r) => 3 * pi * r * r, 1, 3)]
  },
  '08'() {
    expect(
      integrate((x) => (6 - 3 * x) ** 2 / 4, 0, 2),
      6,
      8,
    )
    expect(integrate((z) => pi * z * z, 0, 4) / (8 * pi), 8 / 3, 8)
    expect(
      integrate((r) => 2 * pi * (sqrt(9 - r * r) - r) * r, 0, 3 / sqrt(2)),
      18 * pi * (1 - 1 / sqrt(2)),
      7,
    )
    const cone = (k: number) =>
      integrate(
        (a) => integrate((r) => ((11 * pi) / 6) * (r * cos(a)) ** k * r * r * sin(a), 0.2, 0.4, 64),
        0,
        pi / 4,
        128,
      )
    expect(cone(0) * 1000, 31.49, 3)
    expect(cone(0) * 725, 22.83, 2)
    expect(cone(1) / cone(0), 0.27436, 5)
    return [
      integrate((r) => 20 * pi * r, 2, 3),
      integrate((x) => x ** 4, 0, 2) / integrate((x) => x ** 2, 0, 2),
      (6 * (4 + 6)) / 2,
    ]
  },
  '09'() {
    const M = (u: number, v: number) => [u * 30 + v * 10, v * 20, 0]
    const k = norm(cross(M(1, 0), M(0, 1)))
    const F = (r: number) => integrate((x) => k * 2 * pi * x * 1.2 * (1 - x * x), 0, r)
    expect(F(1), 1130.97, 2)
    expect(F(0.5) / F(1), 7 / 16, 9)
    expect(
      integrate((u) => integrate((v) => u * v * 0.5, 1, 3, 32), 0, 4, 32),
      16,
      8,
    )
    expect(dot([2, 0, 0], cross([1, 3, 0], [0, 4, 5])), 30, 9)
    return [norm(cross([2, 4, 0], [3, -1, 0])), norm([2, 4]) ** 2, 0.5 * 0.04 * 6]
  },
  '10'() {
    const H = 0.24,
      A = pi * (0.08 ** 2 - 0.05 ** 2)
    const m = (f: (z: number) => number) => integrate((z) => A * 2500 * (1 + z / H) * f(z), 0, H)
    const mass = m(() => 1),
      zc = m((z) => z) / mass
    const iz = integrate((r) => 2 * pi * r ** 3 * 3750 * H, 0.05, 0.08)
    expect(mass, 11.027, 4)
    expect(zc, 0.13333, 5)
    expect(iz, 0.04907, 6)
    expect(0.5 * iz + m((z) => (z - zc) ** 2), 0.075504, 6)
    expect(0.5 * iz + m((z) => z * z), 0.27154, 6)
    expect((4 * 0.1 ** 2) / 2 - 0.25 * (0.025 ** 2 / 2 + 0.05 ** 2), 0.019297, 6)
    return [
      2 * norm(cross([3, 4, 12], [0, 0, 1])) ** 2,
      0.18 - 6 * 0.1 ** 2,
      integrate((x) => x * x * 0.75, -2, 2),
    ]
  },
  '11'() {
    const W = (x: (t: number) => number, y: (t: number) => number, a: number) =>
      integrate((t) => (2 * x(t) + a * y(t)) * diff(x, t) + (3 * x(t) + 2 * y(t)) * diff(y, t), 0, 1)
    const H = (a: number) =>
      W(
        (t) => 2 * t,
        (t) => 0,
        a,
      ) +
      W(
        (t) => 2,
        (t) => t,
        a,
      )
    const V = (a: number) =>
      W(
        (t) => 0,
        (t) => t,
        a,
      ) +
      W(
        (t) => 2 * t,
        (t) => 1,
        a,
      )
    expect(H(1), 11, 7)
    expect(V(1), 7, 7)
    expect(
      W(
        (t) => 2 * t,
        (t) => t,
        1,
      ),
      9,
      7,
    )
    expect(H(3), V(3), 7)
    return [
      integrate((t) => hypot(3, 4) * (1 + 2 * t), 0, 1),
      integrate((t) => dot([2 * t * t, t], [1, 2 * t]), 0, 1),
      integrate((t) => dot([-10 * (2 - t), -4 * (1 + t)], [-1, 1]), 0, 1),
    ]
  },
  '12'() {
    const loop = (a: number, b: number) =>
      integrate(
        (t) => {
          const x = a * cos(t),
            y = b * sin(t),
            k = 1.2 / (x * x + y * y)
          return dot([0.3 * x - 4 * y - k * y, 2 * x + 0.2 * y + k * x], [-a * sin(t), b * cos(t)])
        },
        0,
        2 * pi,
      )
    expect(loop(3, 2), 38.4 * pi, 8)
    expect(loop(0.5, 0.5), 3.9 * pi, 8)
    expect(loop(3, 2) - loop(0.5, 0.5), 34.5 * pi, 8)
    return [
      -5 * 3 * 2 - 2 * 2 * 3,
      integrate((t) => 12 * cos(t) ** 2 - 4 * sin(t) ** 2, 0, 2 * pi),
      diff((z) => 2 * z, 1),
    ]
  },
  '13'() {
    const area = integrate((r) => 2 * pi * r * hypot(1, 2 * r), 0, 2)
    expect(area, 36.177, 3)
    expect(0.2 * area, 7.235, 3)
    expect(
      integrate((r) => 2 * pi * r * dot([0.2 * r, 0, 1 + 0.1 * (4 - r * r)], [2 * r, 0, 1]), 0, 2),
      8 * pi,
      9,
    )
    return [
      2 * norm(cross([1, 0, 3], [0, 1, 4])),
      integrate((r) => -3 * 2 * pi * r, 0, 2),
      0.5 * norm(cross([2, 0, 1], [0, 1, 2])),
    ]
  },
  '14'() {
    expect(
      integrate((t) => 2 * pi * 9 * (0.6 + cos(t)) * sin(t), 0, pi / 2),
      19.8 * pi,
      8,
    )
    expect(
      integrate(
        (t) => dot([0.6 * cos(t) - 6 * sin(t), 0.6 * sin(t) + 6 * cos(t)], [-3 * sin(t), 3 * cos(t)]),
        0,
        2 * pi,
      ),
      36 * pi,
      8,
    )
    return [
      integrate((x) => -0.25, 0, 12) - 5,
      -dot([1, 2, 3], [0, 0, 6]),
      integrate((t) => dot([-6 * sin(t), 12 * cos(t)], [-3 * sin(t), 3 * cos(t)]), 0, 2 * pi),
    ]
  },
}
