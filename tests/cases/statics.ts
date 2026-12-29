// Integrate the entire triangle with a moment about O, then use the
// support couples as a basis for zeroing all three residual moments.
function bed(P: number, y: number, reverse = false) {
  const load = (x: number) => 1200 * (reverse ? 1 - x / 0.6 : x / 0.6)
  const integral = (f: (x: number) => number) => (0.6 * (f(0) + 4 * f(0.3) + f(0.6))) / 6
  const W = integral(load)
  const moment = [-0.16 * W, 0.24 * P + integral((x) => x * load(x)), -y * P]
  const bz = -moment[0] / 0.48,
    az = moment[1] / 0.72,
    ay = -moment[2] / 0.72
  return { ay, foot: Math.min(bz, az, W - az - bz), norm: Math.hypot(ay, az) }
}
function last(max: number, ok: (x: number) => boolean) {
  let low = 0,
    high = max
  for (let j = 0; j < 60; j++) {
    const m = (low + high) / 2
    if (ok(m)) low = m
    else high = m
  }
  return low
}
export const answers: Record<string, () => number[]> = {
  '07': () => {
    const limit = last(1000, (p) => {
      const r = bed(p, 0.3)
      return r.foot >= 0 && r.norm <= 242.5
    })
    const unloaded = last(1000, (p) => bed(p, 0, true).foot >= 0)
    const offset = last(0.72, (y) => bed(unloaded, y, true).norm <= 242.5)
    return [bed(84, 0.3).ay, limit, offset * 1000]
  },
  '14': () => {
    // Enumerate intersections of the lever balance with the four edges
    // of the tension domain. Filter infeasible vertices before taking extrema.
    const moment = 120 * 0.45,
      cap = 1350
    const points = [
      [cap, (moment + 0.08 * cap) / 0.22],
      [(0.22 * cap - moment) / 0.08, cap],
      ...[0.5, 2].map((ratio) => {
        const right = moment / (0.22 - ratio * 0.08)
        return [ratio * right, right]
      }),
    ]
    const torques = points
      .filter(([l, r]) => l > 0 && r > 0 && l <= cap && r <= cap && 2 * l >= r && l <= 2 * r)
      .map(([l, r]) => (l - r) * 0.15)
    // Prescribed torque with no effort. Solve the two moments by determinant.
    const l = (72 * 0.22) / (0.15 * (0.22 - 0.08))
    const r = l - 72 / 0.15
    if (l > cap || r > cap || r <= 0) throw Error('No positive tension solution')
    return [Math.max(...torques), -Math.min(...torques), (Math.log(l) - Math.log(r)) / Math.PI]
  },
}
