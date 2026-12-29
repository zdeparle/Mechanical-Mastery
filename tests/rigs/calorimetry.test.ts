import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { HeaterTest } from '../../src/rigs/calorimetry'
import { inferPair, temperatureStep } from '../../src/rigs/calorimetry/inverse'
import {
  bandsSeparate,
  evaluate,
  heaterSettings,
  heaterTest,
  heavy,
  spacings,
  standard,
} from '../../src/rigs/calorimetry/model'
import { coolingRig } from '../../src/rigs/heat'

function near(actual: number, expected: number, tolerance = 1e-10) {
  assert.ok(Math.abs(actual - expected) <= tolerance, 'Expected ' + expected + ', received ' + actual)
}
function inside(value: number, low: number, high: number) {
  assert.ok(value >= low - 1e-9 && value <= high + 1e-9, value + ' outside [' + low + ', ' + high + ']')
}
const cards = spacings.flatMap((t) => heaterSettings.map((w) => heaterTest(w, t)))

test('11-04 · an identical powered cooldown does not identify an enclosure', () => {
  // Both 6 W trim heaters start at 76 °C in 21 °C air. Different electronics
  // loads and heat paths produce the same transient and asymptote.
  for (const { c, g, idle } of [
    { c: 60, g: 0.8, idle: 2 },
    { c: 90, g: 1.2, idle: 6 },
  ]) {
    const limit = 21 + (idle + 6) / g
    near(limit, 31)
    near((idle + 6 - g * (76 - 21)) / c, -0.6)
    for (let t = 0; t <= 300; t++) near(limit + (76 - limit) * Math.exp((-t * g) / c), 31 + 45 * Math.exp(-t / 75))
  }
  const model = coolingRig.solve({ h: 20, fins: 250, ambient: 21, start: 76, power: 8, duration: 150 })
  near(model.metrics.find((m) => m.key === 'T')!.value, 31 + 45 * Math.exp(-2))
})

test('11-04 · all simulated readings respect the probe offset and separate error limits', () => {
  assert.equal(cards.length, 40)
  const at = new Map<string, number>()
  for (const q of cards) {
    for (const x of [q.first, q.second]) {
      const r = Math.exp(-x.seconds / 75)
      const expected = (heater: number) => 1.7 + 76 * r + (1 - r) * (21 + (6 + heater) / 1.2)
      inside(x.before - expected(6), -0.1, 0.1)
      inside(x.repeat - expected(q.heater), -0.1, 0.1)
      near(x.difference, x.repeat - x.before)
      // The same sample time survives a change in sample spacing.
      for (const [key, reading] of [
        ['first', x.before],
        [q.heater, x.repeat],
      ] as const) {
        const id = key + '-' + x.seconds
        if (at.has(id)) assert.equal(at.get(id), reading)
        at.set(id, reading)
      }
    }
    assert.ok(q.b.possible)
    assert.equal(q.verdict, q.a.possible ? 'unknown' : 'heavy')
    const gap = Math.abs(q.heater - 6) * (1 / 0.8 - 1 / 1.2) * (1 - Math.exp((-2 * q.first.seconds) / 75))
    near(q.gap, gap)
    assert.equal(q.separate, gap > 0.4)
    assert.equal(q.goal, gap > 0.4 && q.heater < 6)
  }
  assert.equal(cards.filter((q) => q.verdict === 'unknown').length, 10)
  assert.equal(cards.filter((q) => q.separate).length, 21)
  assert.equal(cards.filter((q) => q.goal).length, 8)
  assert.equal(heaterTest(7, 5).verdict, 'unknown')
  assert.equal(heaterTest(0, 60).goal, true)
  assert.equal(heaterTest(18, 5).goal, false)
  assert.equal(heaterTest(5, 120).verdict, 'heavy')
  assert.equal(heaterTest(5, 120).separate, false)
  near(heaterTest(5, 120).gap, 0.399682415009014)
  assert.equal(heaterTest(3, 15).separate, true)
  near(heaterTest(3, 15).gap, 0.412099942455451)
})

