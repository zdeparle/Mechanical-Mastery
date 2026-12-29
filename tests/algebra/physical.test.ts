import {references as thermal} from './models/thermal'
import {references as materials} from './models/materials'
import {references as mechanics} from './models/mechanics'
import {references as math} from './models/math'
import {references as systems} from './models/systems'
import {references as design} from './models/design'
import {references as instruments} from './models/instruments'
import {references as projects} from './models/projects'
import assert from 'node:assert/strict'
import test from 'node:test'
import { deriveAt, derivations } from '../../src/degree/derivations'
import { readFormula } from '../../src/degree/algebra/reader'
import { substitute } from '../../src/degree/algebra/polynomial'

/**
 * Independent physical calculations for the derivation bank. These tests
 * exercise the models numerically. The interactive grader uses identities
 * and dimensions and never infers correctness from trial values.
 */
const { PI, cos, sin, sqrt, exp, abs, hypot } = Math
type Transform = (t: number) => number
function integral(f: Transform, lo = 0, hi = 1, panels = 2048) {
  assert(panels > 0 && panels % 2 === 0)
  const dx = (hi - lo) / panels
  let sum = f(lo) + f(hi)
  for (let i = 1; i < panels; i++) sum += (i % 2 === 1 ? 4 : 2) * f(lo + i * dx)
  return (sum * dx) / 3
}
const integrate = integral
// The introductory beam and area benchmarks integrate low-order polynomials.
const coarseIntegral = (f: Transform, a = 0, b = 1, n = 96) => integral(f, a, b, n)
function root(f: Transform, lo: number, hi: number) {
  if (f(lo) === 0) return lo
  if (f(hi) === 0) return hi
  const sign = Math.sign(f(lo))
  assert.equal(sign * Math.sign(f(hi)), -1, 'root bracket')
  for (let i = 0; i < 96; i++) {
    const mid = (hi + lo) / 2
    if (f(mid) === 0) return mid
    if (Math.sign(f(mid)) === sign) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}
const zeroOf = root
function solve(rows: number[][]) {
  // Augmented matrix for the balance equations. Pivot each column.
  const a = rows.map((r) => r.slice())
  assert(a.every((r) => r.length === a.length + 1))
  for (let j = 0; j < a.length; j++) {
    let k = j
    for (let i = j + 1; i < a.length; i++) if (abs(a[i][j]) > abs(a[k][j])) k = i
    ;[a[j], a[k]] = [a[k], a[j]]
    const pivot = a[j][j]
    assert(abs(pivot) > 1e-20)
    a[j] = a[j].map((v) => v / pivot)
    for (let i = 0; i < a.length; i++) if (i !== j) a[i] = a[i].map((v, l) => v - a[i][j] * a[j][l])
  }
  return a.map((r) => r[a.length])
}
type Reference = {
  method: string
  samples: number[][]
  tolerance?: number
  evaluate?: (...args: number[]) => number
  fromNames?: (row: Record<string, number>) => number
}
const references: Record<string, Reference> = {
  ...thermal,
  ...materials,
  ...mechanics,
  ...math,
  ...systems,
  ...design,
  ...instruments,
  ...projects,
  'calc2/01': {
    method: 'Integrate the original velocity through a full measured period.',
    samples: [
      [0.1, 0.2, 3, 0.6577837688198456],
      [12, 2, 2.5, 0.0065614199363060715],
      [4, 0.5, 12, 0.7696654124932398]
    ],
    evaluate: (v, a, w) => integral((t) => v * exp(-a * t) * cos(w * t), 0, (2 * PI) / w)
  },
  'calc2/02': {
    method: 'Take a direct phase average of the simultaneous area and pressure.',
    samples: [
      [5000, 600, 0.01, 0.04],
      [100, 35, 0.5, 0.1],
      [90, 0.01, 0.12, 0.8]
    ],
    evaluate: (p, q, a, b) =>
      integral((t) => (p + q * cos(2 * t)) * (a + b * sin(t) ** 2), 0, 2 * PI) / (2 * PI)
  },
  'calc2/03': {
    method: 'Integrate the distributed load in the original coordinate.',
    samples: [
      [23, 2, 0.6],
      [3, 0.2, 0.005],
      [765, 0.9, 0.98]
    ],
    evaluate: (q, h, b) =>
      integral((x) => (q * (1 + (b * x) / h)) / (1 + (x / h) ** 2) ** 1.5, (-3 * h) / 4, (4 * h) / 3)
  },
  'calc2/04': {
    method:
      'Recover three coefficients of the derivative by interpolation at ordinary positive-domain points.',
    samples: [
      [5, 2, 0.25, 0.9],
      [70, 0.25, 1, 2],
      [1.6, 30, 2, 3.5]
    ],
    evaluate: (p, T, a, b) =>
      solve(
        [0, 1, 3].map((x) => [
          1 / (x + a),
          -1 / (x + a) ** 2,
          1 / (x + b),
          (T * p * x) / (x + a) ** 2 / (x + b)
        ])
      )[0]
  },
  'calc2/05': {
    method:
      'A convex quadratic velocity, all samples high, and a negative limiting tail make the three errors reinforce.',
    samples: [
      [5, 7, 1, 0.3, 2],
      [1, 16, 0.08, 0, 2.5],
      [20, 1, 0.03, 0.35, 0.9]
    ],
    evaluate: (T, n, k, d, v) => {
      const f = (t: number) => -v + (k * (T - t) ** 2) / 2
      let approx = 0
      for (let i = 0; i < n; i++) approx += (T / n) * ((f((T * i) / n) + f((T * (i + 1)) / n)) / 2 + d)
      // Substitute u = T/t only to integrate the tail reference.
      return approx - integral(f, 0, T) - integral((u) => -v * T * u ** 2)
    }
  },
  'calc2/06': {
    method: 'Integrate over the axial coordinate, using r ds/dx = hypot(r,a).',
    samples: [
      [1, 3.141592653589793, 1.2, 2.7, 0.6],
      [0.8, 6.283185307179586, 1.01, 1.1, 8],
      [2, 0.1, 1.3, 2.3, 1.2]
    ],
    evaluate: (a, f, u, v, s) =>
      integral((x) => s * f * hypot(sqrt(2 * a * x), a), (a * (u ** 2 - 1)) / 2, (a * (v ** 2 - 1)) / 2)
  },
  'calc2/07': {
    method:
      'Recover balancing gas pressure from integrated load, then take moments about the opposite edge.',
    samples: [
      [0.4, 0.8, 980, 9.8],
      [1, 3, 100, 5],
      [0.03, 0.06, 800, 9.81]
    ],
    evaluate: (b, h, r, g) => {
      const width = (z: number) => b * (1 - z / h)
      const compensation = integral((z) => r * g * z * width(z), 0, h) / integral(width, 0, h)
      return integral((z) => (z - h) * (r * g * z - compensation) * width(z), 0, h)
    }
  },
  'calc2/08': {
    method: 'Invert a local quadratic trajectory, then take the centered second difference in x.',
    samples: [
      [3, 2, 1, 4],
      [2, 2, 2, 2],
      [1.5, 3, 0.8, 0.4]
    ],
    tolerance: 2e-8,
    evaluate: (v, u, a, b) => {
      const y = (x: number) => {
        const t = (2 * x) / (v + sqrt(v * v - 2 * a * x))
        return -u * t + (b * t * t) / 2
      }
      const h = 1e-5
      return (y(h) + y(-h) - 2 * y(0)) / (h * h)
    }
  },
  'calc2/09': {
    method:
      'Find the major semiaxis and focus offset, then express the nearest directrix in focus coordinates.',
    samples: [
      [0.01, 0.03],
      [4, 5],
      [1, 8]
    ],
    evaluate: (a, b) => {
      const radius = (a + b) / 2,
        offset = radius - a
      return radius ** 2 / offset - offset
    }
  },
  'calc2/10': {
    method: 'Perform complete cycles from a large nonzero starting volume.',
    samples: [
      [0.25, 0.4, 5, 1],
      [0.95, 0.94, 2, 3],
      [0.3, 0.1, 2, 6]
    ],
    evaluate: (r, s, a, b) => {
      let V = 42
      for (let n = 0; n < 2000; n++) V = s * (r * V + a) + b
      return V
    }
  },
  'calc2/11': {
    method: 'Sum a long finite dominating series, remove the known first contribution and halve the gap.',
    samples: [
      [8, 0.8],
      [3, 0.01],
      [0.4, 0.95]
    ],
    evaluate: (u, r) => {
      let next = u,
        upper = u
      for (let i = 1; i < 2048; i++) {
        next *= r
        upper += next
      }
      return (upper - u) / 2
    }
  },
  'calc2/12': {
    method: 'Enumerate the bracket corners independently.',
    samples: [
      [15, 0.1, 0.7, 0.05],
      [-3, 0.2, 0.8, 0.3],
      [0, 0, 1, 0]
    ],
    evaluate: (p, a, b, d) => {
      const corners = [p - a, p + a].flatMap((x) => [b - d, b + d].flatMap((y) => [x - y, x]))
      return (Math.min(...corners) + Math.max(...corners)) / 2
    }
  },
  'calc2/13': {
    method: 'Match coefficients after multiplying the cubic by the original quadratic denominator.',
    samples: [
      [10, 1.8, 0.9],
      [6, 0.1, 0.03],
      [1, 2, 1.99]
    ],
    evaluate: (F, a, b) => {
      let prev = 0,
        now = F
      for (let j = 0; j < 3; j++) [prev, now] = [now, (a - b) * now + a * b * prev]
      return now
    }
  },
  'calc2/14': {
    method:
      'Use a quartic that attains the fourth derivative bound. Integrate the weighted residual directly.',
    samples: [
      [1, 360],
      [2, 4],
      [0.01, 50000000]
    ],
    evaluate: (h, M) => {
      const f = (t: number) => 1 + 2 * t + 5 * t * t + 7 * t ** 3 + (M * t ** 4) / 24
      const P = (t: number) => 1 + 2 * t + 5 * t * t + 7 * t ** 3
      return integral((t) => ((f(t) - P(t)) * (h - abs(t))) / h ** 2, -h, h)
    }
  },
  'physics1/01': {
    method: 'Solve the two integrated equations together for initial acceleration and jerk.',
    samples: [
      [3, 8, -2, 5],
      [2, -6, 1, -4],
      [2, 4, 2, 2]
    ],
    evaluate: (T, d, u, v) =>
      solve([
        [T, (T * T) / 2, v - u],
        [(T * T) / 2, T ** 3 / 6, d - u * T]
      ])[0]
  },
  'physics1/02': {
    method: 'Determine the launch vector from the common position and differentiate the resulting flight.',
    samples: [
      [5, 2, 6, 8, 10],
      [8, 4, 4, 5, 10],
      [9, 3, 6, 20, 9.8]
    ],
    evaluate: (u, v, d, h, g) => {
      const t = d / (u - v),
        initial = (h + 0.5 * g * t * t) / t
      return initial - g * t
    }
  },
  'physics1/03': {
    method: 'Subtract the inertial and weight contributions of the cable above the cut from the top pull.',
    samples: [
      [5, 4, 1, 2, 3, 1, 9.8],
      [2, 1, 0.3, 0, 0.5, 4, 9.81],
      [3, 0.75, 0.2, 0.8, 2, 2, 8]
    ],
    evaluate: (L, m, q, k, s, a, g) => {
      const pull = (x: number) => q * (1 + (k * x) / L) * (g + a)
      return m * (g + a) + integral(pull, 0, L) - integral(pull, s, L)
    }
  },
  'physics1/04': {
    method: 'Construct the vertical, tangential and normal forces for a marker of nonunit mass.',
    samples: [
      [2, 5, 0, 9.81],
      [1.5, 10, -2, 10],
      [1, 4, 5, 9.8]
    ],
    evaluate: (R, v, a, g) => {
      const m = 2.3,
        normal = (m * v * v) / R
      return (hypot(m * g, m * a) / normal) ** 2
    }
  },
  'physics1/05': {
    method: 'Integrate both instantaneous power components in actual time.',
    samples: [
      [2, 1, 3, 4, 9],
      [2, 0.5, 1, 3, 8],
      [5, 1, 1.2, 2, 1]
    ],
    evaluate: (L, h, T, p, q) =>
      integral((t) => ((p * t) / T) * ((2 * t * L) / T ** 2) - (q * h) / T, 0, T) / T
  },
  'physics1/06': {
    method: 'Evaluate positive net work at each displacement before converting the total to speed squared.',
    samples: [
      [1, 23, 7, 0.2],
      [0.4, 7, 90, 2],
      [3, 1, 7, 0.3]
    ],
    evaluate: (m, k, c, d) => {
      const resistance = (x: number) => k * x + c * x * x
      return (2 * integral((x) => resistance(d) - resistance(x), 0, d)) / m
    }
  },
  'physics1/07': {
    method:
      'Solve normal momentum and restitution balances for outgoing normal speeds. Infer impulse from the second puck.',
    samples: [
      [3, 4, 5, 0.8, 0.75],
      [0.2, 1, 2, 0.1, 0],
      [1, 1, 3, 2, 1]
    ],
    evaluate: (m, n, v, u, e) => {
      const a = 0.6 * v,
        b = 0.8 * u
      const [, f] = solve([
        [m, n, m * a + n * b],
        [-1, 1, e * (a - b)]
      ])
      return 0.6 * n * (f - b)
    }
  },
  'physics1/08': {
    method:
      'Integrate squared distance over radial bands of both complete and displaced disks, including angular offset terms.',
    samples: [
      [3, 0.2, 0.05, 0.09],
      [5, 0.6, 0.025, 0.4],
      [1.5, 1, 0.4, 0.5]
    ],
    evaluate: (M, R, r, d) => {
      const disk = (radius: number, offset: number) =>
        integral(
          (s) => s * integral((t) => (offset + s * cos(t)) ** 2 + (s * sin(t)) ** 2, 0, 2 * PI, 16),
          0,
          radius,
          48
        )
      return (M / (PI * R * R)) * (disk(R, 0) - disk(r, d))
    }
  },
  'physics1/09': {
    method:
      'Compute time and distance of sliding at a trial kinetic friction magnitude. Multiply distance by friction.',
    samples: [
      [2, 0.4, 0.5, 2, 1, 10],
      [3, 0.35, 0.8, 1, 0.5, -3],
      [4, 0.15, 1, 0, 3, -20],
      [7, 0.2, 0.25, -1, -3, 4]
    ],
    evaluate: (m, R, b, u, v, w) => {
      const force = 3.7,
        slip = v + R * w - u
      const friction = -force * Math.sign(slip),
        a = friction / m,
        alpha = (friction * R) / (b * m * R ** 2)
      if (abs(slip) < 1e-12) return 0
      const T = -slip / (a + R * alpha)
      assert.ok(T > 0)
      return force * integral((t) => abs(v + a * t + R * (w + t * alpha) - u), 0, T)
    }
  },
  'physics1/10': {
    method: 'Integrate the tie strain field and add the fixture motion under a finite trial force.',
    samples: [
      [1, 0.0001, 2000000, 70000000000],
      [1.5, 0.0005, 300000, 200000000000],
      [0.25, 0.0007, 40000000, 7000000000]
    ],
    evaluate: (L, a, k, E) => {
      const P = 100
      return P / (integral((x) => P / (E * a * (1 + x / L) ** 2), 0, L) + P / k)
    }
  },
  'physics1/11': {
    method: 'Use ellipse area divided by orbital period for a separate check.',
    samples: [
      [2000000000000, 1000000, 3000000],
      [4000, 3, 4],
      [50, 1, 6]
    ],
    evaluate: (u, p, q) => {
      const a = (p + q) / 2,
        b = sqrt(a * a - (a - p) ** 2)
      const period = 2 * PI * sqrt(a ** 3 / u)
      return ((PI * a * b) / period) ** 2
    }
  },
  'physics1/12': {
    method:
      'Solve the absolute equation in sine and cosine components. Subtract the base displacement before taking the norm.',
    samples: [
      [1, 100, 2, 0.05, 10],
      [1.5, 200, 3, 0.01, 2],
      [3, 25, 4, 0.1, 40]
    ],
    evaluate: (m, k, c, A, w) => {
      const [C, S] = solve([
        [k - m * w * w, c * w, A * k],
        [-c * w, k - m * w * w, -A * c * w]
      ])
      return (C - A) ** 2 + S * S
    }
  },
  'physics1/13': {
    method:
      'Calculate material velocity from a centered difference of the recorded pulse, then integrate the power.',
    samples: [
      [0.001, 0.1, 1.2],
      [0.0005, 0.05, 0.5],
      [0.003, 0.02, 1.5]
    ],
    evaluate: (A, T, Z) => {
      const y = (t: number) => (t < 0 || t > T ? 0 : 16 * A * (t / T) ** 2 * (1 - t / T) ** 2)
      const h = 1e-6 * T
      return integral((t) => Z * ((y(t + h) - y(t - h)) / (2 * h)) ** 2, 0, T)
    }
  },
  'physics1/14': {
    method:
      'Track two successive crests to the moving wall and back, using their measured separation in time.',
    samples: [
      [440, 2, 340],
      [128, 0.5, 320],
      [800, 5, 343]
    ],
    evaluate: (f, u, c) => {
      const D = 5
      const reception = (emit: number) => {
        const hit = (D + c * emit) / (u + c)
        return hit + (D - u * hit) / c
      }
      return abs(1 / (reception(1 / f) - reception(0)) - f)
    }
  },
  'computing/03': {
    method:
      'At each candidate gain, set the display to the least value protecting the low load. Reconstruct the opposite extreme and find where that reaches the high limit.',
    samples: [
      [12, 20, 0.8],
      [72, 95, 2.5],
      [1, 2, 0.499]
    ],
    evaluate: (L, h, b) => root((g) => (L * (1 + g) + b) / (1 - g) + b / (1 - g) - h, 0, 0.99999999999)
  },
  'computing/06': {
    method:
      'Interpolate the drive forward from the first row and the drag backward from the second. Find their intersection by bisection.',
    samples: [
      [0.5, 3, 19, 7, 4, 12],
      [2, 9, 18, 14, 11, 25],
      [1, 8, 20, 7, 11, 16]
    ],
    evaluate: (u, v, a, b, c, d) =>
      root((s) => a + ((b - a) * (s - u)) / (v - u) - (d + ((c - d) * (v - s)) / (v - u)), u, v)
  },
  'computing/11': {
    method:
      'Enumerate the eight corners of the position error box and apply the logger routine. An affine error achieves its extreme at a corner.',
    samples: [
      [0.02, 0.07, 0.000002],
      [0.8, 0.25, 0.0001],
      [0.01, 0.01, 3e-7]
    ],
    evaluate: (a, b, e) =>
      Math.max(
        ...Array.from({ length: 8 }, (_, i) => {
          const q = [1, 2, 4].map((k) => (i & k ? e : -e))
          return Math.abs(((q[2] - q[1]) / b - (q[1] - q[0]) / a) / (b / 2 + a / 2))
        })
      )
  },
  'computing/13': {
    method:
      'Fit a deliberately nonlinear baseline and its edited copy by solving the two normal equations. Difference their predictions directly.',
    samples: [
      [0.003, 1.8, 0.0015],
      [0.02, -0.7, 0.032],
      [0.004, 0.36, 0]
    ],
    evaluate: (d, e, x) =>
      (() => {
        const fit = (z: number) => {
          const X = [0, d, 2 * d],
            Y = [2, 7, 3 + z]
          const [p, q] = solve([
            [3, X.reduce((s, y) => s + y, 0), Y.reduce((s, y) => s + y, 0)],
            [
              X.reduce((s, y) => s + y, 0),
              X.reduce((s, y) => s + y * y, 0),
              X.reduce((s, y, i) => s + y * Y[i], 0)
            ]
          ])
          return p + q * x
        }
        return fit(e) - fit(0)
      })()
  },
  'graphics/03': {
    method:
      'Intersect the upper conical generator with the transverse plane using a weighted average of its endpoint radii, then subtract it from the outer radius.',
    samples: [
      [0.08, 0.056, 0.032, 0.16, 0.04],
      [0.043, 0.033, 0.023, 0.11, 0.088],
      [0.06, 0.05, 0.035, 0.12, 0.12]
    ],
    evaluate: (D, a, b, L, x) => D / 2 - (((L - x) * a) / 2 + (x * b) / 2) / L
  },
  'graphics/06': {
    method:
      'Enumerate the eight legal combinations of shared offset and two independent finishing errors. Find the half-tolerance at which the smallest radial margin reaches zero.',
    samples: [
      [0.014065, 0.014, 0.0025, 0.001, 0.00002, 0.000009],
      [0.03619, 0.036, 0.0022, 0.0003, 0.00003, 0.000033],
      [0.02, 0.01988, 0.001, 0, 0.000001, 0.00002]
    ],
    evaluate: (B, s, a, b, e, g) =>
      root(
        (t) =>
          Math.min(
            ...Array.from({ length: 8 }, (_, n) => {
              const shift = n & 1 ? e : -e,
                hole = (B + shift + (n & 2 ? t : -t)) * (1 + b),
                pin = (s + shift + (n & 4 ? t : -t)) * (1 + a)
              return (hole - pin) / 2 - g
            })
          ),
        0,
        s / 2
      )
  },
  'graphics/10': {
    method:
      'Integrate horizontal layers below the shorter rib top using the union footprint, then the full length of the tall rib above it. Solve for the transition height.',
    samples: [
      [0.12, 0.08, 0.004, 0.016, 0.006, 2700, 0.145],
      [0.4, 0.24, 0.008, 0.04, 0.022, 1200, 1.48],
      [0.12, 0.085, 0.003, 0.008, 0.009, 7600, 0.32]
    ],
    evaluate: (L, W, t, H, b, r, M) =>
      root((h) => r * (L * W * t + (b * L + b * W - b * b) * h + L * b * (H - h)) - M, 0, H)
  },
  'graphics/13': {
    method:
      'Enumerate the eight residual-error corners. Reconstruct the zero and drift rate for each reference pair before inverting the part reading.',
    samples: [
      [0.025, 0.025011, 0.025031, 40, 0.024803, 9, 0.000002],
      [0.12, 0.11997, 0.11992, 90, 0.119901, 73, 0.000006],
      [0.035, 0.035, 0.035, 15, 0.0349, 7, 0.000001]
    ],
    evaluate: (s, a, b, T, p, t, u) =>
      Math.max(
        ...Array.from({ length: 8 }, (_, i) => {
          const [x, y, z] = [1, 2, 4].map((k) => (i & k ? u : -u))
          const [c, m] = solve([
            [1, 0, a - s - x],
            [1, T, b - s - y]
          ])
          return p - z - c - m * t
        })
      )
  },
  'calc3/02': {
    method:
      'Solve the three kinematic constraints and the moving plane equation simultaneously for three laboratory coordinates and time.',
    samples: [
      [0.1, 0.25, 0.025, 0.09, 0.4, 0.3, 0.08, 0.015],
      [0.23, 0.13, 0.33, 0.42, 0.61, 0.4, 0.15, 0.18],
      [0.4, 0.125, 0.08, 0.0101, 0.1, 0.6, 0.04, 0.002]
    ],
    evaluate: (a, q, d, h, b, c, v, w) =>
      solve([
        [1, 0, 0, -v, 0],
        [-b, 1, 0, 0, d],
        [c, 0, 1, 0, h],
        [-a, -q, 1, -w, 0]
      ])[0]
  },
  'calc3/05': {
    method:
      'Sample two straight probe paths symmetrically in time. Centered rates are exact for these quadratic traces. Interpolate the rate to zero.',
    samples: [
      [5, 8, 4, 0.38, 0.3, 0.5, 0.1, 0.25],
      [13, 11, 18, -0.17, 0.12, 0.08, -0.035, 0.67],
      [8, 5, 10, -0.7, 0.1, 0.2, 0.03, 0.08]
    ],
    evaluate: (a, b, c, d, x, y, u, g) =>
      (() => {
        const temp = (v: number, t: number) =>
          a * (x + (u + g * v) * t) + b * (y + v * t) + c * (x + (u + g * v) * t) * (y + v * t) + d * t
        const rate = (v: number) => (temp(v, 0.05) - temp(v, -0.05)) / 0.1
        return -rate(0) / (rate(1) - rate(0))
      })()
  },
  'calc3/09': {
    method:
      'Integrate directly in Cartesian strips parallel to x. The strips run the full length below y = a and only over the triangular extension above it.',
    samples: [
      [0.08, 0.02, 0.05, 22000, 4500],
      [1, 0.18, 0.45, 330, -180],
      [0.3, 0.011, 0.012, 85, 0]
    ],
    evaluate: (L, a, b, p, q) =>
      coarseIntegral((y) => coarseIntegral((x) => p + (q * x) / L, 0, L), 0, a) +
      coarseIntegral((y) => coarseIntegral((x) => p + (q * x) / L, (L * (y - a)) / (b - a), L), a, b)
  },
  'calc3/12': {
    method:
      'Walk all six edges counterclockwise and integrate the velocity along each tangent directly. Interpolate the resulting contour total at two trial coefficients.',
    samples: [
      [1.5, 3, 0.4, 0.2, 0.4, 0.25, 0.032],
      [-0.8, 0.4, 1.2, 0.8, 0.74, 0.35, -0.9],
      [0, 0, 0.8, 0.6, 0.5, 0.75, 0.024]
    ],
    evaluate: (a, b, L, H, r, s, G) =>
      (() => {
        const p = [
          [0, 0],
          [r * L, 0],
          [r * L, s * H],
          [L, s * H],
          [L, H],
          [0, H]
        ]
        const rim = (c: number) =>
          p.reduce((sum, [x, y], n) => {
            const [X, Y] = p[(n + 1) % 6]
            return (
              sum +
              coarseIntegral(
                (t) => {
                  const u = x + t * (X - x),
                    v = y + t * (Y - y)
                  return a * v * (X - x) + (b * u + (c * u * u) / L) * (Y - y)
                },
                0,
                1,
                6
              )
            )
          }, 0)
        return (G - rim(0)) / (rim(1) - rim(0))
      })()
  },
  'chemistry/01': {
    method:
      'Convert a trial feed forward through the two inventories. Search for the input whose resulting total blend mass matches the order.',
    samples: [
      [0.8, 0.35, 0.61, 0.83, 0.104, 0.196],
      [3.2, 0.27, 0.85, 0.72, 0.074, 0.121],
      [0.036, 1, 1, 1, 0.1, 0.2]
    ],
    evaluate: (m, p, w, r, a, b) =>
      (() => {
        const product = (M: number) => (((((M * w) / a) * 2 * r) / 3) * b) / p
        return root((M) => product(M) - m, 0, (2 * m * a) / (b * r * w))
      })()
  },
  'chemistry/06': {
    method:
      'Solve three simultaneous balances for unknown heat capacity, background energy and reaction enthalpy. Test a run that warms even though the reaction absorbs energy.',
    samples: [
      [780, 1.8, 0.22, 1.45, 0.021],
      [300, 0.75, 0.4, 0.1, 0.009],
      [220, 0.2, 0.13, -0.1, 0.04]
    ],
    evaluate: (Q, a, b, d, n) =>
      solve([
        [a, 0, 0, Q],
        [b, -1, 0, 0],
        [d, -1, n, 0]
      ])[2]
  },
  'chemistry/10': {
    method:
      'Use a common ideal-gas volume at a trial temperature and reconstruct each partial pressure separately. The trial temperature cancels out of the quotient.',
    samples: [
      [2.1, 0.5, 0.3, 150000, 100000],
      [1.2, 0.8, 0.47, 74000, 100000],
      [4, 0, 0.6, 245000, 100000]
    ],
    evaluate: (r, i, f, p, s) =>
      (() => {
        const m = [r, 1, 0, i].map((v, j) => v + [-2, -1, 1, 0][j] * f)
        const V = m.reduce((v, n) => v + n * 8.314 * 365, 0) / p
        const [A, B, C] = m.map((n) => (n * 8.314 * 365) / V / s)
        return C / (A * A * B)
      })()
  },
  'chemistry/13': {
    method:
      'Choose a trial molar mass and reconstruct charge efficiency from the first coupon. Solve the separate metal and electron inventories for the two ion amounts, then normalize by their sum.',
    samples: [
      [0.000008, 38, 76, 7800, 0.001, 0.00000175],
      [0.000065, 250, 80, 7900, 0.0037, 5e-7],
      [0.0000176, 100, 175, 7800, 0.002, 0.00000196]
    ],
    evaluate: (m, P, Q, r, A, d) =>
      (() => {
        const molarMass = 0.05585,
          F = 96485
        const efficiency = (2 * m * F) / (P * molarMass)
        const [u, v] = solve([
          [1, 1, (r * A * d) / molarMass],
          [2, 3, (efficiency * Q) / F]
        ])
        return v / (u + v)
      })()
  },
  'linear/03': {
    method:
      'Run the composed scanner model at two candidate y settings. Interpolate the signed departure from the requested line to zero.',
    samples: [
      [0.005, 0.12, 0.18, 0.24, 0.7, 1.2],
      [0.014, 0.3, 0.5, 0.1, 0.2, 1.3],
      [0.011, 0.1, 0.23, 0.04, 0.32, 0.75]
    ],
    evaluate: (x, a, b, c, t, d) =>
      (() => {
        const output = (y: number) => {
          const p = x + a * y,
            q = y + b * x
          return d * q - t * (p + c * q)
        }
        return -output(0) / (output(1) - output(0))
      })()
  },
  'linear/05': {
    method:
      'Solve directly for a linear combination of the measurement rows that matches all three requested coefficients. The third equation also determines the display weight.',
    samples: [
      [0.7, 0.8, 1.4],
      [1.3, 2, 0.6],
      [1, 0.45, 1.5]
    ],
    evaluate: (a, b, c) =>
      solve([
        [1, 0, 0, 1],
        [a, b, 0, 1],
        [0, c, -1, 0]
      ])[2]
  },
  'linear/07': {
    method:
      'Take the cross product of the first two transformed unit edges and dot it with the third at two candidate settings. Solve the resulting signed volume interpolation.',
    samples: [
      [1.08, 0.2, 0.3, 0.92, 0.15, 0.19],
      [0.85, 0.4, 0.18, 1.04, 0.32, 0.12],
      [0.92, 0.1, 0.2, 0.89, 0.02, 0.07]
    ],
    evaluate: (a, b, c, d, e, f) =>
      (() => {
        const u = [a, c, 0],
          v = [b, d, f],
          n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
        const volume = (g: number) => n[1] * e + n[2] * g
        return (1 - volume(0)) / (volume(1) - volume(0))
      })()
  },
  'linear/12': {
    method:
      'Find the direct stiffness that raises the smaller eigenvalue to the requested floor. The bracketing interval covers all three verification designs.',
    samples: [
      [600, 75, 260],
      [810, -155, 460],
      [9000, 25, 4000]
    ],
    evaluate: (a, c, k) => root((b) => (a + b - Math.hypot(a - b, 2 * c)) / 2 - k, 0, 1e6)
  },
  'statics/02': {
    method:
      'At each trial weight solve for the full tensions along normalized cable directions at nine wind levels. The affine constraints attain their minima at endpoints, both included. Search for the first feasible weight.',
    samples: [
      [0.8, 1.5, 1.2, 1, 37, 40],
      [1.2, 0.6, 0.8, 1.3, 50, 72],
      [0.35, 0.9, 0.8, 0.55, 70, 27]
    ],
    evaluate: (a, h, b, k, q, P) =>
      (() => {
        const A = Math.hypot(a, h),
          B = Math.hypot(b, k)
        const margin = (W: number) =>
          Math.min(
            ...Array.from({ length: 9 }, (_, n) => {
              const [L, R] = solve([
                [-a / A, b / B, (-P * n) / 8],
                [h / A, k / B, W]
              ])
              return Math.min((L * a) / A, (R * b) / B) - q
            })
          )
        return root(margin, 0, 100 * (P + q) * Math.max(h / a, k / b))
      })()
  },
  'statics/08': {
    method:
      'Solve both leg free bodies simultaneously for the three ground reactions, two hinge reactions and tie tension. Take each moment about its own foot.',
    samples: [
      [0.45, 0.7, 1.6, 0.55, 0.4, 480],
      [0.9, 0.6, 1.25, 0.9, 0.72, 270],
      [0.5, 0.5, 1, 0.5, 0.5, 50]
    ],
    evaluate: (a, b, h, e, f, W) =>
      solve([
        [1, 0, 0, 1, 0, 1, 0],
        [0, 1, 0, 0, 1, 0, W],
        [0, 0, 0, -h, a, -e, a * f * W],
        [0, 0, 0, -1, 0, -1, 0],
        [0, 0, 1, 0, -1, 0, 0],
        [0, 0, 0, h, b, e, 0]
      ])[5]
  },
  'statics/11': {
    method:
      'At a trial couple solve vertical force and moment balance for both signed friction forces. Search for the first contact reaching its absolute limit.',
    samples: [
      [0.04, 60, 0.35, 25],
      [0.07, 85, 0.48, 18],
      [0.1, 20, 0.25, 9.9]
    ],
    evaluate: (d, P, f, W) =>
      (() => {
        const pair = (M: number) =>
          solve([
            [1, 1, W],
            [-d, d, -M]
          ])
        return root((M) => Math.max(...pair(M).map(Math.abs)) - f * P, 0, 3 * d * f * P)
      })()
  },
  'statics/13': {
    method:
      'Realize the two regions as nonoverlapping rectangles with combined width twice the horizontal centroid separation. Integrate the signed coordinate product over both pieces directly in the combined centroid frame.',
    samples: [
      [0.0018, 0.0009, 0.024, 0.03],
      [0.0007, 0.0012, 0.019, -0.025],
      [0.003, 0.003, 0.013, 0.048]
    ],
    evaluate: (A, B, d, h) =>
      (() => {
        const H = (A + B) / (2 * d),
          cx = (B * d) / (A + B),
          cy = (B * h) / (A + B)
        const rect = (w: number, x: number, y: number) =>
          coarseIntegral(
            (X) => coarseIntegral((Y) => (X - cx) * (Y - cy), y - H / 2, y + H / 2, 6),
            x - w / 2,
            x + w / 2,
            6
          )
        return rect(A / H, 0, 0) + rect(B / H, d, h)
      })()
  },
  'diffeq/02': {
    method:
      'Integrate the reciprocal of the given differential equation numerically over the state interval without using an antiderivative.',
    samples: [
      [0.8, 1.2, 0.86, 0.31],
      [0.12, 0.4, 1.5, 0.82],
      [0.5, 3, 1, 0.06]
    ],
    evaluate: (k, b, u, v) => coarseIntegral((y) => 1 / Math.abs((-k * y * y) / (1 + b * y * y)), v, u, 8192)
  },
  'diffeq/05': {
    method:
      'Collocate the residual at three times using the unscaled basis 1, t and t². A quadratic residual with three distinct zeros is identically zero.',
    samples: [
      [2.2, 14, 680, 3, 5, 80],
      [0.65, 7, 55, -2, -3, 27],
      [6, 49, 310, 0, 14, 66]
    ],
    evaluate: (m, c, k, F, r, a) =>
      solve(
        [0, 0.5, 1.1].map((t) => [k, k * t + c, k * t * t + 2 * c * t + 2 * m, F + r * t + (a * t * t) / 2])
      )[0]
  },
  'diffeq/09': {
    method:
      'Use perturbations that keep the second rate zero. Compute the centered directional derivative of the first rate directly and find the gain that makes it vanish.',
    samples: [
      [4, 0.8, 1.5, 2, 3],
      [1.8, 0.5, 0.6, 3, 1.5],
      [2, 0.2, 1, 4, 0.5]
    ],
    evaluate: (a, b, s, d, f) =>
      (() => {
        const gain = (g: number) => {
          const rate = (h: number) => {
            const x = (f * h) / d,
              y = s + h
            return -a * x + b * (y - s) + g * (y * y - s * s)
          }
          return (rate(0.02) - rate(-0.02)) / 0.04
        }
        return -gain(0) / (gain(1) - gain(0))
      })()
  },
  'diffeq/14': {
    method:
      'Integrate the time history of the local transverse velocity. The right-going characteristic carries half of the initial velocity and the other characteristic reaches zero initial data.',
    samples: [
      [0.35, 0.24, 12, 2, 0.16],
      [0.6, -0.5, 25, 4, 0.17],
      [0.5, 0.7, 18, 9, 0.5]
    ],
    evaluate: (a, v, c, X, t) =>
      coarseIntegral(
        (y) => {
          const z = X - c * y
          return (v * (1 - (z / a) ** 2)) / 2
        },
        (X - a) / c,
        t
      )
  },
  'physics2/02': {
    method:
      'Integrate the two linear endpoint basis functions independently over each half. Recover the two surface-adjacent densities by solving the resulting system.',
    samples: [
      [0.003, 2.2e-11, -13, 24, 87],
      [0.0014, 4.1e-11, 230, 130, -10],
      [0.002, 3.7e-11, 12, 12, 12]
    ],
    evaluate: (h, p, a, b, c) =>
      (() => {
        const [x, y] = solve([
          [coarseIntegral((t) => 1 - t, 0, 0.5), coarseIntegral((t) => t, 0, 0.5), (p * (b - a)) / h],
          [coarseIntegral((t) => 1 - t, 0.5, 1), coarseIntegral((t) => t, 0.5, 1), (p * (c - b)) / h]
        ])
        return y - x
      })()
  },
  'physics2/04': {
    method:
      'Apply a fixed trial charge and solve for the interface position by bisection of the measured voltage residual.',
    samples: [
      [0.002, 0.0007, 2.1e-11, 5.3e-11, 8.2e-11],
      [0.005, 0.001, 1.4e-11, 7.2e-11, 2.7e-10],
      [0.0024, 0.0004, 1e-11, 6e-11, 6.01e-11]
    ],
    evaluate: (A, d, p, q, C) =>
      root(
        (x) => {
          const Q = 1e-9
          return (Q * x) / (A * p) + (Q * (d - x)) / (A * q) - Q / C
        },
        0,
        d
      )
  },
  'physics2/10': {
    method:
      'Search the interval that brackets the holding voltage for equal positive inductances reconstructed separately from the two trials.',
    samples: [
      [0.8, 9, 2, 190, -60],
      [1.4, 12, 3, 40, -140],
      [0.2, 3, 0.5, 50, -50]
    ],
    evaluate: (i, u, v, a, b) => root((R) => (u - i * R) / a - (v - i * R) / b, v / i, u / i)
  },
  'physics2/12': {
    method:
      'Trace an off-axis paraxial ray with unit-normalized lens height. Hold its lens-induced slope change fixed and search for an axial crossing at the shifted detector.',
    samples: [
      [0.25, 0.08, 0.008],
      [0.12, 0.16, 0.02],
      [0.45, 0.13, 0.0001]
    ],
    evaluate: (a, b, d) =>
      (() => {
        const slopeChange = 1 / b + 1 / a
        const residual = (x: number) => 1 + (b + d) * (1 / (a - x) - slopeChange)
        return root(residual, 0, a * (1 - 1e-12))
      })()
  },
  'solids/04': {
    method:
      'Solve for bolt tension, compression magnitude, plate displacement and applied force simultaneously using equilibrium and two compatibility equations.',
    samples: [
      [13000, 45000000, 250000000, 0.6],
      [7100, 50000000, 35000000, 0.35],
      [8100, 60000000, 400000000, 0.999]
    ],
    evaluate: (P, b, s, r) =>
      solve([
        [1, 0, -b, 0, P],
        [0, 1, s, 0, P],
        [0, 1, 0, 0, r * P],
        [1, -1, 0, -1, 0]
      ])[3]
  },
  'solids/05': {
    method:
      'Reconstruct the inner and outer radii and integrate stress times moment arm over individual annuli for a unit twist rate. Scale the two boundary stresses by torque balance.',
    samples: [
      [23, 0.009, 26000000000, 75000000000, 9.90387084044182e-9, 2.2266037932317665e-8],
      [9, 0.006, 62000000000, 22000000000, 1.0540043352793758e-9, 2.0962276981077888e-8],
      [5, 0.01, 30000000000, 30000000000, 1.193648128731442e-8, 7.29006575265511e-9]
    ],
    evaluate: (T, a, g, h, J, K) =>
      (() => {
        const c = (a ** 4 - (2 * J) / Math.PI) ** 0.25,
          b = (a ** 4 + (2 * K) / Math.PI) ** 0.25
        const q = (r: number) => 2 * Math.PI * r ** 3
        const rate = T / (coarseIntegral(q, c, a) * g + coarseIntegral(q, a, b) * h)
        return h * rate * a - g * rate * a
      })()
  },
  'solids/08': {
    method:
      'Integrate a unit-scaled curvature twice to the force and continue along a straight tail. Search the possible force positions for a match to both readings.',
    samples: [
      [0.85, 0.002, 0.00143],
      [2.2, 0.004, 0.00644],
      [0.75, 0.003, 0.001501]
    ],
    evaluate: (L, t, w) =>
      root(
        (a) => {
          const curve = (x: number) => a - x
          const rotation = coarseIntegral(curve, 0, a)
          const travel = coarseIntegral((x) => coarseIntegral(curve, 0, x), 0, a) + (L - a) * rotation
          return t * travel - w * rotation
        },
        0.000001 * L,
        L
      )
  },
  'solids/13': {
    method:
      'Compute the full deviatoric stress invariant at three trial settings and locate the vertex of its interpolating parabola.',
    samples: [
      [62000000, 40000000, -15000000, 0.45],
      [-14000000, 85000000, 17000000, -0.65],
      [38000000, -22000000, 9000000, 0]
    ],
    evaluate: (s, t, h, k) =>
      (() => {
        const f = (q: number) => {
          const x = s + q,
            y = t,
            z = h + k * q,
            mean = (x + y) / 3
          return 1.5 * ((x - mean) ** 2 + (y - mean) ** 2 + mean ** 2 + 2 * z * z)
        }
        const r = Math.max(1, Math.abs(s), Math.abs(t), Math.abs(h))
        return (r * (f(-r) - f(r))) / (2 * (f(-r) + f(r) - 2 * f(0)))
      })()
  },
  'materials/03': {
    method:
      'Partition a unit cell into the central cube, face regions, edge regions and corner regions. Solve for both concentrations using separate inventory and enrichment equations.',
    samples: [
      [4.5e-8, 2.5e-9, 8, 110],
      [1.2e-7, 1.6e-9, 20, 81],
      [0.000004, 1e-9, 5, 24]
    ],
    evaluate: (d, t, k, c) =>
      (() => {
        const p = t / d,
          q = 1 - p
        const film = 3 * p * q * q + 3 * p * p * q + p ** 3
        return solve([
          [q ** 3, film, c],
          [-k, 1, 0]
        ])[0]
      })()
  },
  'materials/05': {
    method:
      'Shoot for the terminal concentration with a trial molar rate. Integrate the resulting spatial gradient numerically over the strip and adjust the trial by bisection.',
    samples: [
      [0.0000018, 0.45, 0.14, 3e-9, 240, 47],
      [0.000004, 1.1, 0.25, 8.7e-10, 28, 146],
      [0.000002, 0.12, 0.2, 4e-10, 90, 90]
    ],
    evaluate: (A, b, L, D, u, v) =>
      (() => {
        const scale = (D * A * Math.max(u, v)) / L
        const residual = (f: number) =>
          u + coarseIntegral((x) => (-f * scale) / (D * A * (1 + (b * x) / L) ** 2), 0, L, 1024) - v
        return scale * root(residual, -((1 + b) ** 2), (1 + b) ** 2)
      })()
  },
  'materials/09': {
    method:
      'Solve the displacement compatibility problem at intermediate compliances and integrate the infinitesimal release per compliance increment over the finite change.',
    samples: [
      [0.00085, 8e-8, 4e-8, 1.2e-8, 0.00002],
      [0.00017, 1.5e-8, 2e-8, 8e-10, 0.000005],
      [0.00012, 7e-8, 1e-12, 2e-9, 0.000008]
    ],
    evaluate: (d, c, f, k, A) =>
      coarseIntegral(
        (x) => {
          const P = solve([
            [1, f, d],
            [1, -x, 0]
          ])[1]
          return (P * P) / 2
        },
        c,
        c + k,
        512
      ) / A
  },
  'materials/13': {
    method:
      'Solve directly for the pair of signed stresses from section force balance and equal total strain, eliminating the strain rather than the fiber stress.',
    samples: [
      [0.61, 71000000000, 3100000000, 0.000005, 0.000054, -45],
      [0.32, 160000000000, 8000000000, 0.000002, 0.000026, 18],
      [0.54, 92000000000, 5400000000, 0.000003, 0.000044, 0]
    ],
    evaluate: (v, E, M, a, b, T) =>
      solve([
        [v, 1 - v, 0],
        [M / E, -1, M * (b - a) * T]
      ])[1]
  },
  'dynamics/03': {
    method:
      'Compute the time derivative of arm plus slider angular momentum at fixed total momentum, then recover the slot force from the opposite arm moment.',
    samples: [
      [0.15, 2, 0.25, 0.4, 8],
      [1.2, 4, 0.3, 0.65, -5]
    ],
    evaluate: (I, m, r, u, w) => {
      const alpha = solve([[I + m * r * r, -2 * m * r * u * w]])[0]
      return (-I * alpha) / r
    }
  },
  'dynamics/06': {
    method:
      'Solve simultaneously for the two origin velocities and the spin from the three raw probe directions. Evaluate the rigid velocity field at the target.',
    samples: [
      [0.05, 0.08, 0.22, 0.4, -0.2, 0.3],
      [0.22, 0.04, 0.3, -1, 0.2, -0.1]
    ],
    evaluate: (h, a, b, u, v, p) => {
      const [, Y, w] = solve([
        [1, 0, h, u],
        [1, 0, -h, v],
        [0.6, 0.8, 0.8 * a, p]
      ])
      return Y + b * w
    }
  },
  'dynamics/10': {
    method:
      'Solve the Newton–Euler equations and both horizontal contact constraints as one linear system for two tractions, translation and spin.',
    samples: [
      [2, 0.01, 0.1, 3, 1],
      [5, 0.12, 0.2, -2, 4]
    ],
    evaluate: (m, I, R, a, b) =>
      solve([
        [1, 1, -m, 0, 0],
        [-R, R, 0, -I, 0],
        [0, 0, 1, -R, a],
        [0, 0, 1, R, b]
      ])[0]
  },
  'dynamics/13': {
    method:
      'Evaluate the restoring torque at four signed angles. A centered cubic-exact derivative recovers the slope without taking a symbolic derivative of the potential.',
    samples: [
      [0.04, 1, 0.12, 200, 0.03, 0.15, 0.1],
      [0.1, 2, 0.2, 85, 0.05, 0.08, -0.09]
    ],
    evaluate: (I, m, d, k, e, a, b) => {
      const residual = (q: number) => k * (e + a * q + (b * q * q) / 2) * (a + b * q) - k * e * a
      const h = 0.03
      return (
        (residual(-2 * h) - 8 * residual(-h) + 8 * residual(h) - residual(2 * h)) / (12 * h) / (I + m * d * d)
      )
    }
  },
  'thermo/02': {
    method:
      'Solve two volume equations for the unknown liquid and vapor masses, then take the vapor share of their sum.',
    samples: [
      [0.03, 0.004, 0.83, 5, 890],
      [0.011, 0.001, 0.35, 25, 720]
    ],
    evaluate: (V, D, f, g, l) => {
      const [a, b] = solve([
        [1 / g, 0, f * V],
        [1 / g, 1 / l, V + D]
      ])
      return a / (a + b)
    }
  },
  'thermo/05': {
    method:
      'Recover the unknown pressure curvature by solving the first law with direct quadrature of the pressure record and both endpoint energy products.',
    samples: [
      [100000, 0.002, 0.1, 2.5, 820],
      [80000, 0.015, 0.25, 1.5, 4200]
    ],
    evaluate: (p, V, s, r, Q) =>
      zeroOf(
        (b) => {
          const pressure = (x: number) => p * (1 + s * x + b * x * (1 - x))
          const energy = (x: number) => r * pressure(x) * V * (1 + x)
          return energy(1) - energy(0) + integral((x) => V * pressure(x)) - Q
        },
        0,
        100
      )
  },
  'thermo/08': {
    method:
      'Take an arbitrary cold inlet of 280 K. Solve for a heated branch mass whose temperature rise and recombined outlet differ by the measured amount.',
    samples: [
      [0.75, 2000, 20, 1, 4000, 3],
      [0.36, 3800, 30, 0.8, 2500, 16]
    ],
    evaluate: (m, c, u, n, k, d) => {
      const branch = zeroOf(
        (j) => {
          const out = 280 + (m * c * u) / (j * k)
          const mixed = (j * out + (n - j) * 280) / n
          return out - mixed - d
        },
        0.001 * n,
        n
      )
      return (n - branch) / n
    }
  },
  'thermo/13': {
    method:
      'Use the condenser side. The original rejection is heat input minus work. Find the change in rejection preserving the rejected fraction when heat input grows.',
    samples: [
      [950000, 2800000, 330000],
      [1100000, 3100000, 420000]
    ],
    evaluate: (w, q, h) => zeroOf((x) => (q - w + x) / (q + h) - (q - w) / q, 0, h)
  },
  'numerical/02': {
    method:
      'Solve the two original force balances at all four corners of the residual rectangle and select the largest absolute gap.',
    samples: [
      [8500, 12000, 4000, 3, 2],
      [700, 2300, 900, 1.6, 7]
    ],
    evaluate: (a, b, k, p, q) =>
      Math.max(
        ...[-p, p].flatMap((r) =>
          [-q, q].map((s) => {
            const [x, y] = solve([
              [a + k, -k, r],
              [-k, b + k, s]
            ])
            return Math.abs(y - x)
          })
        )
      )
  },
  'numerical/06': {
    method:
      'Solve the first-order conditions directly in an uncentered coordinate with origin at the left endpoint. Predict at the transformed test coordinate.',
    samples: [
      [0.03, -0.4, 0.8, 1.4, 3, 0.012],
      [0.05, 2.1, 0.75, -0.1, 0.5, -0.032]
    ],
    evaluate: (d, u, v, w, k, h) => {
      const [A, B] = solve([
        [k + 2, d * (k + 2), u + k * v + w],
        [d * (k + 2), d * d * (k + 4), d * (k * v + 2 * w)]
      ])
      return A + B * (d + h)
    }
  },
  'numerical/09': {
    method:
      'Reconstruct two complete quadratic fits from the original and corrected sample sets, then integrate their difference by composite quadrature.',
    samples: [
      [0.1, 0.3, 4],
      [0.012, 0.007, 35]
    ],
    evaluate: (a, b, d) => {
      const fit = (z: number) =>
        solve([
          [1, 0, 0, -1],
          [1, a, a * a, 6 + z],
          [1, a + b, (a + b) ** 2, 2]
        ])
      const y = (p: number[], t: number) => p[0] + t * (p[1] + t * p[2])
      const A = fit(0),
        B = fit(d)
      return integral((t) => y(B, t) - y(A, t), 0, a + b)
    }
  },
  'numerical/13': {
    method:
      'Invert a coupled backward Euler solver by monotone search. Start at 350 K and 300 K and measure the final difference after one step.',
    samples: [
      [30, 50, 2, 0.75],
      [120, 24, 0.8, 0.2]
    ],
    evaluate: (a, b, h, r) =>
      zeroOf(
        (G) => {
          const [u, v] = solve([
            [a + h * G, -h * G, a * 350],
            [-h * G, b + h * G, b * 300]
          ])
          return (u - v) / 50 - r
        },
        0,
        1e4
      )
  },
  'circuits/02': {
    method:
      'At an arbitrary 9 V supply vary the trim resistor until the loaded node from the conductance equation matches the original tap.',
    samples: [
      [4000, 1500, 6500],
      [820, 2200, 15000]
    ],
    evaluate: (R, B, L) =>
      zeroOf((X) => (9 * (1 / R + 1 / X)) / (1 / R + 1 / X + 1 / B + 1 / L) - (9 * B) / (R + B), 0.001, 1e9)
  },
  'circuits/05': {
    method:
      'Solve for both final currents and the common voltage integral using each inductor’s original state.',
    samples: [
      [0.08, 0.12, 0.3, -0.15, 0.6],
      [0.045, 0.015, -0.2, 0.85, 0.4]
    ],
    evaluate: (L, M, u, v, d) => {
      const [p, q] = solve([
        [L, 0, -1, L * u],
        [0, M, -1, M * v],
        [1, 1, 0, u + v + d]
      ])
      return p - q
    }
  },
  'circuits/09': {
    method:
      'Use a unit real input and solve the four real and imaginary nodal balances directly. Square and sum the two output components.',
    samples: [
      [1000, 2400, 0.000001, 2e-7, 600],
      [470, 1300, 4e-7, 0.000002, 8200]
    ],
    evaluate: (R, S, C, D, w) => {
      const g = 1 / R,
        f = 1 / S
      const [, , x, y] = solve([
        [g + f, -w * C, -f, 0, g],
        [w * C, g + f, 0, -f, 0],
        [-f, 0, f, -w * D, 0],
        [0, -f, w * D, f, 0]
      ])
      return x * x + y * y
    }
  },
  'circuits/12': {
    method:
      'Impose current balance at each midpoint before and after the arm change, using the individual conductances throughout.',
    samples: [
      [5, 350, 900, 0.012],
      [3.3, 120, 260, 0.001]
    ],
    evaluate: (E, R, L, x) => {
      const meter = (t: number) => {
        const [v, u] = solve([
          [1 / (R * (1 + t)) + 1 / R + 1 / L, 0, E / (R * (1 + t))],
          [0, 2 / R, E / R]
        ])
        return u - v
      }
      return meter(x) - meter(0)
    }
  },
  'statistics/02': {
    method:
      'Enumerate all ordered draws of distinct positions. Filter by the actual message and count double detections inside that set.',
    samples: [
      [3, 7],
      [8, 4]
    ],
    evaluate: (r, s) => {
      let count = 0,
        both = 0
      for (let i = 0; i < r + s; i++)
        for (let j = 0; j < r + s; j++)
          if (i !== j && (i < r || j < r)) {
            count++
            if (i < r && j < r) both++
          }
      return both / count
    }
  },
  'statistics/05': {
    method:
      'Enumerate the eight sign combinations of independent two-point noises. Interpolate the resulting quadratic mean square at three weights and locate its vertex.',
    samples: [
      [1e-12, 9e-12, 4e-12],
      [1.6e-11, 5e-12, 1e-12]
    ],
    evaluate: (g, a, b) => {
      function risk(x: number) {
        let total = 0
        for (const i of [-1, 1])
          for (const j of [-1, 1])
            for (const k of [-1, 1]) {
              const X = 2 * i * Math.sqrt(g) + j * Math.sqrt(a),
                Y = i * Math.sqrt(g) + k * Math.sqrt(b)
              total += (x * X + (1 - x) * Y) ** 2 / 8
            }
        return total
      }
      const [, , constant] = solve([
        [-1, 1, 1, risk(-1)],
        [0, 0, 1, risk(0)],
        [1, 1, 1, risk(1)]
      ])
      return (risk(-1) - risk(1)) / (2 * (risk(-1) + risk(1) - 2 * constant))
    }
  },
  'statistics/09': {
    method:
      'Construct the paired differences and estimate their variance through the average squared distance among all unordered pairs of changes.',
    samples: [
      [23, 6, 2],
      [70, 4, 12]
    ],
    evaluate: (n, a, b) => {
      const v = Array.from({ length: n }, (_, i) => (i < a ? 1 : i < a + b ? -1 : 0))
      let total = 0
      for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) total += (v[i] - v[j]) ** 2
      return total / (n * n * (n - 1))
    }
  },
  'statistics/14': {
    method:
      'Build the four cell means with unrelated nonzero intercept and main A coefficient. Compare their direct weighted and balanced contrasts.',
    samples: [
      [1.2, -0.4, 0.3, 0.8],
      [-0.7, 0.5, 0.65, 0.85]
    ],
    evaluate: (b, c, p, q) => {
      const mean = (A: number, B: number) => 40 + 1.7 * A + b * B + c * A * B
      const group = (A: number, r: number) => r * mean(A, 1) + (1 - r) * mean(A, -1)
      return group(1, q) - group(-1, p) - group(1, 0.5) + group(-1, 0.5)
    }
  },
  'fluids/03': {
    method:
      'Integrate the squared lateral position over the two separate waterplane strips before and after the gap opens. Use a length of 1.7 m.',
    samples: [
      [0.45, 0.22, 0.24],
      [1.1, 0.65, 0.075]
    ],
    evaluate: (b, d, s) => {
      const BM = (t: number) => (2 * 1.7 * integral((y) => y * y, t / 2, b + t / 2)) / (2 * b * 1.7 * d)
      return BM(s) - BM(0)
    }
  },
  'fluids/06': {
    method:
      'Vary the positive branch volume rate and evaluate the two local mass-flow times signed velocity products until they match the force.',
    samples: [
      [0.012, 0.001, 1000, 38],
      [0.008, 0.002, 850, -13]
    ],
    evaluate: (Q, A, r, F) => zeroOf((v) => r * v * (v / A) + r * (Q - v) * (-(Q - v) / A) - F, 0, Q) / Q
  },
  'fluids/10': {
    method:
      'Integrate the two local speeds directly over their physical coordinates and vary the trial core speed until the bulk reading is recovered.',
    samples: [
      [0.008, 0.006, 0.045, 3.4],
      [0.02, 0.005, 0.01, 0.7]
    ],
    evaluate: (a, b, c, v) =>
      zeroOf(
        (U) =>
          (integral((y) => U * ((2 * y) / a - (y / a) ** 2), 0, a) +
            U * c +
            integral((y) => (U * ((3 * y) / b - (y / b) ** 3)) / 2, 0, b)) /
            (a + b + c) -
          v,
        0,
        3 * v
      )
  },
  'fluids/12': {
    method:
      'Recover each positive intersection by a monotone search on volume flow. Evaluate the two total heads at the suction flange against a fixed 14 m reference.',
    samples: [
      [9, 25000, 9000, 16000, 5000],
      [22, 40000, 28000, 52000, 63000]
    ],
    evaluate: (H, a, b, c, d) => {
      const available = (extra: number) => {
        const Q = zeroOf((x) => H - a * x * x - b * x * x - c * x * x - extra * x * x, 0, 1)
        return 14 - b * Q * Q
      }
      return available(d) - available(0)
    }
  },
  'mechanisms/02': {
    method:
      'Solve for the three coefficients in the implicit circle x² + y² + Ax + By + C = 0 from the reported positions. The y-coordinate of its center is −B/2.',
    samples: [
      [0.08, 0.0015],
      [0.04, 0.007]
    ],
    evaluate: (a, d) =>
      -solve([
        [-a, 0, 1, -a * a],
        [a, 0, 1, -a * a],
        [0, a + d, 1, -((a + d) ** 2)]
      ])[1] / 2
  },
  'mechanisms/06': {
    method:
      'Use each planet’s own spin as an unknown. Solve all four external and internal mesh constraints without eliminating the planets by a precomputed ratio.',
    samples: [
      [24, 72, 48],
      [32, 80, -67]
    ],
    evaluate: (s, r, w) => {
      const p = (r - s) / 2
      const [c, , k] = solve([
        [-s - p, p, 0, 0, -s * w],
        [p - r, -p, 0, 0, 0],
        [0, 0, -s - p, p, -s * w],
        [r, 0, p - r, -p, 0]
      ])
      return k - c
    }
  },
  'mechanisms/09': {
    method:
      'Find the translation and tilt of a rigid line supported by two vertical springs by enforcing force and moment balance. Read that line at the gear.',
    samples: [
      [0.14, 0.26, 620, 8000000, 13000000],
      [0.35, 0.09, 380, 20000000, 9000000]
    ],
    evaluate: (a, b, P, L, R) => {
      const s = a + b
      const [z, t] = solve([
        [L + R, R * s, P],
        [R * s, R * s * s, P * a]
      ])
      return z + a * t
    }
  },
  'mechanisms/13': {
    method:
      'Integrate revolutions per second divided by basic life in revolutions along both physical time histories. Use 5-point Gauss quadrature, exact for these degree-four integrands.',
    samples: [
      [180, 5, 21, 800, 2600, 12000],
      [720, 9, 33, 1200, 4900, 20000]
    ],
    evaluate: (T, u, v, P, Q, C) => {
      const usage = (p: number, q: number) => {
        const nodes = [0, -0.5384693101056831, 0.5384693101056831, -0.906179845938664, 0.906179845938664]
        const weights = [
          0.5688888888888889, 0.4786286704993665, 0.4786286704993665, 0.2369268850561891, 0.2369268850561891
        ]
        return nodes.reduce((a, x, i) => {
          const t = (T * (1 + x)) / 2,
            L = p + ((q - p) * t) / T
          return a + (((weights[i] * T) / 2) * (u + ((v - u) * t) / T)) / (1e6 * (C / L) ** 3)
        }, 0)
      }
      return usage(P, Q) - usage(Q, P)
    }
  },
  'measure/02': {
    method:
      'Simulate all four readings with a true 7 N force, 0.13 V offset and a linear disturbance of 1.8 mV/s. Replay the estimator.',
    samples: [
      [0.02, 6, 2, 0.00004],
      [0.008, 5, 1.5, -0.00003]
    ],
    evaluate: (S, a, b, c) => {
      const read = (f: number, t: number) => S * f + 0.13 + 0.0018 * t + c * t * t
      return ((read(7, -a) + read(7, a)) / 2 - (read(0, -b) + read(0, b)) / 2) / S - 7
    }
  },
  'measure/05': {
    method:
      'Infer each test’s open-circuit voltage using a trial resistance. Find the zero of their difference by interval subdivision.',
    samples: [
      [1000, 4000, 1, 2],
      [20000, 80000, 2.8, 3.5]
    ],
    evaluate: (a, b, u, v) => zeroOf((R) => u * (1 + R / a) - v * (1 + R / b), 0, 1e7)
  },
  'measure/09': {
    method:
      'Solve two separate heat balances for the unknown surface excess and the full final air conductance. Subtract the original air conductance afterward.',
    samples: [
      [0.12, 0.03, 32, 20],
      [0.27, 0.04, 17, 13]
    ],
    evaluate: (G, H, u, v) =>
      solve([
        [G, 0, (G + H) * u],
        [G, -v, G * v]
      ])[1] - H
  },
  'measure/14': {
    method:
      'Independently compute inlet and outlet specific energies from absolute section pressures and local velocities. Multiply their difference by each mass rate then compare the efficiencies.',
    samples: [
      [0.003, 1.04, 0.002, 0.0009, 998, 165000, 900],
      [0.005, 0.97, 0.0015, 0.00075, 950, 121000, 1000]
    ],
    evaluate: (Q, g, a, b, r, p, W) => {
      const eta = (x: number) => {
        const entry = 1e5 / r + 0.5 * (x / a) ** 2
        const exit = (1e5 + p) / r + 0.5 * (x / b) ** 2
        return (r * x * (exit - entry)) / W
      }
      return eta(g * Q) - eta(Q)
    }
  },
  'manufacture/02': {
    method:
      'Start with n isolated blocks. Subtract both faces at each of n − 1 internal interfaces. Compare time predictions using a nonunit common mold coefficient.',
    samples: [
      [0.04, 0.03, 0.02, 3],
      [0.08, 0.13, 0.05, 8]
    ],
    evaluate: (a, b, c, n) => {
      const A = 2 * (a * b + a * c + b * c)
      const freeze = (v: number, s: number) => 1.7e5 * (v / s) ** 2
      return freeze(n * a * b * c, n * A - 2 * a * b * (n - 1)) / freeze(a * b * c, A)
    }
  },
  'manufacture/05': {
    method:
      'At zero rake the shear angle has tangent t/h. Resolve the cutting and thrust forces onto the shear plane and use the shear-plane relative speed from the velocity triangle.',
    samples: [
      [680, 330, 0.00022, 0.00042],
      [920, 240, 0.00008, 0.00028]
    ],
    evaluate: (C, F, t, h) => {
      const angle = Math.atan2(t, h),
        v = 2.7
      const shear = C * Math.cos(angle) - F * Math.sin(angle)
      return (shear * (v / Math.cos(angle))) / (C * v)
    }
  },
  'manufacture/09': {
    method:
      'At 0.38 kg mass and 7850 kg/m³ solid density compute each bulk volume directly. Divide the measured bulk volume change by initial void volume.',
    samples: [
      [0.67, 0.94],
      [0.82, 0.88]
    ],
    evaluate: (a, b) => {
      const m = 0.38,
        r = 7850
      const v = (x: number) => m / (r * x)
      return (v(a) - v(b)) / (v(a) - m / r)
    }
  },
  'manufacture/13': {
    method:
      'At a fixed time budget compare immediate scrap with a policy serving all failed units once. Vary recovery probability until the expected accepted totals coincide.',
    samples: [
      [18, 6, 0.12],
      [70, 55, 0.38]
    ],
    evaluate: (t, u, r) =>
      zeroOf(
        (p) => {
          const budget = 1e5,
            starts = budget / (t + r * u)
          return starts * (1 - r) + starts * r * p - (budget / t) * (1 - r)
        },
        0,
        1
      )
  },
  'heat/02': {
    method:
      'Solve both original temperature-drop equations for the common contact resistance and reciprocal conductivity. Invert the latter independently.',
    samples: [
      [0.005, 0.012, 40, 5600, 3200],
      [0.002, 0.008, 18, 1600, 600]
    ],
    evaluate: (a, b, D, u, v) =>
      1 /
      solve([
        [u, a * u, D],
        [v, b * v, D]
      ])[1]
  },
  'heat/05': {
    method:
      'Iterate the two first-order thermal responses for 600 cycles from an arbitrary initial temperature above ambient and measure the final swing directly.',
    samples: [
      [6, 150, 0.55, 0.39],
      [1.5, 18, 0.9, 0.72]
    ],
    evaluate: (G, P, f, g) => {
      let T = 7,
        peak = 0
      for (let n = 0; n < 600; n++) {
        peak = P / G + (T - P / G) * f
        T = peak * g
      }
      return peak - T
    }
  },
  'heat/10': {
    method:
      'Determine emissivity and emitted flux from the two net outward balances J − G = E − εG for an opaque gray surface.',
    samples: [
      [400, 800, 650, 730],
      [120, 600, 510, 798]
    ],
    evaluate: (a, b, u, v) =>
      solve([
        [1, -a, u - a],
        [1, -b, v - b]
      ])[0]
  },
  'heat/13': {
    method:
      'Solve for the temperature depression, mass rate and remaining concentration excess simultaneously. Check the sign of the mass flux independently.',
    samples: [
      [3, 0.008, 0.001, 0.06, 0.02, 2400000],
      [8, 0.014, 0.0008, 0.12, 0.025, 2320000]
    ],
    evaluate: (G, c, s, A, k, L) => {
      const [x, m] = solve([
        [G, -L, 0, 0],
        [0, 1, -A * k, 0],
        [s, 0, 1, c]
      ])
      if (m <= 0) throw Error('expected positive evaporation')
      return x
    }
  },
  'controls/02': {
    method:
      'Take a fourth-order centered derivative of the positive-current branch of the exact static equilibrium solution.',
    samples: [
      [10, 0.8, 0.02, 1800],
      [35, 1.5, 0.035, 2600]
    ],
    evaluate: (P, I, g, k) => {
      const current = (x: number) => I * (1 - x / g) * Math.sqrt(1 + (k * x) / P)
      const h = 0.0002 * g
      return (current(-2 * h) - 8 * current(-h) + 8 * current(h) - current(2 * h)) / (12 * h)
    }
  },
  'controls/05': {
    method:
      'Find the zero of the s row of the fourth-order Routh array at each linear coefficient. The s² first-column term stays positive.',
    samples: [
      [8, 48, 60, 160],
      [5, 36, 90, 140]
    ],
    evaluate: (a, b, h, k) => {
      const limit = (c: number) => {
        const e = (a * b - c) / a
        return zeroOf((d) => (e * c - a * d) / e, 0, b * b)
      }
      return limit(k) - limit(h)
    }
  },
  'controls/09': {
    method:
      'Replay two separate clipped controllers with common proportional command 2 V, limit 5 V, and a positive 30 V/s integral ramp. Both controllers must still clip before the second update.',
    samples: [
      [0.18, 0.1, 0.22, 3],
      [0.5, 0.12, 0.095, 1.2]
    ],
    evaluate: (T, a, b, d) => {
      const replay = (i: number) => {
        for (const h of [a, b]) {
          const v = 2 + i
          if (v <= 5) throw Error('upper clip required')
          i += h * (30 + (5 - v) / T)
        }
        return 2 + i
      }
      return replay(4 + d) - replay(4)
    }
  },
  'controls/12': {
    method:
      'Solve both held acceleration inputs simultaneously using the exact discrete state equations for displacement and velocity at the final time.',
    samples: [
      [0.22, 0.31, 0.7, 0.45],
      [-0.15, -0.025, 0.25, 0.4]
    ],
    evaluate: (v, d, a, b) =>
      solve([
        [(a * a) / 2 + a * b, (b * b) / 2, d - v * (a + b)],
        [a, b, -v]
      ])[0]
  },
  'vibrations/01': {
    method:
      'Integrate twice the kinetic energy of material points along a 0.7 m reference spring moving with a nonunit generalized speed.',
    samples: [
      [0.9, 1, 0.4],
      [0.24, 0.35, 1.25]
    ],
    evaluate: (m, a, b) => {
      const z = 0.18
      return integral((s) => (m / 0.7) * ((1 - s / 0.7) * a * z - (s / 0.7) * b * z) ** 2, 0, 0.7) / (z * z)
    }
  },
  'vibrations/06': {
    method:
      'Evaluate squared amplitudes of the zero, positive unit and negative unit corrections using complex magnitudes, then infer the vertex of the interpolating parabola.',
    samples: [
      [0.000021, 0.000015, 0.000009, -0.000004],
      [-0.000012, 0.000008, 0.000003, 0.000001]
    ],
    evaluate: (a, b, p, q) => {
      const response = (x: number) => Math.hypot(a + p * x, b + q * x) ** 2
      const [A, B] = solve([
        [-1, 1, 1, response(-1)],
        [0, 0, 1, response(0)],
        [1, 1, 1, response(1)]
      ])
      return -A / (2 * B)
    }
  },
  'vibrations/09': {
    method:
      'Decompose velocity into rigid and deformational modes using mass orthogonality. Compute the kinetic-energy share of the deformational mode at launch.',
    samples: [
      [1, 3, 0.7, 0.2],
      [4, 2, 0.4, -0.6]
    ],
    evaluate: (m, n, u, v) => {
      const [, q] = solve([
        [1, n, u],
        [1, -m, v]
      ])
      return (m * (q * n) ** 2 + n * (q * m) ** 2) / (m * u * u + n * v * v)
    }
  },
  'vibrations/12': {
    method:
      'For a nonunit bead amplitude compare integrated tension energy with integrated translational inertia. Evaluate the two string segments separately in physical coordinates.',
    samples: [
      [0.28, 0.52, 0.04, 0.016, 90],
      [0.75, 0.25, 0.015, 0.012, 50]
    ],
    evaluate: (a, b, m, r, T) => {
      const peak = 0.003
      const elastic = integral(() => T * (peak / a) ** 2, 0, a) + integral(() => T * (peak / b) ** 2, 0, b)
      const mass =
        integral((x) => r * ((peak * x) / a) ** 2, 0, a) +
        integral((x) => r * (peak * (1 - x / b)) ** 2, 0, b) +
        m * peak * peak
      return elastic / mass
    }
  },
  'machine/03': {
    method:
      'Calculate the elastic twist of each wire length under a unit axial load. Integrate the recovered force numerically along the added travel.',
    samples: [
      [4, 3, 0.024, 0.003, 78000000000, 0.004, 0.008],
      [7, 2, 0.04, 0.004, 81000000000, 0.009, 0.003]
    ],
    fromNames: ({ n, m, D, d, G, x, y }) => {
      const J = (Math.PI * d ** 4) / 32
      const compression = (N: number, H: number) => {
        const torque = H / 2,
          twist = (torque * Math.PI * H * N) / (G * J)
        return (twist * H) / 2
      }
      const k = 1 / (compression(n, D) + compression(m, 1.5 * D))
      return integrate((s) => k * s, x, x + y)
    }
  },
  'machine/06': {
    method:
      'Search for the preload center where the lower friction allowance and upper bolt allowance in preload units agree, then bisect for the first limit.',
    samples: [
      [9000, 1500, 0.22, 0.3, 22000],
      [2400, 900, 0.4, 0.18, 8000]
    ],
    fromNames: ({ A, S, c, u, B }) => {
      const shear = (P: number) => u * (P + c * A - A) - S
      const headroom = (P: number) => B - P - c * A
      const center = root((P) => shear(P) / u - headroom(P), 0, B)
      return root((d) => Math.min(shear(center - d), headroom(center + d)), 0, B)
    }
  },
  'machine/09': {
    method:
      'Use a trial pressure scale, integrate circumference times pressure over the physical radius, normalize to the specified load, then integrate torque.',
    samples: [
      [0.04, 2, 0.8, 1300, 0.25],
      [0.075, 0.6, 2.7, 2200, 0.17]
    ],
    fromNames: ({ a, p, q, F, u }) => {
      const strip = (r: number) => 2 * Math.PI * r * (p + ((q - p) * (r - a)) / a)
      const pressureScale = F / integrate(strip, a, 2 * a)
      return integrate((r) => r * u * pressureScale * strip(r), a, 2 * a)
    }
  },
  'machine/12': {
    method:
      'Find the zero central cost difference along the feasible line. A quadratic makes the symmetric difference exact for any fixed step.',
    samples: [
      [0.000045, 0.00003, 0.00002],
      [0.000018, 0.00001, 0.000025]
    ],
    fromNames: ({ e, a, b }) => {
      const cost = (x: number) => (x / a) ** 2 + ((e - x) / 2 / b) ** 2
      const d = e * 1e-4
      return root((x) => cost(x + d) - cost(x - d), d, e - d)
    }
  },
  'fea/03': {
    method:
      'Hold the same displacement across every model. Condense the true internal translation from a two-element assembly and compare end reactions.',
    samples: [
      [8000000, 2000000],
      [20000000, 30000000]
    ],
    fromNames: ({ a, b }) => {
      const L = 0.9,
        d = 0.0002,
        k = (2 * a) / L,
        l = (2 * b) / L
      const [xm, R] = solve([
        [k + l, 0, l * d],
        [l, 1, l * d]
      ])
      if (!(xm > 0 && xm < d)) throw Error('interface must lie inside the displacement interval')
      const coarse = ((a * 0.5 * L + b * 0.5 * L) * d) / L ** 2
      return (coarse - R) / R
    }
  },
  'fea/06': {
    method:
      'Superpose the continuum deflections due to the end force and an unknown end moment. Close the system by imposing the rotational spring law.',
    samples: [
      [24000, 1.2, 50, 2000],
      [120000, 0.8, 680, 360000]
    ],
    fromNames: ({ B, L, P, k }) => {
      const [rotation, moment] = solve([
        [1, -L / B, (P * L ** 2) / (2 * B)],
        [k, 1, 0]
      ])
      if (rotation <= 0 || moment >= 0) throw Error('unexpected spring moment')
      return (P * L ** 3) / (3 * B) + (moment * L ** 2) / (2 * B)
    }
  },
  'fea/09': {
    method:
      'Evaluate a tensor product of two-point Gauss rules on the square, exact for the separate quadratic factors. Subtract a separate center-point call.',
    samples: [
      [0.003, 0.2, 5600, 0.8],
      [0.011, 0.5, 920, 0.1]
    ],
    fromNames: ({ a, b, p, c }) => {
      const f = (x: number, y: number) => (((1 + x) * (1 - y)) / 4) * p * (1 + c * x) * a * (1 + b * y)
      const z = 1 / Math.sqrt(3)
      return f(-z, -z) + f(-z, z) + f(z, -z) + f(z, z) - 4 * f(0, 0)
    }
  },
  'fea/13': {
    method:
      'Solve the three-row saddle system for both displacements and the contact multiplier. Check feasibility separately.',
    samples: [
      [0.0004, 400000, 200000, 500, 50],
      [0.002, 60000, 120000, 720, 180]
    ],
    fromNames: ({ g, k, h, F, P }) => {
      const [x, y, R] = solve([
        [k, 0, 1, F],
        [0, h, -1, P],
        [1, -1, 0, g]
      ])
      if (!(R > 0 && Math.abs(x - y - g) < 1e-12)) throw Error('incorrect contact branch')
      return R
    }
  },
  'mechatronics/03': {
    method:
      'Fit position at three edge timestamps to a quadratic with the middle edge at zero. Check positive velocities at both ends.',
    samples: [
      [0.000005, 0.00042, 0.00036],
      [0.000012, 0.0031, 0.0038]
    ],
    fromNames: ({ a, b, d }) => {
      const [v, A] = solve([
        [-a, (a * a) / 2, -d],
        [b, (b * b) / 2, d]
      ])
      if (v - A * a <= 0 || v + A * b <= 0) throw Error('reversal in encoder record')
      return v
    }
  },
  'mechatronics/07': {
    method:
      'Bracket the sign change of the instantaneous power balance and integrate the two power records separately up to that instant.',
    samples: [
      [250, 80, 0.028],
      [120, 89, 0.12]
    ],
    fromNames: ({ P, B, T }) => {
      const returned = (t: number) => P * (1 - t / T)
      const at = root((t) => returned(t) - B, 0, T)
      return integrate(returned, 0, at) - integrate(() => B, 0, at)
    }
  },
  'mechatronics/09': {
    method:
      'Use two simultaneous balances with unknown original inertia and common resisting torque. Solve the resulting linear system.',
    samples: [
      [26, 14, 0.0028],
      [2.75, 2.1, 0.04]
    ],
    fromNames: ({ a, b, J }) =>
      solve([
        [a, -1, 0],
        [b, -1, -J * b]
      ])[1]
  },
  'mechatronics/14': {
    method:
      'Integrate thrust squared directly over physical time using independently expanded velocity and acceleration polynomials.',
    samples: [
      [0.24, 0.72, 7, 8, 2.5, 14],
      [0.055, 0.18, 2.8, 14, 0.7, 6]
    ],
    fromNames: ({ d, T, F, b, m, H }) =>
      integrate(
        (t) => {
          const v = d * ((30 * t ** 2) / T ** 3 - (60 * t ** 3) / T ** 4 + (30 * t ** 4) / T ** 5)
          const a = d * ((60 * t) / T ** 3 - (180 * t ** 2) / T ** 4 + (120 * t ** 3) / T ** 5)
          return (m * a + b * v + F) ** 2
        },
        0,
        T
      ) /
      (T * H * H)
  },
  'energy/03': {
    method:
      'Solve the independent first-law and reservoir entropy balances for rejected and extracted heat. Use an arbitrary 300 K reference.',
    samples: [
      [8200, 1.45, 0.9, 0.68],
      [48000, 1.26, 0.86, 0.42]
    ],
    fromNames: ({ Q, h, c, f }) => {
      const T = 300,
        D = f * Q * (1 - 1 / h)
      const [out, cold] = solve([
        [1, -1, Q],
        [1 / T, -1 / (T * c), D / T + Q / (T * h)]
      ])
      if (out <= Q || cold <= 0) throw Error('invalid branch')
      return cold
    }
  },
  'energy/06': {
    method:
      'Solve a three-row linear system for high bleed, low bleed and condenser return using conservation of total mass and both heater balances.',
    samples: [
      [280000, 1780000, 380000, 2100000],
      [410000, 1640000, 215000, 2030000]
    ],
    fromNames: ({ a, b, c, d }) => {
      const [high, low, remaining] = solve([
        [1, 1, 1, 1],
        [b, -a, -a, 0],
        [0, d, -c, 0]
      ])
      if (Math.min(high, low, remaining) <= 0) throw Error('invalid flow split')
      return low
    }
  },
  'energy/10': {
    method:
      'Find the capacity crossing numerically. Integrate metered pump and resistance power on each segment of the actual load curve.',
    samples: [
      [18000, 3000, 6000, 14400, 3],
      [7000, 4000, 1250, 7200, 2.4]
    ],
    fromNames: ({ C, a, b, T, p }) => {
      const load = (t: number) => C - a + ((a + b) * t) / T
      const power = (t: number) => Math.min(load(t), C) / p + Math.max(0, load(t) - C)
      const cross = root((t) => load(t) - C, 0, T)
      return integrate(power, 0, cross) + integrate(power, cross, T)
    }
  },
  'energy/12': {
    method:
      'Bisect the supplied pulse required for a forward inventory simulation to end at the opening reserve.',
    samples: [
      [8000000, 22000000, 12000000, 0.94, 0.98, 0.95, 0.89],
      [11000000, 15000000, 26000000, 0.87, 0.93, 0.96, 0.94]
    ],
    fromNames: ({ S, A, B, c, r, q, h }) =>
      root(
        (input) => {
          let inventory = S + c * input
          inventory *= r
          inventory -= A / h
          inventory *= q
          inventory -= B / h
          return inventory - S
        },
        0,
        10 * (S + A + B)
      )
  },
  'practice/03': {
    method:
      'Carry each full payment schedule forward to the third year by repeated annual compounding, then discount the difference and divide by nominal invoices.',
    samples: [
      [1.4, 0.12, 0.07],
      [0.65, 0.2, 0.035]
    ],
    fromNames: ({ p, f, i }) => {
      const A = 4200,
        B = p * A
      const sum = (payments: number[]) => payments.reduce((balance, x) => balance * (1 + i) + x, 0)
      const now = sum([A, B, 0]),
        retained = sum([(1 - f) * A, (1 - f) * B, f * (A + B)])
      return (now - retained) / (1 + i) ** 3 / (A + B)
    }
  },
  'practice/06': {
    method:
      'Reconstruct a complete nominal invoice from a trial price multiplier, deflate it once and solve for the reported real total.',
    samples: [
      [2, 5, 0.035, 0.8, 0.96],
      [7, 3, 0.06, 1.2, 0.94]
    ],
    fromNames: ({ a, b, i, v, z }) => {
      const price = 14,
        count = 1000,
        service = (price * count * a) / b
      return root(
        (change) =>
          ((1 + i) * service + v * count * price * (1 + change)) / (1 + i) - z * (service + price * count),
        -1,
        10
      )
    }
  },
  'practice/09': {
    method:
      'Enumerate both states and all terminal paths, including a negative first result, then bisect the fee until expected costs agree.',
    samples: [
      [0.18, 0.4, 0.9, 0.08],
      [0.04, 0.65, 0.76, 0.28]
    ],
    fromNames: ({ p, c, s, f }) =>
      root(
        (fee) => {
          let total = 0
          for (const [prob, loss, yes] of [
            [p, 1, s],
            [1 - p, 0, f]
          ]) {
            total += prob * (1 - yes) * (fee + loss)
            total += prob * yes * (1 - yes) * (2 * fee + loss)
            total += prob * yes * yes * (2 * fee + c)
          }
          return total - p
        },
        -1,
        1
      )
  },
  'practice/12': {
    method:
      'Minimize the maximum of the actual predicted finish times by ternary search over feasible continuous allocations.',
    samples: [
      [1200, 1000, 600, 0.7, 0.35],
      [560, 440, 150, 1.15, 0.7]
    ],
    fromNames: ({ a, b, T, r, s }) => {
      const finish = (x: number) => Math.max(a - r * x, b - s * (T - x))
      let l = 0,
        h = T
      for (let j = 0; j < 100; j++) {
        const u = (2 * l + h) / 3,
          v = (l + 2 * h) / 3
        if (finish(u) > finish(v)) l = u
        else h = v
      }
      return (l + h) / 2
    }
  },
  'capstone1/03': {
    method:
      'Build the full covariance sum for all ordered pairs of records, including the shared effects for distinct jobs on the same setup.',
    samples: [
      [5, 4, 1.2, 2.8],
      [8, 7, 3.1, 1.3]
    ],
    fromNames: ({ n, r, u, v }) => {
      const N = n * r
      let total = 0
      for (let i = 0; i < N; i++)
        for (let j = 0; j < N; j++) {
          if (i === j) total += v * v
          if (Math.floor(i / r) === Math.floor(j / r)) total += u * u
        }
      return total / (N * N)
    }
  },
  'capstone1/06': {
    method:
      'Assign explicit scores to each design, apply the same trial offset to both and solve for equality of the aggregate scores.',
    samples: [
      [0.65, 11, 8, 120000, 40000],
      [0.4, 30, 16, 20000, 90000]
    ],
    fromNames: ({ w, a, b, k, h }) => {
      const lead = (x: number) =>
        w * (50 + a - (k + h) * x) + (1 - w) * 40 - (w * (50 - k * x) + (1 - w) * (40 + b))
      return root(lead, 0, a / h)
    }
  },
  'capstone1/09': {
    method:
      'Numerically integrate the full position over the opening interval and subtract the constant-speed firmware estimate only after averaging.',
    samples: [
      [0.23, 0.8, 0.003, 0.007],
      [0.11, -2.2, 0.006, 0.012]
    ],
    fromNames: ({ v, a, d, T }) => integrate((t) => v * t + (a * t * t) / 2, d, d + T) / T - v * (d + T / 2)
  },
  'capstone1/13': {
    method:
      'Enumerate both latent defect states and all four independent potential detections. Sum the probabilities of all records with no actual detection.',
    samples: [
      [0.08, 0.85],
      [0.19, 0.45]
    ],
    fromNames: ({ p, s }) => {
      let sum = 0
      for (let bits = 0; bits < 64; bits++) {
        const states = Array.from({ length: 6 }, (_, i) => (bits >> i) & 1)
        const [a, b, j, k, m, n] = states
        if ((a && (j || k)) || (b && (m || n))) continue
        sum += states.reduce((z, h, i) => z * (h ? (i < 2 ? p : s) : 1 - (i < 2 ? p : s)), 1)
      }
      return sum
    }
  },
  'robotics/03': {
    method:
      'Solve the full three-component point-velocity system plus the condition selecting the point on the axis nearest the origin. The fourth unknown is pitch.',
    samples: [
      [3, 4, 0.4, -0.1, 0.22],
      [1.2, 0.5, -0.16, 0.32, -0.28]
    ],
    fromNames: ({ a, b, u, v, w }) =>
      solve([
        [0, 0, b, -a, -u],
        [0, 0, -a, -b, -v],
        [-b, a, 0, 0, -w],
        [a, b, 0, 0, 0]
      ])[2]
  },
  'robotics/07': {
    method:
      'Solve the five constrained stationarity equations with three joint rates and two task multipliers.',
    samples: [
      [0.28, 0.17, 0.11, 0.13, -0.02],
      [0.16, 0.25, 0.2, -0.09, 0.035]
    ],
    fromNames: ({ a, b, c, U, V }) =>
      solve([
        [1, 0, 0, a, 0, 0],
        [0, 1, 0, 0, b, 0],
        [0, 0, 2, c, c, 0],
        [a, 0, c, 0, 0, U],
        [0, b, c, 0, 0, V]
      ])[2]
  },
  'robotics/09': {
    method:
      'Recover tangential acceleration from the Cartesian trajectory near zero angle with a five-point second derivative. Sum the carriage moment, hub inertia torque and bearing offset.',
    samples: [
      [0.014, 1.2, 0.35, 0.08, 4, 1.8, 0.012],
      [0.026, 0.8, 0.24, -0.13, 6, -0.4, 0.018]
    ],
    fromNames: ({ J, m, r, v, w, a, b }) => {
      const y = (t: number) => (r + v * t) * Math.sin(w * t + (a * t * t) / 2)
      const h = 0.0002
      const acc = (-y(2 * h) + 16 * y(h) - 30 * y(0) + 16 * y(-h) - y(-2 * h)) / (12 * h * h)
      return J * a + m * r * acc + b * w
    }
  },
  'robotics/12': {
    method:
      'Advance a physical overlap command through 500 pairs of moves. Recover each settled force from the sum of the spring deflections per unit force.',
    samples: [
      [35000, 92000, 0.42, 0.00012],
      [48000, 15000, 0.75, 0.0003]
    ],
    fromNames: ({ k, h, r, d }) => {
      const compliance = 1 / k + 1 / h
      const target = 100
      let overlap = target * compliance
      for (let i = 0; i <= 1000; i++) {
        const error = overlap / compliance - target
        overlap -= (1 - r) * error * compliance
        overlap += i % 2 ? -d : d
        if (overlap <= 0) throw Error('contact opened')
      }
      return overlap / compliance - target
    }
  },
  'aero/03': {
    method:
      'Use endpoint hat functions for the physical pressure bias. Integrate their response coefficients numerically and invert the two-channel calibration.',
    samples: [
      [210, 0.021, -0.012],
      [440, -0.05, 0.027]
    ],
    fromNames: ({ q, u, v }) => {
      const h = (x: number) => 1 - x,
        g = (x: number) => x
      return solve([
        [integrate(h) / q, integrate(g) / q, u],
        [-integrate((x) => x * h(x)) / q, -integrate((x) => x * g(x)) / q, v]
      ])[0]
    }
  },
  'aero/07': {
    method:
      'Fit both incidence equations for two small equal changes in incidence. The unknowns are the section angular compliance and the induced-angle factor.',
    samples: [
      [4.1, 0.79, 4],
      [4.9, 0.41, 9]
    ],
    fromNames: ({ x, y, R }) => {
      const step = 0.03,
        l = x * step,
        h = (x + y) * step
      const [angle, k] = solve([
        [l, l / R, step],
        [h, h / (2 * R), step]
      ])
      if (k <= 0) throw Error('wrong downwash trend')
      return 1 / angle
    }
  },
  'aero/09': {
    method:
      'Solve for the three coefficients of a zero-intercept cubic from speed, edge gradient and total integrated velocity. Differentiate the fitted polynomial at zero.',
    samples: [
      [0.006, 0.0024, 19, 0.0000184],
      [0.012, 0.0066, 11, 0.0000179]
    ],
    fromNames: ({ d, D, U, m }) => {
      const [linear] = solve([
        [1, 1, 1, 1],
        [1, 2, 3, 0],
        [1 / 2, 1 / 3, 1 / 4, 1 - D / d]
      ])
      return (m * U * linear) / d
    }
  },
  'aero/13': {
    method:
      'Bisect package mass. Recompute the center from absolute chord stations and compare the shifted moment slope with the target.',
    samples: [
      [3.8, 0.16, 0.43, 0.08],
      [1.25, 0.12, 0.62, 0.09]
    ],
    fromNames: ({ m, b, d, s }) => {
      const old = 0.22
      return root((M) => -b + (m * old + M * (old + d)) / (m + M) - old + s, 0, 100 * m)
    }
  },
  'fracture/04': {
    method:
      'Recover frame and specimen energies separately from the trial load. Use a five-point second derivative of energy to locate the stationary release rate.',
    samples: [
      [3.4e-7, 1.1e-7, 0.014, 0.0005, 0.012],
      [7.9e-8, 6.8e-8, 0.025, 0.00013, 0.01]
    ],
    fromNames: ({ c, d, L, x, b }) => {
      const U = (a: number) => {
        const coupon = c * (1 + (a / L) ** 2),
          P = x / (coupon + d)
        return ((P * P * coupon) / 2 + (P * P * d) / 2) / b
      }
      const h = 0.001 * L
      const second = (a: number) => -U(a + 2 * h) + 16 * U(a + h) - 30 * U(a) + 16 * U(a - h) - U(a - 2 * h)
      return root(second, 0.1 * L, 0.95 * L) ** 2
    }
  },
  'fracture/07': {
    method:
      'Calibrate a fourth-power law with a trial original stress range, then integrate the inverse law using the square-root intensity at each quadrature point.',
    samples: [
      [0.0005, 0.001, 0.0018, 2.8e-9, 1.14],
      [0.0012, 0.0015, 0.0026, 1.9e-8, 0.82]
    ],
    fromNames: ({ a, b, c, v, r }) => {
      const stress = 55e6
      const K = (z: number, s: number) => s * Math.sqrt(Math.PI * z)
      const C = v / K(a, stress) ** 4
      const cycles = (lo: number, hi: number, s: number) => integrate((z) => 1 / (C * K(z, s) ** 4), lo, hi)
      return cycles(a, b, stress) + cycles(b, c, r * stress)
    }
  },
  'fracture/10': {
    method:
      'Expand the group counts to individual records. Traverse event times in order, integrating the previous survival level before updating the risk set.',
    samples: [
      [3, 2, 4, 6, 3600, 6000, 10800, 16200],
      [1, 5, 2, 4, 520, 1800, 3200, 5200]
    ],
    fromNames: ({ a, b, c, d, u, v, w, H }) => {
      const groups: [number, number, boolean][] = [
        [u, a, true],
        [v, b, false],
        [w, c, true],
        [H, d, false]
      ]
      const records = groups.flatMap(([time, n, event]) => Array.from({ length: n }, () => ({ time, event })))
      let prior = 0,
        survival = 1,
        result = 0
      for (const t of new Set(records.map((x) => x.time))) {
        result += (t - prior) * survival
        const risk = records.filter((x) => x.time >= t).length
        const fails = records.filter((x) => x.time === t && x.event).length
        survival *= 1 - fails / risk
        prior = t
      }
      return result
    }
  },
  'fracture/12': {
    method:
      'Enumerate all 32 binary component states. Accumulate the separate mission success probabilities with and without the connection and subtract.',
    samples: [
      [0.94, 0.83, 0.91, 0.86, 0.97],
      [0.72, 0.89, 0.81, 0.97, 0.93]
    ],
    fromNames: ({ a, b, c, d, r }) => {
      const ps = [a, b, c, d, r]
      let after = 0,
        before = 0
      for (let state = 0; state < 32; state++) {
        const bits = ps.map((_, i) => (state >> i) & 1)
        const prob = bits.reduce((q, v, i) => q * (v ? ps[i] : 1 - ps[i]), 1)
        const [A, B, C, D, R] = bits
        const straight = (A && C) || (B && D)
        if (straight) before += prob
        if (straight || (R && (A || B) && (C || D))) after += prob
      }
      return after - before
    }
  },
  'capstone2/03': {
    method:
      'Solve the independent cumulative arrival and scheduled service traces for their first intersection after the degraded phase, permitting a hypothetical overrun.',
    samples: [
      [1.2, 0.25, 800, 300, 1100],
      [0.42, 0.18, 2400, 1200, 3000]
    ],
    fromNames: ({ P, T, r, b, h }) => P - root((t) => b * T + h * (t - T) - r * t, T, 100 * P)
  },
  'capstone2/05': {
    method:
      'Recover the original quadratic from its two conjugate roots. Compute the loaded oscillation frequency from the discriminant of the changed characteristic equation.',
    samples: [
      [1.5, 0.5, 44, 6, 40],
      [0.45, 0.25, 71, 14, 53]
    ],
    fromNames: ({ m, M, w, a, u }) => {
      const k = m * (a * a + w * w),
        c = 2 * a * m,
        total = m + M
      const predicted = Math.sqrt(4 * total * k - c * c) / (2 * total)
      return (u + predicted) * (u - predicted)
    }
  },
  'capstone2/10': {
    method:
      'Fit the line of indicated position versus force at each temperature using arbitrary nonzero baseline load and independent intercepts. Compare calibrated slopes.',
    samples: [
      [-0.0001, 0.00065, 0.00013, 0.00105, 32, 1.01, 0.95],
      [0.00025, 0.00051, -0.00023, -0.000021, 16, 0.89, 1.08]
    ],
    fromNames: ({ x, y, u, v, P, c, h }) => {
      const slope = (a: number, b: number, gain: number) =>
        solve([
          [1, 7 * gain, a],
          [1, (7 + P) * gain, b]
        ])[1]
      return slope(u, v, h) - slope(x, y, c)
    }
  },
  'capstone2/14': {
    method:
      'Find the initial slope by integrating an extremal curvature from the upper left reading to the upper right reading. Locate its stationary point and integrate only to it.',
    samples: [
      [0.00008, 0.25, 0.000022, 0.000036, 0.000005, 0.002],
      [0.00006, 0.4, 0.000038, -0.000008, 0.000009, 0.002]
    ],
    fromNames: ({ L, H, A, B, d, M }) => {
      const at = (s: number, x: number) => A + d + integrate((t) => s - M * t, 0, x, 32)
      const slope = root((s) => at(s, H) - B - d, 0, M * H)
      const peak = root((x) => slope - M * x, 0, H)
      return L - at(slope, peak)
    }
  }
}

