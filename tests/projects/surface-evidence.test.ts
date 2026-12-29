import test from 'node:test'
import assert from 'node:assert/strict'
import { compareDesign } from '../../src/projects/comparison'
import { ghost } from '../../src/projects/ghost'
import { score, fresh } from '../../src/projects/review'

// Independently integrate the four signed steps in the revised equal-split
// stroke, including both limits of the change in target at 13 ms.
function strip(k: number) {
  const omega2 = (k * 1000) / (0.15 + 0.12),
    decay = 0.02 * Math.sqrt(omega2)
  let x = 0,
    speed = 0,
    worst = 0,
    height = 0,
    first = 0
  const envelope = (target: number) =>
    Math.hypot(x - target, (speed + decay * (x - target)) / Math.sqrt(omega2 - decay ** 2))
  const dt = 1e-6
  for (let n = 0; n < 19000; n++) {
    const command = n < 6000 ? 0.2 : n < 13000 ? 0.4 : 0.2
    const accel = (x: number, v: number) => omega2 * (command - x) - 2 * decay * v
    const dx = speed,
      dv = accel(x, speed)
    const mx = speed + 0.5 * dt * dv,
      mv = accel(x + 0.5 * dt * dx, mx)
    const nx = speed + 0.5 * dt * mv,
      nv = accel(x + 0.5 * dt * mx, nx)
    const ex = speed + dt * nv,
      ev = accel(x + dt * nx, ex)
    x += (dt * (dx + 2 * mx + 2 * nx + ex)) / 6
    speed += (dt * (dv + 2 * mv + 2 * nv + ev)) / 6
    if (n + 1 === 6000) first = envelope(0.4)
    if (n + 1 >= 6000 && n + 1 <= 13000 && Math.abs(x - 0.4) > worst) {
      worst = Math.abs(x - 0.4)
      height = x
    }
  }
  return [envelope(0), first, worst, height]
}

test('Two passing commands can trade lower final ringing for a larger mark on the face', () => {
  const c = ghost(true)
  const a = { ...c.start, mass: 0.15, fitHz: 100.7, fitZ: 2, profile: 1, delay: 6, stiffness: 74 }
  const b = { ...a, stiffness: 63 }
  const report = c.run(b)
  const comparison = compareDesign(c, b, report, { revised: true, values: a })
  const left = strip(74),
    right = strip(63)
  assert.ok(right[0] < left[0] && right[2] > 3 * left[2])
  for (const [i, label] of [
    'Residual envelope',
    'First edge envelope',
    'Largest absolute face error',
    'Tool height there',
  ].entries()) {
    const row = comparison.data.rows.find(([s]) => String(s).startsWith(label))!
    assert.ok(Math.abs(Number(row[1]) - left[i]) < 0.0000006)
    assert.ok(Math.abs(Number(row[2]) - right[i]) < 0.0000006)
  }
  assert.match(comparison.result, /residual falls.*face error rises/i)
  for (const run of [report, comparison.before]) assert.equal(score(run, fresh(c)).design, 1)
})

test('The wide stroke has no return-face result. Original-only comparisons keep the second task hidden.', () => {
  const a = ghost(),
    b = ghost(true)
  const old = { revised: false, values: a.start }
  const changed = { revised: true, values: { ...b.start, profile: 2, delay: 5.8 } }
  const initial = compareDesign(a, old.values, a.run(old.values), old)
  assert.doesNotMatch(JSON.stringify(initial.data), /face error|13 ms|narrow stroke/i)
  for (const [current, baseline] of [
    [changed, old],
    [old, changed],
  ]) {
    const c = current.revised ? b : a
    const { data } = compareDesign(c, current.values, c.run(current.values), baseline)
    const row = data.rows.find(([s]) => String(s).includes('face error'))!
    assert.equal(row.length, 4)
    assert.equal(row[1] === 'Wide stroke', !baseline.revised)
    for (const i of [2, 3]) assert.equal(row[i] === 'Wide stroke', !current.revised)
    assert.match(data.note!, /single step has no spacing/)
  }
})
