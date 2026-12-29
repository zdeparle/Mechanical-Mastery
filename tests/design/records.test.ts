import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig, type Values } from '../../src/rigs'
import { validPayload } from '../../src/core/payload'
import { parseArchive, type Entry } from '../../src/core/records'
import { assess, evaluate, emptyDecision, type Evaluation } from '../../src/design/evaluate'
import { commitReview, reflects } from '../../src/design/commit'
import {
  address,
  chapterLedger,
  blank,
  bindDecision,
  draftProposal,
  draftKey,
  history,
  inspectSaved,
  noteId,
  pinned,
  readDraft,
  replayChanges,
  snapshot,
  standing,
  type Draft,
  type Review,
} from '../../src/design/records'
import { validAssessment, validDecision } from '../../src/design/schema'
import type { SavedRun } from '../../src/core/shelf'

const original = async () => {
  const r = await loadRig('08-04')
  return evaluate(r, r.challenge!.answer)
}
const content = (e: Evaluation): Draft => ({
  decision: 'Check an alternate tightening.',
  evidence: 'Compare clamp after the pull.',
  assumption: 'Assume the threads remain seated.',
  test: 'Measure tension through one cycle.',
  checked: true,
  basis: { ...e.a.values },
  proposalVersion: e.edition,
  ...(e.edition === 2 ? { candidate: { ...e.b.values } } : {}),
  answer: { choice: e.preferred, numeric: String(e.quantity.target), probe: e.probe.correct },
})
const row = <T>(key: string, value: T, at = 1000): Entry<T> => ({ key, value, at, rev: 'version-' + at })
const snap = (ev: Evaluation, id = 'review-1', draft = content(ev)) =>
  snapshot(ev, draft, id, 'run-' + id, '08-04', 'Gearbox')
function entry(d: Review, at = 1000) {
  return row('design:' + d.id, d, at)
}
const ready = async () => {
  const r = await loadRig('08-04')
  const o = await original()
  const b = evaluate(r, r.challenge!.alternate, true)
  return { r, o, b }
}

test('only an actual passing design can earn the evidence point, even when a rejected trial is diagnosed correctly', async () => {
  const { r, o, b } = await ready()
  const failure = evaluate(r, r.defaults)
  assert.ok(!failure.a.feasible)
  const stats = (...reviews: Review[]) =>
    standing(
      r,
      history(
        r,
        reviews.map((v) => entry(v)),
        [],
      ),
    )
  assert.deepEqual(stats(snap(failure)), { original: false, revised: false, tradeoff: false, points: 0 })
  assert.equal(stats(snap(o, 'f', blank()), snap(b, 's', blank())).points, 2)
  assert.equal(stats(snap(o, 'f'), snap(b, 's', blank())).points, 3)
  assert.equal(stats(snap(o, 'f', blank()), snap(b, 's')).points, 3)
  assert.equal(stats(snap(o, 'f'), snap(o, 's')).points, 2)
  const p = content(o)
  const first = snap(o, 'a', { ...p, answer: { ...p.answer!, probe: '' } })
  const second = snap(o, 'b', { ...p, answer: { ...p.answer!, numeric: '' } })
  const third = snap(o, 'c', { ...p, answer: { ...p.answer!, choice: '' } })
  assert.equal(stats(first, second, third).points, 1)
  assert.equal(stats(first, second, third, snap(b)).points, 3)
  const fake = snap(o, 'fake', { ...p, answer: emptyDecision() })
  Object.assign(fake.assessment!, { tested: true, comparison: true, calculation: true })
  assert.equal(stats(fake).points, 1)
  const forged = snap(failure)
  forged.passed = true
  forged.assessment!.feasible = true
  assert.equal(stats(forged).points, 0)
  assert.equal(
    stats(snap(o, 'checks', { ...blank(), answer: p.answer, basis: p.basis, supported: true, proposalVersion: p.proposalVersion, candidate: p.candidate })).points,
    2,
  )
})

