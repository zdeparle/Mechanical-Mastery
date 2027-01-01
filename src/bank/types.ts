/** All instances are JSON-serializable. Persist id + seed + form + version, or the
 * complete instance if an exam may cross a content update. Keep keys and teaching
 * feedback out of the rendered document until submission in exam mode. */
export const slots = [
  'diagnostic', 'concept', 'apply', 'debug', 'exit',
  'transfer', 'test1', 'test2', 'mixed', 'exam',
] as const
/** Every distinct authored input set in a family must occur in this search window.
 * A family can repeat sooner, and a shuffle can change only its option IDs. */
export const variationWindow=20
export type Slot = typeof slots[number]
export type Form = 'A' | 'B'
export type Setup = 'primary' | 'alternate' | 'workshop' | 'prose' | 'data'
export type Answer = string | string[]
export type Choice = { id: string; label: string }
export type Difficulty = 1 | 2 | 3
export type Purpose = 'concept' | 'calculation' | 'model' | 'interpretation'
export type Apparatus='platform'|'hanger'|'trigger'|'bellows'|'probe'|'mixer'|'tank'|'plates'|'elbow'
  |'drum'|'ripple'|'drop'|'datum'|'radiator'
export type Figure =
  | { kind: 'plot'; x: string; y: string; points: [number, number][]; alt: string }
  | { kind: 'table'; headers: string[]; rows: string[][]; alt: string; apparatus?:Apparatus }
  | { kind: 'wrench'; angle: number; length: number; force: number; alt: string }
export type Field = {
  label: string
  /** Empty when dimensionless. Bare numeric answers assume this unit. */
  unit: string
  /** Absolute tolerance is in the displayed unit. Relative is a fraction. */
  abs: number
  rel: number
  /** Snapshot the reporting rule. Older issued fields retain their
   * original tolerance. A minimum or maximum estimate is a calculation,
   * never permission to use its rounded value as a machine setting. */
  boundary?: 'exact-v1' | 'minimum-v1' | 'maximum-v1'
  /** Inclusive bounds for physically possible values, not answer tolerances. */
  min?: number
  max?: number
}
export type Control = { label: string; unit: string; min: number; max: number; step: number; initial: number }
export type Readout = { label: string; value: number; unit: string }
export type Base = {
  /** Stable family ID across forms and seeds. */
  id: string
  skill: string
  slot: Slot
  version: number
  /** Stable within this family. Older saved questions may predate this field. */
  setup?: Setup
  /** Revision of the issued question within an existing setup.
   * Keep the setup version valid for readers with older saved work. */
  revision?: 2
  /** Apply exact decimal checks to counts and marked settings. Keep this
   * rule outside controls, which identify the problem a learner saw. */
  grid?: 'whole-v1'
  seed: number
  form: Form
  stem: string
  figure?: Figure
  assumptions: string
  source: string
  tools: string[]
  difficulty: Difficulty
  purpose: Purpose
  application: boolean
  prerequisites: string[]
  seconds: number
  /** Hints in increasing detail, then solution. */
  hints: [string, string]
  solution: string
  /** Plausible responses paired with a targeted, non-diagnostic clue. */
  errors: { answer: Answer; clue: string; pattern?: string }[]
  /** Canonical worked response, also in answer-input format. */
  key: Answer
}
export type Item = Base & (
  | { kind: 'single' | 'multi' | 'order'; choices: Choice[] }
  | { kind: 'fbd'; choices: (Choice & { dx: number; dy: number })[]; body: string
      /** One follow-up per required arrow. Older saved diagrams can omit it. */
      omissions?:Record<string,string> }
  | { kind: 'match'; left: string[]; choices: Choice[] }
  | { kind: 'number'; field: Field; /** includes primary */ values: number[] }
  | { kind: 'vector'; fields: Field[]; values: number[] }
  | { kind: 'sketch'; field: Field; xLabel: string; xs: number[]; values: number[] }
  | { kind: 'design'; controls: Control[]; simulator: string; params: number[] }
)
export type Grade = {
  /** Invalid input is a request to repair the entry, not evidence of a miss. */
  status: 'unanswered' | 'invalid' | 'incorrect' | 'partial' | 'correct'
  correct: boolean
  /** Fraction of a point in [0,1]. */
  score: number
  feedback: string
  /** A possible error pattern, never a diagnosis from a single response. */
  pattern?: string
}
