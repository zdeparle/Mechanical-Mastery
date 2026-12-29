import test from 'node:test'
import assert from 'node:assert/strict'
import { mechanics } from '../../src/tools/mechanics'
import type { Values } from '../../src/tools/types'
import { beam } from '../../src/rail/model'
import { evaluate, starting } from '../../src/tools/engine'

const beamCases = mechanics.find((t) => t.id === 'beam')!.cases
function calculate(id: string, edits: Values = {}) {
  const c = beamCases.find((c) => c.id === id)!
  const v = { ...Object.fromEntries(c.inputs.map((i) => [i.key, i.initial])), ...edits }
  const result = c.solve(v)
  function read(key: string) {
    const r = result.readings.find((r) => r.key === key)
    assert.ok(r, id + ' is missing ' + key)
    return r
  }
  function n(key: string) {
    const value = read(key).value
    assert.notEqual(value, null)
    return value!
  }
  return { v, ...result, read, n }
}

function close(value: number, expected: number, tolerance = 2e-12) {
  assert.ok(Number.isFinite(value))
  if (expected === 0) assert.equal(value, 0)
  else
    assert.ok(
      Math.abs(value - expected) <= Math.abs(expected) * tolerance,
      `${value} differs from ${expected}`,
    )
}

test('A midspan load and a distributed load have different elastic curves at the same support spacing', () => {
  const cases: Record<string, Values> = {
    'simple-point': {
      movement: 2,
      'movement-position': 1.5,
      'under-load': 2,
      moment: 7.5,
      'moment-position': 1.5,
      stress: 40,
      inertia: 14062500,
      left: 5,
      right: 5,
      ratio: 1500,
    },
    'simple-uniform': {
      movement: 1.875,
      'movement-position': 1.5,
      moment: 5.625,
      'moment-position': 1.5,
      stress: 30,
      left: 7.5,
      right: 7.5,
      ratio: 1600,
    },
    'fixed-point': {
      movement: 10,
      'movement-position': 3,
      'under-load': 4,
      moment: 15,
      'moment-position': 0,
      stress: 80,
      vertical: 10,
      couple: 15,
      ratio: 300,
    },
    'fixed-uniform': {
      movement: 18,
      'movement-position': 3,
      moment: 22.5,
      'moment-position': 0,
      stress: 120,
      vertical: 15,
      couple: 22.5,
      ratio: 500 / 3,
    },
  }
  for (const [id, values] of Object.entries(cases)) {
    const { n } = calculate(id)
    for (const [key, expected] of Object.entries(values)) close(n(key), expected)
    close(n('allowed'), 25 / 3)
  }
})

/** Independent unit-load verification. Integrating M(s) m(s,x) / EI gives
 * downward displacement at x, where m is the moment from a unit force at x.
 * Each integrand is at most cubic between cuts. A two-point Gauss rule
 * integrates those pieces exactly in exact arithmetic. Differentiate only
 * the virtual moment to locate an extremum without using the closed form. */
function virtualWork(id: string, v: Values) {
  const simple = id.startsWith('simple')
  const point = id.endsWith('point')
  const L = v.span,
    a = point ? v.position : L / 2
  const EI = (v.modulus * 1e9 * v.width * v.depth ** 3) / (12 * 1e12)
  const load = point ? v.force : v.intensity
  const moment = (s: number, x: number) =>
    simple ? (s < x ? (s * (L - x)) / L : (x * (L - s)) / L) : -Math.max(0, x - s)
  const derivative = (s: number, x: number) => (simple ? (s < x ? -s / L : (L - s) / L) : s < x ? -1 : 0)
  const actual = (s: number) =>
    load * 1000 * (point ? moment(s, a) : simple ? (s * (L - s)) / 2 : -((L - s) ** 2) / 2)
  function integrate(x: number, slope = false) {
    const sections = [...new Set([0, L, a, x])].sort((p, q) => p - q)
    const m = slope ? derivative : moment
    let answer = 0
    for (let p = 1; p < sections.length; p++) {
      const mid = (sections[p - 1] + sections[p]) / 2,
        step = (sections[p] - sections[p - 1]) / 2
      for (const direction of [-1, 1]) {
        const s = mid + (direction * step) / Math.sqrt(3)
        answer += step * actual(s) * m(s, x)
      }
    }
    return answer / EI
  }
  let x = L
  if (simple) {
    let lower = 0,
      upper = L
    for (let j = 0; j < 60; j++) {
      const mid = (lower + upper) / 2
      if (integrate(mid, true) * Math.sign(load) > 0) lower = mid
      else upper = mid
    }
    x = (lower + upper) / 2
  }
  return {
    position: x,
    peak: Math.abs(integrate(x)) * 1000,
    atForce: Math.abs(integrate(a)) * 1000,
    stress: (Math.abs(actual(simple ? a : 0)) * 6000) / (v.width * v.depth ** 2),
    moment: Math.abs(actual(simple ? a : 0)) / 1000,
  }
}

