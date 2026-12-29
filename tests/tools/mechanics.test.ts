import test from 'node:test'
import assert from 'node:assert/strict'
import katex from 'katex'
import { mechanics } from '../../src/tools/mechanics'
import { evaluate, starting, readout } from '../../src/tools/engine'
import { validToolDraft } from '../../src/tools/schema'
import { convertQuantity, parseQuantity, unitChoices } from '../../src/bank/units'
import type { Case, Values } from '../../src/tools/types'

const cases = mechanics.flatMap((t) => t.cases)
const row = (id: string) => cases.find((c) => c.id === id)!
const initial = (c: Case) => Object.fromEntries(c.inputs.map((i) => [i.key, i.initial]))
const keyPattern = /^[a-z][a-z0-9-]{0,45}$/i

test('Four lesson links and eight stable case identifiers carry all 34 complete, distinct examples', () => {
  assert.deepEqual(
    mechanics.map((t) => [t.id, t.lesson, t.cases.map((c) => c.id)]),
    [
      ['beam', '06-03', ['simple-point', 'simple-uniform', 'fixed-point', 'fixed-uniform']],
      ['stress', '05-01', ['round-bar']],
      ['torsion', '05-04', ['power', 'torque']],
      ['projectile-calc', '01-04', ['flight']],
    ],
  )
  assert.equal(
    cases.reduce((n, c) => n + c.examples.length, 0),
    34,
  )
  for (const t of mechanics) {
    const units = new Map<string, string>()
    assert.ok(t.sources.length >= 2)
    for (const s of t.sources) {
      assert.equal(new URL(s.url).protocol, 'https:')
      assert.ok(s.label)
    }
    assert.ok(t.prompt.endsWith('?'))
    for (const c of t.cases) {
      assert.match(c.id, keyPattern)
      assert.ok(c.setup && c.reasoning.length >= 3 && c.limits)
      assert.match(
        katex.renderToString(c.equation, {
          displayMode: true,
          throwOnError: true,
          strict: 'error',
          trust: false,
        }),
        /<math/,
      )
      const fields = c.inputs.map((i) => i.key)
      assert.equal(fields.length, new Set(fields).size)
      assert.ok(c.examples.length >= 2)
      assert.equal(new Set(c.examples.map((e) => JSON.stringify(e.values))).size, c.examples.length)
      assert.equal(new Set(c.examples.map((e) => e.label)).size, c.examples.length)
      for (const e of c.examples) {
        assert.ok(e.question.endsWith('?'))
        assert.deepEqual(Object.keys(e.values).sort(), [...fields].sort())
        assert.ok(Object.values(e.values).every(Number.isFinite))
      }
      for (const x of [...c.inputs, ...c.solve(initial(c)).readings]) {
        assert.ok(x.label)
        assert.match(x.key, keyPattern)
        if (units.has(x.key)) assert.equal(units.get(x.key), x.unit)
        units.set(x.key, x.unit)
        assert.deepEqual(parseQuantity('1', x.unit), { value: 1 })
      }
    }
  }
})

test('Every example survives a saved draft, alternate unit menus and an untouched comparison', () => {
  for (const t of mechanics)
    for (const c of t.cases) {
      const base = Object.freeze(initial(c))
      const prior = c.solve(base)
      const ids = prior.readings.map((r) => r.key)
      assert.equal(new Set(ids).size, ids.length)
      for (const index of [null, ...c.examples.keys()]) {
        const d = starting(c, index)
        d.baseline = { ...base }
        const actual = Object.freeze(index === null ? base : { ...c.examples[index].values })
        const expected = c.solve(actual)
        assert.equal(expected.readings.filter((r) => r.value !== null).length > 0, true)
        assert.deepEqual(
          expected.readings.map((r) => r.key),
          ids,
        )
        assert.ok(expected.interpretation)
        assert.doesNotMatch(JSON.stringify(expected), /NaN|Infinity|undefined/)
        for (const f of c.inputs) {
          for (const unit of unitChoices(f.unit)) {
            d.display['i.' + f.key] = unit
            const snapshot = evaluate(c, d)
            assert.deepEqual(snapshot.values, actual)
            assert.deepEqual(snapshot.result, expected)
            assert.deepEqual(snapshot.prior, prior)
            assert.equal(snapshot.fields[f.key].unit, unit)
            assert.ok(Number.isFinite(Number(snapshot.fields[f.key].text.replace('−', '-'))))
          }
        }
        for (const r of expected.readings) {
          assert.ok(r.value === null ? !!r.note : Number.isFinite(r.value))
          for (const unit of unitChoices(r.unit)) {
            d.display['o.' + r.key] = unit
            const out = readout(r, d, prior)
            assert.equal(out.unit, unit)
            assert.ok(out.before)
            if (r.value === null) assert.equal(out.now, 'Unavailable')
            else {
              const displayed = Number(out.now.replace('−', '-'))
              const converted = convertQuantity(r.value, r.unit, unit)
              assert.ok(Math.abs(displayed - converted) <= Math.abs(converted) * 5.1e-8)
            }
          }
        }
        const restored = JSON.parse(JSON.stringify(d))
        assert.ok(validToolDraft('tool:' + t.id + ':' + c.id, restored))
        const result = evaluate(c, restored)
        assert.deepEqual(result.values, actual)
        assert.deepEqual(result.result, expected)
        assert.deepEqual(result.prior, prior)
      }
    }
})

