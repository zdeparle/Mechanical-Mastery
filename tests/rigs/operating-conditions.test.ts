import assert from 'node:assert/strict'
import test from 'node:test'
import { loadRig, type Result } from '../../src/rigs'
import { depthProbe } from '../../src/rigs/fluids'

function meter(r: Result, key: string) {
  const m = r.metrics.find((m) => m.key === key)
  assert.ok(m, key)
  return m.value
}
function near(x: number, y: number, tolerance = 1e-10) {
  assert.ok(Math.abs(x - y) <= tolerance, x + ' vs ' + y)
}

test('07-04 · damping can meet the residual limit even with reinforcing steps', async () => {
  const rig = await loadRig('07-04')
  const z = rig.solve({ profile: 2, mass: 0.1, stiffness: 120, damping: 0.25, delay: 18 })
  // Each step contributes the same decayed amplitude at handoff. Project
  // the two equal vectors onto their bisector for the combined envelope.
  const wn = Math.sqrt(120000 / 0.1),
    d = 0.018
  const theta = wn * Math.sqrt(1 - 0.25 ** 2) * d
  const each = 0.4 / (Math.sqrt(1 - 0.25 ** 2) * (1 + Math.exp(0.25 * wn * d)))
  const residual = 2 * each * Math.abs(Math.cos(theta / 2))
  near(meter(z, 'residual'), residual)
  assert.ok(residual < 0.006 && residual > 1.98 * each)
  assert.match(z.feedback, /reinforce/)
  assert.match(rig.solve(rig.challenge!.answer).feedback, /oppose/)
})

test('08-04 · passing peak stress can conceal a single clamp or fatigue failure', async () => {
  const rig = await loadRig('08-04')
  for (const revised of [false, true]) {
    const peak = revised ? 16 : 12
    let fatigue = 0,
      clamp = 0
    for (let s = revised ? 10 : 20; s <= 20; s += 5)
      for (let torque = 10; torque <= 36; torque += 0.5)
        for (let j = 4; j <= 20; j++) {
          const fraction = j / 40
          const weak = (50 * torque) / (100 + s),
            strong = (50 * torque) / (100 - s)
          const compression = weak - (1 - fraction) * peak
          // In retained contact, peak tension and Goodman mean are both
          // largest at strongest preload. The amplitude is preload-independent.
          if (compression <= 1e-10 || (strong + fraction * peak) * 1000 > 360 * 58 + 1e-8) continue
          const mean = ((strong + (fraction * (peak + 2)) / 2) * 1000) / 58
          const amplitude = (fraction * (peak - 2) * 500) / 58
          const failsIndex = mean / 800 + amplitude / 100 > 0.7 + 1e-12
          const failsClamp = compression < 0.5 - 1e-10
          if (failsIndex === failsClamp) continue
          const v = { torque, scatter: s, fraction, maximum: peak }
          const decision = rig.challenge!.check(v, revised)
          assert.equal(decision.pass, false)
          const warning = rig.solve(v, 0).warning ?? ''
          if (failsIndex) {
            assert.match(warning, /fatigue index exceeds 0\.70/)
            fatigue++
          } else {
            assert.match(warning, /0\.50 kN of clamp/)
            clamp++
          }
        }
    assert.deepEqual([fatigue, clamp], revised ? [105, 20] : [70, 38])
  }
  assert.equal(rig.solve({ ...rig.challenge!.alternate, torque: 27.5 }).warning, undefined)
})

test('09-01 and 10-01 · an exact pressure balance reads zero gauge and positive absolute pressure', async () => {
  const gas = await loadRig('09-01'),
    liquid = await loadRig('10-01')
  // nT/V = 0.050 × 260/1.3 = 10 mol·K/L, so p in kPa equals 10R.
  const p = 83.1446261815324
  const cylinder = (surroundings: number) => gas.solve({ temperature: 260, volume: 1.3, surroundings })
  assert.equal(meter(cylinder(p), 'gauge'), 0)
  near(meter(cylinder(p), 'p'), p)
  assert.match(cylinder(p).feedback, /matches the outside pressure/)
  for (const side of [-1, 1]) assert.equal(Math.sign(meter(cylinder(p - side * 1e-8), 'gauge')), side)
  let balances = 0
  // Every depth and density tick whose exact cancelling cover pressure
  // is inside the editable range. Form the decimal cover before conversion.
  for (let i = 1; i <= 100; i++)
    for (let density = 750; density <= 1200; density += 5) {
      const cover = (-981 * i * density) / 2e6
      if (cover < -10) continue
      const z = depthProbe({ depth: i / 20, density, cover })
      assert.equal(z.gauge, 0)
      assert.equal(z.absolute, 101325)
      balances++
    }
  assert.equal(balances, 1894)
  const tap = (offset: number) => liquid.solve({ density: 1035, depth: 0.05, cover: -0.5076675 + offset })
  assert.match(tap(0).feedback, /zero gauge/)
  for (const side of [-1, 1]) assert.equal(Math.sign(meter(tap(side * 1e-9), 'gauge')), side)
})

