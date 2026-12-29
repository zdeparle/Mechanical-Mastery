import assert from 'node:assert/strict'
import test from 'node:test'
import { cases, firstIssue } from '../../src/course/faults'
import { faultKey, faultRoute, investigation, sample, weekly } from '../../src/core/fault'
import { parseArchive } from '../../src/core/records'
import { evidenceFor } from '../../src/core/study'
import { loadRig } from '../../src/rigs'

test('Manual links are stable across devices and expose all nine genuinely ambiguous records', async () => {
  assert.deepEqual(Object.keys(firstIssue).sort(), Object.keys(cases).sort())
  const counts = [0, 0, 0]
  let ties = 0
  for (const id of Object.keys(cases)) {
    const first = sample(id)
    assert.deepEqual(first, sample(id))
    assert.equal(first.issue, firstIssue[id])
    assert.equal(faultRoute('s' + id), '/practice/fault?case=s' + id)
    counts[first.issue]++
    const r = await loadRig(id)
    const longest = Math.max(...[0, 1, 2].map((i) => investigation(r, i).possible.length))
    const chosen = investigation(r, first.issue)
    assert.equal(chosen.possible.length, longest, id)
    if (longest > 1) ties++
  }
  assert.equal(ties, 9)
  assert.deepEqual(counts, [16, 16, 16])
  assert.equal(sample('01-01').issue, 0)
  assert.equal(sample('06-03').issue, 0)
})

test('Explicit weekly issues and archived A drafts survive a different manual default', () => {
  const book = evidenceFor([])
  const ids = Object.keys(cases)
  for (const id of ids) {
    book[id].independent = 0
    for (const issue of [0, 1, 2]) assert.equal(weekly(book, 3000 + issue)?.issue, issue, id)
    delete book[id].independent
  }
  const entries = ids.map((skill, i) => ({
    key: faultKey('s' + skill),
    at: 100 + i,
    rev: 'original',
    value: {
      version: 1,
      skill,
      issue: 0,
      selected: [0, 1],
      tried: [0, 2],
      recorded: true,
      rounds: 1,
      solution: false,
      diagnosed: false,
      test: '',
      inspected: '',
      final: -1,
      complete: false,
      run: '',
    },
  }))
  const archive = { app: 'mechanical-mastery', schema: 2, entries }
  const restored = parseArchive(JSON.stringify(archive))
  assert.equal(restored.length, 48)
  for (const entry of entries) assert.deepEqual(restored.find((e) => e.key === entry.key)?.value, entry.value)
})
