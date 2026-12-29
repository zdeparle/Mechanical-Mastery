import { beam } from './model'

/**
 * A 100 N vertical load on a one-metre Euler–Bernoulli rail.
 * A and B are level frictionless seats, C is a single compressive prop.
 * The horizontal guide provides no vertical force or couple.
 * Stations, gaps and drops in mm. Force up and deflection down are positive.
 */
export type Support = 'rigid' | number
export type Stand = { edge: boolean; loadAt: number; stopAt: number; gap: number; stiffness: Support }
export const startStand: Stand = { edge: false, loadAt: 500, stopAt: 500, gap: 0.5, stiffness: 'rigid' }
export type Contact = 'absent' | 'open' | 'touch' | 'resting' | 'liftA' | 'liftB'
export const configuration: Record<Contact, string> = {
  absent: 'Stop removed',
  open: 'Gap open',
  touch: 'Just touching',
  resting: 'Stop carrying load',
  liftA: 'A lifts off',
  liftB: 'B lifts off',
}
const force = 100

/** Solve the one redundant force in the two-seat reference system.
 * A calculated downward seat reaction is inadmissible. The correct
 * solution then carries the load on C and the opposite seat. */
export function stand(input: Stand) {
  const { edge, loadAt, stopAt, gap, stiffness } = input
  if (
    typeof edge !== 'boolean' ||
    ![loadAt, stopAt, gap].every(Number.isFinite) ||
    loadAt < 1 ||
    loadAt > 999 ||
    stopAt < 100 ||
    stopAt > 900 ||
    gap < 0 ||
    gap > 4 ||
    !(
      stiffness === 'rigid' ||
      (Number.isFinite(stiffness) && (stiffness === 0 || stiffness >= 1) && stiffness <= 10000)
    )
  )
    throw RangeError(
      'Use a load strictly inside the span, a stop from 100 to 900 mm and an allowed gap or stiffness.',
    )
  const a = loadAt / 1000,
    c = stopAt / 1000
  const b = edge ? 10 : 40,
    h = edge ? 40 : 10
  const load = beam(b, h, a, force)
  const unit = beam(b, h, c, 1)
  const free = load.deflection(c)
  const flex = unit.sag
  const difference = free - gap
  const touching = Math.abs(difference) <= 32 * Number.EPSILON * Math.max(free, gap)
  const requested =
    stiffness === 0 || touching || difference <= 0
      ? 0
      : stiffness === 'rigid'
        ? difference / flex
        : (difference * stiffness) / (1 + flex * stiffness)
  const capA = load.left / (1 - c),
    capB = load.right / c
  const C = Math.min(requested, capA, capB)
  const tolerance = 64 * Number.EPSILON * force
  const trialA = load.left - requested * (1 - c),
    trialB = load.right - requested * c
  const clean = (x: number) => (Math.abs(x) <= tolerance ? 0 : x)
  const A = clean(load.left - C * (1 - c)),
    B = clean(load.right - C * c)
  const compression = stiffness === 'rigid' || stiffness === 0 ? 0 : C / stiffness
  const offset = gap + compression - (free - C * flex)
  const state: Contact =
    stiffness === 0
      ? 'absent'
      : touching
        ? 'touch'
        : difference < 0
          ? 'open'
          : trialA < -tolerance
            ? 'liftA'
            : trialB < -tolerance
              ? 'liftB'
              : 'resting'
  // Superposition on the original span gives the correct curvature but
  // zero displacement at both ends. Add a rigid tilt to open a released
  // seat and satisfy the actual displacement at C. The sign is upward.
  const leftDrop = state === 'liftA' ? offset / (1 - c) : 0
  const rightDrop = state === 'liftB' ? offset / c : 0
  const same = a === c
  const freeLoad = same ? beam(b, h, a, Math.max(0, force - C)) : load
  const deflection = (x: number) => {
    const f = x / 1000
    return freeLoad.deflection(f) - (same ? 0 : C * unit.deflection(f)) + leftDrop * (1 - f) + rightDrop * f
  }
  const slope = (x: number) => {
    const f = x / 1000
    return (freeLoad.slope(f) - (same ? 0 : C * unit.slope(f)) + rightDrop - leftDrop) / 1000
  }
  const moment = (x: number) => {
    if (!(x >= 0 && x <= 1000)) throw RangeError('Use a section on the rail.')
    return (A * x + C * Math.max(0, x - stopAt) - force * Math.max(0, x - loadAt)) / 1000
  }
  const atStop = deflection(stopAt)
  const atCamera = deflection(loadAt)
  const remaining = stiffness === 0 ? null : state === 'open' ? Math.max(0, gap - atStop) : 0
  return {
    input: { ...input },
    A,
    B,
    C,
    trialA,
    trialB,
    free,
    flex,
    requested,
    compression,
    remaining,
    leftDrop,
    rightDrop,
    state,
    atCamera,
    atStop,
    deflection,
    moment,
    slope,
  }
}
export type StandResult = ReturnType<typeof stand>

/** Every segment has linear bending moment and hence linear curvature.
 * On each side of a point of contraflexure the slope is monotonic.
 * Compare the stationary values, kinks and boundaries, including ties. */
export function profile(r: StandResult) {
  const {
    input: { loadAt, stopAt },
    moment,
    slope,
    deflection,
  } = r
  const points = [...new Set([0, loadAt, stopAt, 1000])].sort((a, b) => a - b)
  const breaks = new Set(points)
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i],
      ma = moment(a),
      mb = moment(b)
    if (ma * mb < 0) breaks.add(a + ((b - a) * ma) / (ma - mb))
  }
  const sections = [...breaks].sort((a, b) => a - b)
  const candidates = new Set(sections)
  for (let i = 1; i < sections.length; i++) {
    let lo = sections[i - 1],
      hi = sections[i]
    const low = slope(lo)
    if (low * slope(hi) >= 0) continue
    for (let j = 0; j < 54; j++) {
      const mid = (lo + hi) / 2
      if (low * slope(mid) > 0) lo = mid
      else hi = mid
    }
    candidates.add((lo + hi) / 2)
  }
  const samples = [...candidates].map((at) => ({ at, drop: deflection(at) })).sort((a, b) => a.at - b.at)
  const max = Math.max(...samples.map((r) => r.drop))
  const min = Math.min(...samples.map((r) => r.drop))
  const uniquePositions = (value: number) =>
    samples
      .filter((s) => Math.abs(s.drop - value) <= 1e-12)
      .map((s) => s.at)
      .filter((x, i, rows) => i === 0 || Math.abs(x - rows[i - 1]) > 1e-6)
  const flat = max - min <= 1e-12
  return {
    max,
    min,
    flat,
    lowest: flat ? [] : uniquePositions(max),
    highest: flat ? [] : uniquePositions(min),
  }
}