test('earliest submitted design is chronological with a stable ID tie break, unaffected by edits to run notes and input order', async () => {
  const { r, o, b } = await ready()
  const a = snap(o, 'early'),
    later = snap(b, 'latest')
  const unsorted = [entry(later, 42), entry(a, 8), entry(snap(o, 'after-early'), 14)]
  for (const order of [unsorted, unsorted.toReversed()]) {
    const h = history(r, order, [])
    assert.deepEqual(
      h.map((v) => v.record.id),
      ['early', 'after-early', 'latest'],
    )
    assert.deepEqual(inspectSaved(r, h[0]).values, o.a.values)
    assert.deepEqual(inspectSaved(r, h[2]).values, b.a.values)
  }
  const tied = history(r, [entry(later), entry(a)], [])
  assert.equal(tied[0].record.id, 'early')
  const lateRun = { id: a.run, skill: a.skill, title: 'Old', note: 'Rewritten', values: { ...r.defaults } }
  const stable = history(r, [entry(a)], [row('run:' + a.run, lateRun, 9999)])
  assert.deepEqual(stable[0].values, o.a.values)
  assert.equal(stable[0].at, 1000)
  assert.equal(address(a), '/challenge/08-04?design=early#design-replay')
  assert.equal(address(later, true), '/challenge/08-04?design=latest&compare=first#design-comparison')
  assert.equal(noteId(a), 'design-replay-early')
  for (const t of [0, 1e-9, 0.1323456, 0.5, 1]) assert.equal(pinned(a, address(a, false, t)), t)
  for (const bad of [
    '#design-replay',
    address(later, false, 0.5),
    address(a, false, -1),
    address(a, false, 1.1),
    address(a, false, NaN),
    address(a, false, 0.5) + 'extra',
  ])
    assert.equal(pinned(a, bad), undefined)
})

test('legacy runs recover their original feasibility while missing data cannot receive scores from defaults', async () => {
  const { r, o } = await ready()
  const { assessment: old, checked, ...legacy } = snap(o)
  assert.ok(checked && old)
  const run = { id: legacy.run, skill: '08-04', title: 'Old setup', values: o.a.values }
  const oldRun = row('run:' + run.id, run)
  assert.ok(validPayload('design:' + legacy.id, legacy))
  assert.ok(validPayload(draftKey(legacy.skill, false), blank()))
  const restored = history(r, [entry(legacy)], [oldRun])
  assert.equal(standing(r, restored).points, 1)
  assert.equal(inspectSaved(r, restored[0]).assessment, undefined)
  assert.equal(history(r, [entry(legacy)], []).length, 0)
  for (const other of [
    { ...run, values: {} },
    { ...run, skill: '07-04' },
    { ...run, id: 'other' },
    { ...run, values: { ...run.values, torque: 1e99 } },
  ])
    assert.equal(history(r, [entry(legacy)], [row('run:' + run.id, other)]).length, 0)
  const record = snap(o)
  const bad = [
    { ...record, skill: '05-04' },
    { ...record, id: '../bad' },
    { ...record, assessment: { ...record.assessment!, values: { torque: 24 } } },
    { ...record, assessment: { ...record.assessment!, values: { ...o.a.values, torque: 39 } } },
  ]
  assert.deepEqual(
    history(
      r,
      bad.map((d) => entry(d)),
      [oldRun],
    ),
    [],
  )
})

test('a recommendation is attached to one exact setup, with separate prose and reversible sub-tick edits', async () => {
  const { o, r } = await ready()
  const d = content(o),
    v = o.a.values
  const current = readDraft(d, v)
  assert.ok(current.complete && current.checked && !current.stale)
  const changed = { ...v, torque: 24.000001 }
  const stale = readDraft(d, changed)
  assert.ok(stale.stale && !stale.checked)
  assert.deepEqual(stale.answer, emptyDecision())
  assert.equal(stale.notes.assumption, d.assumption)
  const altered = evaluate(r, changed)
  const submitted = snap(altered, 'x', d)
  assert.equal(submitted.checked, false)
  assert.deepEqual(submitted.assessment!.answer, emptyDecision())
  const saved = inspectSaved(r, history(r, [entry(snap(o))], [])[0])
  assert.ok(reflects(saved, d, o))
  assert.ok(!reflects(saved, d, altered))
  assert.ok(!reflects(saved, { ...d, assumption: 'A new assumption.' }, o))
  assert.ok(!reflects(saved, { ...d, answer: { ...d.answer!, numeric: '4' } }, o))
  assert.ok(!readDraft({ ...d, decision: '   ' }, v).checked)
  assert.equal(readDraft(d, v).answer.numeric, d.answer?.numeric)
  assert.equal(draftKey(r.id, true), 'draft-review:08-04:1')
  assert.equal(draftKey(r.id, false), 'draft-review:08-04:0')
  const textOnly = snap(o, 'only', { ...d, answer: emptyDecision() })
  assert.ok(textOnly.checked && !textOnly.assessment?.calculation)
})

