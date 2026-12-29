import type { Entry } from '../core/records'
import { readable } from '../rigs/format'
import {
  address,
  cases,
  edition,
  identifier,
  openSubmission,
  type Preserved,
  type Submission,
} from './review'
import type { Case, Metric, ProjectKey, Report, RowCell, Table, Values } from './types'
import { table } from './types'

type Row = {
  id: string
  title: string
  summary: string
  at: number
  revised: boolean
  data: unknown
}

/** Keep an explicit tie-breaker. Two devices may submit in the same millisecond.
 * Only a valid snapshot can supply playback inputs or control comparisons.
 */
export function archiveRows(id: ProjectKey, all: Entry<Submission>[]): Row[] {
  return all
    .flatMap(({ key, at, value: data }) => {
      if (
        !data ||
        data.project !== id ||
        !identifier(data.id) ||
        key !== 'portfolio:' + data.id ||
        data.edition !== edition ||
        typeof data.draft?.revised !== 'boolean' ||
        typeof data.title !== 'string' ||
        typeof data.summary !== 'string'
      )
        return []
      return [
        { id: data.id, title: data.title, summary: data.summary, at, revised: data.draft.revised, data },
      ]
    })
    .sort((a, b) => b.at - a.at || (b.id > a.id ? 1 : b.id < a.id ? -1 : 0))
}

export function boundaryRun(project: ProjectKey, rows: Row[], latest = false) {
  for (let n = 0; n < rows.length; n++) {
    const row = rows[latest ? n : rows.length - 1 - n]
    const run = openSubmission(project, row.data)
    if (run && run.id === row.id) return run
  }
  return null
}

export const preserve = (run: Submission): Preserved => ({
  values: run.draft.values,
  revised: run.draft.revised,
})
export const compareRoute = (id: ProjectKey, run: string, compare = 'first') =>
  address(id, run) + (run ? '&' : '?') + 'compare=' + compare + '#project-comparison'

export function selection(
  project: ProjectKey,
  query: string | null,
  rows: Row[],
  first: Submission | null,
  current: string,
): Submission | null {
  if (!query) return null
  const row = rows.find((v) => v.id === query)
  const candidate = query === 'first' ? first : row ? openSubmission(project, row.data) : null
  return candidate && candidate.project === project && candidate.id !== current ? candidate : null
}

function number(value: number, digits: number) {
  return readable(value, digits)
}

const relevant = {
  rover: ['mass', 'stress', 'sag', 'own'],
  ghost: ['rms', 'residual', 'duration', 'settle', 'clamp'],
  cooling: ['flow', 'module', 'margin', 'power'],
}
const row = (r: Report, key: string): Metric => {
  const m = r.result.find((metric) => metric.key === key)
  if (!m) throw new RangeError('Comparison quantity unavailable.')
  return m
}
const combined = (r: Report) => {
  const misses = r.limits.filter((limit) => !limit.pass)
  return misses.length ? misses.map((limit) => limit.name).join(', ') : 'All limits met'
}

function delta(from: Report, to: Report, key: string, label: string) {
  const one = row(from, key)
  const two = row(to, key)
  if (one.unit !== two.unit) throw new RangeError('Comparison units must agree.')
  const d = two.value - one.value
  const magnitude = number(Math.abs(d), Math.max(one.digits, two.digits))
  if (!d) return label + ' stays the same'
  if (magnitude === '0') return label + ' changes by less than one displayed increment'
  return label + (d > 0 ? ' rises by ' : ' falls by ') + magnitude + ' ' + one.unit
}

export function changedControls(c: Case, old: Values, current: Values) {
  return c.controls.filter((control) => {
    const k = control.key
    if (c.id === 'cooling' && k.startsWith('test')) return false
    if (c.id === 'ghost' && (k === 'probe' || (k === 'delay' && !old.profile && !current.profile)))
      return false
    return old[k] !== current[k]
  })
}

export function compareDesign(
  c: Case,
  current: Values,
  report: Report,
  baseline: Preserved,
  before: Report = cases[c.id](baseline.revised).run(baseline.values),
) {
  const changedBrief = baseline.revised !== c.revised
  // Holding controls fixed when the brief changes isolates the change in the
  // service conditions. The last contrast then uses only the current brief.
  const held = changedBrief ? c.run(baseline.values) : before
  const experiments = changedBrief ? [before, held, report] : [before, report]
  const headers = changedBrief
    ? ['Quantity', 'Baseline', 'Same settings, current brief', 'Current']
    : ['Quantity', 'Baseline', 'Current']
  const cells: RowCell[][] = relevant[c.id].map((key) => {
    const reference = row(report, key)
    return [
      reference.label + ' (' + reference.unit + ')',
      ...experiments.map((r) => {
        const m = row(r, key)
        if (m.unit !== reference.unit) throw new RangeError('Comparison units must agree.')
        return number(m.value, m.digits)
      }),
    ]
  })
  cells.push(['Limits to review', ...experiments.map(combined)])
  const a = baseline.revised ? 'revised' : 'original'
  const b = c.revised ? 'revised' : 'original'
  const controls = changedControls(c, baseline.values, current)
  const note = changedBrief
    ? `The baseline uses the ${a} brief. The middle column tests its unchanged settings under the ${b} brief. Compare the last two columns to isolate your decisions.`
    : `Both tests use the ${b} brief. The row of limits checks the entire test, including the parts outside the paused frame.`
  const change = changedBrief
    ? c.id === 'rover'
      ? `With the same rail, ${delta(before, held, 'stress', 'peak stress')} when the acceleration changes.`
      : c.id === 'ghost'
        ? `With the same controls, ${delta(before, held, 'residual', 'the final residual')} when the adapter and return edge change together.`
        : `At the same settings, ${delta(before, held, 'module', 'the steady module temperature')}. The new room, input power and fault all contribute.`
    : ''
  const result =
    controls.length === 0
      ? c.id === 'rover'
        ? 'You kept the same cut. The lifting conditions alone determine any difference between these results.'
        : c.id === 'ghost'
          ? 'The fit and command settings are unchanged. The probe leaves the print model alone.'
          : 'The service action and fan setting are unchanged. The separate room and heat test cannot change the studio result.'
      : c.id === 'rover'
        ? `At the same lift conditions, ${delta(held, report, 'mass', 'rail mass')}. ${delta(held, report, 'sag', 'Peak sag')}.`
        : c.id === 'ghost'
          ? controls.every((k) => k.key.startsWith('fit'))
            ? `${delta(held, report, 'rms', 'Fit error')}. The release estimate leaves the physical tool and drive command unchanged.`
            : `For the same stroke, ${delta(held, report, 'residual', 'the residual')}. ${delta(held, report, 'settle', 'Settling time')}.`
          : `In the same studio, ${delta(held, report, 'power', 'fan power')}. ${delta(held, report, 'margin', 'Thermal margin')}.`
  const data: Table = table('Design evidence', headers, cells, note)
  return { before, held, changedBrief, change, result, data, controls }
}
