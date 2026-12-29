import type { Entry } from '../core/records'
import type { BuildReview, SavedRun } from '../core/shelf'
import type { Rig, Values } from '../rigs/types'
import { assess, emptyDecision, evaluate, justified, type Evaluation } from './evaluate'
import { conditions } from './conditions'
import {
  currentProposal,
  validAssessment,
  validDecision,
  validProposalDraft,
  type Adjustment,
  type Assessment,
  type Decision,
  type ProposalEdition,
} from './schema'

export const questions = [
  ['decision', 'What did you change, and what did you give up?'],
  ['evidence', 'Which reading supports your choice? Include its units.'],
  ['assumption', 'Which assumption is most likely to fail?'],
  ['test', 'What would you measure before building this?'],
] as const
export type Prose = Record<(typeof questions)[number][0], string>
export type Draft = Prose & {
  checked: boolean
  answer?: Decision
  basis?: Values
  proposalVersion?: ProposalEdition
  candidate?: Values
  adjustment?: Adjustment
  supported?: boolean
}
export const blank = (): Draft => ({ decision: '', evidence: '', assumption: '', test: '', checked: false })
export type Review = BuildReview
type Base = { record: Review; at: number; values: Values }
export type Saved = Base & { evaluation: Evaluation; assessment?: Assessment }
export function draftKey(skill: string, twist: boolean) {
  return 'draft-review:' + skill + ':' + Number(twist)
}
const identifier = (id: unknown): id is string => typeof id === 'string' && /^[A-Za-z0-9_-]{1,82}$/.test(id)
export function address(d: Review, first = false, at?: number) {
  const base = '/challenge/' + d.skill + '?design=' + d.id
  return (
    base +
    (first ? '&compare=first#design-comparison' : (at === undefined ? '' : '&at=' + at) + '#design-replay')
  )
}
export function noteId(d: Review) {
  return 'design-replay-' + d.id
}
export function pinned(d: Review, route: string) {
  if (typeof route !== 'string') return undefined
  const at = Number(route.match(/[?&]at=([^#&]+)(?:#|$)/)?.[1])
  return Number.isFinite(at) && at >= 0 && at <= 1 && route === address(d, false, at) ? at : undefined
}
export function same(a: Values | undefined, b: Values) {
  return (
    !!a &&
    typeof a === 'object' &&
    Object.keys(a).length === Object.keys(b).length &&
    Object.entries(b).every(([k, x]) => a[k] === x)
  )
}
function validCandidate(r: Rig, values: Values, other: Values, twist: boolean) {
  try {
    return same(r.normalize(other), other) &&
      Object.keys(conditions(r, twist)).every((k) => values[k] === other[k])
  } catch {
    return false
  }
}

/** A draft from before edition two has no explicit version. A recommendation
 * made on those exact controls must still describe the original proposal.
 * Moving the controls starts a fresh comparison until the learner returns. */
export function draftProposal(r: Rig, input: Draft, values: Values, twist: boolean) {
  if (same(input.basis, values) && validProposalDraft(input)) {
    if (input.proposalVersion !== 2) return { edition: 1 as const }
    if (input.candidate && validCandidate(r, values, input.candidate, twist))
      return { edition: currentProposal, candidate: input.candidate }
  }
  return { edition: currentProposal }
}

export function bindDecision(old: Draft, ev: Evaluation, answer: Decision, checked = false): Draft {
  const { candidate, ...rest } = old
  return {
    ...rest,
    basis: same(old.basis, ev.a.values) ? old.basis : ev.a.values,
    proposalVersion: ev.edition,
    ...(ev.edition === 2 ? { candidate: same(candidate, ev.b.values) ? candidate : ev.b.values } : {}),
    answer, checked,
  }
}

export function readDraft(input: unknown, values: Values, ev?: Evaluation) {
  const d = input as Draft
  const notes = {} as Prose
  for (const [k] of questions) notes[k] = typeof d?.[k] === 'string' ? d[k] : ''
  const sameControls = same(d?.basis, values) && validProposalDraft(d) &&
    (!ev || ((d.proposalVersion ?? 1) === ev.edition &&
      (ev.edition === 1 || same(d.candidate, ev.b.values))))
  const answer = sameControls && validDecision(d?.answer) ? d.answer : emptyDecision()
  const complete = questions.every(([k]) => !!notes[k].trim())
  return {
    notes,
    answer,
    complete,
    stale: !sameControls && validDecision(d?.answer) && Object.values(d.answer).some(Boolean),
    checked: complete && d?.checked === true && (!d.basis || sameControls),
    supported: d?.supported === true,
  }
}
export function snapshot(
  ev: Evaluation,
  draft: Draft,
  id: string,
  run: string,
  skill: string,
  title: string,
): Review {
  const { notes, answer, checked, supported } = readDraft(draft, ev.a.values, ev)
  return {
    id,
    title,
    skill,
    run,
    ...notes,
    checked,
    passed: ev.a.feasible,
    twist: ev.twist,
    assessment: assess(ev, answer, supported),
  }
}

function plain(v: unknown): v is Review {
  const x = v as Review
  return (
    !!x &&
    identifier(x.id) &&
    identifier(x.run) &&
    typeof x.title === 'string' &&
    typeof x.twist === 'boolean' &&
    typeof x.passed === 'boolean' &&
    questions.every(([k]) => typeof x[k] === 'string')
  )
}

/** Older submissions contain only a run reference. New submissions freeze a
 * copy as well, so an edited note, missing run or live experiment cannot alter
 * the archived settings. A partial snapshot must never default into a pass. */
export function history(r: Rig, records: Entry<Review>[], runs: Entry<SavedRun>[]): Base[] {
  const byId = new Map(
    runs.flatMap(({ value, key }) =>
      value?.skill === r.id && key === 'run:' + value.id ? [[value.id, value] as const] : [],
    ),
  )
  return records
    .flatMap(({ key, value: d, at }): Base[] => {
      if (!plain(d) || key !== 'design:' + d.id || d.skill !== r.id || !Number.isSafeInteger(at) || at < 0)
        return []
      if (d.assessment !== undefined && !validAssessment(d.assessment)) return []
      const source = d.assessment?.values ?? byId.get(d.run)?.values
      if (!source) return []
      try {
        const values = r.normalize(source)
        if (!same(values, source)) return []
        if (d.assessment?.version === 2 && !validCandidate(r, values, d.assessment.candidate, d.twist)) return []
        return [{ at, record: d, values }]
      } catch {
        return []
      }
    })
    .sort((a, b) => a.at - b.at || (a.record.id < b.record.id ? -1 : a.record.id > b.record.id ? 1 : 0))
}

export function inspectSaved(r: Rig, entry: Base): Saved {
  const { record, values } = entry
  const snapshot = record.assessment
  const evaluation = evaluate(r, values, record.twist, snapshot?.version ?? 1, snapshot?.candidate)
  const assessment = snapshot && assess(evaluation, snapshot.answer, snapshot.supported)
  return { ...entry, evaluation, assessment }
}

/** Keep the submitted verdict legible when a more precise limit or a
 * corrected model changes the replay. A historical result can never grant
 * credit in place of the current checks. */
export function replayChanges(saved: Saved) {
  const {record, evaluation, assessment} = saved
  const changes: {check:string, original:boolean, current:boolean}[] = []
  const compare = (check:string, original:boolean, current:boolean) => {
    if(original !== current)changes.push({check,original,current})
  }
  compare('Design constraints', record.passed, evaluation.a.feasible)
  if(record.assessment && assessment){
    compare('Recommendation', record.assessment.comparison, assessment.comparison)
    compare('Calculation', record.assessment.calculation, assessment.calculation)
    compare('Proposed test', record.assessment.tested, assessment.tested)
  }
  return changes
}

/** Recompute from the actual controls and answers, without combining three
 * partial checks from incompatible designs. No proficiency events are issued.
 * A historic review can still satisfy a brief without a modern decision. */
export function standing(r: Rig, entries: Base[]) {
  let original = false,
    revised = false,
    tradeoff = false
  for (const entry of entries) {
    const d = entry.record
    if (original && revised && tradeoff) break
    const recorded = d.assessment?.answer
    const attempted = !!(recorded?.choice && recorded.probe && recorded.numeric.trim())
    if ((d.twist ? revised : original) && (tradeoff || !attempted)) continue
    if (!r.challenge!.check(entry.values, d.twist).pass) continue
    if (d.twist) revised = true
    else original = true
    if (!tradeoff && attempted) {
      const s = inspectSaved(r, entry).assessment!
      tradeoff = justified(s)
    }
  }
  return { original, revised, tradeoff, points: +original + +revised + +tradeoff }
}

/** A mounted review observes draft keystrokes, playback and all tab updates.
 * Only submitted chapter records and their linked runs affect this ledger.
 * Reuse a single immutable snapshot across unrelated updates. The vault
 * assigns every actual edit a new revision, including a synced edit. */
export function chapterLedger(r: Rig) {
  let cached: { key: string; rows: Base[]; score: ReturnType<typeof standing> } | undefined
  return (reviews: Entry<Review>[], runs: Entry<SavedRun>[]) => {
    const entries = reviews.filter((x) => x.value?.skill === r.id)
    const referenced = new Set(entries.map((x) => x.value!.run))
    const linked = runs.filter((x) => x.value?.skill === r.id && referenced.has(x.value.id))
    const key = [...entries, ...linked].map((x) => x.key + '|' + x.rev + '|' + x.at).join('/')
    if (cached && cached.key === key) return cached
    const rows = history(r, entries, linked)
    cached = { key, rows, score: standing(r, rows) }
    return cached
  }
}
