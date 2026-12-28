import { joint, range, transitionGap } from '../rigs/physics'
import { inputShape, printMode, toolheadResponse } from '../rigs/vibration'
import { control, eq, fmt, metric, round, select, source } from '../rigs/factory'
import { bound, check, sample, table, validValues, type Case, type Report, type Values } from './types'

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
  const samples = reference.map(({ time, actual }) => ({
    time,
    actual,
    guess: 1000 * toolheadResponse(model, time).x,
  }))
  const rms = Math.sqrt(samples.reduce((sum, row) => sum + (row.guess - row.actual) ** 2, 0) / samples.length)
  return { rms, samples, ...printMode(model) }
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
function upperLimit(
  name: string,
  value: number,
  limit: number,
  unit: 'mm' | 'mm RMS' | 'ms',
  pass: boolean,
) {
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
  const residual = q.residual * phaseFactor * 1000
  const duration = gap + q.delay
  const settle = settlingTime(duration, residual, q.decay)
  const edge = (time: number) => {
    range(time, 0, 0.3)
    const returning = revised && time >= gap
    const height = returning ? 0 : 0.4
    const error = 1000 * (q.error(time) - (returning ? q.error(time - gap) : 0))
    return { height, error, actual: height + error, distance: 100 * time }
  }
  const fixed = mount(revised ? 14 : 8)
  return { ...q, edge, duration, settle, residual, gap, load, phaseFactor, fixed, probe: mount(v.probe) }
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

function report(input: Values, revised: boolean): Report {
  const v = validValues(controls, input),
    q = printRun(v, revised),
    fit = fitRelease(v.fitHz, v.fitZ)
  const lastTime = 0.12,
    maxCommand = q.gap * 1000 + 6,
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
  if (revised) events.splice(1, 0, [q.gap / lastTime, 'Trailing edge'])
  if (q.settle < lastTime && q.settle > q.duration)
    events.splice(events.length - 1, 0, [q.settle / lastTime, 'Inside the settling band'])
  const truth = printMode(original)
  return {
    summary: `${profileNames[v.profile]} · ${round(q.residual, 4)} mm residual · ${round(q.settle * 1000)} ms to settle`,
    result: [
      metric('rms', 'Fit error', 'mm RMS', fit.rms, 5),
      metric('fitfd', 'Fitted ringing rate', 'Hz', fit.fd, 3),
      metric('fitdecay', 'Fitted decay rate', 's⁻¹', fit.decay, 3),
      metric('fn', 'Natural frequency', 'Hz', q.fn, 3),
      metric('fd', 'Damped frequency', 'Hz', q.fd, 3),
      metric('peak', 'Forced displacement peak', 'Hz', q.resonance, 3),
      metric('decay', 'Decay rate', 's⁻¹', q.decay, 3),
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
      return [
        metric('time', 'After leading edge', 'ms', f * 120),
        metric('distance', 'Across the stroke', 'mm', p.distance, 3),
        metric('target', 'Target rise', 'mm', p.height, 2),
        metric('print', 'Tool height', 'mm', p.actual, 4),
        metric('error', 'Signed error', 'mm', p.error, 4),
        metric('raw', 'Unshaped error', 'mm', single.edge(f * lastTime).error, 4),
      ]
    },
    caption: (f) => {
      const p = q.edge(range(f) * lastTime)
      const where = revised && f * lastTime >= q.gap ? 'beyond the trailing edge' : 'across the raised face'
      return (
        `${round(p.distance, 2)} mm ${revised && f * lastTime >= q.gap ? 'from the start, ' : ''}${where}. ` +
        (f * lastTime < q.duration
          ? 'The drive still has a command to send.'
          : f * lastTime >= q.settle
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
        [0, 8, v.probe, 14, 16, 20]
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
        'The probe explores joint opening. It leaves the service load and the tool mode unchanged.',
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
        ? 'A 0.120 kg adapter adds to the selected moving mass. The return command starts at 13 ms. Both edges use the same step pattern. The separating service load rises to 14 kN.'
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
      'One scan lasts 120 ms. Playback slows it by a factor of 100. Each millisecond corresponds to 0.10 mm of travel.',
    formulas: [
      eq`\omega_n=\sqrt{k/m},\quad \alpha=\zeta\omega_n,\quad \omega_d=\omega_n\sqrt{1-\zeta^2}`,
      eq`f_n=\frac{\omega_n}{2\pi},\quad f_d=\frac{\omega_d}{2\pi},\quad f_r=f_n\sqrt{1-2\zeta^2}`,
      eq`r(t)=e^{-\alpha t}\left(\cos\omega_dt+\frac{\alpha}{\omega_d}\sin\omega_dt\right)`,
      eq`A+B=1,\quad \frac{B}{A}=e^{-\alpha d},\quad e(t)=-H[Ar(t)+Br(t-d)]`,
      eq`F_b=F_i+CF,\quad F_c=F_i-(1-C)F`,
    ],
    theory: [
      'Use moving mass m in kg, stiffness k in N/m and damping ratio ζ as a fraction. A free release oscillates at f_d. A steady sinusoidal force gives maximum displacement at f_r. The decay rate α is in inverse seconds.',
      'A release over N damped periods loses amplitude by a factor exp(−αN/f_d). Estimate α from the logarithm of the first crest divided by the last, divided by elapsed time. Then ωₙ² = ω_d² + α².',
      'For a rise H of 0.400 mm the signed position error is actual minus target. Use the rest response r(t) = 1 before each step. One step has A = 1. Equal steps use A = B = 0.5. The displayed ratio sets the decay-weighted pair at spacing d seconds.',
      revised
        ? 'Subtract the same rise response shifted by 13 ms for the second edge. Keep the surviving phase of the first edge when combining the two responses.'
        : 'After the last command, combine the decaying sine and cosine coefficients. Their Euclidean length is the residual envelope at that instant.',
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
