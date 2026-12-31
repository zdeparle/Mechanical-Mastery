import { joint, range, transitionGap } from '../rigs/physics'
import { inputShape, printMode, toolheadResponse } from '../rigs/vibration'
import { control, eq, fmt, metric, round, select, source } from '../rigs/factory'
import {
  bound,
  check,
  sample,
  table,
  validValues,
  type Case,
  type Decision,
  type Report,
  type Values,
} from './types'

const controls = [
  control('fitHz', 'Fit natural frequency', 'Hz', 65, 140, 0.1),
  control('fitZ', 'Fit damping ratio', '%', 0.5, 8, 0.1),
  control('mass', 'Moving mass', 'kg', 0.15, 0.4, 0.01),
  control('stiffness', 'Lateral stiffness', 'kN/m', 40, 120, 1),
  select('profile', 'Drive command', 'One step', 'Two equal steps', 'Two decay-weighted steps'),
  control('delay', 'Spacing between steps', 'ms', 2, 10, 0.01),
  control('probe', 'Separate joint test load', 'kN', 0, 20, 0.5),
]
const original = { mass: 0.2, stiffness: 80, damping: 0.02, amplitude: 0.4 }
const originalMode = printMode(original)
const lastTime = 0.12
const scanSpeed = 100 // mm/s
const leadingDeadline = 0.006
const returnTime = 0.013
const profileNames = controls.find((c) => c.key === 'profile')!.options!
const start = { fitHz: 92, fitZ: 4, mass: 0.2, stiffness: 80, profile: 0, delay: 5, probe: 8 }
const matched = { ...start, fitHz: 100.7, fitZ: 2 }
const reference = Array.from({ length: 241 }, (_, i) => {
  const time = i * 0.0005
  return { time, actual: 1000 * toolheadResponse(original, time).x }
})
function fittedHead(fitHz: number, fitZ: number) {
  const fn = range(fitHz, 65, 140),
    damping = range(fitZ, 0.5, 8) * 0.01
  return { ...original, stiffness: ((2 * Math.PI * fn) ** 2 * original.mass) / 1000, damping }
}

/** Compare like-numbered positive crests. Sampling the candidate at the
 * reference crest time instead would mix timing drift into the height ratio.
 */
export const crestNumbers = [1, 2, 4, 8, 12] as const
export function crestPair(fitHz: number, fitZ: number, cycles: number) {
  if (!Number.isInteger(cycles) || cycles < 1 || cycles > 12)
    throw new RangeError('Count one to twelve complete cycles from the release.')
  const crest = (mode: typeof originalMode) => {
    const time = cycles / mode.fd
    return { time, height: original.amplitude * Math.exp(-mode.decay * time) }
  }
  return {
    cycles,
    initial: original.amplitude,
    observed: crest(originalMode),
    fitted: crest(printMode(fittedHead(fitHz, fitZ))),
  }
}

export function fitRelease(fitHz: number, fitZ: number) {
  const model = fittedHead(fitHz, fitZ)
  const at = (time: number) => ({
    actual: 1000 * toolheadResponse(original, time).x,
    guess: 1000 * toolheadResponse(model, time).x,
  })
  const samples = reference.map(({ time, actual }) => ({
    time,
    actual,
    guess: 1000 * toolheadResponse(model, time).x,
  }))
  const rms = Math.sqrt(samples.reduce((sum, row) => sum + (row.guess - row.actual) ** 2, 0) / samples.length)
  const worst = samples.reduce((a, b) =>
    Math.abs(a.guess - a.actual) > Math.abs(b.guess - b.actual) ? a : b,
  )
  const matches = transitionGap(rms, 0.008, original.amplitude) <= 0
  return { rms, samples, at, worst, matches, ...printMode(model) }
}
export function mount(loadKN: number) {
  return installed(12000, loadKN)
}
function installed(preloadN: number, loadKN: number) {
  const q = joint(preloadN, 0.25, range(loadKN, 0, 20) * 1000)
  return { ...q, bolt: q.bolt / 1000, clamp: q.clamp / 1000, threshold: q.threshold / 1000 }
}
const settlingTime = (duration: number, residual: number, decay: number) =>
  duration + Math.max(0, Math.log(Math.max(residual, 0.02) / 0.02) / decay)

/** Compare the full command in ms, including the return when present.
 * Subtracting the return first changes the floating-point scale at 19 ms.
 * Use the same transition for grading, evidence and timing trials. */
function commandTiming(duration: number, gap: number) {
  const deadline = (gap + leadingDeadline) * 1000
  return { deadline, late: transitionGap(duration * 1000, deadline) }
}

/** Even on the slider grid, a failing envelope can round to the
 * inclusive cutoff. Reserve equality for cases at the actual transition. */
export function residualText(value: number, places: number) {
  const text = round(value, places)
  const margin = transitionGap(value, 0.008, original.amplitude)
  if (Number(text) !== 0.008 || !margin) return text
  return margin > 0 ? 'just over 0.008' : 'just under 0.008'
}

/** The number field permits settings finer than a slider step. Make a missed
 * limit visible even if the rounded reading looks equal to the threshold.
 */
