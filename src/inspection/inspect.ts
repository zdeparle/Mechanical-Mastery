import { readingUnit } from '../core/measurement'
import type { Rig, Values } from '../rigs/types'
import { motion } from './motion'
import { structures } from './structures'
import { machines } from './machines'
import { service } from './service'
import type { Case, Comparison, Condition, Inspection, Outcome, Sample } from './types'

export type { Case, Comparison, Condition, Inspection, Outcome, Sample } from './types'
export const cases: Readonly<Record<string, Case>> = { ...motion, ...structures, ...machines, ...service }

function sample(rig: Rig, spec: Case, values: Values, t: number): Sample {
  const { metrics, warning } = rig.solve(values, t)
  const reading = metrics.find((m) => m.key === spec.metric)
  if (!reading && !spec.missing?.when(values, t))
    throw new Error('The selected reading is missing from this experiment.')
  if (reading && !Number.isFinite(reading.value))
    throw new RangeError('The model could not resolve this reading.')
  const facts = Object.fromEntries(metrics.map((m) => [m.key, m.value]))
  const exact = reading ? spec.exact?.(values, t) : undefined
  return { values, reading, facts, warning, exact }
}

/** Compare the same physical quantity at the same demonstration fraction.
 * Missing channels are distinct from zero. No screen precision, grading
 * tolerance, saved baseline or challenge brief enters this decision. */
export function inspectChange(rig: Rig, values = rig.defaults, t = 1): Inspection {
  const spec = cases[rig.id]
  if (!spec) throw new Error('This experiment has no inspection case.')
  const control = rig.controls.find((c) => c.key === spec.input)
  if (!control) throw new Error('This experiment has no matching control.')
  const original = rig.normalize(values)
  const from = original[control.key]
  const [low, high] = spec.targets
  const to = from <= (low + high) / 2 ? high : low
  if (from === to) throw new Error('The proposed comparison needs two different settings.')
  const revised = rig.normalize({ ...original, [control.key]: to })
  const before = sample(rig, spec, original, t)
  const after = sample(rig, spec, revised, t)
  const a = before.reading
  const b = after.reading
  if (a && b && a.unit !== b.unit) throw new Error('The two readings use different scales.')
  const reading = a ?? b
  const identity = spec.identity?.(original, t, to, before)
  const first = before.exact?.value ?? a?.value
  const second = after.exact?.value ?? b?.value
  const outcome: Outcome =
    first === undefined || second === undefined
      ? 'unavailable'
      : identity || first === second
        ? 'tie'
        : first < second
          ? 'rise'
          : 'fall'
  const comparison: Comparison = {
    id: rig.id,
    t,
    control,
    metric: spec.metric,
    from,
    to,
    before,
    after,
    outcome,
  }
  return {
    ...comparison,
    label: reading?.label ?? spec.missing!.label,
    unit: reading ? readingUnit(rig.id, reading) : spec.missing!.unit,
    identity,
    basis: spec.basis(original, t),
    explanation: spec.explain(comparison),
    limit: spec.limit,
  }
}

export function tryCondition(rig: Rig, inspection: Inspection, condition: Condition) {
  if (inspection.id !== rig.id) throw new Error('Choose a case for the current experiment.')
  const values = { ...inspection.before.values, ...condition.patch }
  return inspectChange(rig, values, condition.t)
}

/** Offer one explicit counterexample, preserving every unlisted setting.
 * A missing or flat channel should always have a responsive follow-up. */
export function contrastFor(rig: Rig, inspection: Inspection) {
  for (const condition of cases[inspection.id].conditions) {
    const next = tryCondition(rig, inspection, condition)
    if (next.outcome === inspection.outcome || next.outcome === 'unavailable') continue
    if (inspection.outcome === 'unavailable' && next.outcome === 'tie') continue
    return { condition, next }
  }
  throw new Error('No contrasting condition was found for this setup.')
}
