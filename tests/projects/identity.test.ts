import assert from 'node:assert/strict'
import test from 'node:test'
import { transferable, type Entry } from '../../src/core/records'
import {
  baselineReview,
  originalSupport,
  preserve,
  controlEdit,
  projectEntryId,
} from '../../src/projects/comparison'
import {
  address,
  cases,
  fresh,
  readDraft,
  revision,
  submit,
  type Submission,
} from '../../src/projects/review'
import { visitRoute, replayRoute } from '../../src/projects/timeline'
import type { Case, ProjectKey } from '../../src/projects/types'

const ids: ProjectKey[] = ['rover', 'ghost', 'cooling']

function complete(c: Case, original?: Submission) {
  const { values } = c.examples.find((e) => {
    const r = c.run(e.values)
    return r.limits.every((l) => l.pass) && (!r.objective || r.objective.pass)
  })!
  const question = c.run(values).test
  return {
    ...(original ? revision(original) : fresh(c)),
    values,
    choice: question.answer,
    numeric: String(question.target),
    defense: 'I compared the two designs under the same loads.',
    endorsed: true,
  }
}

for (const id of ids) {
  test(id + ' · only design changes invalidate a tradeoff on either brief', () => {
    const original = submit(id, complete(cases[id]()), 'first', 1, false)
    for (const revised of [false, true]) {
      const c = cases[id](revised)
      const d = complete(c, revised ? original : undefined)
      assert.equal(controlEdit(c, d, { ...d.values }).endorsed, true)
      for (const { key, min, max } of c.controls) {
        const values = { ...d.values, [key]: d.values[key] === min ? max : min }
        const edit = controlEdit(c, d, values)
        const separate = ['probe', 'testW', 'testAmbient'].includes(key)
        assert.equal(edit.endorsed, separate, key)
        assert.equal(controlEdit(c, { ...d, endorsed: false }, values).endorsed, false)
        const run = submit(id, { ...d, ...edit }, 'after', 2, false)
        assert.deepEqual(run.draft.values, values)
        assert.equal(run.score.written, separate, key)
        if (separate) assert.equal(run.total, revised ? 5 : 4)
      }
    }
  })
}

test('inactive delay and resetting only an ungraded probe preserve endorsement', () => {
  const c = cases.ghost()
  const d = { ...fresh(c), endorsed: true }
  const edited = controlEdit(c, d, { ...d.values, delay: 4.7, probe: 16 })
  assert.equal(edited.endorsed, true)
  assert.equal(controlEdit(c, edited, { ...c.start }).endorsed, true)
  assert.equal(controlEdit(c, edited, { ...edited.values, profile: 1 }).endorsed, false)
})

const row = (key: string, route: string | null): Entry<{ route: string }> => ({
  key,
  value: route === null ? null : { route },
  at: 1,
  rev: 'review-1',
})

test('draft, submission and replay records have distinct transferable notebook keys', () => {
  const keys = new Set<string>()
  for (const id of ids) {
    for (const run of [undefined, 'one', 'two', 'a'.repeat(80)]) {
      const key = projectEntryId(id, run, () => undefined)
      assert.ok(!keys.has(key))
      keys.add(key)
      assert.notEqual(key, 'project-replay-' + run)
      const data = { title: 'Test', route: address(id, run) }
      const meta = { rev: 'edition-1', at: 2 }
      assert.ok(transferable({ ...meta, key: 'bookmark:' + key, value: data }))
      assert.ok(transferable({ ...meta, key: 'note:' + key, value: { ...data, id: key, text: 'Note' } }))
    }
  }
})

test('a legacy record belongs only to the draft or attempt named by its route', () => {
  const old = 'project-rover'
  const read = (route: string) => (key: string) => (key === old ? row(old, route) : undefined)
  const draft = read('/projects/rover/#project-comparison')
  const first = read('/projects/rover?at=decision&run=one#project-replay')
  assert.equal(projectEntryId('rover', undefined, draft), old)
  assert.notEqual(projectEntryId('rover', 'one', draft), old)
  assert.equal(projectEntryId('rover', 'one', first), old)
  assert.notEqual(projectEntryId('rover', undefined, first), old)
  assert.notEqual(projectEntryId('rover', 'two', first), old)
  assert.notEqual(projectEntryId('rover', 'one', read('/projects/ghost?run=one')), old)
  const own = projectEntryId('rover', 'one', () => undefined)
  // A later import of the former shared record must not revive a removed bookmark.
  assert.equal(
    projectEntryId('rover', 'one', (k) => (k === own ? row(k, null) : first(k))),
    own,
  )
})

for (const id of ids) {
  test(id + ' · matching settings alone cannot identify an explanation or its use of worked help', () => {
    const c = cases[id]()
    const one = submit(id, complete(c), 'old', 1, true)
    const two = submit(id, { ...complete(c), defense: 'Other argument' }, 'new', 2, false)
    const d = revision(one)
    assert.equal(d.origin?.assisted, true)
    assert.deepEqual(d.baseline, preserve(one))
    const restored = readDraft(id, JSON.parse(JSON.stringify(d)))!
    assert.equal(originalSupport(id, restored.origin, undefined), true)
    assert.equal(baselineReview(id, restored.baseline, one)?.id, 'old')
    assert.equal(baselineReview(id, restored.baseline, two), null)
    assert.equal(baselineReview(id, restored.baseline, one, one.id), null)
    assert.equal(baselineReview(id, restored.baseline, { ...one, draft: { ...one.draft, values: {} } }), null)
    const original = restored.origin!
    delete original.assisted
    assert.equal(originalSupport(id, original, one), true)
    assert.equal(originalSupport(id, original, two), undefined)
    assert.equal(originalSupport(id, original, { ...two, id: 'old' }), undefined)
    assert.equal(readDraft(id, { ...restored, origin: { ...original, assisted: 5 } }), null)
    assert.equal(
      readDraft(id, { ...restored, baseline: { ...restored.baseline, sourceId: '?run=evil' } }),
      null,
    )
    const result = c.run(one.draft.values)
    assert.equal(visitRoute(one, 'decision', result, null, ''), replayRoute(one))
    assert.equal(visitRoute(one, '0.50', result, null, ''), replayRoute(one, 0.5))
    assert.equal(visitRoute(one, 'unrecognized', result, null, '#other'), one.route)
    assert.equal(
      visitRoute(one, null, result, two, '#project-comparison'),
      one.route + '&compare=new#project-comparison',
    )
    assert.equal(
      visitRoute(one, null, result, two, '#project-comparison', true),
      one.route + '&compare=none#project-comparison',
    )
  })
}
