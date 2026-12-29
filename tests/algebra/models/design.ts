import assert from 'node:assert/strict'
const { abs } = Math
type Transform = (t: number) => number
function integral(f: Transform, lo = 0, hi = 1, panels = 2048) {
  assert(panels > 0 && panels % 2 === 0)
  const dx = (hi - lo) / panels
  let sum = f(lo) + f(hi)
  for (let i = 1; i < panels; i++) sum += (i % 2 === 1 ? 4 : 2) * f(lo + i * dx)
  return (sum * dx) / 3
}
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
export const references: Record<string, Reference> = {
  'machine/01': {
    method:
      'Vary moving mass at full drive force, integrating speed over the three distinct time intervals until the table advances by one pitch.',
    samples: [
      [0.24, 0.89, 0.22, 0.23, 0.18, 7, 84],
      [0.16, 0.42, 0.09, 0.38, 0.31, 20, 210],
    ],
    fromNames: ({ L, T, d, p, q, R, F }) => {
      assert(d < T && p + q < 1 && F > R)
      const t = T - d,
        up = p * t,
        down = q * t
      return root(
        (mass) => {
          const acceleration = (F - R) / mass,
            top = acceleration * up
          const x1 = integral((t) => acceleration * t, 0, up, 10)
          const x2 = integral(() => top, up, t - down, 10)
          const x3 = integral((t) => top * (1 - t / down), 0, down, 10)
          return x1 + x2 + x3 - L
        },
        1e-4,
        1e5,
      )
    },
  },
  'machine/02': {
    method:
      'Build an eight-point ensemble of independent symmetric errors. Interpolate its mean-square error as a quadratic and search for its stationary weight.',
    samples: [
      [0.8, 0.8, 4, 0.3, 0.3],
      [0.04, 0.08, 2, 0.05, 0.16],
    ],
    fromNames: ({ a, b, s, u, v }) => {
      const moments = (w: number) => {
        let m = 0
        for (const temp of [s, -s])
          for (const one of [u, -u])
            for (const two of [v, -v]) {
              const error = w * (a * temp + one) + (1 - w) * (-b * temp + two)
              m += error ** 2 / 8
            }
        return [w * w, w, 1, m]
      }
      const [A, B] = solve([moments(0), moments(0.5), moments(1)])
      assert(A > 0)
      return root((w) => 2 * A * w + B, 0, 1)
    },
  },
  'machine/04': {
    method:
      'Use the minimum permissible target and test both extreme builds, obtaining the mean and half-range from each pair of endpoint stresses.',
    samples: [
      [18, 3, 0.005, 1.8e6, 95e6, 175e6, 0.94],
      [75, 5, 0.008, 1.25e6, 172e6, 366e6, 0.81],
    ],
    fromNames: ({ F, e, d, s, A, M, q }) => {
      assert(q <= 1 && q * M > s * (F + 2 * e))
      const target = root((p) => p - e - F, 0, 1e6)
      const usage = (k: number, start: number) => {
        const low = s * start,
          high = s * (start + k * d)
        return (high - low) / (2 * A) + (high + low) / (2 * M)
      }
      return root((k) => Math.max(usage(k, target - e), usage(k, target + e)) - q, 0, 1e8)
    },
  },
  'machine/05': {
    method:
      'Simultaneously fit the common compliance and settlement as unknowns in the two separate preload records. Check positive compliance.',
    samples: [
      [0.0002, 0.04, 180e9, 0.00006, 13000, 9000],
      [0.0001, 0.02, 200e9, 0.0001, 18000, 8000],
    ],
    fromNames: ({ d, L, E, A, P, Q }) => {
      assert(P > Q && d * E * A * (P - Q) >= P * Q * L)
      const extension = (Q / A / E) * L
      const [compliance, settled] = solve([
        [P, 1, d],
        [Q, 1, d - extension],
      ])
      assert(compliance > 0 && settled >= 0 && settled < d)
      return settled
    },
  },
  'machine/07': {
    method:
      'Fit the rigid translation and rotation of four equal unit-stiffness pins to force and moment equilibrium, then locate the zero of the lower horizontal component.',
    samples: [
      [0.02, 0.045, 1200, 420, 0.07],
      [0.048, 0.04, 720, 920, 0.08],
    ],
    fromNames: ({ a, b, P, Q, x }) => {
      const pins = [
        [a, b],
        [a, -b],
        [-a, b],
        [-a, -b],
      ]
      return root(
        (y) => {
          const sum = (f: (x: number, y: number) => number) => pins.reduce((s, [x, y]) => s + f(x, y), 0)
          const [dx, , theta] = solve([
            [4, 0, sum((x, y) => -y), P],
            [0, 4, sum((x) => x), -Q],
            [sum((x, y) => -y), sum((x) => x), sum((x, y) => x * x + y * y), -x * Q - y * P],
          ])
          return dx + theta * b
        },
        -1,
        1,
      )
    },
  },
  'machine/08': {
    method:
      'Include both unilateral guide contacts in a piecewise force law. Find the equilibrium carriage coordinate and inspect which edge carries the force.',
    samples: [
      [1.5e6, 4e6, 0.00013, 0.00007, 80],
      [4e6, 9e5, 0.0004, 0.00015, 180],
    ],
    fromNames: ({ k, h, d, c, F }) => {
      assert(d > c && F < k * (d - c))
      const B = (x: number) => h * (Math.max(0, d - c - x) - Math.max(0, x - d - c))
      const x = root((x) => F + B(x) - k * x, -d, 2 * d)
      assert(x < d - c && x > 0)
      return B(x)
    },
  },
  'machine/10': {
    method:
      'Compare input torques through instantaneous kinetic-energy rates plus drag power at a common nonzero drum speed, with rotor storage upstream of losses.',
    samples: [
      [2.5, 5, 0.0012, 0.001, 0.025, 75, 5, 0.82],
      [5, 8, 0.0007, 0.005, 0.03, 110, 21, 0.91],
    ],
    fromNames: ({ a, b, J, I, r, w, F, e }) => {
      assert(a < b && e < 1 && e * J * a * b > I + (F * r) / w)
      const speed = 20
      const torque = (g: number, m: number) => {
        const slider = m * (r * speed) * (r * w) + F * r * speed
        const drum = I * speed * w
        const rotor = J * (speed * g) * (w * g)
        return (rotor + (slider + drum) / e) / (speed * g)
      }
      return root((m) => torque(a, m) - torque(b, m), 0, 1e4)
    },
  },
  'machine/11': {
    method:
      'Integrate usage over an artificial timed round trip. Recover the right support force from equilibrium at each quadrature station.',
    samples: [
      [0.5, 0.1, 0.45, 900, 3600, 30],
      [0.24, 0.14, 0.19, 1200, 6400, 14],
    ],
    fromNames: ({ L, a, b, F, C, n }) => {
      assert(a < b && b < L)
      const rate = (x: number) => {
        const [, right] = solve([
          [1, 1, F],
          [0, L, F * x],
        ])
        const revolutions = 1e6 * (C / right) ** 3
        return n / revolutions
      }
      const t = 7
      const forward = integral((u) => rate(a + ((b - a) * u) / t), 0, t, 24)
      const back = integral((u) => rate(b - ((b - a) * u) / t), 0, t, 24)
      return (2 * t) / (forward + back)
    },
  },
  'machine/13': {
    method:
      'Sum the probabilities of restoration on each attempt, including a single diagnosis and a wait only between attempts. Fit the specified ratio of mean times.',
    samples: [
      [50000, 240, 900, 140, 0.8, 0.96],
      [95000, 350, 780, 460, 0.64, 0.93],
    ],
    fromNames: ({ U, d, r, v, p, A }) => {
      assert(p < 1 && A < 1 && p * ((U * (1 - A)) / A - d) > r + v)
      return root(
        (wait) => {
          let downtime = 0,
            mass = 0
          for (let i = 1; i <= 150; i++) {
            const probability = p * (1 - p) ** (i - 1)
            downtime += probability * (d + i * (r + v) + (i - 1) * wait)
            mass += probability
          }
          assert(Math.abs(mass - 1) < 1e-12)
          return U / (U + downtime) - A
        },
        0,
        U,
      )
    },
  },
  'machine/14': {
    method:
      'Solve the four torque records simultaneously for the common preload plus bias contribution, the two reversing components, and the spring rate.',
    samples: [
      [0.25, 0.021, 4, 0.82, -0.2, 1.04, -0.014],
      [0.08, 0.045, 6, 0.42, 0.04, 0.63, 0.18],
    ],
    fromNames: ({ L, r, g, A, B, C, D }) => {
      assert(C + D > A + B)
      const leverage = (r * L) / g
      return solve([
        [1, 1, 0, 0, A],
        [1, -1, 0, 0, B],
        [1, 0, 1, leverage, C],
        [1, 0, -1, leverage, D],
      ])[3]
    },
  },
  'fea/01': {
    method:
      'Assemble a rigid translation and rotation about the load point, solve the unrestricted system and compare with the translation-only submatrix.',
    samples: [
      [0.4, 0.23, 3.1e6, 2.9e6, 180],
      [0.5, 0.25, 1e6, 1e6, 200],
    ],
    fromNames: ({ L, a, k, h, P }) => {
      assert(a < L)
      const K = k + h,
        H = -k * a + h * (L - a),
        B = k * a * a + h * (L - a) ** 2
      const [travel] = solve([
        [K, H, P],
        [H, B, 0],
      ])
      return travel - P / K
    },
  },
  'fea/02': {
    method:
      'Solve the forward two-free-node system repeatedly at prescribed end motions. Recover the left constrained residual and fit its target.',
    samples: [
      [1.5e6, 2.2e6, 1.9e6, 85, 35, 120],
      [3.4e6, 1.6e6, 2.8e6, -96, 40, 250],
    ],
    fromNames: ({ k, h, j, P, Q, R }) =>
      root(
        (s) => {
          const [mid] = solve([
            [k + h, -h, P],
            [-h, h + j, Q + j * s],
          ])
          return -k * mid + R
        },
        -0.1,
        0.1,
      ),
  },
  'fea/04': {
    method:
      'Integrate total potential energy with trial quadratic displacements. Fit a parabola to three such energies and return its stationary midpoint travel.',
    samples: [
      [0.28, 7.2e6, 55, -160, 0.00036, 0.00036],
      [0.6, 3.3e6, 0, 0, 0.00018, -0.00021],
    ],
    fromNames: ({ L, K, p, q, a, b }) => {
      const scale = 0.0001
      const record = (z: number) => {
        const energy = integral(
          (x) => {
            const s = x / L
            const u = 4 * scale * z * s * (1 - s)
            const elastic = (4 * scale * z * (1 - 2 * s)) / L - ((1 - s) * a + s * b)
            return 0.5 * K * elastic * elastic - ((1 - s) * p + s * q) * u
          },
          0,
          L,
          16,
        )
        return [z * z, z, 1, energy]
      }
      const [A, B] = solve([-1, 0, 1].map(record))
      assert(A > 0)
      return (-scale * B) / (2 * A)
    },
  },
  'fea/05': {
    method:
      'Assemble the two bar direction dyads in global coordinates. Apply unit horizontal force and invert its solved displacement.',
    samples: [
      [0.12, 7.4e6, 8e5],
      [1.5, 3.4e6, 1.9e6],
    ],
    fromNames: ({ m, k, h }) => {
      const length = Math.hypot(1, m)
      const x = 1 / length,
        y = m / length
      const [u] = solve([
        [k * x * x, k * x * y, 1],
        [k * x * y, h + k * y * y, 0],
      ])
      return 1 / u
    },
  },
  'fea/07': {
    method:
      'Use full three-dimensional isotropic elasticity. Fit the free transverse strain by requiring zero transverse stress and compare both three-dimensional strain energies.',
    samples: [
      [160e9, 0.22, 0.00021, 0.0003],
      [64e9, 0.25, 1 / 4096, -1 / 4096],
    ],
    fromNames: ({ E, v, a, b }) => {
      assert(v < 0.5)
      const shear = E / (2 * (1 + v)),
        bulk = E / (3 * (1 - 2 * v))
      const stress = (z: number) => {
        const mean = (a + b + z) / 3
        return [a, b, z].map((e) => 3 * bulk * mean + 2 * shear * (e - mean))
      }
      const free = root((z) => stress(z)[2], -0.1, 0.1)
      const energy = (z: number) => stress(z).reduce((sum, S, i) => sum + 0.5 * S * [a, b, z][i], 0)
      return energy(0) - energy(free)
    },
  },
  'fea/08': {
    method:
      'Recover the affine vertical field from vertex data and integrate its constant boundary traction on the two edges incident at node 1.',
    samples: [
      [0.06, 0.03, 0.005, 200e9, 0.3, 0.00004],
      [0.045, 0.042, 0.001, 70e9, 0.29, 0.00001],
    ],
    fromNames: ({ a, b, t, E, v, d }) => {
      assert(b < a && v < 0.5 && d / a < 0.01)
      const [, dx, dy] = solve([
        [1, 0, 0, 0],
        [1, a, 0, d],
        [1, b, a, 0],
      ])
      const sx = (E * v * dy) / (1 - v * v),
        tau = (E * dx) / (2 * (1 + v))
      const edge = (X: number, Y: number, atStart: boolean) =>
        integral((u) => t * (sx * Y - tau * X) * (atStart ? 1 - u : u), 0, 1, 12)
      return edge(a, 0, true) + edge(-b, -a, false)
    },
  },
  'fea/10': {
    method:
      'Interpolate the three signed results by a quadratic at spacings scaled to the finest spacing. Read the intercept directly.',
    samples: [
      [2, 0.00031, 0.000353, 0.00037],
      [3, -0.00038, -0.00026, -0.00023],
    ],
    fromNames: ({ r, x, y, z }) => {
      assert(r > 1)
      const [limit] = solve([
        [1, r * r, r ** 4, x],
        [1, r, r * r, y],
        [1, 1, 1, z],
      ])
      return limit - z
    },
  },
  'fea/11': {
    method:
      'Find the free nodal temperature by zeroing the weighted residual with numerical integration of the entire film. Check the sign against the continuum solution.',
    samples: [
      [0.04, 0.000055, 135, 1.8, 30],
      [0.2, 0.00005, 64, 0.9, 16],
    ],
    fromNames: ({ L, A, k, H, T }) => {
      const tip = root(
        (u) =>
          integral(
            (x) => {
              const gradient = (u - T) / L,
                temperature = T + x * gradient
              return (k * A * gradient) / L + (H * temperature * x) / L
            },
            0,
            L,
            12,
          ),
        -T,
        2 * T,
      )
      const exact = T / Math.cosh(L * Math.sqrt(H / (k * A)))
      assert(exact > 0 && exact < T)
      if (H * L * L > 6 * k * A) assert(tip < 0)
      else assert(tip > 0)
      return tip
    },
  },
  'fea/12': {
    method:
      'Assemble all four mass entries from integrated shape products. Constrain the left coordinate and compare squared frequencies using the same positive stiffness.',
    samples: [
      [0.6, 0.75, 0.75, 0.5, 0.042],
      [0.28, 0.37, 0.5, 0.91, 0.032],
    ],
    fromNames: ({ L, a, b, p, m }) => {
      assert(p < 1)
      const shape = (i: number, s: number) => (i === 0 ? 1 - s : s)
      const freq2 = (extra: number) => {
        const M = [0, 1].map((i) =>
          [0, 1].map(
            (j) =>
              integral(
                (x) => {
                  const s = x / L
                  return (a + (b - a) * s) * shape(i, s) * shape(j, s)
                },
                0,
                L,
                24,
              ) +
              extra * shape(i, p) * shape(j, p),
          ),
        )
        const total = M.flat().reduce((s, x) => s + x, 0)
        assert(Math.abs(total - ((L * (a + b)) / 2 + extra)) < 1e-12)
        return 1e6 / M[1][1]
      }
      return freq2(m) / freq2(0)
    },
  },
  'fea/14': {
    method:
      'Numerically integrate bore resultants for the two independent pressure basis functions. Fit their coefficients to the load vector and sample the pressure at the requested station.',
    samples: [
      [6200, 0, 0.015, 0.005],
      [8800, -3200, 0.012, 0.007],
    ],
    fromNames: ({ P, Q, r, t }) => {
      assert(Math.abs(Q) < 0.4 * P)
      const p = (x: number, skew: boolean) => Math.cos(x) ** 2 * (skew ? Math.sin(2 * x) : 1)
      const force = (projection: (x: number) => number, skew: boolean) =>
        integral((x) => r * t * p(x, skew) * projection(x), -Math.PI / 2, Math.PI / 2)
      const [scale, skewScale] = solve([
        [force(Math.cos, false), force(Math.cos, true), P],
        [force(Math.sin, false), force(Math.sin, true), Q],
      ])
      assert(Math.abs(skewScale) < scale)
      return scale * p(Math.PI / 4, false) + skewScale * p(Math.PI / 4, true)
    },
  },
  'fracture/01': {
    method:
      'Fit the clock rate and offset at every pair of sync bounds, enumerate the indicator delays and select the smallest elapsed reference time.',
    samples: [
      [12, 4, 15, 27.02, 19.04, 0.002, 0.003, 0.005],
      [64, 42, 490, 554.12, 532.1, 0.02, 0.03, 0.011],
    ],
    fromNames: ({ L, x, a, b, c, u, v, h }) => {
      assert(x < L && a + u < b - v)
      let minimum = Infinity
      for (const first of [a - u, a + u])
        for (const last of [b - v, b + v])
          for (const delay of [0, h]) {
            const [intercept, rate] = solve([
              [1, 0, first],
              [1, L, last],
            ])
            minimum = Math.min(minimum, c - delay - (intercept + rate * x))
          }
      return minimum
    },
  },
  'fracture/02': {
    method:
      'Apply a small common opening to two series springs. Vary the remaining section until the ratio of equilibrium forces agrees.',
    samples: [
      [0.00005, 0.075, 125e9, 8e-9, 0.8],
      [0.00014, 0.185, 180e9, 3e-8, 0.61],
    ],
    fromNames: ({ A, L, E, C, q }) => {
      assert(q < 1)
      const opening = 1e-5
      const force = (fraction: number) => {
        const k1 = 1 / C,
          k2 = (E * fraction * A) / L
        const travel = (k1 * opening) / (k1 + k2)
        return travel * k2
      }
      return root((lost) => force(1 - lost) / force(1) - q, 0, 1)
    },
  },
  'fracture/03': {
    method:
      'Compute the central-crack intensity and numerically match the sum of two opening contributions for the edge flaw.',
    samples: [
      [0.002, 145e6, 0, 1, 1.12],
      [0.003, 82e6, -16e6, 1.05, 1.18],
    ],
    fromNames: ({ L, S, r, c, e }) => {
      assert(S + r > 0)
      const central = c * S * Math.sqrt((Math.PI * L) / 2)
      const edge = (a: number, stress: number) => e * stress * Math.sqrt(Math.PI * a)
      return root((a) => edge(a, S) + edge(a, r) - central, 0, 0.1)
    },
  },
  'fracture/05': {
    method:
      'Recover the smooth reversed intercept from its interaction equation. Search for the sensitivity giving unit interaction for the second cycle.',
    samples: [
      [195e6, 60e6, 135e6, 55e6, 1.8, 690e6],
      [215e6, 78e6, 118e6, 82e6, 2.2, 760e6],
    ],
    fromNames: ({ A, m, a, n, k, S }) => {
      assert(k > 1 && S > Math.max(m, k * n))
      const reversed = root((R) => A / R + m / S - 1, A, 10 * A)
      const q = root((q) => ((1 - q) * a + q * k * a) / reversed + (k * n) / S - 1, 0, 1)
      assert(q > 0 && q < 1)
      return q
    },
  },
  'fracture/06': {
    method:
      'Use a definite reversal-count origin and solve for both power-law coefficients. Evaluate the elastic and plastic amplitudes at the intermediate reversal count.',
    samples: [
      [0.01, 0.00125],
      [0.006, 0.00052],
    ],
    fromNames: ({ u, v }) => {
      assert(v > u / 16 && v < u / 4)
      const reversals = 3000
      const [a, b] = solve([
        [reversals ** -0.25, reversals ** -0.5, u],
        [(256 * reversals) ** -0.25, (256 * reversals) ** -0.5, v],
      ])
      assert(a > 0 && b > 0)
      const elastic = a * (16 * reversals) ** -0.25
      const plastic = b * (16 * reversals) ** -0.5
      return plastic / (elastic + plastic)
    },
  },
  'fracture/08': {
    method:
      'Enumerate the joint outcomes of both inspectors in the hidden, exposed and sound groups. Condition on the double-negative outcome.',
    samples: [
      [0.2, 0.08, 0.95, 0.82, 0.022, 0.11],
      [0.02, 0.24, 0.65, 0.59, 0.04, 0.015],
    ],
    fromNames: ({ p, z, a, b, u, v }) => {
      assert([p, z, a, b, u, v].every((x) => x < 1))
      let all = 0,
        negative = 0,
        defect = 0
      for (const [mass, callA, callB, flawed] of [
        [p * z, 0, 0, 1],
        [p * (1 - z), a, b, 1],
        [1 - p, u, v, 0],
      ]) {
        for (const first of [false, true])
          for (const second of [false, true]) {
            const branch = mass * (first ? callA : 1 - callA) * (second ? callB : 1 - callB)
            all += branch
            if (!first && !second) {
              negative += branch
              defect += flawed * branch
            }
          }
      }
      assert(Math.abs(1 - all) < 1e-12)
      return defect / negative
    },
  },
  'fracture/09': {
    method:
      'Choose a fixed force and calibrate the stress-squared law at time zero. Numerically integrate instantaneous strain rate over the thinning history.',
    samples: [
      [0.00015, 1.1e-10, 8e-10, 240000],
      [0.00006, 1.3e-11, 1.5e-9, 120000],
    ],
    fromNames: ({ A, b, r, T }) => {
      assert(b * T < A)
      const force = 1500
      const coefficient = r / (force / A) ** 2
      return integral((t) => coefficient * (force / (A - b * t)) ** 2, 0, T)
    },
  },
  'fracture/11': {
    method:
      'Evaluate the two survival ratios on their original probability scale. Match the A ratio to the observed B mission ratio.',
    samples: [
      [4200000, 4200000, 600000, 600000, 1100000],
      [2800000, 1550000, 360000, 260000, 0],
    ],
    fromNames: ({ a, b, u, v, y }) => {
      assert(y >= 0 && a * a * v * (2 * y + v) >= b * b * u * u)
      const prob = (t: number, scale: number) => Math.exp(-((t / scale) ** 2))
      const goal = prob(y + v, b) / prob(y, b)
      return root((x) => prob(x + u, a) / prob(x, a) - goal, 0, 5 * a)
    },
  },
  'fracture/13': {
    method:
      'Enumerate the no-outage channel outcomes that deliver the record and the restoration path in the outage branch. Solve on the success scale.',
    samples: [
      [0.014, 0.045, 0.85, 0.65],
      [0.003, 0.018, 0.98, 0.97],
    ],
    fromNames: ({ a, b, d, p }) => {
      assert([a, b, d, p].every((s) => s < 1) && b * b < a && a < 1 - d * p)
      return root(
        (c) => {
          const both = (1 - b) * (1 - b),
            onlyOne = 2 * b * (1 - b)
          const delivered = (1 - c) * (both + onlyOne) + c * d * p
          return delivered - (1 - a)
        },
        0,
        1,
      )
    },
  },
  'fracture/14': {
    method:
      'Evaluate both force thresholds in a representative section, perturb depth in either direction and take a centered fourth-order derivative of their ratio.',
    samples: [
      [0.04, 0.011, 1.2, 0.000025],
      [0.055, 0.033, 0.42, 0.000045],
    ],
    fromNames: ({ W, a, b, d }) => {
      const scale = Math.min(a, W - a)
      assert(Math.abs(d) < 0.01 * scale)
      const ratio = (x: number) => {
        const t = 0.005
        const ligamentForce = 330e6 * t * (W - x)
        const factor = 1.08 * (1 + (b * x) / W)
        const openingForce = (32e6 * W * t) / (factor * Math.sqrt(Math.PI * x))
        return openingForce / ligamentForce
      }
      const h = scale * 1e-3
      const derivative =
        (ratio(a - 2 * h) - 8 * ratio(a - h) + 8 * ratio(a + h) - ratio(a + 2 * h)) / (12 * h)
      return (d * derivative) / ratio(a)
    },
  },
  'aero/01': {
    method:
      'Replace the resultant and couple by a single force at an ordinate giving the reported original moment, then take that force’s moment about the new point.',
    samples: [
      [0.28, 1.6, -0.052, 0.045, 0.019, 95, 0.04, 0.2],
      [0.6, 0, 0.021, 0.035, 0.022, 128, 0.07, 0.25],
    ],
    fromNames: ({ D, L, M, x, y, q, S, c }) => {
      const point = [0, M / D]
      const ccw = (point[0] - x) * L - (point[1] - y) * D
      return -ccw / q / S / c
    },
  },
  'aero/02': {
    method:
      'Assign model A an area, chord and speed. Match its Reynolds number in B, then use the original coefficient and the second run’s pressure and geometry.',
    samples: [
      [0.5, 1.8e-5, 1.8e-5, 1.2, 1.2, 0.076],
      [0.71, 1.82e-5, 1.79e-5, 1.24, 1.15, -0.09],
    ],
    fromNames: ({ r, a, b, p, q, M }) => {
      assert(r < 1)
      const chord = 0.25,
        span = 0.5,
        speed = 8
      const Re = (p * speed * chord) / a
      const coefficient = M / (0.5 * p * speed ** 2 * span * chord ** 2)
      const velocity = root((U) => (q * U * r * chord) / b - Re, 0, 40)
      return coefficient * 0.5 * q * velocity ** 2 * (span * r) * (chord * r) ** 2
    },
  },
  'aero/04': {
    method:
      'Project polar radial and tangential velocities into the cut normal, then integrate numerically in the physical height coordinate.',
    samples: [
      [7, 0.044, 0.045, 0.028],
      [15, 0.052, 0.58, 0.04],
    ],
    fromNames: ({ U, a, c, b }) => {
      assert(c > a)
      return integral(
        (y) => {
          const r = Math.hypot(c, y),
            theta = Math.atan2(y, c)
          const radial = U * (1 - (a / r) ** 2) * Math.cos(theta)
          const tangent = -U * (1 + (a / r) ** 2) * Math.sin(theta)
          return radial * Math.cos(theta) - tangent * Math.sin(theta)
        },
        0,
        b,
      )
    },
  },
  'aero/05': {
    method:
      'Fit circulation by matching the two independently reconstructed stagnation-pressure readings with velocity signs retained.',
    samples: [
      [0.21, 1.2, 15, 0.4, 60, 44],
      [0.37, 1.22, 9, 0.85, -59, -82],
    ],
    fromNames: ({ C, r, U, s, p, q }) => {
      assert(s < 1)
      const angle = Math.asin(s)
      const total = (theta: number, reading: number, gamma: number) =>
        reading + 0.5 * r * (-2 * U * Math.sin(theta) + gamma / C) ** 2
      return root((gamma) => total(angle, p, gamma) - total(-angle, q, gamma), -2 * U * C, 2 * U * C)
    },
  },
  'aero/06': {
    method:
      'Integrate each slope basis function through the coordinate mapping and thin-section loading. Solve for three basis coefficients using closure, lift and quarter-chord moment, then evaluate the slope at the trailing edge.',
    samples: [
      [0.02, 0.2, -0.01, Math.PI],
      [-0.03, -0.15, -0.008, Math.PI],
    ],
    fromNames: ({ a, l, m, p }) => {
      assert(p === Math.PI)
      const average = (f: (t: number) => number) => integral(f, 0, Math.PI)
      const basis = [0, 1, 2].map((j) => {
        const slope = (t: number) => Math.cos(j * t)
        const A0 = -average(slope) / p
        const A1 = (2 * average((t) => slope(t) * Math.cos(t))) / p
        const A2 = (2 * average((t) => slope(t) * Math.cos(2 * t))) / p
        const load = (t: number) =>
          2 * (A0 * (1 + Math.cos(t)) + (A1 * Math.sin(t) + A2 * Math.sin(2 * t)) * Math.sin(t))
        return [
          average((t) => 0.5 * slope(t) * Math.sin(t)),
          average(load),
          average((t) => (0.25 - 0.5 * (1 - Math.cos(t))) * load(t)),
        ]
      })
      const [A, B, C] = solve(
        [0, l - 2 * p * a, m].map((rhs, i) => [...basis.map((column) => column[i]), rhs]),
      )
      assert(Math.abs(A) + Math.abs(B) + Math.abs(C) < 0.15)
      return A + B * Math.cos(p) + C * Math.cos(2 * p)
    },
  },
  'aero/08': {
    method:
      'Integrate full laminar and turbulent strips on either side of each front. Average across span before differencing the two whole-face coefficients.',
    samples: [
      [0.5, 0.23, 0, 0.09, 0.0048, 0.0031],
      [0.75, 0.3, 0.07, 0.18, 0.0035, 0.001],
    ],
    fromNames: ({ L, m, s, d, a, b }) => {
      assert(m < L && b < a && m + s - d > 0 && m + s + d < L)
      const laminar = (x: number) => 0.002 - (0.0007 * x) / L
      const turbulent = (x: number) => laminar(x) + a - (b * x) / L
      const section = (x: number) => (integral(laminar, 0, x, 16) + integral(turbulent, x, L, 16)) / L
      return integral((f) => section(m + s + (2 * f - 1) * d), 0, 1, 24) - section(m)
    },
  },
  'aero/10': {
    method:
      'Integrate outgoing volume and momentum fluxes. Choose a matched inlet width, add the pressure force, then search for the measured drag.',
    samples: [
      [0.37, 1.21, 8, 0.28, 1.15],
      [0.94, 1.15, 14, 0.2, 3],
    ],
    fromNames: ({ D, r, U, d, p }) => {
      assert(d < 1)
      return root(
        (h) => {
          const u = (y: number) => U * (1 - d * (1 - y / h))
          const incomingWidth = (2 * integral(u, 0, h, 24)) / U
          const incoming = r * incomingWidth * U ** 2
          const outgoing = 2 * integral((y) => r * u(y) ** 2, 0, h, 24)
          const pressure = 2 * integral((y) => p * (1 - (y / h) ** 2), 0, h, 24)
          return incoming - outgoing + pressure - D
        },
        1e-8,
        1,
      )
    },
  },
  'aero/11': {
    method:
      'Fit subsonic Mach number to the two temperature readings using the stagnation relation. Reconstruct density and speed separately to form kinetic pressure.',
    samples: [
      [99500, 292.4, 292.24, 0.6, 1.4],
      [100600, 301.2, 301.08, 0.85, 1.4],
    ],
    fromNames: ({ p, a, b, r, g }) => {
      assert(r < 1 && g > 1 && r * a < b && b < a)
      const T = (M: number) => a / (1 + ((g - 1) * M * M) / 2)
      const mach = root((M) => T(M) + r * (a - T(M)) - b, 0, 1)
      assert(mach > 0 && mach < 1)
      const R = 287.05
      const speed = mach * Math.sqrt(g * R * T(mach)),
        density = p / (R * T(mach))
      return 0.5 * density * speed ** 2
    },
  },
  'aero/12': {
    method:
      'Recover each steady descent angle and along-path speed, then integrate ground motion over equal height losses. Vary headwind until the two ranges agree.',
    samples: [
      [3.8, 5.7, 7.6, 4.8],
      [6.5, 7.2, 12, 11.4],
    ],
    fromNames: ({ u, v, a, b }) => {
      assert(u < v && a > b)
      const range = (horizontal: number, ratio: number, wind: number) => {
        const gamma = Math.atan2(1, ratio)
        const speed = horizontal / Math.cos(gamma)
        const duration = 5 / (speed * Math.sin(gamma))
        return integral(() => horizontal - wind, 0, duration, 12)
      }
      return root((w) => range(u, a, w) - range(v, b, w), 0, u)
    },
  },
  'aero/14': {
    method:
      'Recover separate reference forces at each pressure, a common force drift and one coefficient change by solving all four observation equations together.',
    samples: [
      [0.74, 0.68, 0.642, 0.6, 165, 105, 0.07],
      [1.11, 1.18, 1.28, 1.21, 148, 170, 0.096],
    ],
    fromNames: ({ a, b, c, d, p, q, S }) => {
      assert(p !== q)
      return solve([
        [1, 0, 0, 0, a],
        [1, 0, 1, p * S, b],
        [0, 1, 2, q * S, c],
        [0, 1, 3, 0, d],
      ])[3]
    },
  },
}
