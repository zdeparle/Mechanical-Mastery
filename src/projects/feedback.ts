import { close, parseProjectQuantity } from '../bank/units'
import { fmt } from '../rigs/factory'
import { cameraTest } from './cooling'
import { cases, score, type Origin, type Submission } from './review'
import type { Case, ProjectKey, Report, Test } from './types'

/** A matched value supplies a question to check. One response cannot tell
 * us which path the student actually took. The grading rule lives in review.
 */
export function reasoning(c: Case, choice: number): string {
  if (c.id === 'rover') {
    if (c.revised)
      return choice === 0
        ? 'With gravity still acting, which upward force would keep the prop from slowing down?'
        : 'Both takes end at the same speed. Compare the accelerations in the two load traces. Which of them enters the balance of forces?'
    return choice === 0
      ? 'Unhook the line in your mind. The rail still supports itself and the trolley. Now restore the line and include the force that accelerates the prop.'
      : 'Input power includes losses in the drive. Dividing it by speed also leaves the stationary trolley and the distributed load out of the force balance.'
  }
  if (c.id === 'ghost') {
    if (c.revised)
      return choice === 1
        ? 'At 13 ms the tool can have both displacement and velocity. Which part of the first response would a restart from rest erase?'
        : 'Adding magnitudes gives an upper bound. Two equal waves can cancel if the return step reaches the tool at the right phase.'
    return choice === 0
      ? 'A force sweep keeps driving the head. In this test the head was released once. Measure time between crests after the release.'
      : 'Two traces can lose the same fraction of their height per second while ringing at different frequencies. Compare the times of their peaks.'
  }
  if (choice === 2)
    return 'Read the as-found flow. A stopped fan in this model supplies zero pressure, so the operating flow would also be zero.'
  return c.revised
    ? 'At the same power, a contact fault would increase the temperature drop between the module and sink. Compare those drops before comparing room temperatures.'
    : 'The as-found unit and reference move the same volume of air every second at full speed. Would an obstruction leave that operating point unchanged?'
}

type Pattern = readonly [number, string]

function patterns(c: Case, r: Report): Pattern[] {
  if (c.id === 'rover') {
    const line = r.test.target * 0.8
    const errors: Pattern[] = [
      [
        line,
        'This is the mechanical output at the line. How much input must the drive draw to supply that output at 80% efficiency?',
      ],
      [
        line * 0.8,
        'Multiplying the line output by efficiency gives this value. Check which side of an inefficient drive has the larger power.',
      ],
      [
        (line + 0.5) / 0.8,
        c.revised
          ? 'This would lift the 50 kg trolley along with the prop at constant speed. Which mass actually rises?'
          : 'This includes the trolley’s 500 N weight in the line pull. To lift the 50 kg trolley at the prop’s upward acceleration would take 600 N for the trolley alone. Which mass actually rises?',
      ],
      [
        line + 0.5,
        'This matches the rail’s point load multiplied by the line speed. Check where that load acts and which point actually moves.',
      ],
      [
        c.revised ? 2.25 : 1.875,
        c.revised
          ? 'This matches the first take at peak acceleration. The new take has the same speed and a different tension.'
          : 'This value would hold the speed steady. Which extra force takes the prop from rest to the final speed?',
      ],
    ]
    if (!c.revised)
      errors.push([
        (r.test.target * 200) / 150,
        'This would accelerate all 200 kg upward at 2 m/s². The trolley stays at the same height. Which mass gains kinetic energy from the lifting line?',
      ])
    return errors
  }
  if (c.id === 'ghost') {
    if (!c.revised)
      return [
        [
          8,
          'This is the service pull. At that load the members still carry compressive force. Keep increasing the probe until that force vanishes.',
        ],
        [12, 'This is the initial preload. Each 1 kN of external pull removes only 0.75 kN of clamp.'],
        [
          14,
          'The bolt carries this tension at the service load. The opening test instead varies the external pull.',
        ],
        [
          48,
          'This is 12 kN divided by the bolt fraction. Which fraction of each added kilonewton unloads the members?',
        ],
        [
          6,
          'This is the clamp left under the original 8 kN pull. The question asks for the total external pull that would remove all clamp.',
        ],
      ]
    const f = r.test.target
    return [
      [
        f * Math.SQRT2,
        'That is the natural frequency of the original head. Recompute with the specified doubled mass and unchanged stiffness.',
      ],
      [
        f / Math.SQRT2,
        'This result halves the original frequency. The mass term sits inside the square root.',
      ],
      [
        2 * f,
        'A lighter head could reach this frequency. More inertia makes the same spring return the head more slowly.',
      ],
      [
        f * 2 * Math.PI,
        'This is the angular rate in radians per second. How many radians make one complete cycle?',
      ],
      [
        Math.sqrt(80000 / 0.32) / (2 * Math.PI),
        'That matches the original head with the 0.120 kg adapter. This separate calculation uses 0.400 kg in total.',
      ],
    ]
  }
  const found = cameraTest({ ...c.start, repair: 0, speed: 20 }, c.revised)
  const watts = found.heat
  const air = (found.sink - found.ambient) / watts
  return [
    [
      c.revised ? 0.7 : 0.2,
      c.revised
        ? 'That value would require a 15.4 K drop across the interface. Check the drop on the new as-found unit.'
        : 'The healthy interface has that resistance. Which row gives the module and sink temperatures before service?',
    ],
    [
      r.test.target + air,
      'This matches the entire module-to-room resistance. The requested path ends at the sink.',
    ],
    [
      air,
      'That is the sink-to-room part of the path. Use the temperature difference across the interface itself.',
    ],
    [
      r.test.target * watts,
      'This equals the observed temperature drop in kelvins. How much of that drop occurs per watt?',
    ],
    [
      1 / r.test.target,
      'Dividing power by the temperature drop gives thermal conductance in W/K. The requested resistance is its reciprocal.',
    ],
  ]
}

