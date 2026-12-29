import assert from 'node:assert/strict'
import test from 'node:test'
import { faceEvent, ghost, printRun } from '../../src/projects/ghost'
import { fresh, openSubmission, revision, score, submit } from '../../src/projects/review'
import type { Report, Values } from '../../src/projects/types'

const narrow = ghost(true)
const ridge = {
  ...narrow.start,
  mass: 0.15,
  stiffness: 63,
  delay: 5.79,
  profile: 1,
  fitHz: 100.7,
  fitZ: 2,
  probe: 14,
}
const near = (a: number, b: number, tolerance = 1e-11) =>
  assert.ok(Math.abs(a - b) <= tolerance, `${a} vs ${b}`)
const mark = (r: Report) => r.events!.find(([, label]) => label === faceEvent)![0]

/** Independent time integration in mm and seconds. Hold command height
 * fixed through each Runge–Kutta step, including its right-hand endpoint.
 * All step changes in these fixtures land on the integer microsecond clock.
 */
function physicalTrace(v: Values, stepUs: number) {
  const mass = v.mass + 0.12
  const k = 1000 * v.stiffness
  const c = 0.04 * Math.sqrt(k * mass)
  const alpha = c / (2 * mass)
  const wd = Math.sqrt(k / mass - alpha ** 2)
  const delayUs = v.profile ? Math.round(1000 * v.delay) : 0
  assert.equal(delayUs % stepUs, 0)
  const first = v.profile === 2 ? 1 / (1 + Math.exp(-alpha * delayUs * 1e-6)) : v.profile ? 0.5 : 1
  const command = (t: number) => (t < 0 ? 0 : t < delayUs ? 0.4 * first : 0.4)
  const h = stepUs * 1e-6
  let x = 0,
    velocity = 0,
    time = 0,
    error = 0
  for (let us = 0; us <= 13000 + delayUs; us += stepUs) {
    if (us >= 6000 && us <= 13000 && Math.abs(x - 0.4) > Math.abs(error)) {
      time = us * 1e-6
      error = x - 0.4
    }
    if (us === 13000 + delayUs) break
    const u = command(us) - command(us - 13000)
    const acceleration = (y: number, v: number) => (k * (u - y) - c * v) / mass
    const a1 = acceleration(x, velocity)
    const v2 = velocity + (h * a1) / 2
    const a2 = acceleration(x + (h * velocity) / 2, v2)
    const v3 = velocity + (h * a2) / 2
    const a3 = acceleration(x + (h * v2) / 2, v3)
    const v4 = velocity + h * a3
    const a4 = acceleration(x + h * v3, v4)
    x += (h / 6) * (velocity + 2 * v2 + 2 * v3 + v4)
    velocity += (h / 6) * (a1 + 2 * a2 + 2 * a3 + a4)
  }
  return { time, error, residual: Math.hypot(x, (velocity + alpha * x) / wd) }
}

