import type { Control, Metric, Values } from '../rigs/types'

export type Outcome = 'rise' | 'fall' | 'tie' | 'unavailable'
export interface Correction {
  value: number
  reason: string
}

export interface Sample {
  values: Values
  reading?: Metric
  exact?: Correction
  /** Same solve, for context such as the instant a drop reaches the tray. */
  facts: Values
  warning?: string
}

export interface Comparison {
  id: string
  t: number
  control: Control
  metric: string
  from: number
  to: number
  before: Sample
  after: Sample
  outcome: Outcome
}

export interface Inspection extends Comparison {
  label: string
  unit: string
  basis: string
  explanation: string
  limit: string
  /** Only a known analytic identity can replace a floating-point residual. */
  identity?: Correction
}

export interface Condition {
  title: string
  patch: Values
  t: number
}

/** Named conditions overlay the learner's current controls. The primary
 * experiment always uses the original, complete setup at its current t. */
export const at = (title: string, patch: Values, t = 1): Condition => ({ title, patch, t })

export interface Case {
  input: string
  metric: string
  /** Two legal settings in ascending order. Choose the more distant one,
   * so a control at either limit still gets a meaningful change. */
  targets: readonly [number, number]
  basis: (values: Values, t: number) => string
  explain: (comparison: Comparison) => string
  limit: string
  /** At least one finite, different outcome for any starting conditions. */
  conditions: [Condition, Condition]
  /** Exact cancellation in a single measured quantity, e.g. first yield. */
  exact?: (values: Values, t: number) => Correction | undefined
  /** Optional exact cancellation, such as projecting a due-north velocity. */
  identity?: (values: Values, t: number, to: number, before: Sample) => Inspection['identity']
  /** A conditional solver channel may legitimately be missing. */
  missing?: { label: string; unit: string; when: (values: Values, t: number) => boolean }
}

/** Compact contextual quantities. Comparisons always use unrounded outputs. */
export const number = (x: number, precision = 7) =>
  String(Number(x.toPrecision(precision))).replace(/^-/, '−')