/** Existing submissions, including old signed answers, remain readable. */
export function quantityFeedback(c: Case, r: Report, raw: string): string {
  const { test } = r
  const parsed = parseProjectQuantity(raw, test.unit)
  if ('error' in parsed) return parsed.error
  const x = parsed.value
  const near = (v: number) => close(x, v, { abs: test.tolerance, rel: 0 })
  if (near(test.target)) return ''
  if (x <= 0) return directionCheck(test)
  if (near(test.target * 1000) || close(1000 * x, test.target, { abs: test.tolerance, rel: 0 }))
    return `Check the factor of 1,000. The entry is read as ${fmt(x, 8)} ${test.unit}. Include the original unit explicitly if you used a prefix.`
  const found = patterns(c, r).find(([v]) => near(v))
  if (found) return found[1]
  if (c.id === 'rover')
    return 'What force does the lifting line transmit at the final instant? Check the line speed and which side of the drive supplies the losses.'
  if (c.id === 'ghost')
    return c.revised
      ? 'Convert 80 kN/m to N/m. A doubling of mass should move the ringing frequency downward. Check the scale of that change.'
      : 'Find the last closed point with the probe. Use the decrease in clamp per kilonewton of applied force to locate opening.'
  return 'In the as-found row, identify the two temperatures on opposite sides of the contact. Which power crosses that contact at steady state?'
}

export function directionCheck(test: Test) {
  if (test.unit === 'kW')
    return 'The drive raises a loaded line at positive speed. Its required input power is positive under the stated convention.'
  if (test.unit === 'kN')
    return 'The members start clamped. A positive separating load is needed to open the mount.'
  if (test.unit === 'Hz')
    return 'Natural frequency is positive for this positive stiffness and mass. Direction belongs to the displacement.'
  return 'Heat moves from the warmer module to the cooler sink through a passive interface. The corresponding resistance is positive.'
}

export function answerWithUnit(raw: string, test: Test) {
  return /^[+−-]?(?:\d+\.?\d*|\.\d+)(?:e[+−-]?\d+)?$/i.test(raw.trim())
    ? raw.trim() + ' ' + test.unit
    : raw.trim()
}

/** Rebuild only the evidence in a validated, embedded original. The
 * changed brief may use a different question, order of options and unit.
 * Its records do not establish the original attempt number or replay time. */
export function originalResponses(project: ProjectKey, origin: Origin) {
  const report = cases[project]().run(origin.values)
  const { test } = report
  const { answer } = origin
  const points = score(report, answer)
  return [
    ['Physical model', +points.model, test.question, test.options[answer.choice]],
    ['Calculation', +points.numerical, test.numerical, answerWithUnit(answer.numeric, test)],
    ['Design', points.design, 'Full test at these settings', report.summary],
    [
      'Tradeoff (self-assessed)',
      +points.written,
      test.defend,
      answer.defense.trim() ? answer.defense : 'No tradeoff recorded.',
    ],
  ] as const
}

export function nextPractice(c: Case, report: Report, run: Submission) {
  if (!run.score.model)
    return { rover: '03-01', ghost: c.revised ? '07-04' : '07-03', cooling: c.revised ? '10-04' : '11-01' }[
      c.id
    ]
  if (!run.score.numerical)
    return { rover: '03-03', ghost: c.revised ? '07-03' : '08-03', cooling: '11-01' }[c.id]
  return report.decision.lesson
}