test('strict optional evidence fields round-trip in a guest archive and reject corrupt additions', async () => {
  const ev = await original(),
    d = snap(ev),
    draft = content(ev)
  const grade = d.assessment!
  assert.ok(validAssessment(grade))
  assert.ok(validDecision(grade.answer))
  const run: SavedRun = {
    id: d.run,
    skill: d.skill,
    title: d.title,
    values: ev.a.values,
    time: grade.at,
    success: true,
  }
  const id = noteId(d)
  const archive = {
    app: 'mechanical-mastery',
    schema: 2,
    entries: [
      entry(d),
      row('run:' + d.run, run),
      row(draftKey(d.skill, false), draft),
      row('note:' + id, { id, title: 'Spot check', route: address(d, false, 0.5), text: 'Peak pull.' }),
    ],
  }
  assert.deepEqual(parseArchive(JSON.stringify(archive)), archive.entries)
  for (const invalid of [
    null,
    'bad',
    [],
    {},
    { ...grade.answer, numeric: 1 },
    { ...grade.answer, numeric: 'x'.repeat(101) },
    { ...grade.answer, choice: 'wat' },
    { ...grade.answer, probe: 2 },
  ]) {
    assert.ok(!validDecision(invalid))
    assert.ok(!validAssessment({ ...grade, answer: invalid }))
    assert.ok(!validPayload(draftKey(d.skill, false), { ...draft, answer: invalid }))
  }
  for (const invalid of [
    null,
    'bad',
    [],
    {},
    { ...grade, version: 3 },
    { ...grade, version: 1 },
    { ...grade, candidate: undefined },
    { ...grade, candidate: grade.values },
    { ...grade, candidate: { bad: 2 } },
    { ...grade, candidate: { ...grade.values, torque: Infinity } },
    { ...grade, values: { bad: NaN } },
    { ...grade, values: {} },
    { ...grade, values: { '1': 1 } },
    { ...grade, values: { bad: '1' } },
    { ...grade, at: 1.1 },
    { ...grade, at: -0.1 },
    { ...grade, tested: 'yes' },
  ]) {
    assert.ok(!validAssessment(invalid))
    assert.ok(!validPayload('design:' + d.id, { ...d, assessment: invalid }))
  }
  assert.ok(!validPayload('design:' + d.id, { ...d, passed: false }))
  assert.ok(!validPayload(draftKey(d.skill, false), { ...draft, basis: { torque: '1' } }))
  assert.ok(!validPayload(draftKey(d.skill, false), { ...draft, supported: 'no' }))
  assert.throws(() =>
    parseArchive(JSON.stringify({ ...archive, entries: [entry({ ...d, assessment: { ...grade, at: 2 } })] })),
  )
  assert.throws(() => assess(ev, { ...grade.answer, numeric: '1'.repeat(101) }))
})

type Failed = 'false' | 'throw' | 'missing' | 'late'
function desk(which: 'run' | 'design', mode: Failed) {
  let count = 0
  const data = new Map<string, Entry<SavedRun | Review>>()
  let failing = true
  const id = () => 'stored-' + ++count
  const storage = {
    put(key: string, value: SavedRun | Review) {
      if (failing && key.startsWith(which + ':')) {
        failing = false
        if (mode === 'false') return false
        if (mode === 'missing') return true
        if (mode === 'late') data.set(key, row(key, value))
        throw new Error('Failure injected')
      }
      data.set(key, row(key, value))
      return true
    },
    entry(key: string) {
      return data.get(key)
    },
  }
  return { storage, data, id }
}
for (const write of ['run', 'design'] as const)
  for (const mode of ['false', 'throw', 'missing', 'late'] as const)
    test(
      'retry after ' + write + ' failure (' + mode + ') keeps the draft and saves one linked pair',
      async () => {
        const ev = await original(),
          draft = content(ev),
          untouched = structuredClone(draft)
        const { storage, data, id } = desk(write, mode)
        const args = [storage, ev, draft, '08-04', 'Joint', id] as const
        const initial = commitReview(...args)
        assert.ok('error' in initial)
        assert.match(initial.error, /draft/i)
        assert.deepEqual(draft, untouched)
        const retry = commitReview(...args, initial.pending)
        assert.ok('saved' in retry)
        assert.equal(data.size, 2)
        const recorded = retry.saved.record
        assert.equal(recorded.id, initial.pending.record.id)
        assert.equal(recorded.run, initial.pending.run.id)
        assert.deepEqual(data.get('design:' + recorded.id)?.value, recorded)
        assert.deepEqual(data.get('run:' + recorded.run)?.value, initial.pending.run)
        assert.ok(reflects(retry.saved, draft, ev))
      },
    )
