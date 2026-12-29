import type { Control, Rig, Values } from '../../rigs/types'
import { conditions } from '../conditions'
import { same } from '../records'
import type { Guess, Sample } from '../schema'
import { studies } from './cases'

export const predictions: [Exclude<Guess, ''>, string][] = [
  ['none', 'None'],
  ['one', 'Exactly one'],
  ['many', 'More than one'],
  ['unsure', 'I don’t know yet'],
]

export function allowed(r: Rig, revised: boolean) {
  const prescribed = conditions(r, revised)
  return r.controls.filter((c) => !Object.hasOwn(prescribed, c.key) && c.key !== 'trace')
}

export function startingPoint(r: Rig, revised: boolean): Sample {
  const preset = studies[r.id][Number(revised)]
  const values = r.normalize({ ...conditions(r, revised), ...preset.setup })
  return { values, field: preset.key, guess: '' }
}

export function restorable(r: Rig, v: Values) {
  try {
    return same(r.normalize(v), v)
  } catch {
    return false
  }
}

export function display(c: Control, n: number) {
  return (
    c.options?.[n] ??
    String(n).replace(/^-/, '−') + (c.unit ? (c.unit === '°' || c.unit === '%' ? '' : ' ') + c.unit : '')
  )
}

export function marks(c: Control): number[] {
  const ticks = Math.round((c.max - c.min) / c.step)
  if (ticks < 1 || ticks >= 4096) throw new RangeError('No bounded set of choices for ' + c.label)
  // All slider graduations in the course have at most five decimal places.
  // Include both ends. Do not round manual entries or other inputs.
  const rows = Array.from({ length: 1 + ticks }, (_, i) => Number((c.min + i * c.step).toFixed(8)))
  // "Make a prediction" is a prompt in the stage selector, not a prediction.
  return c.key === 'prediction' ? rows.slice(1) : rows
}

/** Test the selected control only, with every other reading held fixed.
 * Conserve disconnected sets of feasible marks. This is not a root finder. */
export function scan(r: Rig, revised: boolean, values: Values, field: string) {
  const c = allowed(r, revised).find((control) => control.key === field)
  if (!r.challenge || !c || !restorable(r, values)) throw new RangeError('Select a valid design and control.')
  const steps = marks(c)
  const groups: { first: number; last: number }[] = []
  const passes: number[] = []
  let start = -1
  for (const [i, n] of steps.entries()) {
    const valid = r.challenge.check({ ...values, [field]: n }, revised).pass
    if (valid) {
      passes.push(n)
      if (start === -1) start = i
    }
    if (start !== -1 && (!valid || i === steps.length - 1 || c.options)) {
      groups.push({ first: start, last: valid ? i : i - 1 })
      start = -1
    }
  }
  const ranges = groups.map(({ first, last }) =>
    first === last
      ? display(c, steps[first])
      : display(c, steps[first]) + ' through ' + display(c, steps[last]),
  )
  const boundaries = new Set<number>()
  if (!groups.length) {
    boundaries.add(steps[0])
    boundaries.add(steps.at(-1)!)
  }
  for (const { first, last } of groups)
    for (const k of [first - 1, first, last, last + 1])
      if (k >= 0 && k < steps.length) boundaries.add(steps[k])
  const count = passes.length
  const answer: Guess = count === 0 ? 'none' : count === 1 ? 'one' : 'many'
  return { count, answer, steps, ranges, boundaries: [...boundaries].sort((a, b) => a - b), passes }
}

export function readMark(c: Control, text: string): number | undefined {
  const source = text.trim().replace(/^−/, '-').replace(',', '.')
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(source)) return
  const n = Number(source)
  if (!Number.isFinite(n) || n < c.min || n > c.max || ((c.options || c.integer) && !Number.isInteger(n)))
    return
  if (c.key === 'prediction' && n === 0) return
  return n
}
