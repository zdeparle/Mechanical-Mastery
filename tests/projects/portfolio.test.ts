import assert from 'node:assert/strict'
import test from 'node:test'
import { synchronize, validateBatch, type Journal } from '../../server/sync'
import { parseArchive, transferable, type Entry } from '../../src/core/records'
import { selection } from '../../src/projects/comparison'
import { archiveRows, boundaryRun, portfolio, workspace } from '../../src/projects/portfolio'
import {
  address,
  cases,
  fresh,
  openSubmission,
  revision,
  submit,
  type Submission,
} from '../../src/projects/review'
import { draftKey, edition, validProjectRecord } from '../../src/projects/schema'
import type { ProjectKey } from '../../src/projects/types'

const projects: ProjectKey[] = ['rover', 'ghost', 'cooling']
const entry = (key: string, value: unknown, at = 1, rev = 'save-' + at): Entry => ({ key, value, at, rev })
const row = (run: Submission, at = 1) => entry('portfolio:' + run.id, run, at)
const batch = (changes: Entry[]) => validateBatch({ account: 'profile', cursor: 0, changes })
const archive = (entries: Entry[], schema = 2) =>
  parseArchive(JSON.stringify({ app: 'mechanical-mastery', schema, entries }))
const recover = (id: ProjectKey, entries: Entry[]) =>
  workspace(id, (key) => entries.find((v) => v.key === key), portfolio(entries))

function trial(id: ProjectKey, run: string, attempt = 1) {
  return submit(id, { ...fresh(cases[id]()), choice: 0, numeric: '1' }, run, attempt, false)
}