test('an edit after an interrupted save never pairs a new record with the previous settings', async () => {
  const { r, o } = await ready()
  const { storage, id, data } = desk('design', 'false')
  const a = commitReview(storage, o, content(o), r.id, 'Joint', id)
  assert.ok('error' in a)
  const modified: Values = { ...o.a.values, torque: 23.5 }
  const other = evaluate(r, modified)
  const b = commitReview(storage, other, content(other), r.id, 'Joint', id, a.pending)
  assert.ok('saved' in b)
  assert.notEqual(b.saved.record.run, a.pending.record.run)
  assert.equal(data.size, 3)
  assert.deepEqual(b.saved.record.assessment?.values, modified)
  assert.deepEqual((data.get('run:' + a.pending.run.id)?.value as SavedRun).values, o.a.values)
})

test('typing reuses the chapter ledger, while review and linked-run revisions recompute the result', async () => {
  const { r, o, b } = await ready()
  const read = chapterLedger(r)
  const review = entry(snap(o))
  const before = read([review], [])
  assert.equal(before.score.points, 2)
  const elsewhere = entry({ ...snap(o, 'different'), skill: '01-04' })
  const scratch = row('run:free', { id: 'free', skill: r.id, title: 'Free play', values: r.defaults })
  assert.equal(read([structuredClone(review), elsewhere], [scratch]), before)
  const changed = { ...review, rev: 'changed', value: snap(b) }
  const after = read([changed], [])
  assert.notEqual(before, after)
  assert.equal(after.score.revised, true)
  assert.equal(after.score.original, false)
  const { assessment, ...legacy } = snap(o)
  assert.ok(assessment)
  const existing = row('run:' + legacy.run, {
    id: legacy.run,
    skill: r.id,
    title: 'Previous review',
    values: o.a.values,
  })
  const original = read([entry(legacy)], [existing])
  assert.equal(original.score.points, 1)
  const altered = { ...existing, rev: 'new-run', value: { ...existing.value!, values: r.defaults } }
  const latest = read([entry(legacy)], [altered])
  assert.equal(latest.score.points, 0)
  assert.deepEqual(latest.rows[0].values, r.defaults)
  assert.equal(read([], []).rows.length, 0)
})

test('a corrected fixed setting leaves the old stage decision on file beside the new result', async () => {
  const r = await loadRig('04-04')
  const e = evaluate(r, {...r.challenge!.answer, position:3.6, mu:.40000001, prediction:2})
  const d = snapshot(e, {...blank(),basis:e.a.values}, 'stage', 'shaft', r.id, 'Outboard lamp')
  const replay = (s:Review)=>inspectSaved(r,history(r,[entry(s)],[])[0])
  const old = {...d,passed:true,assessment:{...d.assessment!,feasible:true,calculation:true}}
  const text = JSON.stringify(old)
  const restored = replay(old)
  assert.deepEqual(replayChanges(replay(d)),[])
  assert.deepEqual(replayChanges(restored),[
    {check:'Design constraints',original:true,current:false},
    {check:'Calculation',original:true,current:false}
  ])
  assert.deepEqual(replayChanges({...restored,assessment:undefined}),[
    {check:'Design constraints',original:true,current:false}
  ])
  assert.equal(JSON.stringify(old),text)
  assert.equal(standing(r,[restored]).original,false)
})

