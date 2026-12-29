/** A general calculator uses the unit printed on each field at its boundary.
 * Its solver converts to SI, checks the physical domain, and returns unrounded
 * readings in the declared display units. Reuse the workshop model functions.
 * Every unit must be understood by src/bank/units.ts, including '' for ratios.
 * Throw a learner-facing RangeError for invalid or unresolved calculations. */
export type Values = Readonly<Record<string, number>>
export type Input = {key: string, label: string, unit: string, initial: number, hint?: string}
export type Reading = {key: string, label: string, unit: string, value: number | null, note?: string}
export type Calculation = {
  readings: Reading[]
  interpretation: string
  caution?: string
}
export type Case = {
  id: string
  lesson?: string
  label: string
  inputs: Input[]
  equation: string // one KaTeX expression, no delimiters
  setup: string // concise sign convention and assumptions
  reasoning: string[] // ordered solution steps in words
  limits: string // when the model fails
  solve: (v: Values) => Calculation
  examples: {label: string, values: Values, question: string}[] // at least two, full values
}
export type Tool = {
  id: string
  title: string
  prompt: string // concrete guiding question
  lesson: string // ID such as '06-03'
  search: string // additional terms
  cases: Case[]
  sources: {label: string, url: string}[]
}