test('11-04 · every retained candidate admits physical initial conditions and all four absolute readings', () => {
  // Reconstruct one witness for each fit. Split each observed residual
  // equally between the two probes, with opposite signs. Fit the initial
  // temperature and standby load from the corrected baseline pair.
  let witnesses = 0
  for (const q of cards)
    for (const g of [0.8, 1.2]) {
      const c = 75 * g,
        r = Math.exp(-q.first.seconds / 75)
      const mismatch = (d: number, fraction: number) => d - ((q.heater - 6) * (1 - fraction)) / g
      const e1 = mismatch(q.first.difference, r),
        e2 = mismatch(q.second.difference, r * r)
      const possible = Math.max(Math.abs(e1), Math.abs(e2)) <= 0.2
      assert.equal(g === 0.8 ? q.a.possible : q.b.possible, possible)
      if (!possible) continue
      const first = q.first.before + e1 / 2 - 1.7,
        second = q.second.before + e2 / 2 - 1.7
      const limit = (second - r * first) / (1 - r)
      const start = limit + (first - limit) / r,
        standby = g * (limit - 21) - 6
      inside(start, 10, 120)
      inside(standby, 0, 12)
      for (const x of [q.first, q.second]) {
        for (const [power, shown] of [
          [6, x.before],
          [q.heater, x.repeat],
        ]) {
          const eq = 21 + (standby + power) / g
          const actual = eq + (start - eq) * Math.exp((-x.seconds * g) / c)
          inside(shown - actual - 1.7, -0.1, 0.1)
        }
      }
      witnesses++
    }
  assert.equal(witnesses, 50)
})

test('11-04 · touching error bands overlap and exact endpoint readings are admissible', () => {
  for (const diff of [-1e-10, 0, 1e-10]) {
    assert.equal(bandsSeparate(0.4 + diff), diff > 0)
    for (const spec of [standard, heavy])
      for (const sign of [-1, 1]) {
        const t = 60,
          power = sign * 12
        const a = power / spec.conductance
        const d1 = a * (1 - Math.exp(-0.8)),
          d2 = a * (1 - Math.exp(-1.6))
        assert.equal(evaluate(spec, power, t, d1 - sign * (0.2 + diff), d2).possible, diff <= 0)
        assert.equal(evaluate(spec, power, t, d1, d2 + sign * (0.2 + diff)).possible, diff <= 0)
      }
  }
})

test('11-04 · cancel a common bias and steady power without needing their values', () => {
  let seed = 1104
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32
  for (let i = 0; i < 1200; i++) {
    const c = 20 + rand() * 160,
      g = 0.25 + rand() * 3,
      s = ((0.04 + rand() * 2) * c) / g
    const step = (i % 2 ? -1 : 1) * (0.5 + rand() * 9.5)
    const room = -10 + rand() * 55,
      offset = rand() * 20 - 10,
      start = 10 + rand() * 110,
      idle = 10 + rand() * 10
    const read = (t: number, p: number) => {
      const final = room + p / g
      return final + offset + (start - final) * Math.exp((-g * t) / c)
    }
    const a = read(s, idle + step) - read(s, idle)
    const b = read(2 * s, idle + step) - read(2 * s, idle)
    near(temperatureStep(step, s, c, g), a)
    near(temperatureStep(step, 2 * s, c, g), b)
    const q = inferPair(step, s, a, b, 0)
    assert.equal(q.kind, 'bounded')
    near(q.center.capacity, c, 1e-7)
    near(q.center.conductance, g, 1e-8)
    near(q.center.tau, c / g, 1e-6)
  }
})

