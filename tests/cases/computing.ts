// All positions in mm. Compare every command at both endpoint calibrations.
function indicated(n: number, y: number) {
  const counts = [0, 400, 950, 1450, 2000],
    values = [0, 1.21, 3.08, y, 6.4]
  const hi = counts.findIndex((c) => c >= n)
  if (n === counts[hi]) return values[hi]
  const lo = hi - 1
  return ((counts[hi] - n) * values[lo] + (n - counts[lo]) * values[hi]) / (counts[hi] - counts[lo])
}

// Integrate using positive/negative intervals, accumulating data at times of zero slope.
// Evaluate by quadrature using the midpoint, exact on each affine power segment.
function run(draw: number, stop: number, capacity: number) {
  let stored = 45,
    high = stored
  const ps = [20, 100, -60, 60, -80].map((p) => p - draw),
    ts = [0, 1, 3, 4, 6]
  for (let i = 0; i < 4 && ts[i] < stop; i++) {
    const d = ts[i + 1] - ts[i],
      slope = (ps[i + 1] - ps[i]) / d
    const zero = -ps[i] / slope,
      end = Math.min(d, stop - ts[i])
    const times = zero > 0 && zero < end ? [0, zero, end] : [0, end]
    for (let j = 1; j < times.length; j++) {
      const a = times[j - 1],
        b = times[j],
        input = (ps[i] + (slope * (a + b)) / 2) * (b - a)
      stored = Math.min(capacity, stored + input)
      if (stored < 0) throw Error('Unexpected deficit')
      high = Math.max(stored, high)
    }
  }
  return { stored, high }
}
function boundary(limit: number, reached: (x: number) => boolean) {
  let lo = 0,
    hi = limit
  for (let i = 0; i < 60; i++) {
    const m = (lo + hi) / 2
    if (reached(m)) hi = m
    else lo = m
  }
  return hi
}

export const answers: Record<string, () => number[]> = {
  '07': () => {
    const x = Array.from({ length: 2001 }, (_, i) => i),
      low = (knot: number, n: number) => indicated(n, knot) - 0.008,
      high = (knot: number, n: number) => indicated(n, knot) + 0.008
    const pass = x.filter((n) => low(4.53, n) >= 3.892 - 1e-12 && high(4.53, n) <= 3.938 + 1e-12)
    const floor = Math.max(3.08 + 500 * 0.0028, 6.4 - 550 * 0.0036),
      ceil = Math.min(3.08 + 500 * 0.0036, 6.4 - 550 * 0.0028)
    const misses = x
      .filter((n) => low(floor, n) >= 3.892 - 1e-12)
      .map((n) => Math.max(0, high(ceil, n) - 3.938))
    // Express these particular segment slopes as integer nanometres per count.
    const at950 = 3_080_000, at2000 = 6_400_000, offset = 8_000
    const knot = Math.min(at950 + 500 * 3600, at2000 - 550 * 2800)
    const maxRise = (knot - at950) / 500
    const minRise = Math.max(2800, (at2000 - 550 * 3600 - at950) / 500)
    const steps = Math.ceil((3_892_000 + offset - at950) / minRise)
    const least = at950 + steps * maxRise + offset - 3_938_000
    const endpoint = at950 + (1238 - 950) * ((4_530_000 - at950) / 500) + offset
    const exact = [endpoint, knot, least].map((n) => {
      if (!Number.isInteger(n)) throw Error('Non-integral nanometres')
      return n / 1e6
    })
    const scan = [high(4.53, 1238), ceil, Math.min(...misses)]
    if (scan.some((v, i) => Math.abs(v - exact[i]) > 1e-12))
      throw Error('Encoder extremum disagrees with all-count scan')
    return [exact[0], pass[0], exact[1], exact[2]]
  },
  '14': () => [
    boundary(6, (t) => run(0, t, Infinity).high >= 150),
    run(0, 6, 150).stored,
    boundary(15, (draw) => run(draw, 6, Infinity).high <= 150),
  ],
}
