import type { SavedRun } from '../core/shelf'
import type { Evaluation } from './evaluate'
import { questions, readDraft, same, snapshot, type Draft, type Review, type Saved } from './records'

type Writer = {
  put: (key: string, value: SavedRun | Review) => boolean
  entry: (key: string) => { at: number; value: unknown } | undefined
}
export type Pending = { record: Review; run: SavedRun }
export type Commit = { saved: Saved } | { error: string; pending: Pending }

/** A lab run and a chapter assessment have distinct record types. A rejected
 * second write must leave the first useful without duplicating that run on a
 * retry. The draft is unchanged throughout. Never treat a local write as
 * evidence of remote synchronization or physical verification. */
export function commitReview(
  db: Writer,
  ev: Evaluation,
  draft: Draft,
  skill: string,
  name: string,
  id: () => string,
  pending?: Pending,
): Commit {
  const values = ev.a.values
  const retry =
    pending &&
    pending.record.skill === skill &&
    pending.record.twist === ev.twist &&
    pending.record.assessment?.version === ev.edition &&
    (ev.edition === 1 || same(pending.record.assessment.candidate, ev.b.values)) &&
    same(pending.run.values, values)
  const run: SavedRun = retry
    ? pending.run
    : {
        id: id(),
        skill,
        title: name,
        values: { ...values },
        time: ev.moment.at,
        success: ev.a.feasible,
        ...(ev.a.feasible ? {} : { failed: ev.a.reason }),
      }
  const record = snapshot(ev, draft, retry ? pending.record.id : id(), run.id, skill, name)
  const keep = { record, run }
  const fail = (detail: string) => ({
    error: detail + ' Your answers are still in the draft. Try saving again.',
    pending: keep,
  })
  const runKey = 'run:' + run.id,
    designKey = 'design:' + record.id
  let recorded = false
  try {
    const previous = db.entry(runKey)
    if (previous) {
      if (!retry || JSON.stringify(previous.value) !== JSON.stringify(run))
        return {
          error: 'The saved run has changed. Try again to save a new run.',
          pending: { record: { ...record, id: id() }, run: { ...run, id: id() } },
        }
    } else if (!db.put(runKey, run) || !db.entry(runKey)) return fail('The workshop could not save the run.')
    recorded = true
    const existing = db.entry(designKey)
    if (existing) {
      if (!retry || JSON.stringify(existing.value) !== JSON.stringify(record))
        return {
          error: 'A different review already uses that identifier. Try again to save this review separately.',
          pending: { record: { ...record, id: id() }, run },
        }
    } else if (!db.put(designKey, record))
      return fail('The run was saved, but the shelf could not save the review.')
    const saved = db.entry(designKey)
    if (!saved) return fail('The review could not be read back from the shelf.')
    return { saved: { record, at: saved.at, values, evaluation: ev, assessment: record.assessment } }
  } catch {
    return fail(
      recorded
        ? 'Storage was interrupted after the run was recorded.'
        : 'Storage was interrupted before the run could be confirmed.',
    )
  }
}

export function reflects(saved: Saved, draft: Draft, ev: Evaluation) {
  if (saved.record.twist !== ev.twist || !same(saved.values, ev.a.values)) return false
  if (saved.evaluation.edition !== ev.edition || !same(saved.evaluation.b.values, ev.b.values)) return false
  const now = readDraft(draft, ev.a.values, ev)
  const old = saved.assessment?.answer
  return (
    old?.choice === now.answer.choice &&
    old.numeric === now.answer.numeric &&
    old.probe === now.answer.probe &&
    !!saved.record.checked === now.checked &&
    questions.every(([k]) => now.notes[k] === saved.record[k])
  )
}
