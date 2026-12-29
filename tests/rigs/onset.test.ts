import assert from 'node:assert/strict'
import test from 'node:test'
import { loadRig } from '../../src/rigs'
import { stage } from '../../src/rigs/statics'
import { evaluate } from '../../src/design/evaluate'
import { margins } from '../../src/design/conditions'

test('04-04 • exact friction and height settings keep the simultaneous prediction determinate', async () => {
  const r = await loadRig('04-04')
  const c = r.challenge!
  const joint = { ...c.answer, position: 3.6, prediction: 3 }
  assert(c.check(joint).pass)
  // A tiny unprescribed increase in grip used to earn credit for lift alone.
  assert(!c.check({ ...joint, mu: 0.40000001, prediction: 2 }).pass)
  for (const revised of [false, true]) {
    const base = revised ? c.alternate : c.answer
    for (const key of ['height', 'mu']) {
      assert(!c.check({ ...base, [key]: base[key] + 1e-8 }, revised).pass)
    }
    const short = evaluate(r, { ...base, position: 3.2 - 1e-9 }, revised)
    assert(!short.a.feasible && margins(r.id, short.a, revised)[0].remaining < 0)
    // Sum moments about the left foot at loss of the left normal.
    const edge = (800 * 4 - 200 * 2 - 300 * base.height) / 600
    for (const dx of [-1e-11, 0, 1e-11]) {
      const ev = evaluate(r, { ...base, position: edge + dx, prediction: 2 }, revised)
      assert.equal(ev.a.feasible, dx < 0)
      assert.equal(ev.moment.label, dx < 0 ? 'Full push' : 'First contact limit')
      assert.equal(Math.sign(margins(r.id, ev.a, revised)[2].remaining), dx ? -Math.sign(dx) : 0)
      if (dx >= 0) assert.equal(ev.a.read('left'), 0)
    }
  }
  for (const dx of [-1e-11, 0, 1e-11]) {
    const e = evaluate(r, { ...c.answer, position: 3.55 + dx })
    assert.equal(e.b.values.prediction, dx < 0 ? 1 : dx > 0 ? 2 : 3)
    assert(e.b.feasible)
  }
})

test('04-04 • integer moment balance across all lamp, deck, weight and grip ticks', () => {
  // Use twentieths of a meter and tenths of a meter to classify exact ties
  // with integer arithmetic independent of the solver’s floating comparison.
  for (let i = 0; i <= 80; i++) for (let h = 10; h <= 30; h++)
    for (let load = 200; load <= 1200; load += 25) for (let m = 3; m <= 17; m++) {
      const restoring = 8000 + load * (80 - i)
      const delta = (200 + load) * m * h - 10 * restoring
      const s = stage({ position: i / 20, height: h / 10, load, mu: m / 20, push: 300 })
      assert.equal(s.mode, delta < 0 ? 0 : delta > 0 ? 1 : 2)
      assert.equal(s.onset, (200 + load) * m <= 6000 || restoring <= 600 * h)
      if (s.onset && delta >= 0) assert.equal(s.left, 0)
    }
})

test('06-04 • Euler onset includes equality for both ends and both weak directions', async () => {
  const r = await loadRig('06-04')
  let tested = 0
  for (const ends of [0, 1]) for (let h = 10; h <= 40; h += 0.5) for (let dm = 15; dm <= 35; dm++) {
    const v = { height: h, length: dm / 10, ends }
    // Work entirely in mm and N, using I = A times the squared radius of gyration.
    const weak = Math.min(h, 400 / h)
    const I = (400 * weak ** 2) / 12
    const expected = (200000 * I * Math.PI ** 2) / ((ends + 1) * dm * 100) ** 2 / 1000
    if (expected < 0.5 || expected > 8) continue
    const threshold = r.solve(v).metrics.find((m) => m.key === 'critical')!.value
    assert(Math.abs(threshold - expected) < 1e-12)
    assert(!r.solve({ ...v, load: expected - 1e-9 }).warning)
    assert(r.solve({ ...v, load: threshold }).warning)
    assert(r.solve({ ...v, load: expected + 1e-9 }).warning)
    tested++
  }
  assert.equal(tested, 1933)
  const c = r.challenge!
  for (const revised of [false, true]) {
    const base = revised ? c.alternate : c.answer
    assert(c.check(base, revised).pass)
    assert(!c.check({ ...base, length: 2 - 1e-8 }, revised).pass)
    assert(!c.check({ ...base, load: base.load - 1e-8 }, revised).pass)
  }
})