test('all 476 symbolic models have an independent physical benchmark', () => {
  assert.deepEqual(Object.keys(references).sort(), derivations.map((q) => q.course + '/' + q.week).sort())
})

for (const [name, model] of Object.entries(references)) {
  test(name + ' · ' + model.method, async () => {
    const [course, week] = name.split('/')
    const q = await deriveAt(course, week)!.read()
    const answer = readFormula(q.expected, q.variables)
    const order = q.variables.map((v) => v.name)
    const measured = new Set<string>()
    const supplied = q.samples.map(({ values }) => order.map((k) => values[k]))
    for (const args of [...model.samples, ...supplied]) {
      assert.equal(args.length, order.length)
      const params = Object.fromEntries(order.map((v, i) => [v, args[i]]))
      for (const v of q.positive) assert(params[v] > 0, name + ' requires ' + v + ' > 0')
      const reference = model.fromNames ? model.fromNames(params) : model.evaluate!(...args)
      const observed = substitute(answer.value, params)
      assert(Number.isFinite(observed) && Number.isFinite(reference), name + ' finite values')
      const error = abs(observed - reference)
      const bound = (model.tolerance ?? 1e-9) * Math.max(1e-8, abs(observed), abs(reference))
      assert(
        error <= bound,
        name + ' ' + JSON.stringify(params) + ' gives ' + observed + ' instead of ' + reference
      )
      measured.add(JSON.stringify(args))
    }
    assert(measured.size >= 2)
  })
}