test('Metric input suffixes override the selected unit and a mass alone cannot specify a force', () => {
  const c = row('simple-point')
  const d = starting(c)
  d.values.force = { text: '10000 N', unit: 'lbf' }
  d.values.modulus = { text: '200000 MPa', unit: 'GPa' }
  d.values.width = { text: '5 cm', unit: 'mm' }
  d.values.depth = { text: '0.15 m', unit: 'mm' }
  d.values.position = { text: '1500 mm', unit: 'm' }
  d.values.span = { text: '300 cm', unit: 'ft' }
  const a = evaluate(c, d)
  assert.deepEqual(a.values, initial(c))
  assert.deepEqual(a.result, c.solve(initial(c)))
  d.baseline = a.values
  d.values.force.text = '10000 kg'
  const b = evaluate(c, d)
  assert.equal(b.result, undefined)
  assert.equal(b.bad.length, 1)
  assert.match(b.fields.force.error!, /force/)
  assert.deepEqual(b.prior, a.result)
  d.values.force.text = '10 kN'
  d.values.position.text = '1500 m'
  const z = evaluate(c, d)
  assert.match(z.error!, /position/)
  assert.equal(z.result, undefined)
  assert.deepEqual(z.prior, a.result)
})

test('Each of the eight cases independently rejects every missing or nonfinite field', () => {
  for (const c of cases)
    for (const f of c.inputs) {
      const partial = initial(c)
      delete partial[f.key]
      assert.throws(() => c.solve(partial), RangeError)
      for (const number of [NaN, Infinity, -Infinity])
        assert.throws(() => c.solve({ ...initial(c), [f.key]: number }), RangeError, c.id + ' ' + f.key)
    }
})

test('Physical domain checks distinguish signed loads from nonphysical sections, positions and limits', () => {
  const signed = new Set(['force', 'intensity', 'torque', 'power', 'angle'])
  for (const c of cases)
    for (const f of c.inputs) {
      if (signed.has(f.key)) continue
      if (f.key === 'speed' && c.id !== 'flight') continue
      for (const bad of ['position', 'height', 'speed'].includes(f.key) ? [-1] : [-1, 0]) {
        assert.throws(() => c.solve({ ...initial(c), [f.key]: bad }), RangeError, c.id + ' ' + f.key)
      }
    }
  for (const id of ['simple-point', 'fixed-point']) {
    const c = row(id)
    assert.throws(() => c.solve({ ...initial(c), position: 3.0000000001 }), /position/)
  }
  assert.throws(
    () => row('round-bar').solve({ ...initial(row('round-bar')), target: 0.999999999 }),
    /at least 1/,
  )
  for (const angle of [-90.00000001, 90.00000001])
    assert.throws(() => row('flight').solve({ ...initial(row('flight')), angle }), /angle/)
})

test('Numerical underflow and overflow produce a range error instead of a fictitious zero or infinity', () => {
  const checks: [string, Values][] = [
    ['simple-point', { depth: 1e-180 }],
    ['simple-point', { position: 1e-180 }],
    ['simple-uniform', { intensity: 1e306 }],
    ['fixed-point', { modulus: 1e308 }],
    ['fixed-uniform', { span: 1e140 }],
    ['round-bar', { diameter: 1e180 }],
    ['round-bar', { length: Number.MIN_VALUE }],
    ['round-bar', { force: 1e306 }],
    ['power', { speed: 1e-302 }],
    ['power', { diameter: 1e-140 }],
    ['torque', { torque: 1e308, speed: 1e9 }],
    ['flight', { speed: 1e200 }],
    ['flight', { gravity: Number.MIN_VALUE }],
    ['flight', { speed: 1e-190, angle: 1e-160 }],
  ]
  for (const [id, edits] of checks) {
    const c = row(id)
    assert.throws(() => c.solve({ ...initial(c), ...edits }), RangeError, id + ' ' + JSON.stringify(edits))
  }
})
