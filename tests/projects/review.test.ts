import test from 'node:test'
import assert from 'node:assert/strict'
import katex from 'katex'
import { parseArchive, validEntry } from '../../src/core/records'
import {
  cases,
  address,
  fresh,
  invalidReason,
  isProject,
  openSubmission,
  readDraft,
  revision,
  score,
  submit,
  type Draft,
} from '../../src/projects/review'
import type { Case, ProjectKey } from '../../src/projects/types'

const keys: ProjectKey[] = ['rover', 'ghost', 'cooling']
function candidate(c: Case) {
  const option = c.examples.find((e) => {
    const r = c.run(e.values)
    return r.limits.every((l) => l.pass) && (r.objective?.pass ?? true)
  })!
  const test = c.run(option.values).test
  return {
    values: { ...option.values },
    choice: test.answer,
    numeric: String(test.target) + ' ' + test.unit,
    defense: 'Compared a second setting and named a margin.',
    endorsed: true,
  }
}
test('Project data · all example combinations, accessible table widths, numeric fields and equation syntax', () => {
  for (const id of keys)
    for (const revision of [true, false]) {
      const c = cases[id](revision)
      for (const equation of c.formulas)
        assert.ok(
          katex
            .renderToString(equation, { displayMode: true, strict: 'error', throwOnError: true })
            .includes('katex'),
        )
      for (const control of c.controls) {
        for (const v of [control.min, control.max])
          assert.doesNotThrow(() => c.run({ ...c.start, [control.key]: v }))
        for (const v of [NaN, Infinity, control.max + 1, control.min - 1])
          assert.throws(() => c.run({ ...c.start, [control.key]: v }))
        if (control.options) assert.throws(() => c.run({ ...c.start, [control.key]: 0.5 }))
      }
      assert.ok(c.examples.length >= 2)
      for (const { values } of c.examples) {
        const r = c.run(values)
        assert.equal(r.test.options.length, 3)
        assert.ok(r.limits.length > 0)
        for (const table of r.tables) {
          assert.ok(table.headers.length && table.rows.length)
          for (const row of table.rows) {
            assert.equal(row.length, table.headers.length)
            for (const cell of row)
              assert.ok(
                typeof cell === 'string' ? !/undefined|Infinity|NaN/.test(cell) : Number.isFinite(cell),
              )
          }
        }
        for (let i = 0; i <= 24; i++) {
          for (const metric of [...r.live(i / 24), ...r.result]) assert.ok(Number.isFinite(metric.value))
          assert.ok(r.caption(i / 24).length > 10)
        }
      }
    }
})
test('Project scores · separate calculation, physical model, constraints and explicit self-assessment', () => {
  for (const id of keys) {
    const c = cases[id](),
      answer = { ...fresh(c), ...candidate(c) }
    const result = c.run(answer.values)
    assert.equal(score(result, answer).points, 4)
    assert.equal(score(result, { ...answer, choice: (answer.choice + 1) % 3 }).points, 3)
    assert.equal(score(result, { ...answer, numeric: '0' }).points, 3)
    assert.equal(score(result, { ...answer, defense: ' ' }).points, 3)
    assert.equal(score(result, { ...answer, endorsed: false }).points, 3)
    assert.ok(invalidReason(result, { ...answer, numeric: '0 kg' }))
    assert.ok(invalidReason(result, { ...answer, choice: -1 }))
    assert.throws(() => submit(id, { ...answer, numeric: '0 kg' }, 'x', 1, false))
    assert.equal(score(c.run(c.start), answer).design, 0)
    if (id !== 'ghost') {
      const half = c.examples
        .map((e) => score(c.run(e.values), answer))
        .find((s) => s.feasible && !s.optimized)
      assert.equal(half?.design, 0.5)
    }
    const spellings = {
      rover: ['2250 W', '2.25 kN·m/s', '2.25 kN m s^-1', '2250 kN·mm/s', '2250000 N·mm·s⁻¹', '2250 kg·m²/s³'],
      ghost: ['16000 N', '16 kN', '16000 kg m s^-2'],
      cooling: ['700 K/kW', '700 K·kW⁻¹', '0.7 Δ°C/W', '0.70 ΔK/W', '700 Δ°C kW^-1', '1.26 °F/W', '1260 Δ°F/kW', '0.7 degC/W'],
    }[id]
    for (const numeric of spellings) {
      const copy = { ...answer, numeric }
      assert.ok(!invalidReason(result, copy), numeric)
      assert.equal(score(result, copy).numerical, true, numeric)
    }
    const other = { rover: '2.25 kN·m·s', ghost: '16 kN·s', cooling: '0.7 W/K' }[id]
    assert.ok(invalidReason(result, { ...answer, numeric: other }), other)
  }
})
test('Project portfolio · immutable decision, revised credit, archival validation and round trip', () => {
  for (const id of keys) {
    const c = cases[id](),
      altered = cases[id](true)
    const answer: Draft = { ...fresh(c), ...candidate(c) }
    const first = submit(id, answer, 'key-1', 1, false)
    answer.values = structuredClone(c.start)
    assert.equal(first.route, address(id, 'key-1'))
    assert.equal(first.total, 4)
    assert.equal(first.pass, true)
    const next = revision(first)
    assert.deepEqual(next.values, first.draft.values)
    assert.deepEqual(next.baseline, { values: first.draft.values, revised: false, sourceId: first.id })
    assert.equal(next.origin?.assisted, false)
    assert.equal(next.choice, -1)
    assert.equal(next.numeric, '')
    assert.equal(next.endorsed, false)
    const second = submit(id, { ...next, ...candidate(altered) }, 'key-2', 1, true)
    assert.equal(second.adapt, 1)
    assert.equal(second.total, 5)
    assert.equal(second.assisted, true)
    const weaker = submit(
      id,
      { ...next, ...candidate(altered), numeric: '0', endorsed: false },
      'key-3',
      2,
      true,
    )
    assert.equal(weaker.total, 4.5)
    assert.throws(() => revision(second))
    const entries = [first, second].map((v) => ({
      key: 'portfolio:' + v.id,
      at: 1234,
      rev: 'revision-01',
      value: v,
    }))
    assert.ok(entries.every(validEntry))
    const imported = parseArchive(JSON.stringify({ schema: 2, app: 'mechanical-mastery', entries }))
    assert.deepEqual(openSubmission(id, imported[1].value), second)
    assert.deepEqual(
      openSubmission(id, { ...second, total: -2, summary: 'modified', route: '//evil' }),
      second,
    )
    assert.equal(openSubmission(id, { ...second, id: 'not/a/key' }), null)
    assert.equal(openSubmission(id, { ...second, edition: 'wrong' }), null)
    assert.equal(openSubmission(id, { ...second, draft: { ...next, origin: null } }), null)
  }
})
test('Project import · reject unknown models and malformed local states', () => {
  for (const s of ['toString', 'constructor', '__proto__', 'bad-id', '', 'Rover'])
    assert.equal(isProject(s), false)
  for (const id of keys) {
    const c = cases[id](),
      d = fresh(c)
    for (const bad of [
      null,
      0,
      { ...d, t: NaN },
      { ...d, t: -1 },
      { ...d, t: 1.1 },
      { ...d, values: {} },
      { ...d, values: null },
      { ...d, baseline: {} },
      { ...d, choice: 1.3 },
      { ...d, choice: 10 },
      { ...d, numeric: 100 },
      { ...d, revised: true },
      { ...d, edition: 'legacy' },
    ])
      assert.equal(readDraft(id, bad), null)
    assert.deepEqual(readDraft(id, { ...d, values: { ...d.values, unexpected: 1 } }), d)
  }
})
