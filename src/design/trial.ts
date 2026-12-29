import { currentProposal, type ProposalEdition } from './schema'
import { early } from './proposals/early'
import { late } from './proposals/late'
import { readable } from '../rigs/format'
import { transitionGap } from '../rigs/physics'
import type { Rig, Result, Values } from '../rigs/types'

/** Each comparison uses the settings that the learner actually submitted.
 * An alternative can be feasible, a worse design or a counterexample.
 * Never compare a control by exact equality to a published solution. */
export type Trial = {
  revised: boolean
  values: Values
  result: Result
  read: (key: string) => number
  feasible: boolean
  reason: string
}

export function trial(r: Rig, values: Values, revised: boolean): Trial {
  if (!r.challenge) throw new RangeError('Choose the last experiment in a chapter.')
  const v = r.normalize(values)
  const verdict = r.challenge.check(v, revised)
  const result = r.solve(v, 1)
  const byName = new Map(result.metrics.map((m) => [m.key, m.value]))
  // The fit criterion remains inspectable even in a failed submission with
  // the target hidden. Do not change the selection or award feasibility.
  if (r.id === '11-04' && !v.trace && !revised) {
    const fit = r.solve({ ...v, trace: 1 }, 1).metrics.find((m) => m.key === 'error')
    if (fit) byName.set('error', fit.value)
  }
  function read(key: string) {
    const x = byName.get(key)
    if (x === undefined || !Number.isFinite(x)) throw new RangeError('Missing ' + key + ' in ' + r.id)
    return x
  }
  return { revised, values: v, result, read, feasible: verdict.pass, reason: verdict.reason }
}

function adjust(r: Rig, v: Values, steps: Values): Values {
  for (const sign of [1, -1]) {
    const next = { ...v }
    let ok = true
    for (const [key, delta] of Object.entries(steps)) {
      const c = r.controls.find((c) => c.key === key)!
      // Drop arithmetic noise left by decimal increments without snapping the
      // other controls or quantizing the trial to ticks of the range input.
      const x = Number((v[key] + delta * sign).toPrecision(15))
      if (x < c.min || x > c.max) {
        ok = false
        break
      }
      next[key] = x
    }
    if (ok) return next
  }
  // A fully saturated mixed-sign path can block *both* directions of a
  // constant-area redistribution. Move one marker and disclose exactly which.
  const key = Object.keys(steps)[0]!
  if (Object.keys(steps).length > 1) return adjust(r, v, { [key]: steps[key] })
  throw new RangeError('No comparison in the available range.')
}

/** The full-precision controls stay in the snapshots. This string also
 * preserves manually entered sub-tick values in the written review. */
export function controls(r: Rig, v: Values, previous?: Values, includePrediction = true) {
  return r.controls
    .filter(
      (c) =>
        Object.hasOwn(v, c.key) &&
        (!previous || previous[c.key] !== v[c.key]) &&
        (includePrediction || c.key !== 'prediction'),
    )
    .map(
      (c) =>
        c.label +
        ' ' +
        (c.options?.[v[c.key]] ?? String(v[c.key]).replace(/^-/, '−') + (c.unit ? ' ' + c.unit : '')),
    )
    .join(' · ')
}

export function proposal(
  r: Rig,
  a: Trial,
  revised: boolean,
  edition: ProposalEdition = currentProposal,
): Trial {
  if (edition === 1) return originalProposal(r, a, revised)
  const settings = r.id < '07-01' ? early(r, a.values, revised) : late(r, a, revised)
  return trial(r, settings, revised)
}

// Edition one did not store a second set of controls. Keep its exact
// increments, saturation rules and contact predictions for old answers.
function originalProposal(r: Rig, a: Trial, revised: boolean): Trial {
  const v = a.values
  function shift(steps: Values) {
    return adjust(r, v, steps)
  }
  const next = () => {
    switch (r.id) {
      case '01-04':
        return shift({ release: -0.05 })
      case '02-04': {
        const change = 0.01
        return shift({ v1: change, v2: -2 * change, v3: change })
      }
      case '03-04':
        return shift({ duration: -0.01 })
      case '04-04': {
        const candidate = shift({ position: revised ? 0.1 : 0.05 })
        // A neighboring reach can change which failure mode governs.
        // The proposed design includes its own limiting-mode prediction.
        const m = trial(r, candidate, revised)
        const delta = transitionGap(m.read('slide'), m.read('tip'))
        candidate.prediction = delta === 0 ? 3 : delta < 0 ? 1 : 2
        return candidate
      }
      case '05-04':
        return shift({ outer: -0.5 })
      case '06-04':
        return shift({ height: revised ? -0.5 : 0.5 })
      case '07-04':
        return v.profile === 0 ? { ...v, profile: 2 } : shift({ delay: revised ? -0.02 : -0.01 })
      case '08-04':
        return shift({ torque: -0.5 })
      case '09-04':
        return shift({ hot: -5 })
      case '10-04':
        return shift({ speed: -1 })
      case '11-04':
        return shift({ h: revised ? -1 : -0.5 })
      case '12-04':
        return shift({ cad: -0.01 })
      default:
        throw new RangeError('This machine has no comparison.')
    }
  }
  return trial(r, next(), revised)
}

export function swaps(r: Rig, a: Trial, b: Trial) {
  const note =
    r.id === '04-04'
      ? ' The proposal includes a correct prediction for its own reach.'
      : r.id === '05-04' && !!a.values.bore && a.values.bore === b.values.bore
        ? ' The bore percentage stays fixed, so a nonzero bore changes diameter.'
        : r.id === '06-04'
          ? ' Width follows from the fixed area.'
          : r.id === '11-04' && !a.values.trace && !a.revised
            ? ' The calibration check uses the target even when its display is hidden.'
            : ''
  return controls(r, b.values, a.values, false) + (note ? '.' + note : '')
}

export const quantityText = (n: number, unit: string, places = 6) =>
  readable(n, places) + (unit === '°' ? unit : unit ? ' ' + unit : '')
