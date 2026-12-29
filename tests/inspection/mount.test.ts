import assert from 'node:assert/strict'
import test from 'node:test'
import { displayPair } from '../../src/inspection/display'
import { inspectChange } from '../../src/inspection/inspect'
import { loadRig } from '../../src/rigs'

test('08-04 · equal fatigue indices survive a change in load sharing or governing preload', async () => {
  const rig = await loadRig('08-04')
  // Forces in kN at the governing preload on each side. The second setup
  // changes the critical installation from 5.0 kN to 7.5 kN.
  const setups = [
    { torque: 11, scatter: 0, minimum: 4.5, maximum: 8, before: [6.4, 8], after: [7.3, 8.7] },
    { torque: 12, scatter: 20, minimum: 1, maximum: 9, before: [5.2, 9], after: [7.9, 11.1] },
  ]
  const goodman = ([low, high]: number[]) => {
    const unitStress = 1000 / 58
    const amplitude = (unitStress * (high - low)) / 2
    const mean = (unitStress * (high + low)) / 2
    return amplitude / 100 + mean / 800
  }
  for (const { before, after, ...v } of setups) {
    const change = (torque: number) => inspectChange(rig, { ...v, torque, fraction: 0.2 })
    const equal = change(v.torque)
    assert.equal(equal.to, 0.4)
    assert.ok(Math.abs(equal.before.facts.index - goodman(before)) < 1e-14)
    assert.ok(Math.abs(equal.after.facts.index - goodman(after)) < 1e-14)
    assert.equal(equal.outcome, 'tie')
    const display = displayPair(equal)
    assert.equal(display.first, display.second)
    assert.ok(display.note && display.raw)
    assert.equal(change(v.torque - 1e-9).outcome, 'fall')
    assert.equal(change(v.torque + 1e-9).outcome, 'rise')
  }
})
