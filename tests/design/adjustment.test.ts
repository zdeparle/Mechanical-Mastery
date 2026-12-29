import { strict as assert } from 'node:assert'
import test from 'node:test'
import { validPayload } from '../../src/core/payload'
import { loadRig, type Values } from '../../src/rigs'
import { allowed, marks, readMark, restorable, scan, startingPoint } from '../../src/design/adjustment/scan'
import { studies } from '../../src/design/adjustment/cases'
import { blank, draftKey } from '../../src/design/records'
import { validAdjustment } from '../../src/design/schema'
import { conditions } from '../../src/design/conditions'

const series = (first: number, step: number, n: number) =>
  Array.from({ length: n }, (_, i) => Number((first + i * step).toFixed(6)))

// Independent teaching keys. Order follows the printed selector, including
// a simultaneous onset on the stage and zero force at both ends of a pulse.
const keys: Record<string, [number[], number[]]> = {
  '01-04': [[1], series(2.7, 0.05, 8)],
  '02-04': [[0.7], []],
  '03-04': [[], [2]],
  '04-04': [[3], series(3.2, 0.05, 5)],
  '05-04': [series(23.5, 0.5, 4), [80]],
  '06-04': [series(17, 0.5, 15), [19.5, 20, 20.5]],
  '07-04': [series(4.92, 0.01, 10), []],
  '08-04': [[], [10]],
  '09-04': [[], [635]],
  '10-04': [[], [109]],
  '11-04': [[23.5, 24, 24.5], []],
  '12-04': [[39.88, 39.89, 39.9], []],
}

test('all 24 single-control checks start from failures and reproduce their exact marked sets', async (t) => {
  assert.deepEqual(Object.keys(studies), Object.keys(keys))
  const total = { none: 0, one: 0, many: 0 }
  const titles = new Set<string>()
  let checks = 0
  for (const [id, pair] of Object.entries(studies)) {
    const r = await loadRig(id)
    for (const [j, study] of pair.entries()) {
      const revised = j === 1
      const { values, field } = startingPoint(r, revised)
      assert.ok(!titles.has(study.title))
      titles.add(study.title)
      assert.equal(field, study.key)
      assert.deepEqual({ ...study.setup, ...conditions(r, revised) }, values)
      assert.ok(!r.challenge!.check(values, revised).pass)
      const data = scan(r, revised, values, field)
      const expected = keys[id][j]
      assert.deepEqual(data.passes, expected, study.title)
      assert.equal(data.count, expected.length)
      assert.equal(data.answer, !expected.length ? 'none' : expected.length === 1 ? 'one' : 'many')
      total[data.answer]++
      assert.ok(data.steps.includes(study.inspect))
      if (data.count) assert.ok(data.passes.includes(study.inspect))
      assert.equal(data.boundaries.length, new Set(data.boundaries).size)
      const original = structuredClone(values)
      for (const c of allowed(r, revised)) {
        const result = scan(r, revised, values, c.key)
        assert.deepEqual(result.steps, marks(c))
        assert.equal(result.steps[0], c.key === 'prediction' ? 1 : c.min)
        assert.equal(result.steps.at(-1), c.max)
        for (const n of result.steps) {
          checks++
          const v = { ...values, [c.key]: n }
          assert.deepEqual(r.normalize(v), v)
          assert.equal(readMark(c, String(n)), n)
          assert.equal(r.challenge!.check(v, revised).pass, result.passes.includes(n))
        }
        assert.deepEqual(values, original)
      }
      for (const k of Object.keys(conditions(r, revised))) assert.throws(() => scan(r, revised, values, k))
    }
  }
  assert.deepEqual(total, { none: 8, one: 8, many: 8 })
  t.diagnostic(checks + ' control settings, checked individually against both briefs')
})

test('camera timing, peak and stroke give different explanations for a missing solution', () => {
  const falling = Math.sqrt(4 / 9.81)
  const gates = series(0, 0.05, 81).filter((t) => Math.abs(3.5 - t - falling) <= 0.2)
  assert.deepEqual(gates, keys['01-04'][1])
  assert.ok(0.9 * (0.85 + 0.67 + 0.67) < 1.99)
  assert.ok((2 * 12 * 2) / 78 > 0.52)
  assert.ok(Math.abs(((Math.PI / 2) * 30) / 0.53 - 88.913) < 0.001)
  assert.equal(640 / 2, 800 * 0.4)
  assert.ok((400 + 600 * (4 - 3.4)) / 2.5 > 300)
  assert.ok((400 + 600 * (4 - 3.45)) / 2.5 < 300)
})

test('a closer look at the shaft and mast uses both area and the appropriate second moment', () => {
  const b = 0.8 * 32
  const J = (Math.PI * (32 ** 4 - b ** 4)) / 32
  const mass = ((Math.PI * (32 ** 2 - b ** 2)) / 4) * 1100 * 7.8e-6
  assert.ok(Math.abs(mass - 2.48416) < 1e-5)
  assert.ok(Math.abs((((140000 * 1100) / (80000 * J)) * 180) / Math.PI - 1.81471) < 1e-5)
  for (const j of [0, 1]) {
    const good = series(10, 0.5, 61).filter((h) => {
      const I = (400 * Math.min(h, 400 / h) ** 2) / 12
      return (Math.PI ** 2 * 200000 * I) / (j ? 4000 : 2000) ** 2 >= (j ? 1500 : 4500)
    })
    assert.deepEqual(good, keys['06-04'][j])
  }
})