function upperLimit(name: string, value: number, limit: number, unit: 'mm' | 'mm RMS' | 'ms', pass: boolean) {
  const places = unit === 'ms' ? 2 : unit === 'mm' ? 6 : 5
  const reading = round(value, places)
  const extra =
    !pass && Number(reading) === limit
      ? `. The unrounded value exceeds the limit by less than ${round(10 ** -places, places)} ${unit}.`
      : ''
  return check(name, pass, `${reading} ${unit} against ${limit} ${unit === 'mm RMS' ? 'mm' : unit}${extra}`)
}

/** The usable part of the narrow stroke starts at the leading command
 * deadline. Do not shorten that window if the chosen split is late.
 *
 * Before the split, velocity is proportional to sin(ωd t). Afterward it
 * is a positive decaying factor times x sin(θ) + y cos(θ), with
 * θ = ωd(t − d). At rest, θ + atan2(y, x) is an integer multiple of π.
 * Search both smooth intervals, their join and the one-sided boundaries.
 */
function inspectFace(q: ReturnType<typeof inputShape>) {
  const times = [leadingDeadline, returnTime]
  function stationary(start: number, end: number, origin: number, phase: number) {
    const first = Math.ceil((q.wd * (start - origin) + phase) / Math.PI)
    const last = Math.floor((q.wd * (end - origin) + phase) / Math.PI)
    for (let n = first; n <= last; n++) {
      const t = origin + (n * Math.PI - phase) / q.wd
      if (transitionGap(t, start) > 0 && transitionGap(t, end) < 0) times.push(t)
    }
  }
  if (q.delay > leadingDeadline) {
    times.push(q.delay)
    stationary(leadingDeadline, q.delay, 0, 0)
  }
  const u = q.first * Math.exp(-q.decay * q.delay)
  const x = q.second + u * Math.cos(q.wd * q.delay)
  const y = u * Math.sin(q.wd * q.delay)
  stationary(Math.max(leadingDeadline, q.delay), returnTime, q.delay, Math.atan2(y, x))
  // The leading step alone gives the left limit at 13 ms. At the same
  // instant the tool height is continuous, but the new target is zero.
  const points = times
    .sort((a, b) => a - b)
    .map((time) => {
      const error = transitionGap(1000 * q.error(time), 0, original.amplitude)
      return {
        time,
        distance: scanSpeed * time,
        actual: original.amplitude + error,
        error,
        magnitude: Math.abs(error),
        beforeReturn: time === returnTime,
      }
    })
  // A flat response uses the earliest point. Suppress only cancellation
  // at the precision of the step amplitudes, never a display increment.
  return points.reduce((best, p) =>
    transitionGap(p.magnitude, best.magnitude, original.amplitude) > 0 ? p : best,
  )
}

/** A 0.4 mm rise, followed in the narrow stroke by the same command with reversed sign.
 * The late residual is the magnitude of the complex sum at the last command time.
 */
export function printRun(input: Values, revised = false) {
  const v = validValues(controls, input)
  const load = revised ? 0.12 : 0
  const q = inputShape({ ...v, mass: v.mass + load, damping: original.damping, force: 1 })
  const gap = revised ? returnTime : 0
  const ratio = Math.exp(-q.decay * gap),
    angle = q.wd * gap
  const phaseFactor = revised ? Math.hypot(ratio * Math.cos(angle) - 1, ratio * Math.sin(angle)) : 1
  const leadingResidual = q.residual * 1000
  const residual = leadingResidual * phaseFactor
  const duration = gap + q.delay
  const settle = settlingTime(duration, residual, q.decay)
  const edge = (time: number) => {
    range(time, 0, 0.3)
    const since = transitionGap(time, gap)
    const returning = revised && since >= 0
    const height = returning ? 0 : 0.4
    const error = 1000 * (q.error(time) - (returning ? q.error(since) : 0))
    return { height, error, actual: height + error, distance: scanSpeed * time }
  }
  const fixed = mount(revised ? 14 : 8)
  return {
    ...q,
    edge,
    duration,
    settle,
    leadingResidual,
    residual,
    gap,
    load,
    phaseFactor,
    fixed,
    face: revised ? inspectFace(q) : null,
    probe: mount(v.probe),
  }
}

/** Bound one common spacing error with the two commanded step weights fixed.
 * For λ = −α + iωd, the derivative of the first term A exp(λd)
 * has magnitude Aωn exp(−αd), largest at the shortest spacing.
 * A gap between opposite edges multiplies both terms by the same factor.
 */
export function printBounds(input: Values, revised = false) {
  const q = printRun(input, revised)
  const dt = q.delay ? 0.00005 : 0
  const sensitivity =
    ((0.4 * q.omega) / q.wd) * q.phaseFactor * q.first * q.omega * Math.exp(-q.decay * (q.delay - dt))
  return ([-1, 0, 1] as const).map((side) => {
    const duration = q.duration + side * dt
    const residual = Math.max(0, q.residual + side * sensitivity * dt)
    const preload = 12 + 0.6 * side
    return {
      side,
      duration,
      residual,
      settle: settlingTime(duration, residual, q.decay),
      preload,
      ...installed(preload * 1000, revised ? 14 : 8),
    }
  })
}

/** Reproduce an offset in the actual spacing while holding programmed
 * weights fixed. Retuning the weights for each perturbed time would hide
 * part of the sensitivity that a real control clock introduces.
 */