for (const { id } of beamCases)
  test(id + ' matches virtual work and equilibrium across 96 signed, non-grid setups', () => {
    let seed = 41730
    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      return seed / 2 ** 32
    }
    for (let k = 0; k < 96; k++) {
      const span = 0.25 + 6 * random()
      const magnitude = (k % 2 ? 1 : -1) * (0.05 + 18 * random())
      const point = id.endsWith('point')
      const answer = calculate(id, {
        span,
        depth: 10 + 160 * random(),
        width: 12 + 85 * random(),
        modulus: 2 + 218 * random(),
        ...(point
          ? { force: magnitude, position: span * (0.005 + 0.99 * random()) }
          : { intensity: magnitude }),
      })
      const { v, n } = answer
      const oracle = virtualWork(id, v)
      close(n('movement-position'), oracle.position, 2e-11)
      close(n('movement'), oracle.peak, 2e-11)
      close(n('moment'), oracle.moment)
      close(n('stress'), oracle.stress)
      if (point) {
        close(n('under-load'), oracle.atForce, 2e-11)
        assert.ok(n('movement') >= n('under-load'))
      }
      const P = point ? v.force : v.intensity * span
      const a = point ? v.position : span / 2
      if (id.startsWith('simple')) {
        close(n('left') + n('right'), P)
        close(n('right') * span, P * a)
        close(n('moment-position'), a)
      } else {
        close(n('vertical'), P)
        close(n('couple'), P * a)
        close(n('moment-position'), 0)
      }
      assert.match(answer.read('movement').note!, P > 0 ? /Downward/ : /Upward/)
      const topInCompression = id.startsWith('simple') === P > 0
      assert.match(answer.read('moment').note!, topInCompression ? /compression/ : /tension/)
    }
  })

test('A quarter-span load peaks away from the wheel, and mirroring it swaps reactions and coordinates', () => {
  const l = calculate('simple-point', { position: 0.75 })
  const r = calculate('simple-point', { position: 2.25 })
  close(l.n('movement-position'), 1.3229490168751576)
  close(l.n('moment-position'), 0.75)
  close(l.n('movement-position') + r.n('movement-position'), 3)
  close(l.n('left'), r.n('right'))
  close(l.n('right'), r.n('left'))
  close(l.n('movement'), r.n('movement'))
  close(l.n('under-load'), 1.125)
  assert.ok(l.n('movement') > l.n('under-load'))
  close(l.n('moment'), 5.625)
})

test('The rail lesson and the general tool agree at the wheel in both orientations and off center', () => {
  for (const position of [0.02, 0.21, 0.5, 0.79, 0.98]) {
    for (const [width, depth] of [
      [40, 10],
      [10, 40],
    ]) {
      const { n } = calculate('simple-point', { span: 1, width, depth, force: 0.1, position })
      const ref = beam(width, depth, position)
      close(n('under-load'), ref.sag)
      close(n('movement'), ref.deflection(n('movement-position')))
      close(n('stress'), ref.stress)
      close(n('inertia'), ref.I)
      close(n('moment') * 1000, ref.M)
    }
  }
})