for (const id of projects) {
  test(id + ' · storage and sync check the same identity, answers and controls', () => {
    const a = trial(id, 'legacy_ID-05')
    const b = submit(id, { ...revision(a), choice: 1, numeric: '2' }, 'change', 1, true)
    const d = fresh(cases[id]())
    const bad = [
      entry('portfolio:bogus', a),
      entry('portfolio:' + a.id + ':extra', a),
      row({ ...a, route: '/lesson/06-03' }),
      row({ ...a, route: address(id, b.id) }),
      row({ ...a, route: a.route + '&at=decision' }),
      row({ ...a, route: '//example.invalid' }),
      row({ ...a, id: 'invalid.value' }),
      row({ ...a, attempt: 0 }),
      row({ ...a, attempt: 1.5 }),
      row({ ...a, draft: { ...a.draft, choice: -1 } }),
      row({ ...a, draft: { ...a.draft, numeric: '   ' } }),
      row({ ...b, draft: { ...b.draft, origin: null } }),
      row({ ...b, draft: { ...b.draft, origin: { ...b.draft.origin!, id: b.id } } }),
      row({ ...b, draft: { ...b.draft, baseline: { ...b.draft.baseline!, sourceId: 'x&y' } } }),
      entry(draftKey(id), { ...d, defense: 'x'.repeat(3001) }),
      entry(draftKey(id), { ...d, numeric: '1'.repeat(101) }),
      entry(draftKey(id), { ...d, choice: 3 }),
      entry(draftKey(id), { ...d, endorsed: 'yes' }),
      entry(draftKey(id), { ...d, origin: b.draft.origin }),
      entry(draftKey(id), { ...d, baseline: { revised: false, values: {} } }),
      entry(draftKey(id) + ':extra', d),
      entry(draftKey(id, true), { ...d, edition: 'obsolete' }),
    ]
    for (const { key } of cases[id]().controls) {
      const values = { ...d.values }
      delete values[key]
      bad.push(entry(draftKey(id), { ...d, values }))
    }
    for (const item of bad) {
      assert.equal(transferable(item), false, item.key)
      assert.throws(() => batch([item]))
      assert.throws(() => archive([row(a), item]))
    }
    const good = [row(a), row(b), entry(draftKey(id), d)]
    assert.deepEqual(archive(good), good)
    assert.deepEqual(batch(good).changes, good)
    const old = structuredClone(b)
    delete old.draft.origin!.assisted
    delete old.draft.baseline!.sourceId
    const legacy = archive([row(a), row(old)], 1)
    assert.deepEqual(portfolio(legacy).byId.get(b.id), old)
    assert.equal(validProjectRecord(draftKey(id), { ...d, numeric: '1.' }), true)
  })

  test(id + ' · only playable submissions can appear in review counts, first, latest and comparisons', () => {
    const original = trial(id, 'a')
    const current = trial(id, 'b', 2)
    const forged = {
      ...original,
      pass: true,
      total: 5,
      summary: 'Claimed result',
      title: 'Claimed title',
      score: { ...original.score, points: 4, feasible: true, optimized: true },
    }
    const old = { ...trial(id, 'oldest'), edition: 'studio-0' }
    const wrongUnits = trial(id, 'latest')
    wrongUnits.draft.numeric = '3 cm'
    const outside = trial(id, 'damaged')
    const control = cases[id]().controls[0]
    outside.draft.values[control.key] = control.max + 1
    const values = [row(old, 1), row(forged, 2), row(current, 3), row(outside, 4), row(wrongUnits, 5)]
    const serialized = JSON.stringify(values)
    for (const order of [archive(values), values.toReversed()]) {
      const all = portfolio(order)
      assert.deepEqual(
        all.rows.map((x) => x.id),
        ['b', 'a'],
      )
      assert.deepEqual(
        all.unavailable.map((x) => x.reason),
        ['inputs', 'inputs', 'edition'],
      )
      assert.deepEqual(all.byId.get('a'), original)
      assert.equal(all.rows[1].title, original.title)
      assert.equal(all.rows[1].summary, original.summary)
      const rows = archiveRows(id, order)
      const first = boundaryRun(id, rows)
      assert.deepEqual(first, original)
      assert.deepEqual(boundaryRun(id, rows, true), current)
      assert.deepEqual(selection(id, 'first', rows, first, current.id), original)
      for (const key of ['oldest', 'latest', 'damaged'])
        assert.equal(selection(id, key, rows, first, current.id), null)
    }
    assert.equal(JSON.stringify(values), serialized)
    const aliased = { ...original, route: '/tools/gas' }
    assert.equal(portfolio([row(aliased)]).rows.length, 0)
    assert.equal(openSubmission(id, aliased)?.route, original.route)
  })

  test(id + ' · revisions retain an absent original but cannot borrow credit from another attempt', () => {
    const a = trial(id, 'original')
    const b = submit(id, { ...revision(a), choice: 1, numeric: '2' }, 'revised', 1, false)
    assert.deepEqual(portfolio([row(b)]).byId.get(b.id), b)
    assert.deepEqual(portfolio([row(b), row(a)]).byId.get(b.id), b)
    for (const value of [
      { ...a, assisted: true },
      { ...a, draft: { ...a.draft, numeric: '2' } },
      trial(id === 'rover' ? 'ghost' : 'rover', a.id),
    ]) {
      const entries = [row(value), row(b), entry(draftKey(id), b.draft)]
      assert.equal(portfolio(entries).byId.has(b.id), false)
      assert.equal(portfolio(entries).unavailable[0].reason, 'original')
      assert.equal(recover(id, entries).retained, 'original')
    }
    const invalidOrigin = structuredClone(b)
    invalidOrigin.draft.origin!.answer.numeric = '3 kg'
    assert.equal(openSubmission(id, invalidOrigin), null)
    assert.equal(recover(id, [entry(draftKey(id), invalidOrigin.draft)]).draft, null)
  })

  test(
    id + ' · one editable draft survives an unreadable copy, repair, removal and sync in either order',
    () => {
      const main = draftKey(id)
      const other = draftKey(id, true)
      const d = fresh(cases[id]())
      const old = entry(main, { ...d, edition: 'studio-0', defense: 'Earlier edition' }, 2)
      const active = entry(other, { ...d, defense: 'Current draft' }, 12)
      assert.deepEqual(recover(id, []), { key: main, draft: null, retained: null })
      assert.deepEqual(recover(id, [old]), { key: other, draft: null, retained: 'edition' })
      const journal: Journal = { id: 'profile', revision: 0, entries: [] }
      synchronize(journal, batch([old, active]))
      const download = () => synchronize(journal, batch([])).result.changes
      const stored = download()
      assert.deepEqual(stored, [old, active])
      assert.deepEqual(archive(stored), stored)
      assert.deepEqual(recover(id, stored).draft, active.value)
      synchronize(journal, batch([entry(main, d, 3)]))
      assert.deepEqual(recover(id, download().toReversed()).draft, active.value)
      synchronize(journal, batch([entry(main, null, 45)]))
      assert.equal(recover(id, download()).key, other)
      assert.deepEqual(recover(id, download()).draft, active.value)
      const newer = entry(main, { ...d, defense: 'Later correction' }, 48)
      synchronize(journal, batch([newer]))
      assert.equal(recover(id, download()).key, main)
      assert.deepEqual(recover(id, download()).draft, newer.value)
      assert.deepEqual(
        download().find((e) => e.key === other),
        active,
      )
      const tie = entry(main, d, active.at, 'z')
      assert.deepEqual(recover(id, [tie, active]), recover(id, [active, tie]))
      assert.equal(recover(id, [tie, active]).key, main)
      const control = cases[id]().controls[0]
      const damaged = { ...d, values: { ...d.values, [control.key]: control.max + 1 } }
      assert.equal(recover(id, [entry(main, damaged)]).key, other)
      assert.equal(recover(id, [old, entry(other, damaged)]).key, null)
    },
  )
}

test('a repeated lookup shares only the same vault entry, never an ID from another profile', () => {
  const run = trial('rover', 'same')
  const a = row(run)
  const b = row({ ...run, draft: { ...run.draft, defense: 'Different profile' } })
  const current = portfolio([a]).rows[0].data
  assert.equal(portfolio([a]).rows[0].data, current)
  assert.equal(portfolio([b]).rows[0].data.draft.defense, 'Different profile')
  assert.equal(current.draft.defense, '')
  assert.equal(edition, 'studio-1')
})