test('The quiet return hides a raised ridge. It remains a full-credit design under the declared brief.', () => {
  const q = printRun(ridge, true)
  const f = q.face!
  const run = narrow.run(ridge)
  near(f.time * 1000, 9.72919975713)
  near(f.distance, 0.972919975713)
  near(f.actual, 0.465177014127)
  near(f.magnitude, 0.065177014127)
  near(q.residual, 0.007998464574)
  assert.ok(f.error > 0 && f.magnitude > 8 * q.residual)
  assert.ok(Math.abs(q.edge(0.0125).error) < 0.02)
  const coarse = physicalTrace(ridge, 10)
  const fine = physicalTrace(ridge, 1)
  assert.ok(Math.abs(fine.error - f.error) < Math.abs(coarse.error - f.error))
  near(fine.error, f.error, 4e-10)
  near(fine.time, f.time, 5e-7)
  near(fine.residual, q.residual)
  near(mark(run) * 0.12, f.time)
  const live = Object.fromEntries(run.live(mark(run)).map((m) => [m.key, m.value]))
  near(live.print, f.actual)
  near(live.error, f.error)
  near(live.distance, f.distance)
  assert.match(run.caption(mark(run)), /0\.065177 mm above/)
  assert.match(run.decision.evidence, /0\.007998 mm.*0\.065177 mm/)
  assert.equal(run.limits.length, 5)
  assert.equal(score(run, fresh(narrow)).design, 1)
  const wide = ghost()
  const opening = submit(
    'ghost',
    {
      ...fresh(wide),
      values: wide.examples[2].values,
      choice: 1,
      numeric: '16000 N',
      defense: 'Two weighted steps reduced the vibration while adding a short delay.',
      endorsed: true,
    },
    'wide',
    1,
    false,
  )
  const revised = submit(
    'ghost',
    {
      ...revision(opening),
      values: ridge,
      t: mark(run),
      choice: 0,
      numeric: '71.18 Hz',
      defense: 'The return cancels ringing but leaves a 65 µm ridge on the raised face.',
      endorsed: true,
    },
    'ridge',
    1,
    false,
  )
  assert.equal(revised.total, 5)
  assert.equal(revised.pass, true)
  const restored = openSubmission('ghost', JSON.parse(JSON.stringify(revised)))!
  assert.deepEqual(restored, revised)
  assert.equal(mark(narrow.run(restored.draft.values)), restored.draft.t)
})

test('A maximum at the return uses the old target. The replay reports both signed errors at the jump.', () => {
  for (const values of [
    { ...ridge, stiffness: 40, delay: 10, profile: 2 },
    { ...ridge, stiffness: 40, delay: 7, mass: 0.25 },
  ]) {
    const q = printRun(values, true)
    const f = q.face!
    const report = narrow.run(values)
    const t = mark(report)
    assert.equal(f.beforeReturn, true)
    assert.equal(f.time, 0.013)
    near(t * 0.12, 0.013)
    const left = q.edge(0.013 - 1e-12)
    const right = q.edge(0.013)
    assert.equal(left.height, 0.4)
    assert.equal(right.height, 0)
    near(left.actual, right.actual, 2e-10)
    near(f.actual, right.actual)
    near(f.error, right.error - 0.4)
    const p = Object.fromEntries(report.live(t).map((m) => [m.key, m.value]))
    near(p.beforeReturn, f.error)
    near(p.error, right.error)
    near(p.error - p.beforeReturn, 0.4)
    assert.match(report.caption(t), /just before the return.*target falls/)
    assert.ok(!report.live(t - 1e-8).some((m) => m.key === 'beforeReturn'))
    assert.ok(!report.live(t + 1e-8).some((m) => m.key === 'beforeReturn'))
  }
})

test('The face window stays fixed for late commands, single steps and a flat response', () => {
  const early = printRun({ ...ridge, stiffness: 40, delay: 8 }, true)
  assert.equal(early.face!.time, 0.006)
  const beforeSplit = printRun({ ...ridge, stiffness: 120, delay: 10 }, true)
  assert.ok(beforeSplit.face!.time > 0.006 && beforeSplit.face!.time < beforeSplit.delay)
  near(beforeSplit.face!.time, (2 * Math.PI) / beforeSplit.wd)
  const first = printRun({ ...ridge, profile: 0, delay: 2 }, true)
  const second = printRun({ ...ridge, profile: 0, delay: 10 }, true)
  assert.deepEqual(first.face, second.face)
  const tuned = { ...ridge, profile: 2, mass: 0.2, stiffness: 100 }
  const exact = (1000 * Math.PI) / Math.sqrt((100000 / 0.32) * (1 - 0.02 ** 2))
  const flat = printRun({ ...tuned, delay: exact }, true)
  assert.equal(flat.face!.magnitude, 0)
  assert.equal(flat.face!.time, 0.006)
  for (const sign of [-1, 1]) {
    const almost = printRun({ ...tuned, delay: exact + sign * 1e-8 }, true)
    assert.ok(almost.face!.magnitude > 0 && almost.face!.magnitude < 1e-8)
  }
  const original = ghost().run(ridge)
  assert.equal(printRun(ridge).face, null)
  assert.ok(!original.events!.some(([, label]) => label === faceEvent))
  assert.ok(!original.result.some((m) => m.key.startsWith('face')))
})

