/** Wire format for the optional grade attached to a saved chapter review.
 * Kept dependency-free for both sync transports. Labels, targets and answers
 * stay in versioned course code. Older records lack this optional block. */
export type Disposition = '' | 'a' | 'b' | 'equal' | 'reject'
export type Selection = '' | 'a' | 'b' | 'c'
export interface Decision {
  choice: Disposition
  numeric: string
  probe: Selection
}

export interface Assessment {
  version: 1
  values: Record<string, number>
  answer: Decision
  supported: boolean
  feasible: boolean
  comparison: boolean
  calculation: boolean
  tested: boolean
  /** Normalized replay position of a representative decision or failure. */
  at: number
}

const record = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x)
const one = (x: unknown, ...options: string[]) => typeof x === 'string' && options.includes(x)

export function validDecision(x: unknown): x is Decision {
  return (
    record(x) &&
    one(x.choice, '', 'a', 'b', 'equal', 'reject') &&
    one(x.probe, '', 'a', 'b', 'c') &&
    typeof x.numeric === 'string' &&
    x.numeric.length <= 100
  )
}

export function validAssessment(x: unknown): x is Assessment {
  return (
    record(x) &&
    x.version === 1 &&
    validDecision(x.answer) &&
    ['supported', 'feasible', 'comparison', 'calculation', 'tested'].every(
      (k) => typeof x[k] === 'boolean',
    ) &&
    typeof x.at === 'number' &&
    x.at >= 0 &&
    x.at <= 1 &&
    record(x.values) &&
    Object.keys(x.values).length > 0 &&
    Object.keys(x.values).length <= 40 &&
    Object.entries(x.values).every(
      ([k, v]) => /^[A-Za-z][A-Za-z0-9]{0,39}$/.test(k) && typeof v === 'number' && Number.isFinite(v),
    )
  )
}