test('09 · a regulator inventory change and a small piston stroke keep their physical signs', async () => {
  const gas = await loadRig('09-01')
  const path = await loadRig('09-02')
  const start = gas.solve({ valve: 1 }, 0)
  const scaled = gas.solve({ valve: 1, volume: 1.8, temperature: 450 })
  assert.equal(meter(start, 'p'), meter(scaled, 'p'))
  assert.equal(meter(scaled, 'change'), 0)
  for (const side of [-1, 1]) {
    const regulated = gas.solve({ valve: 1, volume: 1.2 + side * 1e-8 })
    assert.equal(meter(regulated, 'p'), meter(start, 'p'))
    near(meter(regulated, 'change'), (0.05 * side * 1e-8) / 1.2, 1e-16)
    assert.match(regulated.feedback, side === 1 ? /added/ : /removed/)
    const small = path.solve({ ratio: 1 + side * 1e-10 })
    assert.equal(Math.sign(meter(small, 'work')), side)
    assert.match(small.feedback, /signed heat and work/)
  }
})

test('10-02 · equality of mean velocities is independent of a nonzero flow magnitude', async () => {
  const rig = await loadRig('10-02')
  for (const flow of [12, 1e-8]) {
    const split = rig.solve({ flow, share: 50, boreA: 8, boreB: 16 })
    near(meter(split, 'a') / meter(split, 'b'), 4)
    assert.match(split.feedback, /Hose A/)
    assert.match(rig.solve({ flow, share: 20 }).feedback, /velocities agree/)
  }
  assert.match(rig.solve({ flow: 0 }).feedback, /no supply flow/)
})

test('11-04 · the timed bench limit and the long-run balance are distinct', async () => {
  const rig = await loadRig('11-04'),
    v = rig.challenge!.alternate
  const z = rig.solve(v),
    equilibrium = meter(z, 'steady')
  // For this design convection sees 200 + 0.8 × 500 = 600 cm².
  // Only 200 cm² radiate. Verify the steady root from its power balance.
  const loss = (T: number) =>
    0.06 * 15 * (T - 35) + 0.02 * 0.9 * 5.670374419e-8 * ((T + 273.15) ** 4 - 308.15 ** 4)
  near(loss(equilibrium), 20)
  assert.ok(meter(z, 'T') < 54 && meter(z, 'net') > 0)
  const longer = rig.solve({ ...v, duration: 300 })
  assert.ok(meter(longer, 'T') > 54 && meter(longer, 'T') < equilibrium)
  near(meter(longer, 'steady'), equilibrium)
  const decision = rig.challenge!.check(v, true)
  assert.ok(decision.pass)
  assert.match(decision.reason, /will exceed 54/)
  assert.match(rig.challenge!.check({ ...v, h: 16 }, true).reason, /steady temperature is also within/)
  near(meter(rig.solve({ ...v, emissivity: 0 }), 'steady'), 35 + 20 / 0.9)
  near(meter(rig.solve({ ...v, power: 0 }), 'steady'), 35)
})

test('12-03 · a shared width has to pay for both fit and wall paths', async () => {
  const rig = await loadRig('12-03')
  // 39.98 slot minus 0.10 running clearance caps the largest tongue.
  // The smallest tongue can be 2 × 0.08 mm narrower.
  const allowed = 39.98 - 0.1 - 0.08
  const wall = (allowed - 0.08 - 36.2) / 2
  near(wall, 1.76)
  for (const cad of [39.5, 39.9, 40.4]) assert.match(rig.solve({ cad }).feedback, /1\.76 mm.*width alone/)
  const exact = rig.solve({ cad: allowed, shrink: 0, bead: 0.44 })
  near(meter(exact, 'margin'), 0)
  near(meter(exact, 'min'), 0.1)
  assert.match(exact.feedback, /both pass/)
})

test('12-04 · every quoted three-place coefficient passes all fixture readings', async () => {
  const rig = await loadRig('12-04')
  const v = { ...rig.challenge!.answer, cad: 39.89 }
  const readings = [-0.023, -0.046, -0.069, -0.091]
  const fixtureError = (alpha: number) =>
    Math.max(
      ...readings.map((value, i) => {
        const dT = 10 * (i + 1)
        const gap = 40 * (1 + 23e-6 * dT) - 39.74 * (1 + alpha * 1e-6 * dT)
        return Math.abs(gap - 0.26 - value)
      }),
    )
  assert.match(rig.solve(v).feedback, /77\.253 through 83\.543/)
  for (const alpha of [77.252, 77.253, 83.543, 83.544]) {
    const r = rig.solve({ ...v, alpha })
    const residual = fixtureError(alpha)
    near(meter(r, 'error'), residual)
    assert.equal(rig.challenge!.check({ ...v, alpha }).pass, residual <= 0.005)
  }
  const low = rig.solve({ ...v, alpha: 77.252 })
  assert.match(low.description, /0\.005000221 mm at 60 °C/)
  assert.match(low.feedback, /too little gap closure/)
  assert.match(rig.solve({ ...v, alpha: 83.544 }).feedback, /too much gap closure/)
})
