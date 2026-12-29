import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getLesson } from '../../src/course/book'
import type { Values } from '../../src/rigs/types'

async function trial(id: string) {
  const { rig } = await getLesson(id)
  return (v: Values, t = 1) =>
    Object.fromEntries(
      rig.solve(rig.normalize({ ...rig.defaults, ...v }), t).metrics.map((m) => [m.key, m.value]),
    )
}
function near(x: number, y: number, tol = 1e-8) {
  assert.ok(Math.abs(x - y) < tol, x + ' vs ' + y)
}

test('A change in delay alone can lower periodic motion and increase the free residual', async () => {
  const read = await trial('07-04')
  const mass = 0.32,
    k = 72000,
    omega = Math.sqrt(k / mass),
    a = 0.035 * omega,
    b = Math.sqrt(omega ** 2 - a ** 2)
  const w = 2 * Math.PI * 60
  const steady = 1500 / Math.hypot(k - mass * w * w, 2 * mass * a * w)
  for (const [delay, expectedSteady, expectedBound] of [
    [6.63, 0.01765, 0.02086],
    [8.33, 0.00004, 0.14896],
  ]) {
    const z = read({
      mass,
      stiffness: k / 1000,
      damping: 0.035,
      force: 1.5,
      frequency: 60,
      profile: 1,
      delay,
    })
    const d = delay / 1000
    // Match displacement and velocity across the second half-step.
    // Its equilibrium jumps 0.2 mm, while the head itself remains continuous.
    const c = 0.2 * Math.exp(-a * d)
    const x = -0.2 - c * (Math.cos(b * d) + (a / b) * Math.sin(b * d))
    const speed = ((c * omega ** 2) / b) * Math.sin(b * d)
    near(z.residual, Math.hypot(x, (speed + a * x) / b))
    near(z.steady, Math.abs(steady * Math.cos((w * d) / 2)))
    near(z.steady, expectedSteady, 0.000005)
    near(z.residual, expectedBound, 0.000005)
  }
})

test('The 21 N·m trial passes two independent limits and opens at low preload', async () => {
  const read = await trial('08-04')
  const z = read({ minimum: 2, maximum: 14, fraction: 0.25, torque: 21, scatter: 20 })
  const low = 21 / (0.24 * 0.01)
  const first = low + 2000 / 4
  const last = 14000
  assert.ok(low < 0.75 * last)
  near(z.index, (last - first) / (2 * 58 * 100) + (first + last) / (2 * 58 * 800))
  near(z.peak, (21 / (0.16 * 0.01) + 14000 / 4) / 58)
  assert.ok(z.index < 0.7 && z.peak < 360 && z.clamp < 0.5)
})

test('Both operators heat the gas on the isothermal expansion', async () => {
  const read = await trial('09-03')
  for (const order of [0, 1]) {
    const v = { order, temperature: 420, ratio: 1.8 }
    const first = read(v, order === 0 ? 0.5 : 0),
      last = read(v, order === 0 ? 1 : 0.5)
    const expected = 0.05 * 8.31446261815324 * (order === 0 ? 420 : 300) * Math.log(1.8)
    near(last.heat - first.heat, expected)
    near(last.work - first.work, expected)
    near(last.stored - first.stored, 0)
  }
})

test('The straight-pipe loss approaches zero linearly despite the singular Darcy factor', async () => {
  const read = await trial('10-03')
  const setup = { bore: 18, length: 9, lift: 0.8, roughness: 35, fittings: 5 }
  const rest = read({ ...setup, flow: 0 })
  assert.equal(rest.f, undefined)
  near(rest.head, 0.8)
  near(rest.major, 0)
  near(rest.minor, 0)
  const half = read({ ...setup, flow: 0.5 }),
    full = read({ ...setup, flow: 1 })
  assert.ok(half.Re > 0 && full.Re < 2300)
  near(full.major, 2 * half.major)
  near(full.minor, 4 * half.minor)
  near(half.f, 2 * full.f)
})
