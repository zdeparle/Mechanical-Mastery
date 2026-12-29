import { finite, positive, range, transitionGap } from '../physics'
import type { Point, Values } from '../types'
import { printMode, releaseSamples, ringing, toolheadResponse } from '../vibration'

const extraKg = 0.05

/** One lateral mode released from rest. Each assembly keeps its own spring and
 * viscous coefficient. Only the inertia changes within a pair of releases. */
function capture(head: Values) {
  const { fd, decay } = printMode(head)
  return { head, fd, c: 2 * head.mass * decay, points: releaseSamples(head) }
}
type Acquisition = ReturnType<typeof capture>

function repeat(values: Values) {
  const { mass, stiffness, damping, amplitude } = ringing.normalize(values)
  const bare = capture({ mass, stiffness, damping, amplitude })
  const total = mass + extraKg
  // The slider sets the bare mass. A 0.50 kg head really becomes 0.55 kg here.
  const loaded = capture({ mass: total, stiffness, amplitude, damping: damping * Math.sqrt(mass / total) })
  return { bare, loaded }
}

// These two records are synthetic, independent of the lab's trace selector.
// Keep the sampled targets private. A learner may be trying a different setup.
const target = repeat({})
const twin = repeat({ mass: 0.25, stiffness: 100 })
// Main mass control and the revised 07-04 brief preserve ζ by changing c.
const slider = printMode({ ...target.loaded.head, damping: target.bare.head.damping })

function compare(trial: Acquisition, reference: Acquisition) {
  const squared = trial.points.reduce((sum, [, x], i) => sum + (x - reference.points[i][1]) ** 2, 0)
  return { ...trial, rms: Math.sqrt(squared / trial.points.length) }
}
export const candidates = Object.freeze({
  bareHz: target.bare.fd,
  lightHz: target.loaded.fd,
  heavyHz: twin.loaded.fd,
  heavyError: compare(twin.loaded, target.loaded).rms,
  lightC: target.bare.c,
  loadedRatio: target.loaded.head.damping,
  sliderC: 2 * target.loaded.head.mass * slider.decay,
  sliderHz: slider.fd,
})

// Compare the underlying inputs before rounding RMS values. Even exactly
// proportional entries such as 56 kN/m on 0.14 kg can leave roundoff in x(t).
function diagnosis(v: Values) {
  const a = target.bare.head
  if (transitionGap(v.amplitude, a.amplitude)) return 'offset'
  if (transitionGap(v.stiffness * a.mass, a.stiffness * v.mass)) return 'frequency'
  if (transitionGap(v.damping, a.damping)) return 'decay'
  return transitionGap(v.mass, a.mass) ? 'scaled' : 'match'
}

export function retest(values: Values) {
  const { bare, loaded } = repeat(values)
  return {
    bare: compare(bare, target.bare),
    loaded: compare(loaded, target.loaded),
    diagnosis: diagnosis(bare.head),
  } as const
}

/** The continuous scrubber may land between two samples. Never round it to a
 * sample index or use it to shorten the RMS comparison. */
export function retestFrame(pair: ReturnType<typeof retest>, position: number) {
  const ms = range(position) * target.bare.points.at(-1)![0]
  const offset = (trial: Acquisition) => 1000 * toolheadResponse(trial.head, ms / 1000).x
  return { ms, bareMm: offset(pair.bare), loadedMm: offset(pair.loaded) }
}

export type Crest = { cycles: number; ms: number; initialMm: number; peakMm: number }

/** t=0 counts as crest zero. Count only later, positive local maxima. An
 * endpoint with no sample to its right cannot establish a sampled maximum. */
function crest(points: Point[], cycles: number): Crest {
  let seen = 0
  for (let i = 1; i + 1 < points.length; i++) {
    const [ms, x] = points[i]
    if (x > 0 && x > points[i - 1][1] && x >= points[i + 1][1] && ++seen === cycles)
      return { cycles, ms, initialMm: points[0][1], peakMm: x }
  }
  throw new RangeError('Choose a complete positive crest in both releases.')
}

function rates(pick: Crest) {
  const { cycles, ms, initialMm, peakMm } = pick
  if (!Number.isSafeInteger(cycles) || cycles < 1) throw new RangeError('Count whole cycles from release.')
  if (positive(peakMm) > positive(initialMm))
    throw new RangeError('Check for a growing oscillation or a change in drive.')
  const dt = positive(ms) / 1000
  const fd = finite(cycles / dt)
  const decay = finite(Math.log(initialMm / peakMm) / dt)
  const omega2 = positive((2 * Math.PI * fd) ** 2 + decay ** 2)
  return { ...pick, fd, decay, omega2 }
}

/** Two independent free releases identify m and k under the unchanged support
 * assumption. Compute the damper from each trace as a consistency check. */
export function estimate(barePick: Crest, loadedPick: Crest) {
  const bare = rates(barePick),
    loaded = rates(loadedPick)
  const gap = transitionGap(bare.omega2, loaded.omega2)
  if (gap <= 0)
    throw new RangeError('A rigid added mass must lower the natural frequency. Check the picks and the support.')
  const mass = positive((extraKg * loaded.omega2) / gap)
  const stiffness = positive((mass * bare.omega2) / 1000)
  return {
    mass,
    stiffness,
    bare: { ...bare, c: finite(2 * mass * bare.decay) },
    loaded: { ...loaded, c: finite(2 * (mass + extraKg) * loaded.decay) },
  }
}

/** Infer from the fixed simulated samples, without using their generating
 * frequencies, nominal mass or stiffness. */
export function sampledEstimate(cycles: number) {
  const result = estimate(crest(target.bare.points, cycles), crest(target.loaded.points, cycles))
  const stepMs = target.bare.points[1][0] - target.bare.points[0][0]
  return { ...result, stepMs, gapSteps: (result.loaded.ms - result.bare.ms) / stepMs }
}
