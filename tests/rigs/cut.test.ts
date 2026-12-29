import { test } from 'node:test'
import assert from 'node:assert/strict'
import rigs, { beamCut } from '../../src/rigs/beams'

const rig = rigs[0]

test('a coincident moving cut always takes the right limit, even if the time product sits just below the station', () => {
  const cases: [number, number][] = []
  let coincident = 0
  for (let cut = 1; cut <= 99; cut++)
    for (let a = 5; a <= Math.min(95, cut); a++) {
      // The two station controls use hundredths of a metre. The transport's
      // range input uses thousandths of a run. Test equality with integers.
      if ((1000 * a) % cut !== 0) continue
      coincident++
      const fraction = (1000 * a) / cut / 1000
      const row = rig.solve({ load: 100, position: a / 100, cut: cut / 100 }, fraction)
      const values = Object.fromEntries(row.metrics.map((q) => [q.key, q.value]))
      if (Math.abs(values.V + a) > 1e-10) cases.push([a, cut])
      assert.ok(Math.abs(values.M - a * (1 - a / 100)) < 1e-9)
    }
  assert.equal(cases.length, 0, 'wrong shear at ' + cases.length + ' of ' + coincident + ' positions')
  assert.equal(coincident, 448)
})

test('feedback, table, cursor and diagram agree on the side of the load', () => {
  const result = rig.solve({ load: 100, position: 0.28, cut: 0.7 }, 0.4)
  const q = Object.fromEntries(result.metrics.map((q) => [q.key, q.value]))
  assert.equal(q.x, 0.28)
  assert.ok(Math.abs(q.V + 28) < 1e-10)
  assert.ok(Math.abs(q.M - 20.16) < 1e-10)
  assert.match(result.feedback, /shear has dropped/)
  assert.ok(result.plots.every((plot) => plot.cursor === 0.28))
  for (const step of [1e-12, 1e-8, 0.0001]) {
    const before = beamCut(100, 0.28, 0.28 - step),
      after = beamCut(100, 0.28, 0.28 + step)
    assert.ok(Math.abs(before.V - 72) < 1e-10)
    assert.ok(Math.abs(after.V + 28) < 1e-10)
    assert.ok(before.M < before.peak && after.M < after.peak)
  }
  const near = rig.solve({ load: 100, position: 0.28, cut: 0.3 }, 0.933)
  assert.ok(near.metrics[0].value > 0)
  assert.match(near.description, /0.2799 m/)
  assert.match(near.feedback, /Only support A/)
  assert.equal(beamCut(100, 0.28, 1).M, 0)
})