export function spacingTrial(input: Values, revised: boolean, errorMs: number) {
  const q = printRun(input, revised)
  return offsetTrial(q, errorMs)
}

function offsetTrial(q: ReturnType<typeof printRun>, errorMs: number) {
  const offset = range(errorMs, -0.05, 0.05) / 1000
  const spacing = q.delay ? q.delay + offset : 0
  const remaining = q.first * Math.exp(-q.decay * spacing)
  const phase = q.wd * spacing
  const residual =
    ((0.4 * q.omega) / q.wd) *
    q.phaseFactor *
    Math.hypot(q.second + remaining * Math.cos(phase), remaining * Math.sin(phase))
  const duration = spacing + q.gap
  const settle = settlingTime(duration, residual, q.decay)
  const timeOk = commandTiming(duration, q.gap).late <= 0
  const errorOk = transitionGap(residual, 0.008, 0.4) <= 0
  // Passing both checks implies immediate containment in the wider
  // ±0.020 mm settling band before the settling deadline.
  return { spacing, duration, residual, settle, timeOk, errorOk, pass: timeOk && errorOk, errorMs }
}

/** An upper bound above a limit is not proof of a failure. If both ends
 * and the center pass, tighten the bound on smaller subintervals. Each
 * half-width multiplies a local derivative bound in mm/s. A witness is an
 * evaluated counterexample. An inconclusive result earns neither claim.
 */
export function certifySpacing(input: Values, revised = false) {
  const q = printRun(input, revised)
  const sample = (offset: number) => offsetTrial(q, offset)
  const worstDuration = q.duration + (q.delay ? 0.00005 : 0)
  const failure = (witness: ReturnType<typeof offsetTrial>, pieces: number) => ({
    outcome: 'miss' as const,
    witness,
    pieces,
    worstDuration,
    upper: undefined,
  })
  for (const offset of [0, -0.05, 0.05]) {
    const trial = sample(offset)
    if (!trial.pass) return failure(trial, 1)
  }
  let upper = Infinity
  const scale = ((0.4 * q.omega) / q.wd) * q.phaseFactor * q.first * q.omega
  for (const pieces of [1, 4, 16, 64]) {
    let maximum = 0
    const radius = q.delay ? 0.05 / pieces : 0
    for (let i = 0; i < pieces; i++) {
      const trial = sample((2 * i + 1 - pieces) * radius)
      if (!trial.pass) return failure(trial, pieces)
      const half = radius / 1000
      const slope = scale * Math.exp(-q.decay * (trial.spacing - half))
      maximum = Math.max(maximum, trial.residual + half * slope)
    }
    upper = Math.min(upper, maximum)
    if (upper <= 0.008)
      return { outcome: 'covered' as const, witness: undefined, pieces, worstDuration, upper }
  }
  return { outcome: 'inconclusive' as const, witness: undefined, pieces: 64, worstDuration, upper }
}

export const faceEvent = 'Largest face error'
function faceReading(point: ReturnType<typeof inspectFace>) {
  if (!point.magnitude) return 'Across the inspected face the tool stays at 0.400 mm to numerical precision.'
  const side = point.error > 0 ? 'above' : 'below'
  const amount = point.magnitude < 0.0000005 ? 'less than 0.000001' : round(point.magnitude, 6)
  const time = point.beforeReturn ? 'just before the return at 13 ms' : `at ${round(point.time * 1000, 4)} ms`
  return `The largest face error occurs ${round(point.distance, 5)} mm into the stroke, ${time}. The tool is ${amount} mm ${side} the 0.400 mm target.`
}

function decision(
  v: Values,
  q: ReturnType<typeof printRun>,
  fit: ReturnType<typeof fitRelease>,
  revised: boolean,
): Decision {
  if (!fit.matches)
    return {
      at: fit.worst.time / lastTime,
      title: 'The fitted release drifts from the simulated record',
      evidence: `The largest sample error is at ${round(fit.worst.time * 1000, 1)} ms. The simulated release is at ${round(fit.worst.actual, 5)} mm and your fit gives ${round(fit.worst.guess, 5)} mm. The fit uses every sample.`,
      investigate:
        'Match crests by number. If your eighth crest is too low, reduce the damping ratio. Once the heights agree, adjust the frequency to align the times.',
      lesson: '07-03',
    }
  const { late } = commandTiming(q.duration, q.gap)
  if (late > 0)
    return {
      at: (q.gap + leadingDeadline) / lastTime,
      title: 'The controller is still waiting at the deadline',
      evidence: `The second step arrives ${late < 0.00001 ? 'less than 0.00001' : round(late, 5)} ms late. For these moving parts half a damped period lasts ${round(500 / q.fd, 3)} ms.`,
      investigate:
        'Can you fit a half-period inside 6 ms with this stiffness and mass? Compare a lighter head with a stiffer support.',
      lesson: '07-03',
    }
  if (transitionGap(q.residual, 0.008, original.amplitude) > 0)
    return {
      at: q.duration / lastTime,
      title:
        v.profile === 0 ? 'One abrupt step excites the mode' : 'There is motion left after the last command',
      evidence: `At ${round(q.duration * 1000, 3)} ms the error is ${round(q.edge(q.duration).error, 5)} mm. The residual envelope is ${residualText(q.residual, 5)} mm. It accounts for velocity as well as position. Settling uses a wider ±0.020 mm band.`,
      investigate:
        v.profile === 0
          ? 'Try a split command. Time the next step for the opposite phase of the damped oscillation.'
          : v.profile === 1
            ? 'The first step loses amplitude before the second arrives. Compare equal steps and decay-weighted steps at the same spacing.'
            : `Compare your ${fmt(v.delay, 5)} ms spacing with a half-period of ${round(500 / q.fd, 4)} ms. ${revised ? 'The adapter changes the period and the trailing edge carries the first edge’s phase forward.' : 'Check the residual envelope even if one position sample happens to be near zero.'}`,
      lesson: '07-04',
    }
  return {
    at: q.duration / lastTime,
    title: 'The profile clears the fit and timing limits',
    evidence: q.face
      ? `The first edge leaves an envelope of ${round(q.leadingResidual, 6)} mm. After the return, ${round(q.residual, 6)} mm meets the 0.008 mm limit. ${faceReading(q.face)}`
      : `At the last step the residual is ${round(q.residual, 5)} mm. The joint still has ${fmt(q.fixed.clamp)} kN of clamp under the service load.`,
    investigate: revised
      ? 'Select Largest face error in the replay. Would you accept that contour? The return can cancel vibration after the tool has already marked the surface.'
      : 'Inspect the timing bounds. Could a small error in the controller clock consume the residual margin?',
    lesson: '07-04',
  }
}

