import assert from 'node:assert/strict'
import test from 'node:test'
import { loadRig, type Result } from '../../src/rigs'

function near(x: number, expected: number, tolerance = 1e-10) {
  assert.ok(Math.abs(x - expected) < tolerance, x + ' differs from ' + expected)
}
function read(r: Result, key: string) {
  const m = r.metrics.find((m) => m.key === key)
  assert.ok(m, key)
  return m.value
}

test('07-03 · every selected sample compares the displacement with its own envelope', async () => {
  const rig = await loadRig('07-03')
  for (const damping of [0, 0.02, 0.25]) {
    const v = rig.normalize({ damping, trace: 1 })
    const [model, target, upper, lower] = rig.solve(v).plots[0].series
    const decay = damping * Math.sqrt((1000 * v.stiffness) / v.mass)
    // A zero initial velocity requires a sine coefficient in addition to the released offset.
    const sine = (v.amplitude * damping) / Math.sqrt(1 - damping ** 2)
    for (const row of [model, target, upper, lower]) assert.equal(row.points.length, 481)
    for (const [i, [ms, x]] of model.points.entries()) {
      for (const row of [model, target, upper, lower]) assert.equal(row.points[i][0], i / 4)
      const bound = Math.hypot(v.amplitude, sine) * Math.exp((-decay * ms) / 1000)
      near(upper.points[i][1], bound)
      near(lower.points[i][1], -bound)
      assert.ok(Math.abs(x) <= bound + 1e-14)
    }
  }
})

test('08-02 · the 360 MPa upper stress is inclusive even across the nut-factor conversion', async () => {
  const rig = await loadRig('08-02')
  // 360 N/mm² × 58 mm² = 20,880 N. For K = 0.155 × 0.70 and d = 0.010 m
  // the exact torque is 22.6548 N·m. The neighbors round to the same displayed stress.
  for (const torque of [22.65479999, 22.6548, 22.65480001]) {
    const r = rig.solve({ torque, factor: 0.155, scatter: 30 })
    near(read(r, 'trial'), (360 * torque) / 22.6548)
    assert.equal(!!r.warning, torque > 22.6548)
  }
})

test('09-04 · the two reservoir meters close the combined gas and store balance at any pause', async () => {
  const rig = await loadRig('09-04')
  const labels = [
    'Starting state',
    'End of heating',
    'End of hot expansion',
    'End of cooling',
    'Back at the starting state',
  ]
  for (const recovery of [0, 90, 100]) {
    let lastHot = 0,
      lastCold = 0
    for (let i = 0; i <= 32; i++) {
      const r = rig.solve({ recovery }, i / 32)
      const m = (key: string) => read(r, key)
      if (i % 8 === 0) assert.ok(r.description.startsWith(labels[i / 8] + '.'))
      // Each isotherm exchanges heat equal to its boundary work. On the fixed-volume
      // legs the external share of the internal energy change is (1 − recovery).
      const nR = 0.05 * 8.31446261815324
      const thermal = 2.5 * nR * (m('temperature') - 300)
      const unrecovered = 1 - recovery / 100
      const hot =
        i < 8
          ? unrecovered * thermal
          : unrecovered * 2.5 * nR * 300 + nR * 600 * Math.log(i <= 16 ? m('volume') / 1.2 : 2)
      const cold =
        i <= 16 ? 0 : unrecovered * (2.5 * nR * 300 - thermal) + nR * 300 * Math.log(2.4 / m('volume'))
      near(m('fromHot'), hot)
      near(m('toCold'), cold)
      near(m('stored'), thermal)
      near(m('store'), (-thermal * recovery) / 100)
      near(m('heat') - m('work'), thermal)
      near(hot - cold - m('work'), m('stored') + m('store'))
      assert.ok(hot + 1e-10 >= lastHot && cold + 1e-10 >= lastCold)
      lastHot = hot
      lastCold = cold
      if (i === 32) {
        near(m('heatIn'), hot)
        near(m('heatOut'), cold)
        near(m('cycle'), hot - cold)
      }
    }
  }
})
