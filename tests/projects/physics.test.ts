import test from 'node:test'
import assert from 'node:assert/strict'
import { lift, ranking, rover } from '../../src/projects/rover'
import { fitRelease, ghost, mount, printRun } from '../../src/projects/ghost'
import {
  airflow,
  cameraTest,
  coolingCase,
  fanTrials,
  quietest,
  reducedCooling,
  transient,
} from '../../src/projects/cooling'
function near(actual: number, expected: number, tolerance = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance * Math.max(1, Math.abs(expected)),
    actual + ' vs ' + expected,
  )
}
test('Rover · reproduce all four benchmarks before rounding and the load split for the winner', () => {
  const targets = [
    [65.52, 30.164, 1.666, false, true],
    [90.09, 29.226, 2.074, true, false],
    [112.32, 22.356, 1.466, true, true],
    [84.24, 28.346, 1.84, true, true],
  ]
  targets.forEach(([mass, stress, sag, sok, dok], i) => {
    const r = lift(i)
    assert.deepEqual(
      [+r.mass.toFixed(2), +r.stress.toFixed(3), +r.sag.toFixed(3), r.stressOk, r.sagOk],
      [mass, stress, sag, sok, dok],
    )
  })
  const r = lift(3)
  near(r.tension, 1800)
  near(r.P, 2300)
  near(r.power, 2250)
  near(r.w, 280.8)
  near(r.reaction, 1571.2)
  near(r.moment, 2040.9)
  assert.equal(ranking().find((s) => s.feasible)?.section, 3)
  assert.equal(ranking(true).find((s) => s.feasible)?.section, 0)
  near(lift(0, true).power, 1875)
  assert.throws(() => lift(0.5), RangeError)
  assert.throws(() => lift(5), RangeError)
  assert.throws(() => lift(2, false, NaN), RangeError)
})
test('Rover · independently integrate curvature and balance the entire moving trace', () => {
  for (const revised of [false, true])
    for (let section = 0; section < 4; section++) {
      const N = 1200
      let last = 0
      for (let frame = 0; frame <= 24; frame++) {
        const t = frame / 24,
          r = lift(section, revised, t)
        near(2 * r.reaction - r.P, 3 * r.w)
        assert.ok(r.sag >= last)
        last = r.sag
        if (frame > 0 && frame < 24) {
          const l = lift(section, revised, t - 1e-5),
            h = lift(section, revised, t + 1e-5)
          near((h.travel - l.travel) / 2e-5, r.v, 1e-8)
          near((h.v - l.v) / 2e-5, r.a, 1e-8)
        }
        // Unit-load virtual work, half span doubled.
        let d = 0
        for (let i = 0; i < N; i++) {
          const x = ((i + 0.5) * 1.5) / N
          d += ((r.reaction * x - (r.w * x * x) / 2) * x * 1.5) / N
        }
        near((1000 * d) / (200e9 * r.I), r.sag, 2e-7)
      }
    }
})
test('Rover · replay identifies which limit is crossed and preserves a constant-speed load', () => {
  for (const section of [0, 1]) {
    const report = rover().run({ section })
    const events = report.events!
    const t = events[1][0]
    assert.ok(t > 0 && t < 1)
    const z = lift(section, false, t)
    if (section === 0) near(z.stress, 30)
    else near(z.sag, 2)
    assert.ok(!lift(section, false, events[2][0]).feasible)
    near(lift(section, true, 0.05).stress, lift(section, true, 0.98).stress)
  }
})
test('Ghost · original reference fixed across designs, independent damping fit, square-root mass law', () => {
  const truth = Math.sqrt(80000 / 0.2) / (2 * Math.PI)
  const fit = fitRelease(truth, 2)
  near(fit.rms, 0)
  assert.equal(fit.samples.length, 241)
  assert.ok(fitRelease(truth, 4).rms > 0.008)
  assert.ok(fitRelease(92, 2).rms > 0.008)
  const before = printRun(ghost().start)
  const after = printRun({ ...ghost().start, mass: 0.4 })
  near(after.fn, before.fn / Math.SQRT2)
  assert.ok(before.fn > before.fd && before.fd > before.resonance)
  near(before.decay, Math.sqrt(80000 / 0.2) * 0.02)
  near(before.edge(0).actual, 0)
  near(before.edge(0.12).distance, 12)
  assert.throws(() => fitRelease(0, 5), RangeError)
  assert.throws(() => fitRelease(100, 0), RangeError)
})
test('Ghost · bolt load, retained clamp and the one-way transition at zero clamp', () => {
  const b = mount(8)
  near(b.bolt, 14)
  near(b.clamp, 6)
  near(b.threshold, 16)
  assert.ok(!b.separated)
  for (let i = 0; i <= 4000; i++) {
    const f = i * 0.005,
      z = mount(f)
    assert.ok(z.clamp >= 0)
    near(z.bolt - z.clamp, f)
    assert.equal(z.separated, f >= 16)
    if (f >= 16) {
      near(z.bolt, f)
      near(z.clamp, 0)
    }
  }
  assert.throws(() => mount(-1), RangeError)
})
test('Ghost · residual and conservative settling bounds for opposing steps and multiple plausible solutions', () => {
  for (const revised of [false, true]) {
    const c = ghost(revised)
    let passCount = 0
    for (const option of c.examples) {
      const r = printRun(option.values, revised),
        report = c.run(option.values)
      if (report.limits.every((l) => l.pass)) passCount++
      if (revised) near(r.edge(0.013 - 1e-10).actual, r.edge(0.013).actual, 1e-6)
      const e0 = r.edge(r.duration).error
      const tq = Math.PI / (2 * r.wd)
      const quadrature = r.edge(r.duration + tq).error * Math.exp(tq * r.decay)
      near(Math.hypot(e0, quadrature), r.residual, 1e-9)
      for (let n = 0; n <= 300; n++) {
        const t = r.duration + n * 0.0001
        assert.ok(Math.abs(r.edge(t).error) <= r.residual * Math.exp(-r.decay * (t - r.duration)) + 1e-12)
      }
      for (let n = 0; n <= 200; n++) assert.ok(Math.abs(r.edge(r.settle + n * 0.0001).error) <= 0.0200000001)
    }
    assert.ok(passCount >= 2)
  }
  const original = ghost().examples[2]
  assert.ok(
    !ghost(true)
      .run(original.values)
      .limits.every((x) => x.pass),
  )
})
test('Camera · quadratic fan curves solve the operating point throughout the working envelope', () => {
  for (const obstruction of [false, true])
    for (let speed = 0; speed <= 100; speed++) {
      const r = airflow(speed, obstruction)
      near(r.flow, (Math.sqrt(60 / (250000 + (obstruction ? 1500000 : 350000))) * speed) / 100)
      near(r.residual, 0)
      near(r.curves(r.flow).fan, r.head)
      near(r.curves(r.flow).system, r.head)
      near(r.fanWatts, (speed / 100) ** 3 * airflow(100, obstruction).fanWatts)
      near(r.curves(r.maxFlow).fan, 0)
      assert.ok(r.UA >= 0.45 && r.UA <= 2.2)
    }
  assert.throws(() => airflow(-1, false), RangeError)
  assert.throws(() => airflow(101, false), RangeError)
  assert.throws(() => airflow(20, false).curves(0.01), RangeError)
})
test('Camera · exact step separately validated against a convergent independent finite-difference integration', () => {
  for (const R of [0.2, 0.7])
    for (const UA of [0.45, 1.52, 2.2]) {
      const q = transient(35, 24, R, UA)
      const euler = (dt: number) => {
        let m = 35,
          s = 35
        for (let i = 0; i < 120 / dt; i++) {
          const transfer = (m - s) / R
          m += ((24 - transfer) * dt) / 160
          s += ((transfer - UA * (s - 35)) * dt) / 320
        }
        return Math.hypot(m - q.at(120).module, s - q.at(120).sink)
      }
      assert.ok(euler(0.25) < 0.27 * euler(1))
      assert.ok(euler(0.002) < 0.0001)
      for (const t of [0.1, 1, 30, 100, 300, 1200]) {
        const step = 0.001,
          before = q.at(t - step),
          after = q.at(t + step),
          now = q.at(t)
        near(((after.module - before.module) * 160) / (2 * step), 24 - now.conducted, 1e-7)
        near(((after.sink - before.sink) * 320) / (2 * step), now.conducted - now.rejected, 1e-7)
      }
      near(q.at(86400).module, q.module)
      near(q.at(86400).sink, q.sink)
      near(q.at(86400).rejected, 24)
      near(q.at(86400).stored, 0)
    }
  assert.throws(() => transient(35, 24, 0, 1), RangeError)
  assert.throws(() => transient(35, 24, 0.2, 0), RangeError)
})
test('Camera · zero input, stopped fan, warmer room and one-node cooldown', () => {
  const c = coolingCase(),
    v = c.start
  const off = cameraTest({ ...v, testW: 0 }, false, true)
  for (const t of [0, 1, 600, 86400]) {
    near(off.at(t).module, 35)
    near(off.at(t).sink, 35)
    near(off.at(t).rejected, 0)
  }
  const still = cameraTest({ ...v, speed: 0 })
  near(still.flow, 0)
  near(still.fanWatts, 0)
  near(still.UA, 0.45)
  near(still.module, 35 + 24 * (0.7 + 1 / 0.45))
  const warm = cameraTest({ ...v, testAmbient: 45 }, false, true),
    base = cameraTest(v)
  near(warm.module - base.module, 10)
  near(warm.at(220).sink - base.at(220).sink, 10)
  near(reducedCooling(0), 80)
  near(reducedCooling(60), 42.07276647028654)
  assert.equal(reducedCooling(60).toFixed(2), '42.07')
})
test('Camera · exhaustive service search, changed fault and exact minimum at each discrete speed', () => {
  for (const revised of [false, true]) {
    const all = fanTrials(revised),
      best = quietest(revised)
    assert.equal(all.length, 63)
    assert.equal(best.level, revised ? 18 : 9)
    assert.equal(best.repair, revised ? 2 : 1)
    near(best.fanWatts, revised ? 0.729 : 0.091125)
    for (const z of all) {
      const point = cameraTest({ ...coolingCase(revised).start, repair: z.repair, speed: z.level }, revised)
      assert.equal(point.feasible, z.feasible)
      if (z.feasible) assert.ok(z.fanWatts >= best.fanWatts)
      if (z.level === best.level - 1) assert.ok(!z.feasible)
    }
  }
})
