import assert from 'node:assert/strict'
import test from 'node:test'
import { originalResponses } from '../../src/projects/feedback'
import { portfolio, workspace } from '../../src/projects/portfolio'
import { cases, fresh, revision, submit } from '../../src/projects/review'
import { draftKey } from '../../src/projects/schema'
import type { Entry } from '../../src/core/records'

for (const project of ['rover', 'ghost', 'cooling'] as const) {
  test(
    project + ' · the changed brief keeps the original rubric responses without its separate record',
    () => {
      const c = cases[project]()
      const original = fresh(c)
      // Include a wrong model, both implicit and explicit units, and prose
      // with and without an endorsement. Never substitute the answer key.
      original.choice = 0
      original.numeric = { rover: '2250 W', ghost: '16', cooling: '0.20 K/W' }[project]
      original.defense = 'Keep the original trial.\nCheck the margin again.'
      original.endorsed = project !== 'ghost'
      const first = submit(project, original, 'initial', 1, true)
      const d = revision(first)
      d.baseline = null
      d.values = { ...cases[project](true).examples.at(-1)!.values }
      d.choice = 2
      d.numeric = '1'
      d.defense = 'The revised design uses a different load.'
      d.endorsed = true
      const second = submit(project, d, 'adapted', 1, false)
      const row = (key: string, value: unknown): Entry => ({
        key,
        at: 1,
        rev: 'r',
        value: JSON.parse(JSON.stringify(value)),
      })
      const updated = portfolio([row('portfolio:adapted', second)])
      const saved = workspace(
        project,
        (key) => (key === draftKey(project) ? row(key, d) : undefined),
        updated,
      )
      assert.equal(updated.byId.has(first.id), false)
      assert.equal(updated.rows.length, 1)
      for (const item of [updated.byId.get(second.id)!.draft, saved.draft!]) {
        const snapshot = JSON.stringify(item)
        const evidence = originalResponses(project, item.origin!)
        const r = c.run(original.values)
        assert.equal(evidence[0][2], r.test.question)
        assert.equal(evidence[0][3], r.test.options[0])
        assert.equal(evidence[1][2], r.test.numerical)
        assert.equal(evidence[1][3], project === 'ghost' ? '16 kN' : original.numeric)
        assert.equal(evidence[2][3], r.summary)
        assert.equal(evidence[3][3], original.defense)
        assert.deepEqual(
          evidence.map((e) => e[1]),
          [0, +(project !== 'cooling'), first.score.design, +original.endorsed],
        )
        assert.equal(
          evidence.reduce((total, e) => total + e[1], 0),
          first.total,
        )
        assert.equal(JSON.stringify(item), snapshot)
      }
    },
  )
}
