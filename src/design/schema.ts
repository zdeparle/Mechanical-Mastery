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

export type ProposalEdition = 1 | 2
export const currentProposal = 2 as const

type Controls = Record<string, number>
export type Assessment = (
  | { version: 1; candidate?: never }
  | { version: 2; candidate: Controls }
) & {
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
    validControls(x.values) &&
    ((x.version === 1 && x.candidate === undefined) ||
      (x.version === 2 && validPair(x.values, x.candidate))) &&
    validDecision(x.answer) &&
    ['supported', 'feasible', 'comparison', 'calculation', 'tested'].every(
      (k) => typeof x[k] === 'boolean',
    ) &&
    typeof x.at === 'number' &&
    x.at >= 0 &&
    x.at <= 1
  )
}

function validControls(v: unknown): v is Controls {
  return (
    record(v) &&
    Object.keys(v).length > 0 &&
    Object.keys(v).length <= 40 &&
    Object.entries(v).every(
      ([k, v]) => /^[A-Za-z][A-Za-z0-9]{0,39}$/.test(k) && typeof v === 'number' && Number.isFinite(v),
    )
  )
}

/** A and B must be two different, complete assignments to the same
 * controls. Each rig checks its own control bounds when loading the pair. */
export function validPair(a: unknown, b: unknown): boolean {
  if (!validControls(a) || !validControls(b)) return false
  const keys = Object.keys(a)
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => Object.hasOwn(b, key)) &&
    keys.some((key) => a[key] !== b[key])
  )
}

export function validProposalDraft(d: Record<string, unknown>): boolean {
  if (d.proposalVersion === 2) return validPair(d.basis, d.candidate)
  return (d.proposalVersion === undefined || d.proposalVersion === 1) && d.candidate === undefined
}

/** One optional, ungraded prediction for each source. The signed input is
 * text so an incomplete decimal survives a reload. Only normalized controls
 * are ever passed to a rig. */
export type Guess = '' | 'none' | 'one' | 'many' | 'unsure'
export type Sample = {
  values: Controls
  field: string
  guess: Guess
  count?: number
  inspect?: string
}
export type Adjustment = {
  version: 1
  mode: 'example' | 'own'
  example?: Sample
  own?: Sample
  previous?: { values: Controls; at: number }
}

function validSample(x: unknown) {
  return record(x) && validControls(x.values) && typeof x.field === 'string' &&
    /^[a-z][A-Za-z0-9]{0,39}$/.test(x.field) && one(x.guess, '', 'none', 'one', 'many', 'unsure') &&
    (x.count === undefined || (x.guess !== '' && typeof x.count === 'number' && Number.isInteger(x.count)
      && x.count >= 0 && x.count <= 4096)) &&
    (x.inspect === undefined || (typeof x.inspect === 'string' && x.inspect.length <= 45))
}

export function validAdjustment(x: unknown): x is Adjustment {
  return record(x) && x.version === 1 && one(x.mode, 'example', 'own') &&
    (x.example === undefined || validSample(x.example)) && (x.own === undefined || validSample(x.own)) &&
    (x.previous === undefined || (record(x.previous) && validControls(x.previous.values) &&
      typeof x.previous.at === 'number' && x.previous.at >= 0 && x.previous.at <= 1))
}
