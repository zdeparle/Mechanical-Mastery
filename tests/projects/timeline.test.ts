import test from 'node:test'
import assert from 'node:assert/strict'
import { parseArchive, transferable, type Entry } from '../../src/core/records'
import { archiveRows, boundaryRun, compareRoute, selection } from '../../src/projects/comparison'
import {
  clipWindow,
  physicalTime,
  pinAt,
  pinId,
  pointAt,
  readPin,
  replayRoute,
} from '../../src/projects/timeline'
import { cases, fresh, openSubmission, revision, submit, type Submission } from '../../src/projects/review'
import type { ProjectKey } from '../../src/projects/types'

const ids: ProjectKey[] = ['rover', 'ghost', 'cooling']
const sample = (id: ProjectKey, key: string, attempt: number) => {
  const c = cases[id]()
  return submit(id, { ...fresh(c), choice: 0, numeric: '1', t: 0.631 }, key, attempt, false)
}
const row = (v: Submission, at: number): Entry<Submission> => ({
  key: 'portfolio:' + v.id,
  at,
  rev: 'entry-' + at,
  value: v,
})
const archive = (entries: Entry[]) =>
  parseArchive(JSON.stringify({ app: 'mechanical-mastery', schema: 2, entries }))

for (const id of ids) {
  test(id + ' · first and latest are chronological across briefs and independent of note edits', () => {
    const unknown = sample(id, 'old-record', 1)
    const alpha = sample(id, 'aaa', 1)
    const beta = sample(id, 'bbb', 2)
    const again = submit(id, { ...revision(beta), choice: 1, numeric: '2' }, 'ccc', 1, false)
    const other = sample(id === 'ghost' ? 'rover' : 'ghost', 'different', 1)
    const malformed = { ...unknown, draft: { ...unknown.draft, values: {} } }
    const all = [
      row(malformed, 1),
      row(other, 2),
      row(again, 400),
      row(alpha, 100),
      row(beta, 100),
      row({ ...unknown, id: 'new-record', edition: 'other' }, 600),
    ]
    const versions = [all, all.toReversed(), [...all.slice(2), ...all.slice(0, 2)]]
    for (const version of versions) {
      const rows = archiveRows(id, version)
      const first = boundaryRun(id, rows),
        latest = boundaryRun(id, rows, true)
      assert.equal(first?.id, 'aaa')
      assert.equal(latest?.id, 'ccc')
      assert.equal(latest?.draft.origin?.id, 'bbb')
      assert.equal(selection(id, 'first', rows, first, 'ccc')?.id, 'aaa')
      assert.equal(selection(id, 'bbb', rows, first, 'ccc')?.id, 'bbb')
      for (const key of ['ccc', 'unknown', 'different', 'old-record', 'new-record', 'constructor', '', null])
        assert.equal(selection(id, key, rows, first, 'ccc'), null)
      assert.equal(selection(id, 'first', rows, first, 'aaa'), null)
      assert.equal(compareRoute(id, 'ccc'), latest!.route + '&compare=first#project-comparison')
      assert.equal(replayRoute(latest!), latest!.route + '&at=decision#project-replay')
    }
    assert.equal(boundaryRun(id, archiveRows(id, [row(malformed, 1)])), null)
  })
  test(
    id + ' · time annotations survive archival round trip without changing the submission or draft',
    () => {
      const run = sample(id, 'source', 1),
        c = cases[id](),
        r = c.run(run.draft.values)
      const keys = Object.keys(run).sort()
      for (const t of [0, 1, 0.000000003, 0.631, r.decision.at, ...r.events!.map(([x]) => x)]) {
        const pin = pinAt(run, r, t, 'Observed the limit and revised the assumption.')
        assert.equal(readPin(run, pin, r), t)
        assert.ok(pin.title.endsWith(physicalTime(r, t)))
        const note = { key: 'note:' + pinId(run), rev: 'note-1', at: 301, value: pin }
        const draft = { key: 'project:' + id, rev: 'draft-1', at: 302, value: run.draft }
        assert.ok(transferable(note))
        assert.ok(transferable(draft))
        const saved = archive([row(run, 300), note, draft])
        const restored = openSubmission(id, saved[0].value)!
        assert.deepEqual(Object.keys(restored).sort(), keys)
        assert.deepEqual(restored, run)
        assert.deepEqual(saved[2].value, run.draft)
        assert.equal(readPin(restored, saved[1].value as typeof pin, r), t)
        const clip = clipWindow(t)
        assert.ok(clip.start >= 0 && clip.start <= t && clip.end >= t && clip.end <= 1)
        assert.ok(Math.abs(clip.end - clip.start - 0.12) < 1e-10)
      }
      const pin = pinAt(run, r, 0.9, 'A note')
      const different = sample(id, 'other', 2)
      assert.equal(readPin(different, pin, r), undefined)
      assert.equal(readPin(run, { ...pin, route: 'https://example.org/' + pin.route }, r), undefined)
      assert.equal(readPin(run, { ...pin, route: replayRoute(different, 0.9) }, r), undefined)
      assert.equal(pointAt('decision', r, 0.63), r.decision.at)
      for (const x of [null, '', '-1', 'Infinity', 'NaN', ' 1', '1.5', '0x1', '2', 'unknown'])
        assert.equal(pointAt(x, r, 0.63), 0.63)
      assert.throws(() => pinAt(run, r, 0.7, 'x'.repeat(6001)))
      for (const bad of [NaN, Infinity, -1e-6, 1 + 1e-6]) {
        assert.throws(() => clipWindow(bad))
        assert.throws(() => replayRoute(run, bad))
      }
    },
  )
}
