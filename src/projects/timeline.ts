import { range } from '../rigs/physics'
import { readable } from '../rigs/format'
import { address, type Submission } from './review'
import type { Report } from './types'
import type { Note } from '../ui/base'

/** A saved review stores the full model. A time link chooses a point on it
 * and cannot change controls, grades or the current draft.
 */
export function pointAt(raw: string | null, report: Report, fallback: number) {
  if (raw === 'decision') return report.decision.at
  if (raw && /^(?:0(?:\.\d+)?|1(?:\.0+)?|\d(?:\.\d+)?e-\d+)$/i.test(raw)) {
    const v = Number(raw)
    if (Number.isFinite(v) && v >= 0 && v <= 1) return v
  }
  return range(fallback)
}

export function physicalTime(report: Report, t: number) {
  const m = report.live(range(t))[0]
  return readable(m.value, Math.max(4, m.digits)) + ' ' + m.unit
}

export function clipWindow(t: number) {
  const start = Math.min(0.88, Math.max(0, range(t) - 0.06))
  return { start, end: start + 0.12 }
}

export function replayRoute(run: Submission, t?: number) {
  return address(run.project, run.id) + '&at=' + (t === undefined ? 'decision' : range(t)) + '#project-replay'
}

/** Resume only a validated review and an action the page actually knows.
 * Resolve "first" to its stable attempt so a later merge cannot replace
 * the design the learner was comparing. */
export function visitRoute(
  run: Submission,
  at: string | null,
  report: Report,
  reference: Submission | null,
  hash: string,
  clear = false,
) {
  if (clear) return run.route + '&compare=none#project-comparison'
  if (
    hash === '#project-comparison' &&
    reference &&
    reference.project === run.project &&
    reference.id !== run.id
  )
    return run.route + '&compare=' + reference.id + hash
  if (at === 'decision') return replayRoute(run)
  if (at !== null) {
    const t = pointAt(at, report, run.draft.t)
    if (String(t) === at || (Number.isFinite(Number(at)) && /^(?:0(?:\.\d+)?|1(?:\.0+)?)$/.test(at)))
      return replayRoute(run, t)
  }
  return run.route + (hash === '#project-replay' || hash === '#project-comparison' ? hash : '')
}

export const pinId = (run: Submission) => 'project-replay-' + run.id

export function pinAt(run: Submission, report: Report, t: number, text: string): Note {
  if (text.length > 6000) throw new RangeError('Keep the replay note to 6,000 characters.')
  return {
    id: pinId(run),
    title: 'Replay · ' + run.title + ' · ' + physicalTime(report, t),
    route: replayRoute(run, t),
    text,
  }
}

export function readPin(run: Submission, note: Note, report: Report) {
  if (!note || note.id !== pinId(run) || typeof note.text !== 'string' || typeof note.route !== 'string')
    return undefined
  const raw = note.route.split('&at=')[1]?.split('#')[0]
  if (!raw) return undefined
  const t = pointAt(raw, report, run.draft.t)
  if (note.route !== replayRoute(run, t)) return undefined
  return t
}
