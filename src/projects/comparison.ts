import type { Entry } from '../core/records'
import { readable } from '../rigs/format'
import { residualText } from './ghost'
import {
  address,
  cases,
  openSubmission,
  statement,
  type Draft,
  type Origin,
  type Preserved,
  type Submission,
} from './review'
import type { Case, Metric, ProjectKey, Report, RowCell, Table, Values } from './types'
import { table } from './types'
import type { ReviewRow } from './portfolio'

export { archiveRows, boundaryRun } from './portfolio'

export const preserve = (run: Submission): Preserved => ({
  sourceId: run.id,
  values: run.draft.values,
  revised: run.draft.revised,
})
export const compareRoute = (id: ProjectKey, run: string, compare = 'first') =>
  address(id, run) + (run ? '&' : '?') + 'compare=' + compare + '#project-comparison'

/** Previously a single project key served every attempt. Keep each old note
 * or bookmark editable only on the page named by its saved link. No migration
 * writes are needed, and a newer per-page entry (including a removal) wins.
 */
export function projectEntryId(
  project: ProjectKey,
  run: string | undefined,
  read: (key: string) => Entry<{ route: string }> | undefined,
) {
  const page = run ? 'project-review-' + project + '-' + run : 'project-draft-' + project
  if (read(page)) return page
  const shared = 'project-' + project
  const route = read(shared)?.value?.route
  if (!route) return page
  const [path, query] = route.split('#', 1)[0].split('?', 2)
  return path.replace(/\/$/, '') === address(project) &&
    new URLSearchParams(query).get('run') === (run ?? null)
    ? shared
    : page
}

export function selection(
  project: ProjectKey,
  query: string | null,
  rows: ReviewRow[],
  first: Submission | null,
  current: string,
): Submission | null {
  if (!query) return null
  const id = query === 'first' ? first?.id : query
  const candidate = rows.find((v) => v.id === id)?.data
  return candidate && candidate.project === project && candidate.id !== current ? candidate : null
}

/** Two designs can have identical controls and entirely different arguments.
 * Attach the explanation only to the exact recorded attempt. The numerical
 * comparison still works on a device without the matching review. */
export function baselineReview(
  project: ProjectKey,
  baseline: Preserved | null,
  data: unknown,
  current?: string,
) {
  if (!baseline?.sourceId || baseline.sourceId === current) return null
  const run = openSubmission(project, data)
  if (!run || run.id !== baseline.sourceId || run.draft.revised !== baseline.revised) return null
  return Object.entries(run.draft.values).every(([k, v]) => baseline.values[k] === v) ? run : null
}

export function originalSupport(project: ProjectKey, origin: Origin | null, data: unknown) {
  if (!origin || origin.assisted !== undefined) return origin?.assisted
  const run = baselineReview(project, { sourceId: origin.id, values: origin.values, revised: false }, data)
  if (!run || JSON.stringify(statement(run.draft)) !== JSON.stringify(statement(origin.answer))) return
  return run.assisted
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

/** A separate test or a no-op leaves the signed-off design unchanged. */
export function controlEdit(c: Case, draft: Pick<Draft, 'values' | 'endorsed'>, values: Values) {
  return { values, endorsed: draft.endorsed && changedControls(c, draft.values, values).length === 0 }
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
        const text = number(m.value, m.digits)
        return (key === 'rms' || key === 'residual') && Number(text) === 0.008
          ? residualText(m.value, m.digits)
          : text
      }),
    ]
  })
  // The return can suppress ringing after the tool has already marked
  // the face. Keep that separate observation alongside the graded limits.
  const surface = c.id === 'ghost' && (c.revised || baseline.revised)
  if (surface) {
    for (const [label, key] of [
      ['First edge envelope (mm)', 'leadingResidual'],
      ['Largest absolute face error (mm, ungraded)', 'faceError'],
      ['Tool height there (mm)', 'faceHeight'],
    ]) {
      cells.push([
        label,
        ...experiments.map((r) => {
          const m = r.result.find((item) => item.key === key)
          if (m) return number(m.value, 6)
          // Only the original wide stroke has no trailing edge.
          return key === 'leadingResidual' ? number(row(r, 'residual').value, 6) : 'Wide stroke'
        }),
      ])
    }
  }
  cells.push(['Limits to review', ...experiments.map(combined)])
  const a = baseline.revised ? 'revised' : 'original'
  const b = c.revised ? 'revised' : 'original'
  const controls = changedControls(c, baseline.values, current)
  let note = changedBrief
    ? `The baseline uses the ${a} brief. The middle column tests its unchanged settings under the ${b} brief. Compare the last two columns to isolate your decisions.`
    : `Both tests use the ${b} brief. The row of limits checks the entire test, including the parts outside the paused frame.`
  if (surface) {
    if (changedBrief) note += ' The wide stroke isolates the first edge.'
    note += ' Check the 0.400 mm face from 6 ms until just before the return at 13 ms. The return can quiet the tool after it has already marked the surface.'
    if (!current.profile || !baseline.values.profile)
      note += ' A single step has no spacing. Compare command durations instead.'
  }
  const change = changedBrief
    ? c.id === 'rover'
      ? `With the same rail, ${delta(before, held, 'stress', 'peak stress')} when the acceleration changes.`
      : c.id === 'ghost'
        ? `With the same controls, ${delta(before, held, 'residual', 'the final residual')} when the adapter and return edge change together.`
        : `At the same settings, ${delta(before, held, 'module', 'the steady module temperature')}. The room temperature and heat input have changed. Does the same intervention give the same airflow and contact resistance? Use the new inspection readings to check your diagnosis.`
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
  const changedDrive = controls.some((item) => !item.key.startsWith('fit'))
  const face = surface && c.revised && changedDrive
    ? ' ' + delta(held, report, 'faceError', 'The largest face error') + '.'
    : ''
  const data: Table = table('Design evidence', headers, cells, note)
  return { before, held, changedBrief, change, result: result + face, data, controls }
}
