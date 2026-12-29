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
const lastTime = 0.12
const profileNames = controls.find((c) => c.key === 'profile')!.options!
const start = { fitHz: 92, fitZ: 4, mass: 0.2, stiffness: 80, profile: 0, delay: 5, probe: 8 }
const matched = { ...start, fitHz: 100.7, fitZ: 2 }
const reference = Array.from({ length: 241 }, (_, i) => {
  const time = i * 0.0005
  return { time, actual: 1000 * toolheadResponse(original, time).x }
})
export function fitRelease(fitHz: number, fitZ: number) {
  const fn = range(fitHz, 65, 140),
    damping = range(fitZ, 0.5, 8) * 0.01
  const model = { ...original, stiffness: ((2 * Math.PI * fn) ** 2 * original.mass) / 1000, damping }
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
  return { rms, samples, at, worst, ...printMode(model) }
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

/** The number field permits settings finer than a slider step. Make a missed
 * limit visible even if the rounded reading looks equal to the threshold.
 */
function upperLimit(name: string, value: number, limit: number, unit: 'mm' | 'mm RMS' | 'ms', pass: boolean) {
  const places = unit === 'ms' ? 2 : 5
  const reading = round(value, places)
  const extra =
    !pass && Number(reading) === limit
      ? `. The unrounded value exceeds the limit by less than ${round(10 ** -places, places)} ${unit}.`
      : ''
  return check(name, pass, `${reading} ${unit} against ${limit} ${unit === 'mm RMS' ? 'mm' : unit}${extra}`)
}

/** A 0.4 mm rise, followed in the narrow stroke by the same command with reversed sign.
 * The late residual is the magnitude of the complex sum at the last command time.
 */
export function printRun(input: Values, revised = false) {
  const v = validValues(controls, input)
  const load = revised ? 0.12 : 0
  const q = inputShape({ ...v, mass: v.mass + load, damping: original.damping, force: 1 })
  const gap = revised ? 0.013 : 0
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
    return { height, error, actual: height + error, distance: 100 * time }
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
  const timeOk = transitionGap(spacing, 0.006) <= 0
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

function decision(
  v: Values,
  q: ReturnType<typeof printRun>,
  fit: ReturnType<typeof fitRelease>,
  revised: boolean,
): Decision {
  if (transitionGap(fit.rms, 0.008, original.amplitude) > 0)
    return {
      at: fit.worst.time / lastTime,
      title: 'The fitted release drifts from the simulated record',
      evidence: `The largest sample error is at ${round(fit.worst.time * 1000, 1)} ms. The simulated release is at ${round(fit.worst.actual, 5)} mm and your fit gives ${round(fit.worst.guess, 5)} mm. The fit uses every sample.`,
      investigate:
        'Compare early and late crests. If their times drift apart, change the frequency. If their times agree but their heights diverge, adjust damping.',
      lesson: '07-03',
    }
  if (transitionGap(q.delay, 0.006) > 0)
    return {
      at: (q.gap + 0.006) / lastTime,
      title: 'The controller is still waiting at the deadline',
      evidence: `The second step arrives ${round(q.delay * 1000 - 6, 5)} ms late. For these moving parts half a damped period lasts ${round(500 / q.fd, 3)} ms.`,
      investigate:
        'Can you fit a half-period inside 6 ms with this stiffness and mass? Compare a lighter head with a stiffer support.',
      lesson: '07-03',
    }
  if (transitionGap(q.residual, 0.008, original.amplitude) > 0)
    return {
      at: q.duration / lastTime,
      title:
        v.profile === 0 ? 'One abrupt step excites the mode' : 'There is motion left after the last command',
      evidence: `At ${round(q.duration * 1000, 3)} ms the error is ${round(q.edge(q.duration).error, 5)} mm. The oscillation can still reach an envelope of ${round(q.residual, 5)} mm at that instant.`,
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
    evidence:
      revised && q.leadingResidual > 0.008
        ? `The first edge alone leaves ${round(q.leadingResidual, 5)} mm of vibration. The return edge partly cancels it, leaving ${round(q.residual, 5)} mm. The brief checks residual motion after the last step.`
        : `At the last step the residual is ${round(q.residual, 5)} mm. The joint still has ${fmt(q.fixed.clamp)} kN of clamp under the service load.`,
    investigate: revised
      ? 'Compare the height just before the trailing edge with the target. A small final residual alone cannot certify the shape between the two edges.'
      : 'Inspect the timing bounds. Could a small error in the controller clock consume the residual margin?',
    lesson: '07-04',
  }
}

function report(input: Values, revised: boolean): Report {
  const v = validValues(controls, input),
    q = printRun(v, revised),
    fit = fitRelease(v.fitHz, v.fitZ)
  const maxCommand = q.gap * 1000 + 6,
    maxSettle = q.gap * 1000 + 8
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
  if (revised)
    events.splice(
      1,
      0,
      [(q.gap - 0.0005) / lastTime, 'Last sample on the face'],
      [q.gap / lastTime, 'Trailing edge'],
    )
  if (q.settle < lastTime && q.settle > q.duration)
    events.splice(events.length - 1, 0, [q.settle / lastTime, 'Inside the settling band'])
  events.push([fit.worst.time / lastTime, 'Largest fit error'])
  events.sort(([a], [b]) => a - b)
  const truth = printMode(original)
  return {
    decision: decision(v, q, fit, revised),
    summary: `${profileNames[v.profile]} · ${round(q.residual, 4)} mm residual · ${round(q.settle * 1000)} ms to settle`,
    result: [
      metric('rms', 'Fit error', 'mm RMS', fit.rms, 5),
      metric('fitfd', 'Fitted ringing rate', 'Hz', fit.fd, 3),
      metric('fitdecay', 'Fitted decay rate', 's⁻¹', fit.decay, 3),
      metric('fn', 'Natural frequency', 'Hz', q.fn, 3),
      metric('fd', 'Damped frequency', 'Hz', q.fd, 3),
      metric('peak', 'Forced displacement peak', 'Hz', q.resonance, 3),
      metric('decay', 'Decay rate', 's⁻¹', q.decay, 3),
      ...(revised ? [metric('leadingResidual', 'First edge envelope', 'mm', q.leadingResidual, 5)] : []),
      metric('residual', 'Residual envelope', 'mm', q.residual, 5),
      metric('duration', 'Command duration', 'ms', q.duration * 1000),
      metric('settle', 'Settled by', 'ms', q.settle * 1000),
      metric('clamp', 'Clamp in the print', 'kN', q.fixed.clamp),
    ],
    limits: [
      upperLimit(
        'Release fit',
        fit.rms,
        0.008,
        'mm RMS',
        transitionGap(fit.rms, 0.008, original.amplitude) <= 0,
      ),
      upperLimit(
        'Residual motion',
        q.residual,
        0.008,
        'mm',
        transitionGap(q.residual, 0.008, original.amplitude) <= 0,
      ),
      upperLimit(
        'Command duration',
        q.duration * 1000,
        maxCommand,
        'ms',
        transitionGap(q.duration * 1000, maxCommand) <= 0,
      ),
      upperLimit('Settling time', q.settle * 1000, maxSettle, 'ms', meetsBand),
      check(
        'Clamp at service load',
        !q.fixed.separated,
        `${fmt(q.fixed.bolt)} kN in the bolt and ${fmt(q.fixed.clamp)} kN of clamp under ${revised ? 14 : 8} kN`,
      ),
    ],
    events,
    live: (f) => {
      const p = q.edge(range(f) * lastTime)
      const sample = fit.at(f * lastTime)
      return [
        metric('time', 'After leading edge', 'ms', f * 120),
        metric('distance', 'Across the stroke', 'mm', p.distance, 3),
        metric('target', 'Target rise', 'mm', p.height, 2),
        metric('print', 'Tool height', 'mm', p.actual, 4),
        metric('error', 'Signed error', 'mm', p.error, 4),
        metric('raw', 'Unshaped error', 'mm', single.edge(f * lastTime).error, 4),
        metric('release', 'Separate release', 'mm', sample.actual, 5),
        metric('fit', 'Fit to release', 'mm', sample.guess, 5),
      ]
    },
    caption: (f) => {
      const p = q.edge(range(f) * lastTime)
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
        [0, 1, 2, 4, 8, 12].map((i) => {
          const t = i / truth.fd
          const model = {
            ...original,
            stiffness: ((2 * Math.PI * v.fitHz) ** 2 * original.mass) / 1000,
            damping: v.fitZ * 0.01,
          }
          return [
            i,
            round(t * 1000, 4),
            round(toolheadResponse(original, t).x * 1000, 5),
            round(toolheadResponse(model, t).x * 1000, 5),
          ]
        }),
        'The original tool was pulled 0.400 mm from rest and released. Compare crest spacing for frequency and the ratio of crest heights for damping. This test stays fixed when you redesign the carriage.',
      ),
      table(
        'Mount under a separate test load',
        ['Load (kN)', 'Bolt (kN)', 'Clamp (kN)', 'Model'],
        [0, 8, v.probe, 14, 20]
          .filter((n, i, a) => a.indexOf(n) === i)
          .sort((a, b) => a - b)
          .map((F) => {
            const r = mount(F)
            return [
              fmt(F, 3) + (F === v.probe ? ' · probe' : ''),
              fmt(r.bolt, 4),
              fmt(r.clamp, 4),
              r.separated ? 'Open, bolt takes load' : 'Closed, two springs',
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
        ? 'The second edge arrives while the first is still ringing. Which prediction accounts for that history?'
        : 'Which observation tells you the vibration frequency in the release test?',
      options: revised
        ? [
            'Subtract a delayed copy of the first response, keeping its phase.',
            'Start the second edge from rest.',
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
        : 'The crest interval measures the damped period. A force sweep finds the resonance peak. An exponential fit to crest heights gives the decay rate.',
      numerical: revised
        ? 'Double the original 0.200 kg mass at the original 80 kN/m stiffness. What undamped natural frequency would you expect?'
        : 'At what total separating force does the original mount first reach zero clamp?',
      target: revised ? truth.fn / Math.SQRT2 : mount(0).threshold,
      unit: revised ? 'Hz' : 'kN',
      tolerance: revised ? 0.1 : 0.02,
      calculation: revised
        ? `Divide ${round(truth.fn, 3)} Hz by √2. Doubling mass gives ${round(truth.fn / Math.SQRT2, 3)} Hz when stiffness stays fixed.`
        : 'Each new kilonewton unloads the members by 0.75 kN. The initial 12 kN of clamp is gone at 12/0.75 = 16 kN.',
      defend: revised
        ? 'Explain why the earlier spacing survives or fails the return edge and extra mass. What would a test strip show?'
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
  const comparison = (name: string, values: Values, detail: string) => {
    const q = printRun(values, revised)
    return {
      name,
      values,
      why: `${detail} The residual is ${round(q.residual, 5)} mm. The command lasts ${round(q.duration * 1000)} ms and settles by ${round(q.settle * 1000)} ms.`,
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
      'First fit the unchanged release record. A simulated 0.200 kg head starts 0.400 mm from equilibrium with zero speed. Adjust natural frequency and damping ratio. Use the crest table for a first estimate.',
      'Next choose moving mass, stiffness, step pattern and spacing. The design model always uses the plant’s actual damping ratio, held constant by damper adjustment. Changing the fit never alters the plant.',
      revised
        ? 'A 0.120 kg adapter adds to the selected moving mass. The return command starts at 13 ms. Both edges use the same step pattern. The separating service load rises to 14 kN. The first edge envelope is an extra reading. Only the residual after the return command enters the design score.'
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
    trace:
      'One scan lasts 120 ms. Playback slows it by a factor of 100. Each millisecond corresponds to 0.10 mm of travel. The two release readings come from a separate calibration at the same elapsed time.',
    formulas: [
      eq`\omega_n=\sqrt{k/m},\quad \alpha=\zeta\omega_n,\quad \omega_d=\omega_n\sqrt{1-\zeta^2}`,
      eq`f_n=\frac{\omega_n}{2\pi},\quad f_d=\frac{\omega_d}{2\pi},\quad f_r=f_n\sqrt{1-2\zeta^2}`,
      eq`r(t)=e^{-\alpha t}\left(\cos\omega_dt+\frac{\alpha}{\omega_d}\sin\omega_dt\right)`,
      eq`e_{\rm RMS}=\sqrt{\frac{1}{241}\sum_{i=1}^{241}\left(x_{i,\rm fit}-x_{i,\rm release}\right)^2}`,
      eq`A+B=1,\quad \frac{B}{A}=e^{-\alpha d},\quad e(t)=-H[Ar(t)+Br(t-d)]`,
      eq`u=Ae^{-\alpha d},\qquad R_1=H\frac{\omega_n}{\omega_d}\sqrt{u^2+2uB\cos(\omega_d d)+B^2}`,
      ...(revised ? [eq`v=e^{-\alpha g},\qquad R_{\rm final}=R_1\sqrt{1-2v\cos(\omega_d g)+v^2}`] : []),
      eq`F_b=F_i+CF,\quad F_c=F_i-(1-C)F`,
    ],
    theory: [
      'Use moving mass m in kg, stiffness k in N/m and damping ratio ζ as a fraction. A free release oscillates at f_d. A steady sinusoidal force gives maximum displacement at f_r. The decay rate α is in inverse seconds.',
      'A release over N damped periods loses amplitude by a factor exp(−αN/f_d). Take the natural logarithm of the first crest height divided by the last. Divide that logarithm by the elapsed time in seconds to estimate α. Then ωₙ² = ω_d² + α².',
      'For the fit, compare the simulated release record with the predicted positions at matching times. Squaring each difference prevents positive and negative errors from cancelling. Take the square root of the average to return to millimeters.',
      'For a rise H of 0.400 mm the signed position error is actual minus target. Use the rest response r(t) = 1 before each step. One step has A = 1. Equal steps use A = B = 0.5. The displayed ratio sets the decay-weighted pair at spacing d seconds.',
      'By the second command, decay has reduced the first weight A to u and the oscillation has turned through ω_d d radians. Add the two contributions with that angle between them. The resulting length, scaled by Hωₙ/ω_d, gives the first edge envelope R₁. With a single step set B and d to zero.',
      revised
        ? 'Set g = 0.013 s between opposite edges. The residual from the first edge turns through another ω_d g radians and shrinks by a factor v. Subtract the second response because the return command is downward. The minus sign in the last square root keeps track of that reversal.'
        : 'Here R₁ is the final residual. Compare it with the position at the last command. A small instantaneous error can coincide with a large velocity.',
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
              'A 0.150 kg head plus the adapter on 74 kN/m stock gives a damped period of 12.004 ms. With two equal steps 6 ms apart the first edge leaves 0.01218 mm of vibration. The return edge partly cancels it. This choice earns full credit but uses the entire command time. Inspect the face at 12.5 ms before accepting the contour.',
            ),
          ]
        : []),
    ],
    explanation: [
      'A little under 10 ms separates the test crests. The first crest drops by about 12% over one cycle. The inferred natural frequency is 100.66 Hz and the damping ratio is 2.0%.',
      `This design rings at ${round(fitted.fd, 3)} Hz. Half a damped period is ${round(500 / fitted.fd, 3)} ms. Put ${round(100 * fitted.first, 2)}% of the motion in the first step so its surviving vibration cancels the second step.`,
      revised
        ? 'The original timing cannot absorb the extra mass. Raising stiffness shortens the half-period. The trailing edge sees the small residual of the first transition.'
        : 'The unshaped command is over immediately, yet the cut keeps ringing. A short wait between two steps can shorten the total time to a clean surface.',
      `At ${revised ? 14 : 8} kN the bolt carries ${fmt(fitted.fixed.bolt)} kN. The remaining clamp is ${fmt(fitted.fixed.clamp)} kN. The service joint stays closed.`,
      `A common spacing error of up to 0.05 ms gives a conservative residual bound of ${bound(upper.residual, 5, 1)} mm for this setting. At 5% less preload, clamp falls to ${round(lower.clamp, 1)} kN. Independent jitter on successive edges would need a different timing check.`,
    ],
    run: (v) => report(v, revised),
  }
}