function report(input: Values, revised: boolean): Report {
  const v = validValues(controls, input),
    q = printRun(v, revised),
    fit = fitRelease(v.fitHz, v.fitZ)
  const { deadline, late } = commandTiming(q.duration, q.gap)
  const maxSettle = q.gap * 1000 + 8
  // Check the envelope directly at the deadline. Inverting the exponential
  // amplifies tiny phase errors in the nearly cancelling step responses.
  const remaining = transitionGap(maxSettle, 1000 * q.duration) / 1000
  const meetsBand =
    remaining >= 0 &&
    transitionGap(q.residual * Math.exp(-q.decay * remaining), 0.02, original.amplitude) <= 0
  const single = printRun({ ...v, profile: 0 }, revised)
  const events: [number, string][] = [
    [0, 'Leading edge'],
    [q.duration / lastTime, 'Last command'],
    [1, 'End of scan'],
  ]
  if (q.face)
    events.splice(
      1,
      0,
      [leadingDeadline / lastTime, 'Inspect from 6 ms'],
      [q.face.time / lastTime, faceEvent],
      [(q.gap - 0.0005) / lastTime, 'Last sample on the face'],
      [q.gap / lastTime, 'Trailing edge'],
    )
  if (q.settle < lastTime && q.settle > q.duration)
    events.splice(events.length - 1, 0, [q.settle / lastTime, 'Inside the settling band'])
  events.push([fit.worst.time / lastTime, 'Largest fit error'])
  events.sort(([a], [b]) => a - b)
  const truth = originalMode
  return {
    decision: decision(v, q, fit, revised),
    summary: `${profileNames[v.profile]} · ${residualText(q.residual, 4)} mm residual · ${round(q.settle * 1000)} ms to settle`,
    result: [
      metric('rms', 'Fit error', 'mm RMS', fit.rms, 5),
      metric('fitfd', 'Fitted ringing rate', 'Hz', fit.fd, 3),
      metric('fitdecay', 'Fitted decay rate', 's⁻¹', fit.decay, 3),
      ...(fit.matches
        ? [
            metric('fn', 'Undamped natural frequency', 'Hz', q.fn, 3),
            metric('fd', 'Free ringing frequency', 'Hz', q.fd, 3),
            metric('peak', 'Force test at peak displacement', 'Hz', q.resonance, 3),
            metric('decay', 'Decay rate', 's⁻¹', q.decay, 3),
          ]
        : []),
      ...(revised ? [metric('leadingResidual', 'First edge envelope', 'mm', q.leadingResidual, 5)] : []),
      metric('residual', 'Residual envelope', 'mm', q.residual, 6),
      metric('duration', 'Command duration', 'ms', q.duration * 1000),
      metric('settle', 'Settled by', 'ms', q.settle * 1000),
      metric('clamp', 'Clamp in the print', 'kN', q.fixed.clamp),
      ...(q.face
        ? [
            metric('faceError', 'Largest absolute face error', 'mm', q.face.magnitude, 6),
            metric('faceHeight', 'Tool height there', 'mm', q.face.actual, 6),
            metric('faceTime', 'Time from leading edge', 'ms', q.face.time * 1000, 4),
            metric('faceDistance', 'Distance from leading edge', 'mm', q.face.distance, 5),
          ]
        : []),
    ],
    limits: [
      upperLimit('Release fit', fit.rms, 0.008, 'mm RMS', fit.matches),
      upperLimit(
        'Residual motion',
        q.residual,
        0.008,
        'mm',
        transitionGap(q.residual, 0.008, original.amplitude) <= 0,
      ),
      upperLimit('Command duration', q.duration * 1000, deadline, 'ms', late <= 0),
      upperLimit('Settling time', q.settle * 1000, maxSettle, 'ms', meetsBand),
      check(
        'Clamp at service load',
        !q.fixed.separated,
        `${fmt(q.fixed.bolt)} kN in the bolt and ${fmt(q.fixed.clamp)} kN of clamp under ${revised ? 14 : 8} kN`,
      ),
    ],
    events,
    live: (f) => {
      const t = range(f) * lastTime
      const p = q.edge(t)
      const sample = fit.at(t)
      const atReturn = revised && transitionGap(t, q.gap) === 0
      return [
        metric('time', 'After leading edge', 'ms', t * 1000, 4),
        metric('distance', 'Across the stroke', 'mm', p.distance, 5),
        metric('target', 'Target rise', 'mm', p.height, 2),
        metric('print', 'Tool height', 'mm', p.actual, 6),
        ...(atReturn
          ? [metric('beforeReturn', 'Face error before return', 'mm', 1000 * q.error(q.gap), 6)]
          : []),
        metric('error', atReturn ? 'Error after target falls' : 'Signed error', 'mm', p.error, 6),
        metric('raw', 'Unshaped error', 'mm', single.edge(t).error, 4),
        metric('release', 'Separate release', 'mm', sample.actual, 5),
        metric('fit', 'Fit to release', 'mm', sample.guess, 5),
      ]
    },
    caption: (f) => {
      const t = range(f) * lastTime
      const p = q.edge(t)
      const peak = q.face && transitionGap(t, q.face.time) === 0 ? q.face : null
      if (revised && transitionGap(t, q.gap) === 0)
        return (
          (peak ? faceReading(peak) + ' ' : '') +
          'The target falls from 0.400 mm to zero. The tool height is continuous, so the signed error jumps by 0.400 mm.'
        )
      if (peak)
        return (
          faceReading(peak) + ' The residual limit applies after the return, when the tool has left the face.'
        )
      const where = revised && !p.height ? 'beyond the trailing edge' : 'across the raised face'
      return (
        `${round(p.distance, 2)} mm ${revised && !p.height ? 'from the start, ' : ''}${where}. ` +
        (transitionGap(f * lastTime, q.duration) < 0
          ? 'The drive still has a command to send.'
          : transitionGap(f * lastTime, q.settle) >= 0
            ? 'Every later peak stays within the ±0.020 mm settling band.'
            : Math.abs(p.error) > 0.02
              ? 'This part of the simulated profile exceeds the settling band.'
              : 'This sample is within the band. A later peak could still leave it.')
      )
    },
    tables: [
      table(
        'Release test at successive crests',
        ['Crest', 'Time (ms)', 'Simulated (mm)', 'Fit at that time (mm)'],
        [0, ...crestNumbers].map((i) => {
          const t = i / truth.fd
          const p = fit.at(t)
          return [i, round(t * 1000, 4), round(p.actual, 5), round(p.guess, 5)]
        }),
        'The original head starts at rest 0.400 mm above equilibrium. Each row gives a positive crest of its simulated release. The last column reads your fit at that same time, even if your crest arrives later.',
      ),
      table(
        'Mount under a separate test load',
        ['Load (kN)', 'Bolt (kN)', 'Clamp (kN)', 'Model'],
        [0, 8, v.probe, 14, 20]
          .filter((n, i, a) => a.indexOf(n) === i)
          .sort((a, b) => a - b)
          .map((F) => {
            const r = mount(F)
            // The probe accepts typed loads between slider ticks. A small
            // positive clamp must remain distinct from the onset of opening.
            const bolt = fmt(r.bolt, 4)
            const clamp = fmt(r.clamp, 4)
            return [
              String(F) + (F === v.probe ? ' · probe' : ''),
              r.separated ? String(F) : Number(bolt) === r.threshold ? '<' + bolt : bolt,
              r.clamp > 0 && clamp === '0' ? '<0.0001' : clamp,
              !r.separated
                ? 'Closed, two springs'
                : transitionGap(F, r.threshold) === 0
                  ? 'At opening, clamp reaches zero'
                  : 'Open, bolt takes load',
            ]
          }),
        'Try a probe between 14 and 20 kN to locate the change in contact. Probe loads leave the service load and the tool mode unchanged.',
      ),
      table(
        'Height across the embossed F',
        ['Travel (mm)', 'Time (ms)', 'Target (mm)', 'Tool (mm)', 'Error (mm)', 'Unshaped error (mm)'],
        sample(240, (f) => {
          const t = lastTime * f,
            p = q.edge(t)
          return [
            round(p.distance, 2),
            round(t * 1000, 1),
            round(p.height, 1),
            round(p.actual, 5),
            round(p.error, 5),
            round(single.edge(t).error, 5),
          ]
        }),
        'A scan crosses the upright stroke from left to right at 100 mm/s. A positive error leaves a raised echo. A negative error cuts below the intended surface. The table samples every 0.05 mm.',
      ),
      table(
        'Full release record',
        ['Time (ms)', 'Simulated (mm)', 'Fit (mm)', 'Difference (mm)'],
        fit.samples.map((p) => [
          round(p.time * 1000, 1),
          round(p.actual, 6),
          round(p.guess, 6),
          round(p.guess - p.actual, 6),
        ]),
        'The RMS check uses all 241 samples at 0.5 ms intervals, including the release.',
      ),
      ...(fit.matches
        ? [
            table(
              'Separate force test on the selected head',
              ['Test frequency', 'Frequency (Hz)', 'Steady amplitude (mm)'],
              (
                [
                  ['5% below natural', 0.95 * q.fn],
                  ['Displacement peak', q.resonance],
                  ['Free ringing rate', q.fd],
                  ['Undamped natural', q.fn],
                  ['5% above natural', 1.05 * q.fn],
                ] as const
              ).map(([label, frequency]) => [
                label,
                round(frequency, 5),
                round(single.harmonic(frequency).amplitude * 1000, 7),
              ]),
              'A 1 N sinusoidal force acts directly on the selected mass. Each row gives the displacement amplitude after the starting motion dies away. The split command is bypassed. The three central frequencies are close because damping is small.',
            ),
          ]
        : []),
      table(
        'If timing and preload vary',
        [
          'Bound',
          'Residual (mm)',
          'Command (ms)',
          'Settled by (ms)',
          'Preload (kN)',
          'Bolt (kN)',
          'Clamp (kN)',
        ],
        printBounds(v, revised).map((z) => [
          ['Lower', 'Nominal', 'Upper'][z.side + 1],
          bound(z.residual, 5, z.side),
          bound(z.duration * 1000, 3, z.side),
          bound(z.settle * 1000, 3, z.side),
          round(z.preload, 1),
          round(z.bolt, 1),
          round(z.clamp, 1),
        ]),
        'Ungraded sensitivity test. Allow a common ±0.05 ms error in step spacing and ±5% preload. A single step has no spacing error. Each column gives a separate bound. The largest residual need not occur with the longest command. Bounds round outward.',
      ),
    ],
    test: {
      question: revised
        ? 'Which method predicts the return for any step spacing, even if the tool is still ringing?'
        : 'Which observation tells you the vibration frequency in the release test?',
      options: revised
        ? [
            'Subtract a delayed copy of the first response, keeping its phase.',
            'Assume the tool always starts the return from rest.',
            'Add both absolute peak heights at the last command.',
          ]
        : [
            'The frequency of maximum displacement in a force sweep.',
            'The reciprocal of the time between successive positive crests.',
            'The rate at which the crest envelope falls by a factor of e.',
          ],
      answer: revised ? 0 : 1,
      explain: revised
        ? 'The outgoing step has the opposite sign. Its contribution cancels or reinforces the remaining motion according to relative phase.'
        : 'One complete cycle separates consecutive positive crests. Its duration is the damped period. The falling crest heights tell you about decay. A steady force test finds the frequency of peak displacement.',
      numerical: revised
        ? 'Double the original 0.200 kg mass at the original 80 kN/m stiffness. What undamped natural frequency would you expect?'
        : 'At what total separating force does the original mount first reach zero clamp?',
      target: revised ? truth.fn / Math.SQRT2 : mount(0).threshold,
      unit: revised ? 'Hz' : 'kN',
      tolerance: revised ? 0.1 : 0.02,
      calculation: revised
        ? `Doubling the mass divides the natural frequency by √2 at fixed stiffness. For the heavier head, √(80,000 / 0.400) gives the rate in rad/s. Divide by 2π for ${round(truth.fn / Math.SQRT2, 3)} Hz.`
        : 'Each new kilonewton unloads the members by 0.75 kN. The initial 12 kN of clamp is gone at 12/0.75 = 16 kN.',
      defend: revised
        ? 'Compare your earlier spacing with this command. How did the return change the vibration? Use the largest face error to describe the mark on the test strip.'
        : 'Would you change hardware or accept a longer command? Use a measured difference between two simulated runs and name a limitation.',
      criterion:
        'I compared two command or hardware choices using residual motion and time, and stated what I would verify on the machine.',
    },
  }
}

