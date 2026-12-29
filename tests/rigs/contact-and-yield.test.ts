import assert from 'node:assert/strict'
import test from 'node:test'
import { loadRig } from '../../src/rigs'
import { sledBoundary } from '../../src/rigs/forces'
import { tensileCycle } from '../../src/rigs/materials'
import type { Result } from '../../src/rigs/types'

const read = (result: Result, key: string) => result.metrics.find((m) => m.key === key)!.value

test('03-01 • a 60° pull twice the drag balances all three bodies independently', () => {
  for (const boundary of [0, 1, 2]) for (let drag = 1; drag <= 25; drag++) {
    for (const change of [-1e-10, 0, 1e-10]) {
      const q = sledBoundary({ boundary, pull: 2 * drag + change, angle: 60, drag, mass: 12 })
      assert.equal(q.sumY, 0)
      assert.equal(Math.sign(q.sumX), Math.sign(change))
      assert.equal(Math.sign(q.mount), Math.sign(change))
      assert.equal(Math.sign(q.acceleration), Math.sign(change))
      assert.ok(Math.abs(q.sumX - change / 2 * (q.bodyMass / 12)) < 2e-14)
    }
  }
})

test('04-01 • parallel force, perpendicular force and cancellation are separate conditions', async () => {
  const r = await loadRig('04-01')
  const axial = r.solve({ angle: 180, couple: -7 })
  assert.equal(read(axial, 'M'), -7)
  for (const key of ['pull', 'arm', 'perpendicular']) assert.equal(read(axial, key), 0)
  for (const angle of [-90, 90]) {
    const full = r.solve({ angle })
    assert.equal(read(full, 'parallel'), 0)
    assert.equal(read(full, 'M'), Math.sign(angle) * 30)
    const near = r.solve({ angle: angle / 90 * 89.5 })
    assert.ok(Math.abs(read(near, 'parallel') - 100 * Math.sin(Math.PI / 360)) < 1e-12)
    assert.doesNotMatch(near.feedback, /at a right angle/i)
  }
  assert.equal(read(r.solve({ angle: 30, couple: -15 }), 'M'), 0)
  const tiny = r.solve({ angle: 30, couple: -15 - 1e-10 })
  assert.ok(read(tiny, 'M') < 0)
  assert.doesNotMatch(tiny.feedback, /cancel/)
})

test('04-02 • crossing the roller reverses the anchor even for a tiny overhang', async () => {
  const r = await loadRig('04-02')
  for (let load = 100; load <= 900; load += 25) for (let i = 20; i <= 60; i++) {
    const at = r.solve({ load, span: i / 10, position: i / 10 })
    assert.equal(read(at, 'left'), 0)
    assert.equal(read(at, 'right'), load)
    assert.ok(!at.warning)
  }
  for (const dx of [-5e-7, 5e-7]) {
    const q = r.solve({ position: 4 + dx, span: 4, load: 600 })
    assert.ok(Math.abs(read(q, 'left') + 150 * dx) < 2e-13)
    assert.equal(Boolean(q.warning), dx > 0)
    assert.doesNotMatch(q.feedback, /unloaded/)
    assert.doesNotMatch(q.description, /supplies 0 N/)
  }
})

test('04-03 • the 30° compression threshold holds at every span', async () => {
  const r = await loadRig('04-03')
  for (let i = 20; i <= 60; i++) for (const d of [-1e-10, 0, 1e-10]) {
    const span = i / 10
    const result = r.solve({ span, load: 600, height: span / Math.sqrt(12) + d })
    assert.equal(/more than/.test(result.feedback), d < 0)
    assert.equal(/equals/.test(result.feedback), d === 0)
    if (!d) assert.ok(Math.abs(read(result, 'rafter') + 600) < 1e-12)
  }
})

test('05-02 • exactly touching yield leaves zero set, crossing it leaves plastic strain', async () => {
  const r = await loadRig('05-02')
  let total = 0
  for (let modulus = 50; modulus <= 220; modulus += 5) {
    for (let yieldMPa = 100; yieldMPa <= 500; yieldMPa += 5) {
      // 1 tick = 0.005% = 1/20000 strain. Work in MPa to identify exact matches.
      const ticks = 20 * yieldMPa / modulus
      if (!Number.isInteger(ticks) || ticks > 160 || ticks < 2) continue
      const peak = ticks / 200
      for (const t of [0.5, 0.75, 1]) {
        const z = tensileCycle(modulus * 1e9, yieldMPa * 1e6, peak / 100, t)
        assert.equal(z.permanent, 0)
        assert.equal(z.plastic, 0)
        assert.equal(z.stress, 2 * (1 - t) * yieldMPa * 1e6)
      }
      const inputs = { modulus, yield: yieldMPa, peak }
      const q = r.solve(inputs)
      assert.equal(read(q, 'set'), 0)
      assert.equal(read(q, 'strain'), 0)
      if (ticks < 160) {
        const beyond = r.solve({ ...inputs, peak: peak + 1e-11 })
        assert.ok(Math.abs(read(beyond, 'plastic') - 1e-11) < 2e-16)
        assert.doesNotMatch(beyond.feedback, /all extension is recoverable/i)
      }
      total++
    }
  }
  assert.equal(total, 461)
})