test('the equal split misses, the weakest bolt can lose clamp, and the store cannot supply shaft work', () => {
  const z = 0.02,
    w = Math.sqrt(80000 / 0.25),
    delay = 0.00555
  const amplitude = Math.exp(-z * w * delay)
  const scale = Math.sqrt(1 - z ** 2)
  const bound = (200 / scale) * Math.sqrt(1 + amplitude ** 2 + 2 * amplitude * Math.cos(w * scale * delay))
  assert.ok(Math.abs(bound - 12.19) < 0.01)
  assert.ok(15.5 / 2.4 - 6 < 0.5)
  const U = (0.5 * 5000) / 58 / 100 + (16000 / 1.6 + 0.5 * 7000) / 58 / 800
  assert.ok(Math.abs(U - 0.722) < 0.0002)
  const nR = 0.05 * 8.31446261815324
  assert.ok(Math.abs(nR * 260 * Math.log(2) - 74.92) < 0.001)
  assert.ok(nR * 280 * Math.log(2.15) < 90)
  assert.ok(nR * 285 * Math.log(2.15) > 90)
  assert.ok((nR * 635) / 1.2 < 220 && (nR * 640) / 1.2 > 220)
})

test('the typed valve opening works between two rejected marks and never appears as a passing graduation', async () => {
  const r = await loadRig('10-04')
  const { values, field } = startingPoint(r, false)
  const valve = r.controls.find((c) => c.key === field)!
  const data = scan(r, false, values, field)
  assert.equal(data.steps.length, 21)
  for (const n of [20, 22, 25]) {
    const conduits = [1 / Math.sqrt(0.12), 1 / Math.sqrt(0.27), n / 100 / Math.sqrt(0.18)]
    const G = conduits.reduce((a, b) => a + b, 0)
    const pressure = (12 * 0.94 ** 2) / (1 + 0.05 * G ** 2)
    const [a, b, c] = conduits.map((k) => k * Math.sqrt(pressure))
    const flow = a + b + c
    const power = (9.81 * (pressure + 0.015 * flow ** 2) * flow) / (60 * 0.65)
    assert.equal(
      r.challenge!.check({ ...values, bypass: n }, false).pass,
      a >= 6 && b >= 4 && c >= 1 && power <= 20,
    )
    if (n === 20) assert.ok(c < 1 && a > 6 && b > 4)
    if (n === 22) assert.ok(a > 6 && b > 4 && c > 1 && power < 20)
    if (n === 25) assert.ok(a < 6 && b < 4 && c > 1)
  }
  assert.equal(readMark(valve, '22,05'), 22.05)
  assert.ok(!data.steps.includes(22) && !data.count)
  for (const s of ['', ' ', '2e', 'Infinity', '-2', '−2', '0x10', '2,2.2', '150', '5%'])
    assert.equal(readMark(valve, s), undefined)
})

test('the timed cooler and the tight carriage check distinct limits', () => {
  const deviation = series(0, 1, 61).map((t) => 60 * (Math.exp((-t * 23.5) / 1200) - Math.exp(-t / 50)))
  assert.ok(Math.abs(Math.sqrt(deviation.reduce((a, d) => a + d * d, 0) / 61) - 0.37646) < 1e-5)
  // Integrate elapsed time as a function of temperature, independently of
  // the forward solver. The 0.0001 K steps straddle the 180 s endpoint.
  let time = 0,
    temp = 35
  while (time < 180 && temp < 55) {
    const T = temp + 0.00005
    const loss = 0.84 * (T - 35) + 0.02 * 5.670374419e-8 * ((T + 273.15) ** 4 - 308.15 ** 4)
    time += 0.006 / (20 - loss)
    temp += 0.0001
  }
  assert.ok(Math.abs(temp - 54.25387) < 0.00011)
  const hot = 39.98 * (1 + 40 * 23e-6) - (39.9 * 0.995 + 0.08) * (1 + 40 * 85e-6)
  assert.ok(Math.abs(hot - 0.10103) < 0.00001)
  assert.ok(Math.abs((40 - 39.74) * 40 * 23e-6 + 0.091 - 0.09124) < 0.00001)
})

test('a prediction carries its own settings, typed value and the previous working setup in one draft', async () => {
  const r = await loadRig('10-04')
  const sample = { ...startingPoint(r, false), guess: 'none', count: 0, inspect: '22,' }
  const state = { version: 1, mode: 'example', example: sample, previous: { values: r.defaults, at: 0.4 } }
  const valid = (adjustment: unknown) => validPayload(draftKey(r.id, false), { ...blank(), adjustment })
  assert.ok(validAdjustment(state) && valid(state))
  for (const delta of [
    { version: 2 },
    { mode: 'other' },
    { previous: { values: {}, at: 0 } },
    { previous: { values: r.defaults, at: 2 } },
  ])
    assert.ok(!valid({ ...state, ...delta }))
  for (const delta of [
    { guess: 'bad' },
    { guess: '' },
    { count: -1 },
    { count: 2.2 },
    { field: '/' },
    { inspect: '2'.repeat(46) },
  ])
    assert.ok(!valid({ ...state, example: { ...sample, ...delta } }))
  const invalid: Values = { ...r.defaults, bypass: 1e8 }
  assert.ok(!restorable(r, invalid))
  assert.throws(() => scan(r, false, invalid, 'bypass'))
  assert.throws(() => scan(r, false, r.defaults, 'trace'))
})