test('11-04 · the same d₁ sets both the rate ratio and gain at each uncertainty corner', () => {
  let pairs = 0,
    boxes = 0
  for (const q of cards) {
    const fit = q.inverse
    const firstTick = Math.round(10 * q.first.difference * Math.sign(q.change))
    const secondTick = Math.round(10 * q.second.difference * Math.sign(q.change))
    const allPhysical = firstTick > 2 && firstTick + 2 < secondTick - 2 && secondTick + 2 < 2 * (firstTick - 2)
    assert.equal(fit.kind === 'bounded', allPhysical)
    if (fit.kind !== 'bounded') continue
    boxes++
    inside(90, fit.highG.capacity, fit.lowG.capacity)
    inside(1.2, fit.lowG.conductance, fit.highG.conductance)
    const cValues: number[] = [],
      gValues: number[] = []
    for (let i = -20; i <= 20; i++)
      for (let j = -20; j <= 20; j++) {
        const x = Math.abs(q.first.difference) + i / 100,
          y = Math.abs(q.second.difference) + j / 100
        const tau = q.first.seconds / (Math.log(x) - Math.log(y - x))
        const g = (Math.abs(q.change) * (2 * x - y)) / (x * x)
        inside(g, fit.lowG.conductance, fit.highG.conductance)
        inside(g * tau, fit.highG.capacity, fit.lowG.capacity)
        cValues.push(g * tau)
        gValues.push(g)
        pairs++
      }
    near(Math.min(...cValues), fit.highG.capacity)
    near(Math.max(...cValues), fit.lowG.capacity)
    near(Math.min(...gValues), fit.lowG.conductance)
    near(Math.max(...gValues), fit.highG.conductance)
  }
  assert.equal(boxes, 9)
  assert.equal(pairs, 15129)
  const example = heaterTest(0, 60).inverse
  assert.equal(example.kind, 'bounded')
  near(example.center.capacity, 94.5915775835, 1e-9)
  near(example.highG.capacity, 73.16850665014, 1e-9)
  near(example.lowG.capacity, 119.48271427125, 1e-9)
})

test('11-04 · no step, reversed signs, unresolved curvature and incompatible measurements stay distinct', () => {
  assert.equal(inferPair(0, 60, 0.2, -0.2, 0.2).kind, 'no-step')
  assert.equal(inferPair(0, 60, 0.201, 0, 0.2).kind, 'inconsistent')
  for (const sign of [-1, 1]) {
    const infer = (x: number, y: number, error = 0) => inferPair(sign * 6, 60, sign * x, sign * y, error)
    for (const [x, y] of [
      [0, 0],
      [-3, -5],
      [2, 0],
      [2, 2],
      [2, 4],
      [2, 5],
    ])
      assert.equal(infer(x, y).kind, 'inconsistent')
    assert.equal(infer(0.11, 0.18, 0.2).kind, 'small')
    assert.equal(infer(0.4, 0.6, 0.2).kind, 'unresolved')
    assert.equal(infer(2, 2.4, 0.2).kind, 'plateau')
    assert.equal(infer(2, 3.4, 0.2).kind, 'early')
    assert.equal(infer(2, 3.4 - 1e-9, 0.2).kind, 'bounded')
    assert.equal(infer(2, 2.4 + 1e-9, 0.2).kind, 'bounded')
    assert.equal(infer(2, 1.6, 0.2).kind, 'inconsistent')
    assert.equal(infer(2, 4.6, 0.2).kind, 'inconsistent')
  }
  for (const invalid of [
    () => heaterTest(10, 15),
    () => heaterTest(6, 0),
    () => inferPair(0, 0, 0, 0, 0),
    () => inferPair(1, 50, NaN, 0, 0),
    () => inferPair(1, 50, 1, 1, -1),
    () => temperatureStep(2, 10, 0, 1),
    () => temperatureStep(2, -1, 60, 1),
    () => temperatureStep(2, 1, 60, 0),
    () => bandsSeparate(-0.1),
  ])
    assert.throws(invalid, RangeError)
})

test('11-04 · the first decision has the readings, model and unknown option with no revealed result', () => {
  const html = renderToStaticMarkup(createElement(HeaterTest, { values: coolingRig.defaults, position: 1 }))
  assert.match(html, /75 s/)
  assert.match(html, /Still unknown/)
  assert.match(html, /±0.20 K/)
  assert.match(html, /74.9/)
  assert.doesNotMatch(html, /Predicted differences|Only Heavy fits|Both builds fit|0\.0520/)
})