test('Across the mass, stiffness, command and delay limits, the analytic extrema match integrated motion', () => {
  for (const mass of [0.15, 0.233, 0.4])
    for (const stiffness of [40, 83.5, 120])
      for (const profile of [0, 1, 2])
        for (const delay of profile ? [2, 5.79, 6, 6.01, 8, 10] : [2]) {
          const v = { ...ridge, mass, stiffness, profile, delay }
          const q = printRun(v, true)
          const f = q.face!
          const ref = physicalTrace(v, 1)
          assert.ok(f.time >= 0.006 && f.time <= 0.013)
          near(f.magnitude, Math.abs(f.error))
          near(f.distance, 100 * f.time)
          near(f.time, ref.time, 5.1e-7)
          near(f.error, ref.error, 3e-8)
          near(q.residual, ref.residual, 2e-12)
        }
})

test('Every passing split on the revised slider grid agrees with independently bracketed extrema', () => {
  let passing = 0,
    above = 0,
    seenAtLastSample = 0
  const z = 0.02
  const ratio = Math.sqrt(1 - z * z)
  for (let hundredths = 15; hundredths <= 40; hundredths++) {
    const mass = hundredths / 100
    for (let stiffness = 40; stiffness <= 120; stiffness++) {
      const w = Math.sqrt((stiffness * 1000) / (mass + 0.12))
      const wd = w * ratio
      const alpha = z * w
      // Half-angle identities determine which settings to check, independently
      // of the production envelope. Hold calibration and service load fixed.
      const decay = Math.exp(-alpha * 0.013)
      const pair = Math.hypot(1 - decay, 2 * Math.sqrt(decay) * Math.sin((wd * 0.013) / 2))
      for (const profile of [1, 2])
        for (let tick = 200; tick <= 600; tick++) {
          const d = tick / 100000
          const u = Math.exp(-alpha * d)
          const b = profile === 1 ? 1 : u
          const single = Math.hypot(b - u, 2 * Math.sqrt(b * u) * Math.cos((wd * d) / 2))
          const residual = (0.4 * single * pair) / (ratio * (1 + b))
          if (residual > 0.008) continue
          passing++
          const q = printRun({ ...ridge, mass, stiffness, profile, delay: tick / 100 }, true)
          near(q.residual, residual)
          assert.ok(q.residual <= 0.008 && q.duration <= 0.019 && q.settle <= 0.021)
          const phase = Math.acos(z)
          const response = (t: number) => Math.exp(-alpha * t) * Math.sin(wd * t + phase)
          const error = (t: number) =>
            Math.abs((0.4 * (response(t) + b * response(t - d))) / (ratio * (1 + b)))
          const speedSign = (t: number) => u * Math.sin(wd * t) + b * Math.sin(wd * (t - d))
          // A 1.4 ms bracket is shorter than the smallest possible half-period.
          const points = [0.006, 0.013]
          for (let i = 0; i < 5; i++) {
            let lo = 0.006 + 0.0014 * i,
              hi = lo + 0.0014
            if (speedSign(lo) * speedSign(hi) > 0) continue
            for (let j = 0; j < 46; j++) {
              const mid = (lo + hi) / 2
              if (speedSign(lo) * speedSign(mid) <= 0) hi = mid
              else lo = mid
            }
            points.push((lo + hi) / 2)
          }
          const at = points.reduce((a, t) => (error(t) > error(a) ? t : a))
          near(q.face!.magnitude, error(at))
          near(q.face!.time, at)
          // Use 20 µm to compare detection methods only. It is not a face limit.
          if (error(at) > 0.02) above++
          if (error(0.0125) > 0.02) seenAtLastSample++
        }
    }
  }
  assert.deepEqual(
    { passing, above, seenAtLastSample },
    { passing: 16265, above: 6995, seenAtLastSample: 28 },
  )
})