function tuned(revised: boolean, mass: number, stiffness: number) {
  const mode = printMode({ mass: mass + (revised ? 0.12 : 0), stiffness, damping: original.damping })
  return {
    ...matched,
    mass,
    stiffness,
    profile: 2,
    delay: Math.round(50000 / mode.fd) / 100,
    probe: revised ? 14 : 8,
  }
}

export function ghost(revised = false): Case {
  const trial = tuned(revised, 0.2, revised ? 100 : 80),
    fitted = printRun(trial, revised)
  const [lower, , upper] = printBounds(trial, revised)
  const other = tuned(revised, 0.18, 110)
  const equal = { ...matched, mass: 0.15, stiffness: 74, delay: 6, profile: 1, probe: 14 }
  const ridge = { ...equal, stiffness: 63, delay: 5.79 }
  const comparison = (name: string, values: Values, detail: string, inspect = false) => {
    const q = printRun(values, revised)
    return {
      name,
      values,
      why:
        `${detail} The final envelope is ${round(q.residual, 6)} mm. The command lasts ${round(q.duration * 1000)} ms and settles by ${round(q.settle * 1000)} ms.` +
        (inspect && q.face ? ' ' + faceReading(q.face) : ''),
    }
  }
  const stale = { ...matched, profile: 2, delay: revised ? 4.97 : 4 }
  return {
    id: 'ghost',
    number: 'B',
    title: 'Fix the ghost print',
    revised,
    intro:
      'The raised edge of an F leaves a row of fading ridges. Use a release test to find their source, then change the motion.',
    job: revised
      ? 'A narrow stroke replaces the wide one. The head now carries another 0.120 kg and drops back down 13 ms after it rises. Can your drive handle both edges?'
      : 'The cutter runs across the upright of an embossed F at 100 mm/s. A 0.400 mm rise starts a faint echo. Make the mark crisp without delaying the next stroke.',
    given: [
      'Start with the simulated release. The original 0.200 kg head begins 0.400 mm above equilibrium at zero speed. Match crest heights by adjusting the damping ratio. Then adjust natural frequency to line up the crest times.',
      'Choose moving mass, stiffness, step pattern and spacing for the print. Assume the damper is adjusted to preserve the original damping ratio as the hardware changes. Your release fit estimates that ratio without changing the machine.',
      revised
        ? 'A 0.120 kg adapter adds to the selected moving mass. The return command starts at 13 ms. Both edges use the same step pattern. The separating service load rises to 14 kN. Inspect the raised face from 6 ms until the return. Only the final envelope counts toward the residual limit.'
        : 'Treat the face as wide enough to isolate its leading edge. A concentric mounting joint sees 8 kN of separating load.',
      'The joint has 12 kN preload and passes 25% of each new load increment to the bolt while closed. Test an independent load from 0 to 20 kN to find opening.',
    ],
    requirements: [
      'Fit the release with at most 0.008 mm root mean square error. The residual envelope just after the last command must also stay at or below 0.008 mm.',
      `Finish the command within ${revised ? 19 : 6} ms. Guarantee all later errors stay within ±0.020 mm by ${revised ? 21 : 8} ms from the leading edge. Keep positive service clamp.`,
    ],
    controls,
    start,
    playSeconds: 12,
    trace: (seconds) =>
      `The full replay shows a 120 ms scan in ${seconds} s. The cutter travels 0.10 mm each millisecond. The release readings come from a separate calibration at the same elapsed time.`,
    formulas: [
      eq`\omega_n=\sqrt{k/m},\quad \alpha=\zeta\omega_n,\quad \omega_d=\omega_n\sqrt{1-\zeta^2}`,
      eq`\delta=\frac{\ln(X_0/X_N)}{N},\quad\zeta=\frac{\delta}{\sqrt{4\pi^2+\delta^2}}`,
      eq`f_d=\frac{N}{\Delta t}=\frac{\omega_d}{2\pi},\quad f_n=\frac{\omega_n}{2\pi}=\frac{f_d}{\sqrt{1-\zeta^2}}`,
      eq`s=\frac{f}{f_n},\quad X=\frac{F/k}{\sqrt{(1-s^2)^2+(2\zeta s)^2}},\quad f_r=f_n\sqrt{1-2\zeta^2}`,
      eq`r(t)=e^{-\alpha t}\left(\cos\omega_dt+\frac{\alpha}{\omega_d}\sin\omega_dt\right)`,
      eq`e_{\rm RMS}=\sqrt{\frac{1}{241}\sum_{i=1}^{241}\left(x_{i,\rm fit}-x_{i,\rm release}\right)^2}`,
      eq`A+B=1,\quad \left(\frac{B}{A}\right)_{\rm weighted}=e^{-\alpha d},\quad e(t)=-H[Ar(t)+Br(t-d)]`,
      eq`u=Ae^{-\alpha d},\qquad R_1=H\frac{\omega_n}{\omega_d}\sqrt{u^2+2uB\cos(\omega_d d)+B^2}`,
      ...(revised
        ? [
            eq`E_{\rm face}=\max_{0.006\,\mathrm{s}\le t\le g}|e(t)|`,
            eq`v=e^{-\alpha g},\qquad R_{\rm final}=R_1\sqrt{1-2v\cos(\omega_d g)+v^2}`,
          ]
        : []),
      eq`F_b=F_i+CF,\quad F_c=F_i-(1-C)F`,
    ],
    theory: [
      'Use moving mass m in kg, stiffness k in N/m and damping ratio ζ as a fraction. Angular rates ω are in rad/s. Frequencies f count cycles per second. The decay rate α is in inverse seconds.',
      'Take two positive crests N complete cycles apart. Measure both heights above equilibrium. The motion returns to the same phase each cycle and keeps a fraction exp(−α/f_d) of its previous height. The logarithmic decrement δ measures that loss. Crest heights determine ζ, while elapsed time Δt in seconds gives the free ringing rate f_d.',
      'For the fit, compare the simulated release record with the predicted positions at matching times. Squaring each difference prevents positive and negative errors from cancelling. Take the square root of the average to return to millimeters.',
      'In the separate force test a 1 N sinusoidal force drives the selected head directly. Hold the force amplitude F fixed as frequency f changes. Once transients decay, the displacement amplitude X in metres peaks at f_r for ζ below 1/√2. The command filter plays no part in this test.',
      'For a rise H of 0.400 mm the signed position error is actual minus target. Use the rest response r(t) = 1 before each step. One step has A = 1. Equal steps use A = B = 0.5. The displayed ratio sets the decay-weighted pair at spacing d seconds.',
      'By the second command, decay has reduced the first weight A to u and the oscillation has turned through ω_d d radians. Add the two contributions with that angle between them. The resulting length, scaled by Hωₙ/ω_d, gives the first edge envelope R₁. With a single step set B and d to zero.',
      revised
        ? 'Set g = 0.013 s between opposite edges. The residual from the first edge turns through another ω_d g radians and shrinks by a factor v. Subtract the second response because the return command is downward. The minus sign in the last square root keeps track of that reversal.'
        : 'Here R₁ is the final residual. Compare it with the position at the last command. A small instantaneous error can coincide with a large velocity.',
      ...(revised
        ? [
            'For the surface check use only the rising response e(t). Start at the 6 ms deadline even if the split arrives late. Check both endpoints, the split if it falls inside, and every instant when velocity vanishes between them. The end value is the error just before the target drops at 13 ms. The largest absolute error can fall between the rows of the sampled table.',
          ]
        : []),
      'The envelope decays exponentially. Report the earliest time at or after the last command for which this bound is within 0.020 mm. An instantaneous ideal step has zero command duration.',
      'For the timing test, hold the two step weights fixed. The first step has longer to decay when the second step arrives late. Bound the change in the final envelope by the largest rate of change over the spacing interval times 0.05 ms. The shortest spacing gives that rate bound. Combine the largest envelope with the latest command for a conservative settling time.',
      'In the mount model Fᵢ is preload, C is bolt load fraction and F is external separating force. The two-spring equations hold only while clamp F_c is positive. Once open, F_c = 0 and the bolt takes F.',
    ],
    exceptions: [
      'A real print has finite acceleration, structural modes, tool contact and material flow. This linear trace predicts a geometric error before any material recovery. The fit uses a noiseless, simulated record.',
      'The separate mount calculation assumes elastic axial response with no eccentricity or prying. Opening invalidates the closed-joint mode. Bolt proof and fatigue require additional checks.',
    ],
    sources: [
      source(
        'OpenStax University Physics I, damped oscillations',
        'https://openstax.org/books/university-physics-volume-1/pages/15-5-damped-oscillations',
      ),
      source(
        'Michigan State University, measuring damping from successive peaks',
        'https://www.egr.msu.edu/classes/me451/me451_labs/Fall_2015/ME451_MANUAL.pdf#page=11',
      ),
      source(
        'Texas Tech University, displacement under a harmonic force',
        'https://www.myweb.ttu.edu/shan/harmonic1.html',
      ),
      source('NASA, input shaping for vibration reduction', 'https://ntrs.nasa.gov/citations/19950024365'),
      source('NASA, preloaded joint analysis', 'https://ntrs.nasa.gov/citations/19930003224'),
    ],
    lessons: [
      ['07-03', 'Natural frequency'],
      ['07-04', 'Input shaping'],
      ['08-03', 'Joint opening'],
    ],
    examples: [
      comparison('Unshaped', matched, 'The fit is good. An abrupt rise still excites the mode.'),
      comparison('Mistimed split', stale, 'The second step misses the opposing phase.'),
      comparison(
        'Tuned pair',
        trial,
        `Separate the commands by ${trial.delay} ms and let the later step carry less of the rise.`,
      ),
      comparison(
        'Alternative carriage',
        other,
        `A 0.180 kg head and 110 kN/m stiffness also work at ${other.delay} ms spacing.`,
      ),
      ...(revised
        ? [
            comparison(
              'Equal steps at the deadline',
              equal,
              'A 0.150 kg head plus the adapter on a 74 kN/m support gives a damped period of 12.004 ms. With two equal steps 6 ms apart the first edge leaves 0.01218 mm of vibration. The return partly cancels it. This choice uses the entire command time.',
              true,
            ),
            comparison(
              'A ridge before a quiet return',
              ridge,
              'Fit a softer 63 kN/m support to the same head and separate equal steps by 5.79 ms. The return still clears the residual limit. Compare the last sample on the face with the highest point on the strip.',
              true,
            ),
          ]
        : []),
    ],
    explanation: [
      'Crest 8 reaches 0.14634 mm after 0.0794926 s. Dividing ln(0.400 / 0.14634) by eight gives a logarithmic decrement of about 0.1257. The damping ratio is 0.020, or 2.0%. Eight cycles in that time give 100.638 Hz. Correcting for damping gives a natural frequency of 100.658 Hz.',
      `The tuned pair uses a ${round(trial.mass + fitted.load, 3)} kg moving assembly on a ${trial.stiffness} kN/m support. It rings at ${round(fitted.fd, 3)} Hz. Half a damped period is ${round(500 / fitted.fd, 3)} ms. Putting ${round(100 * fitted.first, 2)}% of the motion in the first step nearly cancels the vibration when the second step arrives.`,
      revised
        ? 'The original timing cannot absorb the extra mass. Raising stiffness shortens the half-period. The trailing edge sees the small residual of the first transition.'
        : 'The unshaped command is over immediately, yet the cut keeps ringing. A short wait between two steps can shorten the total time to a clean surface.',
      `At ${revised ? 14 : 8} kN the bolt carries ${fmt(fitted.fixed.bolt)} kN. The remaining clamp is ${fmt(fitted.fixed.clamp)} kN. The service joint stays closed.`,
      `A common spacing error of up to 0.05 ms gives a conservative residual bound of ${bound(upper.residual, 5, 1)} mm for this setting. At 5% less preload, clamp falls to ${round(lower.clamp, 1)} kN. Independent jitter on successive edges would need a different timing check.`,
    ],
    run: (v) => report(v, revised),
  }
}
