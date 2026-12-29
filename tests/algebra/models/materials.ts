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
  'chemistry/02': {
    method:
      'Bracket the short-line count by zero and all counts, fitting the sum of individual photon energies.',
    samples: [
      [
        3.5e-7,
        7.1e-7,
        6.62607015e-34 * 299792458 * (3e10 / 3.5e-7 + 1e10 / 7.1e-7),
        4e10,
        6.62607015e-34,
        299792458,
      ],
      [
        420e-9,
        505e-9,
        6.62607015e-34 * 299792458 * (1e9 / 420e-9 + 9e9 / 505e-9),
        1e10,
        6.62607015e-34,
        299792458,
      ],
    ],
    fromNames: ({ a, b, E, N, h, c }) => {
      assert(a < b && Number.isSafeInteger(N))
      const count = root((k) => k * h * (c / a) + (N - k) * h * (c / b) - E, 0, N)
      assert(count > 0 && count < N && Math.abs(count - Math.round(count)) < 1e-3)
      return Math.round(count) / N
    },
  },
  'chemistry/03': {
    method:
      'Reconstruct symmetric bond vectors in the molecular plane. Vary the field until the axial resultant vanishes.',
    samples: [
      [2.1e-30, 0.3, 1.2e-30, 3.5e-39],
      [1.2e-30, 0.98, 2.36e-30, 5e-39],
    ],
    fromNames: ({ p, c, q, a }) => {
      assert(c < 1)
      const theta = Math.acos(c)
      const pair = [theta, -theta]
      assert.equal(
        pair.reduce((sum, t) => sum + p * Math.sin(t), 0),
        0,
      )
      const span = (2 * p + q) / a
      return root((E) => pair.reduce((sum, t) => sum + p * Math.cos(t), a * E - q), -span, span)
    },
  },
  'chemistry/04': {
    method:
      'Recover the two product amounts directly from the unreacted A and B inventories, then count products.',
    samples: [
      [1.2, 1.6, 0, 0.4],
      [8, 7, 1, 1.2],
    ],
    fromNames: ({ a, b, x, y }) => {
      assert(x >= 0 && y >= 0)
      const [P, Q] = solve([
        [1, 2, a - x],
        [2, 1, b - y],
      ])
      assert(P > 0 && Q > 0)
      return P / (P + Q)
    },
  },
  'chemistry/05': {
    method:
      'Count all wet moles first. Remove vapor moles from that combined inventory to model the analyzer.',
    samples: [
      [99000, 0.005, 270, 90000, 0.005, 305, 1800],
      [100000, 0.009, 313, 97000, 0.009, 313, 3000],
    ],
    fromNames: ({ p, a, t, q, b, u, w }) => {
      assert(q > w)
      const R = 8.314462618
      const tracer = (p * a) / (R * t)
      const total = tracer + (q * b) / (R * u)
      const vapor = (w * b) / (R * u)
      return tracer / (total - vapor)
    },
  },
  'chemistry/07': {
    method: 'Fit the common leak in watts and common fusion energy in joules as separate unknowns.',
    samples: [
      [160, 80, 90, 180, 0.1],
      [95, 65, 230, 370, 0.3],
    ],
    fromNames: ({ P, Q, t, u, m }) => {
      assert(P > Q && u > t && P * t <= Q * u)
      const [loss, energy] = solve([
        [t, 1, P * t],
        [u, 1, Q * u],
      ])
      assert(loss >= -1e-10 && loss < Q)
      return energy / m
    },
  },
  'chemistry/08': {
    method:
      'Vary moles split. Recount unconverted formula units, individual ions and intact molecules until the depression agrees.',
    samples: [
      [0.8, 0.006, 0.003, 0.12, 1.86, 0.1],
      [1, 0.01, 0.002, 0.1, 1.9, 0.124],
    ],
    fromNames: ({ m, n, s, M, k, d }) => {
      const total = s / M
      const split = root((x) => (k * (total - x + 3 * x + n)) / m - d, 0, total)
      assert(split > 0 && split < total)
      return split / total
    },
  },
  'chemistry/09': {
    method:
      'Fit both coefficients directly to unnormalized rates and bracket the root where the quadratic share reaches one half.',
    samples: [
      [1, 2, 0.08, 0.22],
      [0.008, 0.024, 0.0005, 0.0021],
    ],
    fromNames: ({ x, y, r, s }) => {
      assert(x < y)
      const [linear, quadratic] = solve([
        [x, x * x, r],
        [y, y * y, s],
      ])
      assert(linear > 0 && quadratic > 0)
      return root((z) => (quadratic * z * z) / (linear * z + quadratic * z * z) - 0.5, x / 1e4, y * 1e4)
    },
  },
  'chemistry/11': {
    method:
      'Start with a nominal one-liter solution and vary incoming volume, including dilution in both final concentrations.',
    samples: [
      [0.02, 0.002, 120, 0.2],
      [0.008, 0.005, 60, 6],
    ],
    fromNames: ({ h, a, b, q }) => {
      assert(q > a / h)
      return root(
        (v) => {
          const volume = 0.001 + v
          const acid = (h - b * v) / volume,
            base = (a + b * v) / volume
          return base / acid - q
        },
        0,
        (0.999999 * h) / b,
      )
    },
  },
  'chemistry/12': {
    method:
      'Solve independent first- and second-law equations for positive heat input and rejection per cycle.',
    samples: [
      [500, 300, 240, 0],
      [380, 300, 35, 0.2],
    ],
    fromNames: ({ H, C, W, s }) => {
      assert(H > C && s >= 0)
      const [input, rejected] = solve([
        [1, -1, W],
        [-1 / H, 1 / C, s],
      ])
      assert(rejected > 0 && input > W)
      return input
    },
  },
  'chemistry/14': {
    method:
      'Fill a chosen fraction of the core with cells, count shared sites and match the resulting coated mass.',
    samples: [
      [0.013, 0.006, 0.001, 0.00001, 1800, 4.05e-10, 0.027, 6.02214076e23],
      [0.17, 0.012, 0.002, 0.000025, 2600, 3.61e-10, 0.0635, 6.02214076e23],
    ],
    fromNames: ({ m, A, h, t, r, a, M, N }) => {
      const cells = (A * h) / a ** 3
      const voidFraction = root(
        (f) => {
          const atoms = cells * (1 - f) * (8 / 8 + 6 / 2)
          return (atoms / N) * M + r * A * t + r * A * t - m
        },
        0,
        1,
      )
      assert(voidFraction > 0 && voidFraction < 1)
      return voidFraction
    },
  },
  'materials/01': {
    method:
      'Solve directly for both cross sections from mass and the net force at a small imposed travel. Weigh just tie A.',
    samples: [
      [0.4, 0.25, 130e9, 1650, 80e9, 2700, 75e6],
      [1, 1.5, 115e9, 2200, 195e9, 7800, 50e6],
    ],
    fromNames: ({ L, m, E, r, G, s, k }) => {
      const d = 1e-4 * L
      const [A, B] = solve([
        [r * L, s * L, m],
        [(E * d) / L, (G * d) / L, k * d],
      ])
      assert(A > 0 && B > 0 && E / r > G / s)
      return (r * L * A) / m
    },
  },
  'materials/02': {
    method:
      'Choose a common (200) reflection. Weigh the same number of conventional cells before and after, and compare the measured mass loss.',
    samples: [
      [7900, 7860, 1.51e-10, 1.38e-10, 0.45, 0.411],
      [2690, 2693, 1.2e-10, 1.5e-10, 0.36, 0.451],
    ],
    fromNames: ({ p, r, a, b, x, y }) => {
      assert(x < 1 && y < 1)
      const n = 1e6
      const initialLength = n * 2 * (a / (2 * x))
      const secondLength = n * 2 * (b / (2 * y))
      const firstMass = p * initialLength ** 3
      const finalMass = r * secondLength ** 3
      assert(finalMass <= firstMass)
      return (firstMass - finalMass) / firstMass
    },
  },
  'materials/04': {
    method:
      'Increase the second tensile stress until the absolute resolved shear reaches its critical value, without preselecting the sign of slip.',
    samples: [
      [95e6, 0.12, 0.32, -5e6, 16e6],
      [75e6, 0.28, 0.36, 0, 30e6],
    ],
    fromNames: ({ S, f, g, r, T }) => {
      assert(f <= 0.5 && g <= 0.5 && Math.abs(r + f * S) < T)
      return root((p) => Math.abs(r + f * S - g * p) - T, 0, (2 * T) / g)
    },
  },
  'materials/06': {
    method:
      'Track the solvent rather than the solute. Solve both two-phase inventories on the solvent basis before and after withdrawal.',
    samples: [
      [2.3, 0.09, 0.36, 0.24, 0.2, 0.05, 0.82],
      [0.6, 0.24, 0.72, 0.26, 0.84, 0.18, 0.85],
    ],
    fromNames: ({ m, a, b, c, r, h, k }) => {
      assert(h < a && a < c && c < b && b < k && k < 1 && r < 1)
      const [solid, liquid] = solve([
        [1, 1, m],
        [1 - a, 1 - b, m * (1 - c)],
      ])
      const retained = liquid * (1 - r)
      const [alpha, beta] = solve([
        [1, 1, solid + retained],
        [1 - h, 1 - k, (1 - a) * solid + (1 - b) * retained],
      ])
      assert(alpha > 0 && beta > 0)
      return beta
    },
  },
  'materials/07': {
    method:
      'Use total mass, total carbon and the split of untransformed austenite to find the original ferrite, pearlite and retained amounts on a unit-mass basis.',
    samples: [
      [0.0002, 0.0076, 0.0027, 0.05, 0.2],
      [0.0002, 0.0076, 0.0062, 0.2, 0.15],
    ],
    fromNames: ({ a, b, c, r, M }) => {
      assert(a < c && c < b && b < 1 && r < 1)
      const [ferrite, pearlite, retained] = solve([
        [1, 1, 1, 1 - M],
        [a, b, b, c - b * M],
        [0, 0, 1 - r, r * M],
      ])
      assert([ferrite, pearlite, retained].every((m) => m > 0))
      return pearlite / (1 - ferrite)
    },
  },
  'materials/08': {
    method:
      'Subtract two possible frame deflections pointwise. Locate the gauge strain crossing for each and verify the same load.',
    samples: [
      [3e-8, 8e-8, 0.00045, 0.05, 0.002, 0.00002],
      [9e-8, 1.7e-7, 0.0002, 0.06, 0.0015, 0.000018],
    ],
    fromNames: ({ p, q, d, L, e, A }) => {
      assert(p < q)
      const estimate = (C: number) => {
        const elastic = (F: number) => (p * F - C * F) / L
        const later = (F: number) => (q * F - d - C * F) / L
        return root((F) => later(F) - elastic(F) - e, 0, 1e6) / A
      }
      const measured = estimate(0.2 * p)
      assert(Math.abs(estimate(0.6 * p) / measured - 1) < 1e-12)
      return measured
    },
  },
  'materials/10': {
    method:
      'Recover two cycle counts from the total time and usage equations. Convert just the severe count back to elapsed time.',
    samples: [
      [4, 17, 24000, 220000, 2400, 0.3],
      [23, 12, 1.7e5, 4e5, 3100, 0.19],
    ],
    fromNames: ({ a, b, H, L, T, d }) => {
      assert(d < 1 && a !== b && L > H && a / H > b / L)
      const [severe, mild] = solve([
        [1 / a, 1 / b, T],
        [1 / H, 1 / L, d],
      ])
      assert(severe > 0 && mild > 0)
      return severe / a / T
    },
  },
  'materials/11': {
    method:
      'Step the Maxwell specimen through three ramps or holds and its final elastic recovery. Match the unloaded strain by varying viscosity.',
    samples: [
      [3e6, 3e6, 12, 4, 3, 0.002],
      [2e6, 4e6, 2, 4, 2, 0.0002],
    ],
    fromNames: ({ S, P, a, b, c, e }) => {
      const E = 2e9
      const residual = (eta: number) => {
        let strain = 0
        for (const [start, end, time] of [
          [0, S, a],
          [S, S, b],
          [S, -P, c],
          [-P, 0, 0],
        ]) {
          strain += (end - start) / E
          if (time) strain += integral((t) => (start + ((end - start) * t) / time) / eta, 0, time, 12)
        }
        return strain
      }
      return root((eta) => residual(eta) - e, 1e6, 1e16)
    },
  },
  'materials/12': {
    method:
      'Vary actual contraction until the tension from ceramic mechanical strain equals the tension from spring travel after taking up slack.',
    samples: [
      [0.32, 0.000032, 260e9, 6.7e-6, 40, 0.000014, 36e6],
      [0.085, 0.00012, 150e9, 8.2e-6, 72, 0.000041, 52e6],
    ],
    fromNames: ({ L, A, E, a, t, g, k }) => {
      const free = a * t * L
      assert(g < free)
      const shorten = root((d) => E * A * (a * t - d / L) - k * Math.max(0, d - g), 0, free)
      return (k * (shorten - g)) / A
    },
  },
  'materials/14': {
    method:
      'Fit a common assembled mass first. Use the area that remains for A to compute its elastic travel under the given force.',
    samples: [
      [0.55, 4200, 2600, 70e9, 7800, 165e6, 0.043],
      [0.8, 7000, 2750, 72e9, 7900, 150e6, 0.093],
    ],
    fromNames: ({ L, F, r, E, s, S, m }) => {
      const B = root((area) => S * area - F, 0, 0.1)
      const bareB = s * L * B
      assert(m < bareB)
      const A = root((area) => r * area * L + m - bareB, 0, 0.1)
      const strain = F / A / E
      return strain * L
    },
  },
  'graphics/01': {
    method:
      'Use force equilibrium to set the front reaction at the acceptance limit. Vary payload position until the moment about the rear pad vanishes.',
    samples: [
      [0.54, 220, 0.28, 80, 53, 0.24, 0.16],
      [0.31, 105, 0.13, 75, 28, 0.12, 0.23],
    ],
    fromNames: ({ L, W, b, P, T, h, r }) => {
      assert(b < L && r < 1)
      const front = (1 - r) * (W + P)
      return root((d) => L * front - W * b - T * h - P * (L + d), 0, 10 * L)
    },
  },
  'graphics/02': {
    method:
      'Solve a joint system for a shared front-view height and the two points in plan. Use the height to traverse each edge separately.',
    samples: [
      [1 / 32, 1 / 32, 1 / 32, 1 / 64, 3 / 64, 1 / 32, 1 / 32],
      [0.028, 0.042, 0.032, 0.041, 0.025, 0.011, 0.025],
    ],
    fromNames: ({ a, b, c, d, e, f, g }) => {
      assert(b < a + c)
      const [height, A, B] = solve([
        [a + c, 0, 0, a * b],
        [d - e, a, 0, a * d],
        [g - f, 0, c, c * f + b * (g - f)],
      ])
      assert(height > 0 && height < a)
      return B - A
    },
  },
  'graphics/04': {
    method:
      'Enumerate both actual coordinates and both actual pad widths at every tolerance corner. Search the nominal width at which the smaller gap touches the requirement.',
    samples: [
      [0.02, 0.12, 0.00032, 0.00011, 0.003, 0.0002, 0.001],
      [0.03, 0.052, 0.00004, 0.00003, 0.001, 0.00008, 0.0005],
    ],
    fromNames: ({ a, b, u, v, e, t, g }) => {
      const gap = (w: number) => {
        let worst = Infinity
        for (const x of [a - u, a + u])
          for (const y of [b - v, b + v])
            for (const width of [w - t, w + t]) {
              const center = (x + y) / 2 + e
              worst = Math.min(worst, center - width / 2 - x, y - center - width / 2)
            }
        return worst - g
      }
      assert(gap(t) > 0)
      return root(gap, t, b - a)
    },
  },
  'graphics/05': {
    method:
      'Fit the three coefficients of an affine height field using the measured coordinates. Remove its value from the machine reading.',
    samples: [
      [0.18, 0.12, 0, -1e-5, 12e-6, 0.18, 0.06, -4e-6],
      [0.15, 0.1, 8e-6, 8e-6, 8e-6, 0.1, 0.15, 6e-6],
    ],
    fromNames: ({ L, W, a, b, c, X, Y, p }) => {
      assert(X / L + Y / W > 1)
      const [sx, sy, z] = solve([
        [0, 0, 1, a],
        [L, 0, 1, b],
        [0, W, 1, c],
      ])
      return p - (sx * X + sy * Y + z)
    },
  },
  'graphics/07': {
    method:
      'For a trial band width use every pair of stations to bound the admissible slope. Search the first width with nonempty intersection of these intervals.',
    samples: [
      [0.24, 0.12, 1e-6, 24e-6, 5e-6, 3e-6],
      [0.3, 0.07, -4e-6, 18e-6, 11e-6, 4e-6],
    ],
    fromNames: ({ L, x, a, b, c, u }) => {
      assert(x < L && b > a + ((c - a) * x) / L + 2 * u)
      const stations = [0, x, L],
        reading = [a, b, c]
      return root(
        (width) => {
          let low = -Infinity,
            high = Infinity
          for (let i = 0; i < 3; i++)
            for (let j = i + 1; j < 3; j++) {
              const dy = reading[j] - reading[i],
                dx = stations[j] - stations[i]
              low = Math.max(low, (dy - 2 * u - width) / dx)
              high = Math.min(high, (dy + 2 * u + width) / dx)
            }
          return high - low
        },
        0,
        Math.max(a, b, c) - Math.min(a, b, c),
      )
    },
  },
  'graphics/08': {
    method:
      'Enumerate bore A at each diameter limit with both directions of each location error along the line of centers. Compare actual wall coordinates.',
    samples: [
      [0.032, 0.016, 0.01605, 0.01203, 0.00008, 0.00013],
      [0.013, 0.006, 0.00608, 0.009, 0.00006, 0.00007],
    ],
    fromNames: ({ p, a, b, d, T, U }) => {
      assert(a < b)
      let min = Infinity
      for (const D of [a, b])
        for (const s of [-1, 1])
          for (const t of [-1, 1]) {
            const centerA = (s * (T + D - a)) / 2
            const centerB = p + (t * U) / 2
            min = Math.min(min, centerB - d / 2 - (centerA + D / 2))
          }
      assert(min > 0)
      return min
    },
  },
  'graphics/09': {
    method:
      'Build the sketch from the first leftmost arc to the last rightmost arc at a trial pitch. Fit the remaining width to the second outer land.',
    samples: [
      [0.15, 3, 0.01, 0.002, 0.5],
      [0.18, 5, 0.01, 0.004, 2],
    ],
    fromNames: ({ W, n, L, R, r }) => {
      assert(Number.isInteger(n) && n >= 2 && W > n * (L + 2 * R))
      return root(
        (pitch) => {
          const gap = pitch - L - 2 * R
          let arc = r * gap + R
          for (let i = 1; i < n; i++) arc += pitch
          return W - (arc + L + R) - r * gap
        },
        L + 2 * R,
        W,
      )
    },
  },
  'graphics/11': {
    method:
      'Find carriage contact with the gate plane and the instant the gate first clears the gap by independent event searches.',
    samples: [
      [0.28, 0.2, 0.15, 0.12, 0.02],
      [0.1, 0.38, 0.27, 0.032, 0.002],
    ],
    fromNames: ({ a, u, v, h, g }) => {
      assert(a * v > u * (h + g) && u !== v)
      const reaches = root((t) => u * t - a, 0, 100)
      const lifts = root((t) => v * t - h - g, 0, 100)
      return root((delay) => reaches - delay - lifts, 0, reaches)
    },
  },
  'graphics/12': {
    method:
      'Issue pads to individual assemblies in order, consuming old stock where it is compatible. Compare the new balance with required spares.',
    samples: [
      [24, 6, 8, 3, 2, 6, 34, 55],
      [35, 25, 4, 4, 3, 10, 77, 30],
    ],
    fromNames: ({ N, k, a, p, b, r, o, n }) => {
      assert([N, k, a, p, b, r, o, n].every(Number.isInteger))
      assert(k < N && p >= 2 && o < k * a && n < (N - k) * p * b)
      let old = o,
        current = n
      for (let i = 1; i <= N; i++)
        if (i <= k) {
          for (let j = 0; j < a; j++)
            if (old > 0) old--
            else current--
        } else for (let j = 0; j < p; j++) current -= b
      return r - current
    },
  },
  'graphics/14': {
    method:
      'Touch either side of the pin with the bore wall. Transform both possible screw locations into the fixed frame and place the wall beyond every driver edge.',
    samples: [
      [0.00614, 0.00598, 0.00009, 0.00007, 0.0045, 0.0007],
      [0.0243, 0.02396, 0.00021, 0.00008, 0.011, 0.002],
    ],
    fromNames: ({ D, d, T, U, R, g }) => {
      assert(D > d)
      let wall = -Infinity
      for (const side of [-1, 1])
        for (const bore of [-T / 2, T / 2])
          for (const screw of [-U / 2, U / 2]) {
            const plate = (side * d) / 2 - (side * D) / 2 - bore
            const driverEdge = plate + screw + R
            wall = Math.max(wall, driverEdge + g)
          }
      return wall
    },
  },
  'manufacture/01': {
    method:
      'For trial radial stock find the allowable intervals for the final axis from both walls of each circle. Locate the last nonempty intersection.',
    samples: [
      [0.079, 0.075, 0.034, 0.039, 0.0012],
      [0.04, 0.037, 0.018, 0.021, 0.00025],
    ],
    fromNames: ({ B, D, b, d, e }) => {
      assert(b < d && d < D && D < B && Math.abs(B - D - d + b) < 2 * e && 2 * e < B - D + d - b)
      const overlap = (stock: number) => {
        const left = Math.max(0, -B / 2 + D / 2 + stock, e + b / 2 + stock - d / 2)
        const right = Math.min(e, B / 2 - D / 2 - stock, e - b / 2 - stock + d / 2)
        return right - left
      }
      return root(overlap, 0, B)
    },
  },
  'manufacture/03': {
    method:
      'Fit a trial material tangent to actuator travel using small signed steps on the true-strain curve, exact current areas and Richardson extrapolation.',
    samples: [
      [0.000028, 0.04, 160e6, 5e6, 2e-8],
      [0.000012, 0.02, 205e6, 7e6, 1.5e-8],
    ],
    fromNames: ({ V, h, s, k, C }) => {
      assert(C * k < 1 && k * h * h > s * V * (1 - C * k))
      return root(
        (H) => {
          const force = (x: number) => (s + H * Math.log(h / (h - x))) * (V / (h - x))
          const slope = (x: number) => {
            const df = force(x) - force(-x)
            return df / (2 * x + C * df)
          }
          return (4 * slope(h * 1e-4) - slope(h * 2e-4)) / 3 - k
        },
        0,
        1e10,
      )
    },
  },
  'manufacture/04': {
    method:
      'Fit the actual neutral-axis depth and common length bias in the two independent coupon equations. Normalize the depth only after the fit.',
    samples: [
      [0.7, 1.3, 0.004, 0.004, 0.001, 0.003095, 0.005705],
      [1, 2, 0.0025, 0.005, 0.0018, 0.00325, 0.01165],
    ],
    fromNames: ({ a, b, r, s, t, X, Y }) => {
      assert(a < b && b < Math.PI)
      const [depth, error] = solve([
        [a, 1, X - a * r],
        [b, 1, Y - b * s],
      ])
      assert(depth > 0 && depth < t && Math.abs(b * (s + depth) + error - Y) < 1e-13)
      return depth / t
    },
  },
  'manufacture/06': {
    method:
      'Integrate full radial feed times with and without the spindle limit, splitting the capped calculation at its speed transition.',
    samples: [
      [0.022, 0.025, 0.00014, 48],
      [0.002, 0.02, 0.00022, 25],
    ],
    fromNames: ({ a, b, f, n }) => {
      assert(a < b)
      const outside = 1.7 * b
      const ideal = (x: number) => 1 / (f * ((n * b) / x))
      const capped = (x: number) => 1 / (f * Math.min(n, (n * b) / x))
      return integral(capped, a, b, 48) + integral(capped, b, outside, 48) - integral(ideal, a, outside, 48)
    },
  },
  'manufacture/07': {
    method:
      'Fit faster edge life directly to the Taylor equation. Compare total time over equal output, including the changes for each edge-equivalent consumed.',
    samples: [
      [1.8, 90, 3600, 12],
      [1.1, 63, 1800, 4],
    ],
    fromNames: ({ k, t, T, p }) => {
      assert(k > 1 && p < t - t / k)
      const life = root((x) => k * Math.cbrt(x) - Math.cbrt(T), 0, T)
      const qty = 100
      return root(
        (change) => {
          const original = ((qty * t) / T) * (T + change)
          const faster = ((qty * t) / k / life) * (life + change) + qty * p
          return faster - original
        },
        0,
        2 * T,
      )
    },
  },
  'manufacture/08': {
    method:
      'Choose one thin-wall thickness, calibrate cooling on the slower patch, conserve volume numerically and time the redesigned cover.',
    samples: [
      [0.005, 0.014, 1.15, 42, 14],
      [0.09, 0.03, 1.8, 87, 22],
    ],
    fromNames: ({ A, B, r, T, t }) => {
      assert(r > 1 && t < T && A !== B)
      const h = 0.002
      const volume = h * A + r * h * B
      const w = root((x) => A * x + B * x - volume, h, h * r)
      const coefficient = root((c) => t + Math.max(c * h * h, c * (h * r) ** 2) - T, 0, 1e9)
      return t + coefficient * w * w
    },
  },
  'manufacture/10': {
    method:
      'Fit the translation and angle of a rigid crossbar. Compare the horizontal displacements at its two seam attachments relative to an arbitrary common axial shift.',
    samples: [
      [0.2, 0.15, 0.3, -0.00002, 0.00022],
      [0.225, 0.2, 0.28, 0.00042, 0.00042],
    ],
    fromNames: ({ s, a, b, u, v }) => {
      assert(a < b)
      const [, theta] = solve([
        [1, a, u],
        [1, b, v],
      ])
      const dx = (y: number) => -0.002 - y * theta
      return -dx(s / 2) + dx(-s / 2)
    },
  },
  'manufacture/11': {
    method:
      'Use equal elapsed time on the two plans. Sum within-seat covariances for every ordered reading pair, then match the grand-mean variances.',
    samples: [
      [1, 4, 9, 3, 12e-6],
      [4, 6, 6, 1, 8e-6],
    ],
    fromNames: ({ n, m, h, t, s }) => {
      assert(n < m && [n, m, h, t].every(Number.isInteger))
      const duration = (j: number) => h + j * t
      const variance = (j: number, seats: number, V: number) => {
        let sum = 0
        for (let i = 0; i < j; i++) for (let l = 0; l < j; l++) sum += V + (i === l ? s * s : 0)
        return (seats * sum) / (seats * j) ** 2
      }
      return root((V) => variance(n, duration(m), V) - variance(m, duration(n), V), 0, 100 * s * s)
    },
  },
  'manufacture/12': {
    method:
      'Transform an equal two-point population and compute its capability from the nearer specification limit. Locate the target on either side of the centered setting.',
    samples: [
      [0.015, 0.000021, 0.0002, 0.01495, 0.01532, 1.2],
      [0.08, 0.000018, -0.00026, 0.0796, 0.07988, 1.33],
    ],
    fromNames: ({ m, s, b, L, U, q }) => {
      assert(b < L && L < U && m > 3 * q * s)
      const capability = (k: number) => {
        const x = k * (m - s) + b,
          y = k * (m + s) + b,
          mean = (x + y) / 2
        const sd = Math.hypot(x - mean, y - mean) / Math.SQRT2
        return Math.min(U - mean, mean - L) / (3 * sd) - q
      }
      const left = (L - b) / m,
        right = (U - b) / m,
        center = (left + right) / 2
      assert(capability(center) > 0)
      return root(capability, center, right) - root(capability, left, center)
    },
  },
  'manufacture/14': {
    method:
      'Count conforming units among those forwarded by each route. Vary the start mix until the combined conforming share is exactly at its lower bound.',
    samples: [
      [0.76, 0.88, 0.003, 0.03, 0.01],
      [0.94, 0.67, 0.007, 0.018, 0.015],
    ],
    fromNames: ({ u, v, a, b, d }) => {
      assert(u <= 1 && v <= 1 && u !== v && a < d && d < b && b < 1)
      return root(
        (x) => {
          const A = u * (1 - x),
            B = v * x
          const conforms = A * (1 - a) + B * (1 - b)
          return conforms / (A + B) - (1 - d)
        },
        0,
        1,
      )
    },
  },
}
