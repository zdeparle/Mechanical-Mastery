import { parseProjectQuantity, close } from '../bank/units'
import { rover } from './rover'
import { ghost } from './ghost'
import { coolingCase } from './cooling'
import { validValues, type Case, type ProjectKey, type Report, type Values } from './types'
import { address, draftShape, edition, identifier } from './schema'

export { address, edition, identifier, isProject } from './schema'
export const cases = { rover, ghost, cooling: coolingCase }
export type Statement = { choice: number; numeric: string; defense: string; endorsed: boolean }
export type Preserved = { values: Values; revised: boolean; sourceId?: string }
export type Draft = Preserved &
  Statement & {
    edition: string
    t: number
    baseline: Preserved | null
    /** An immutable copy of the original decision backs the second brief. */
    origin: Origin | null
  }
export type Score = {
  model: boolean
  numerical: boolean
  feasible: boolean
  optimized: boolean
  design: number
  written: boolean
  points: number
}
export type Origin = { id: string; values: Values; answer: Statement; assisted?: boolean }
export type Submission = {
  edition: string
  id: string
  project: ProjectKey
  route: string
  title: string
  summary: string
  pass: boolean
  draft: Draft
  assisted: boolean
  score: Score
  original: Score | null
  adapt: number
  total: number
  attempt: number
}
export const fresh = (c: Case): Draft => ({
  edition,
  revised: c.revised,
  values: { ...c.start },
  t: 1,
  baseline: null,
  origin: null,
  choice: -1,
  numeric: '',
  defense: '',
  endorsed: false,
})
export function statement(d: Statement): Statement {
  return { choice: d.choice, numeric: d.numeric, defense: d.defense, endorsed: d.endorsed }
}
// The numerical question has a fixed unit on each original brief. A draft can
// contain an unfinished answer. Its embedded, submitted original cannot.
const originalUnits = new Map<ProjectKey, string>()
function originalUnit(id: ProjectKey) {
  const unit = originalUnits.get(id)
  if (unit) return unit
  const c = cases[id]()
  const current = c.run(c.start).test.unit
  originalUnits.set(id, current)
  return current
}
// A draft is validated on every keypress. Only retain the control
// definitions for each brief, never an answer, draft, profile or grade.
const controlSets = new Map<string, Case['controls']>()
function controlsFor(id: ProjectKey, revised: boolean) {
  const key = id + ':' + Number(revised)
  let controls = controlSets.get(key)
  if (!controls) {
    controls = cases[id](revised).controls
    controlSets.set(key, controls)
  }
  return controls
}
/** Import only declared fields. Never execute a formula, render markup or navigate using stored input. */
export function readDraft(id: ProjectKey, input: unknown, submission?: string): Draft | null {
  try {
    if (!draftShape(id, input, submission)) return null
    const d = input as Draft
    const controls = controlsFor(id, d.revised)
    const select = (v: Values) => validValues(controls, v)
    const { baseline, origin } = d
    if (origin && 'error' in parseProjectQuantity(origin.answer.numeric, originalUnit(id))) return null
    return {
      ...statement(d),
      edition,
      revised: d.revised,
      t: d.t,
      values: select(d.values),
      baseline: baseline
        ? {
            values: select(baseline.values),
            revised: baseline.revised,
            ...(baseline.sourceId ? { sourceId: baseline.sourceId } : {}),
          }
        : null,
      origin: origin
        ? {
            id: origin.id,
            values: select(origin.values),
            answer: statement(origin.answer),
            ...(origin.assisted === undefined ? {} : { assisted: origin.assisted }),
          }
        : null,
    }
  } catch {
    return null
  }
}

export function score(result: Report, answer: Statement): Score {
  const { test } = result
  const parsed = parseProjectQuantity(answer.numeric, test.unit)
  const numerical = 'value' in parsed && close(parsed.value, test.target, { abs: test.tolerance, rel: 0 })
  const model = answer.choice === test.answer
  const feasible = result.limits.every((l) => l.pass)
  const optimized = feasible && (result.objective?.pass ?? true)
  const design = optimized ? 1 : feasible ? 0.5 : 0
  const written = answer.endorsed && !!answer.defense.trim()
  return {
    model,
    numerical,
    feasible,
    optimized,
    design,
    written,
    points: +model + +numerical + design + +written,
  }
}
export function invalidReason(result: Report, answer: Statement): string {
  if (!Number.isInteger(answer.choice) || answer.choice < 0 || answer.choice >= result.test.options.length)
    return 'Choose a physical explanation before submitting.'
  const parsed = parseProjectQuantity(answer.numeric, result.test.unit)
  if ('error' in parsed) {
    if (parsed.pattern === 'unit' && result.test.unit === 'K/W' && /W\s*\/\s*(?:K|°C)/i.test(answer.numeric))
      return 'Watts per kelvin measures conductance. Report resistance as the temperature drop per watt.'
    if (parsed.pattern === 'unit' && result.test.unit === 'Hz' && /rad\s*\/\s*s/i.test(answer.numeric))
      return 'Convert the angular frequency in radians per second to complete cycles per second.'
    return parsed.error
  }
  return ''
}
export function submit(
  project: ProjectKey,
  input: Draft,
  id: string,
  attempt: number,
  assisted: boolean,
): Submission {
  if (!identifier(id) || !Number.isSafeInteger(attempt) || attempt < 1 || typeof assisted !== 'boolean')
    throw new RangeError('Unknown submission.')
  const draft = readDraft(project, input, id)
  if (!draft) throw new RangeError('This draft needs a fresh set of inputs.')
  const c = cases[project](draft.revised),
    report = c.run(draft.values)
  const invalid = invalidReason(report, draft)
  if (invalid) throw new RangeError(invalid)
  const grade = score(report, draft)
  const original = draft.origin ? score(cases[project]().run(draft.origin.values), draft.origin.answer) : null
  const adapt = original ? grade.points / 4 : 0
  const total = original ? original.points + adapt : grade.points
  return {
    edition,
    project,
    id,
    draft,
    attempt,
    assisted,
    score: grade,
    original,
    adapt,
    total,
    route: address(project, id),
    title: c.title + (draft.revised ? ' · revised' : ' · original') + ' · ' + attempt,
    summary: report.summary,
    pass: grade.optimized,
  }
}
export function openSubmission(project: ProjectKey, data: unknown): Submission | null {
  const item = data as Submission
  if (!item || item.project !== project || item.edition !== edition || typeof item.assisted !== 'boolean')
    return null
  try {
    return submit(project, item.draft, item.id, item.attempt, item.assisted)
  } catch {
    return null
  }
}
export function revision(run: Submission): Draft {
  if (run.draft.revised) throw new RangeError('Choose an original design as the starting point.')
  const initial = run.draft
  return {
    ...fresh(cases[run.project](true)),
    values: { ...initial.values },
    origin: { id: run.id, values: { ...initial.values }, answer: statement(initial), assisted: run.assisted },
    baseline: { revised: false, values: { ...initial.values }, sourceId: run.id },
  }
}