test('a split delay of 4.95 ms keeps its 4.94 ms partner in an old draft and in the saved review', async () => {
  const r = await loadRig('07-04')
  const values = { ...r.challenge!.answer, delay: 4.95 }
  const before = evaluate(r, values, false, 1)
  const now = evaluate(r, values)
  assert.equal(before.b.values.delay, 4.94)
  assert.equal(now.b.values.delay, 4.96)
  assert.equal(before.preferred, 'b')
  assert.equal(now.preferred, 'a')
  assert.ok(before.a.feasible && before.b.feasible && now.b.feasible)
  const { proposalVersion, candidate, ...old } = content(before)
  assert.equal(proposalVersion, 1)
  assert.equal(candidate, undefined)
  const key = draftKey(r.id, false)
  const view = (draft: Draft, v: Values) => {
    const d = draftProposal(r, draft, v, false)
    return evaluate(r, v, false, d.edition, d.candidate)
  }
  const v = before.a.values
  assert.ok(validPayload(key, old))
  assert.equal(view(old, v).edition, 1)
  assert.equal(view(old, v).b.values.delay, 4.94)
  assert.equal(view(old, { ...v, delay: 4.96 }).edition, 2)
  assert.equal(view(old, v).edition, 1)
  assert.equal(readDraft(old, v, view(old, v)).answer.choice, 'b')
  assert.ok(readDraft(old, v, now).stale)
  assert.deepEqual(readDraft(old, v, now).answer, emptyDecision())
  const entered = bindDecision(old, before, old.answer!)
  assert.equal(view(entered, v).edition, 1)
  assert.ok(validPayload(key, entered))
  const first = snapshot(before, old, 'first', 'one', r.id, 'Corner')
  const fresh = bindDecision(blank(), now, content(now).answer!)
  assert.ok(validPayload(key, fresh))
  assert.equal(view(fresh, v).edition, 2)
  assert.equal(view(fresh, v).b.values.delay, 4.96)
  const second = snapshot(now, fresh, 'second', 'two', r.id, 'Corner')
  const archive = { app: 'mechanical-mastery', schema: 2, entries: [entry(first), entry(second, 2000), row(key, fresh)] }
  const imported = parseArchive(JSON.stringify(archive))
  const items = history(r, imported.slice(0, 2) as Entry<Review>[], [])
  const [a, b] = items.map((item) => inspectSaved(r, item))
  for (const [saved, ev] of [[a, before], [b, now]] as const) {
    assert.deepEqual(saved.assessment, saved.record.assessment)
    assert.equal(saved.assessment!.version, ev.edition)
    assert.deepEqual(saved.evaluation.b.values, ev.b.values)
    assert.ok(saved.assessment!.comparison && saved.assessment!.calculation && saved.assessment!.tested)
    assert.deepEqual(replayChanges(saved), [])
    assert.equal(standing(r, [saved]).points, 2)
  }
  assert.ok(reflects(a, old, before))
  assert.ok(!reflects(a, old, now))
  assert.ok(!reflects(b, fresh, before))
  assert.ok(reflects(b, fresh, now))
  assert.ok(!validPayload(key, { ...fresh, proposalVersion: 3 }))
  assert.ok(!validPayload(key, { ...fresh, candidate: undefined }))
  assert.ok(!validPayload(key, { ...fresh, proposalVersion: 1 }))
  const invalidControls: Values[] = [{ mass: 0.25 }, { delay: 1e9 }, { profile: 45 }]
  for (const invalid of invalidControls) {
    const bad = { ...now.b.values, ...invalid }
    const malformed = { ...fresh, candidate: bad }
    assert.equal(draftProposal(r, malformed, v, false).candidate, undefined)
    assert.ok(readDraft(malformed, v, view(malformed, v)).stale)
    const assessment = { ...second.assessment!, version: 2 as const, candidate: bad }
    assert.deepEqual(history(r, [entry({ ...second, assessment })], []), [])
  }
})

test('a saved pair of controls survives later changes to the proposed comparison', async () => {
  const r = await loadRig('07-04')
  const current = evaluate(r, { ...r.challenge!.answer, delay: 4.95 })
  const archived = evaluate(r, current.a.values, false, 2, { ...current.a.values, delay: 4.93 })
  const previous = snapshot(archived, content(archived), 'pair', 'old', r.id, 'Timing')
  const replay = inspectSaved(r, history(r, [entry(previous)], [])[0])
  assert.equal(replay.evaluation.b.values.delay, 4.93)
  assert.deepEqual(replay.assessment, previous.assessment)
  const { storage, id, data } = desk('design', 'false')
  const a = commitReview(storage, archived, content(archived), r.id, 'Old', id)
  assert.ok('error' in a)
  const b = commitReview(storage, current, content(current), r.id, 'New', id, a.pending)
  assert.ok('saved' in b)
  assert.notEqual(b.saved.record.run, a.pending.record.run)
  assert.equal(b.saved.assessment?.candidate?.delay, 4.96)
  assert.equal(data.size, 3)
})