test('A point just inside a support retains its small positive response and a well-defined peak', () => {
  for (const position of [1e-13, 1 - 1e-13]) {
    const { n } = calculate('simple-point', { span: 1, position })
    const q = Math.min(position, 1 - position)
    const E = 200e9,
      I = (0.05 * 0.15 ** 3) / 12
    close(n('under-load'), (1000 * 10000 * q ** 2 * (1 - q) ** 2) / (3 * E * I))
    close(n('movement'), (1000 * 10000 * q * (1 - q ** 2) ** 1.5) / (9 * Math.sqrt(3) * E * I))
    assert.ok(n('moment') > 0)
  }
})

test('A zero load or a load applied directly to a support has no unique peak station or finite span ratio', () => {
  const cases = [
    ...beamCases.map((c) => calculate(c.id, c.id.endsWith('point') ? { force: 0 } : { intensity: 0 })),
    calculate('simple-point', { position: 0 }),
    calculate('simple-point', { position: 3 }),
    calculate('fixed-point', { position: 0 }),
  ]
  for (const q of cases) {
    for (const key of ['stress', 'movement', 'moment']) assert.equal(q.n(key), 0)
    for (const key of ['ratio', 'moment-position', 'movement-position']) {
      assert.equal(q.read(key).value, null)
      assert.ok(q.read(key).note)
    }
  }
  close(cases[4].n('left'), 10)
  close(cases[5].n('right'), 10)
  close(cases[6].n('vertical'), 10)
  assert.match(cases[6].caution!, /local contact/)
})

test('The straight tail beyond a cantilever load changes end motion without changing moment or stress', () => {
  const full = calculate('fixed-point')
  const shortened = calculate('fixed-point', { span: 1.5 })
  close(full.n('moment'), shortened.n('moment'))
  close(full.n('stress'), shortened.n('stress'))
  close(full.n('under-load'), shortened.n('movement'))
  close(full.n('movement') / shortened.n('movement'), 2.5)
  const equalForce = calculate('fixed-point', { force: 15 })
  const spread = calculate('fixed-uniform')
  close(equalForce.n('couple'), spread.n('couple'))
  close(equalForce.n('movement') / spread.n('movement'), 5 / 6)
})

test('An exact movement and stress limit passes, and either requirement can fail below display precision', () => {
  const edge = { 'stress-limit': 40, 'ratio-limit': 1500 }
  const calc = (changes: Values) => calculate('simple-point', { ...edge, ...changes })
  assert.match(calc({}).interpretation, /meets both/)
  assert.match(calc({ 'ratio-limit': 1500.0000001 }).interpretation, /Movement exceeds/)
  assert.match(calc({ 'stress-limit': 39.999999999 }).interpretation, /stress exceeds/)
  assert.match(calc({ force: 10.00000001 }).interpretation, /Both entered limits are exceeded/)
  assert.match(calc({ force: -10 }).caution!, /hold-down/)
  assert.match(calc({ span: 1.5, position: 0.75 }).caution!, /Shear deformation/)
  assert.match(calc({ depth: 10 }).caution!, /small-rotation/)
})

test('Center and support limits distinguish unique and nonunique stations on non-grid sections', () => {
  for (const span of [0.145, 1.6, 2.814, 5.773]) {
    const q = calculate('simple-point', {
      span,
      position: span / 2,
      width: 55.761,
      depth: 31.44,
      force: -0.517,
    })
    assert.equal(q.n('under-load'), q.n('movement'))
    assert.equal(q.n('movement-position'), span / 2)
  }
  assert.match(calculate('fixed-point').interpretation, /40%/)
  assert.match(calculate('simple-point', { position: 0.75 }).interpretation, /right, toward midspan/)
  assert.match(calculate('simple-point', { position: 2.25 }).interpretation, /left, toward midspan/)
})

