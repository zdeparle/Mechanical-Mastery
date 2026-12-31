import type { Control, Metric, Values, Source } from '../rigs/types'
import { range } from '../rigs/physics'
import { fixed } from '../rigs/format'

export type ProjectKey = 'rover' | 'ghost' | 'cooling'
export type RowCell = number | string
export type Table = { title: string; headers: string[]; rows: RowCell[][]; note?: string }
export type Limit = { name: string; pass: boolean; detail: string }
export type Example = { name: string; values: Values; why: string }
/** Physical, reproducible point of interest, derived anew from the controls.
 * A clip or annotation is a pointer into a replay, never a separate simulation.
 */
export type Decision = {
  at: number
  title: string
  evidence: string
  investigate: string
  lesson: string
}
export interface Test {
  question: string
  options: string[]
  answer: number
  explain: string
  numerical: string
  target: number
  unit: string
  tolerance: number
  calculation: string
  defend: string
  criterion: string
}
export interface Report {
  /** Exactly equal to the outcome tested by the grading function. */
  limits: Limit[]
  /** Optional optimization objective beyond feasibility. */
  objective?: Limit
  summary: string
  result: Metric[]
  live: (fraction: number) => Metric[]
  caption: (fraction: number) => string
  decision: Decision
  /** Normalized times at which the learner can inspect a particular event. */
  events?: [number, string][]
  tables: Table[]
  test: Test
}
export interface Case {
  id: ProjectKey
  title: string
  number: string
  intro: string
  revised: boolean
  job: string
  given: string[]
  requirements: string[]
  controls: Control[]
  start: Values
  playSeconds: number
  trace: (playbackSeconds: number) => string
  formulas: string[]
  theory: string[]
  exceptions: string[]
  sources: Source[]
  lessons: [string, string][]
  /** The comparison is only mounted after submission. */
  examples: Example[]
  explanation: string[]
  run: (values: Values) => Report
}
export const check = (name: string, pass: boolean, detail: string): Limit => ({ name, pass, detail })
export function validValues(controls: Control[], values: Values): Values {
  if (!values || typeof values !== 'object' || Array.isArray(values))
    throw new RangeError('Supply the settings for this brief.')
  return Object.fromEntries(
    controls.map(({ key, label, min, max, options, integer }) => {
      if (!Object.hasOwn(values, key)) throw new RangeError('Choose a value for ' + label.toLowerCase() + '.')
      const value = range(values[key], min, max)
      if ((options || integer) && !Number.isInteger(value))
        throw new RangeError(`Choose a whole number for ${label.toLowerCase()}.`)
      return [key, value]
    }),
  )
}
/** Round interval edges outwards so displayed bounds still enclose the prediction. */
export function bound(value: number, places: number, side: -1 | 0 | 1) {
  if (!Number.isFinite(value)) throw new RangeError('Finite interval endpoints are required.')
  const scale = 10 ** places
  const scaled = value * scale
  // A conversion from seconds may leave an exact 18.570 ms endpoint one
  // representable number below its decimal value. Remove only that noise.
  const epsilon = Math.min(1e-9, 2 * Number.EPSILON * Math.abs(scaled))
  const rounded =
    side < 0 ? Math.floor(scaled + epsilon) / scale : side > 0 ? Math.ceil(scaled - epsilon) / scale : value
  return fixed(rounded, places)
}
export const table = (title: string, headers: string[], rows: RowCell[][], note?: string): Table => ({
  title,
  headers,
  rows,
  note,
})
export function sample(count: number, make: (fraction: number) => RowCell[]) {
  return Array.from({ length: count + 1 }, (_, i) => make(i / count))
}
export type { Values, Metric, Source }