test('Near midspan, opposite rounding of the two cubic candidates cannot make the reported maximum smaller than the local reading', () => {
  const source = {
    span: 0.9879808090627193,
    position: 0.49399040457944354,
    width: 121.07509604422376,
    depth: 119.99872399726883,
    modulus: 188.45027014613152,
  }
  for (const force of [10, -10]) {
    for (const direction of [-1, 1]) {
      const { n, v } = calculate('simple-point', {
        ...source,
        force,
        position: direction > 0 ? source.position : source.span - source.position,
      })
      assert.ok(n('movement') >= n('under-load'))
      close(n('movement'), virtualWork('simple-point', v).peak)
      close(n('under-load'), virtualWork('simple-point', v).atForce)
    }
  }
})

test('Equivalent decimal lengths in mixed units put a point exactly at the end, preserving the entered quantities', () => {
  for (const [span, position] of [
    ['1 ft', '12 in'],
    ['12 in', '1 ft'],
    ['3 ft', '1 yd'],
    ['1 yd', '3 ft'],
    ['304.8 mm', '1 ft'],
    ['1.0000000001 ft', '12.0000000012 in'],
    ['12.0000000012 in', '1.0000000001 ft'],
  ]) {
    for (const id of ['simple-point', 'fixed-point']) {
      const c = beamCases.find((c) => c.id === id)!
      const d = starting(c)
      d.values.span.text = span
      d.values.position.text = position
      const { result, values, error } = evaluate(c, d)
      assert.ok(result, error)
      const n = (key: string) => result.readings.find((r) => r.key === key)!.value
      if (id === 'simple-point') {
        assert.equal(n('movement'), 0)
        assert.equal(n('moment'), 0)
        assert.equal(n('movement-position'), null)
        close(n('right')!, 10)
      } else {
        assert.equal(n('movement'), n('under-load'))
        close(n('couple')!, 10 * values.span)
      }
      if (values.span !== values.position)
        assert.match(result.interpretation, /numerical roundoff.*right end/)
      assert.deepEqual([d.values.span.text, d.values.position.text], [span, position])
      assert.deepEqual(evaluate(c, { ...d, baseline: values }).prior, result)
    }
  }
})

test('Station alignment works from either side at roundoff, rejects visible overshoot and keeps neighboring loads distinct', () => {
  for (const span of [0.00003, 0.3048, 1, 750.125]) {
    for (const delta of [-1, 1]) {
      const near = span * (1 + delta * Number.EPSILON)
      const end = calculate('simple-point', { span, position: near })
      assert.equal(end.n('movement'), 0)
      assert.match(end.interpretation, /numerical roundoff.*right end/)
      const tip = calculate('fixed-point', { span, position: near })
      assert.equal(tip.n('movement'), tip.n('under-load'))
      assert.match(tip.interpretation, /numerical roundoff.*right end/)
      const mid = calculate('simple-point', { span, position: near / 2 })
      assert.equal(mid.n('moment-position'), span / 2)
      assert.equal(mid.n('movement-position'), span / 2)
      assert.equal(mid.n('movement'), mid.n('under-load'))
      assert.match(mid.interpretation, /numerical roundoff.*midspan/)
      const offset = (span * (1 + delta * 64 * Number.EPSILON)) / 2
      assert.equal(calculate('simple-point', { span, position: offset }).n('moment-position'), offset)
    }
    for (const id of ['simple-point', 'fixed-point']) {
      assert.throws(() => calculate(id, { span, position: span + 0.001 }), /position/)
      assert.throws(() => calculate(id, { span, position: span * (1 + 64 * Number.EPSILON) }), /position/)
      assert.throws(() => calculate(id, { span, position: -span * Number.EPSILON }), /negative/)
    }
    for (const position of [span * (1 - 64 * Number.EPSILON), span * Number.EPSILON]) {
      const q = calculate('simple-point', { span, position })
      assert.equal(q.n('moment-position'), position)
      assert.ok(q.n('movement') > 0)
      assert.doesNotMatch(q.interpretation, /roundoff/)
    }
  }
})
