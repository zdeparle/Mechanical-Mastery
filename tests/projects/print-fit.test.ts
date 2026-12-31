import assert from 'node:assert/strict'
import test from 'node:test'
import { compareDesign } from '../../src/projects/comparison'
import { crestNumbers, crestPair, fitRelease, ghost, residualText } from '../../src/projects/ghost'
import type { Report } from '../../src/projects/types'

const near = (actual: number, expected: number, tolerance = 1e-10) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} vs ${expected}`)
const readings = (report: Report) => Object.fromEntries(report.result.map((m) => [m.key, m.value]))
const forceData = (report: Report) => report.tables.find((t) => t.title.startsWith('Separate force test'))
const modeKeys = ['fn', 'fd', 'peak', 'decay']

test('Rounded fit error keeps the direction of the miss at the 8 µm limit', () => {
  const c = ghost()
  const v = { ...c.start, fitHz: 100.5, fitZ: 1.91 }
  const report = c.run(v)
  const rms = readings(report).rms
  near(rms, 0.008002193, 1e-9)
  assert.equal(report.limits[0].pass, false)
  assert.equal(residualText(rms, 5), 'just over 0.008')
  const comparison = compareDesign(c, v, report, { revised: false, values: c.start })
  assert.equal(comparison.data.rows[0].at(-1), 'just over 0.008')
  assert.equal(residualText(0.007998, 5), 'just under 0.008')
  assert.equal(residualText(0.008, 5), '0.00800')
})

test('Each pair of printed crests recovers the original damping and frequency within the fit allowance', () => {
  const c = ghost()
  const r = c.run(c.start)
  const [initial, ...later] = r.tables[0].rows
  assert.deepEqual(
    later.map(([n]) => n),
    [...crestNumbers],
  )
  for (const [n, elapsed, height] of later) {
    const delta = Math.log(Number(initial[2]) / Number(height)) / Number(n)
    const zeta = delta / Math.hypot(2 * Math.PI, delta)
    const damped = Number(n) / (Number(elapsed) * 1e-3)
    const natural = damped / Math.sqrt(1 - zeta ** 2)
    near(zeta, 0.02, 2e-6)
    near(natural, Math.sqrt(80000 / 0.2) / (2 * Math.PI), 0.00026)
    assert.ok(fitRelease(natural, zeta * 100).rms < 0.000014)
    // Round to the actual slider increments and repeat the calibration.
    const q = c.run({ ...c.start, fitHz: Math.round(10 * natural) / 10, fitZ: Math.round(1000 * zeta) / 10 })
    assert.equal(q.limits[0].pass, true)
    assert.equal(q.limits[1].pass, false)
  }
})

test('Like-numbered crests separate amplitude loss from timing drift, including a crest outside the record', () => {
  for (const n of crestNumbers) {
    for (const z of [0.5, 2, 8]) {
      const slow = crestPair(65, z, n)
      const fast = crestPair(140, z, n)
      assert.deepEqual(slow.observed, fast.observed)
      near(slow.fitted.height, fast.fitted.height)
      near(slow.fitted.time / fast.fitted.time, 140 / 65)
      for (const { observed, fitted, initial } of [slow, fast]) {
        const decrement = Math.log(initial / fitted.height) / n
        near(decrement / Math.hypot(decrement, 2 * Math.PI), z / 100)
        if (z === 2) near(fitted.height, observed.height)
        else assert.equal(fitted.height < observed.height, z > 2)
      }
    }
  }
  const slow = crestPair(65, 8, 12)
  assert.ok(slow.observed.time < 0.12 && slow.fitted.time > 0.12)
  const v = crestPair(92, 4, 8)
  const atSameTime = fitRelease(92, 4).at(v.observed.time).guess
  assert.ok(Math.abs(v.fitted.height - atSameTime) > 0.05)
  for (const count of [0, -1, 1.5, 13, NaN, Infinity])
    assert.throws(() => crestPair(92, 4, count), RangeError)
  assert.throws(() => crestPair(64.999, 4, 8), RangeError)
  assert.throws(() => crestPair(92, 8.001, 8), RangeError)
})

test('Only a passing calibration exposes the actual mode. A later edit hides it without changing the drive.', () => {
  for (const revised of [false, true]) {
    const c = ghost(revised)
    const v = { ...c.start, fitHz: 100.7, fitZ: 2 }
    const ref = c.run(v)
    const a = readings(ref)
    assert.ok(modeKeys.every((key) => key in a))
    assert.ok(forceData(ref))
    for (const wrong of [
      c.start,
      { ...v, fitHz: 99.9 },
      { ...v, fitZ: 3 },
      { ...v, fitZ: 0.5, fitHz: 140 },
    ]) {
      const trial = c.run(wrong)
      const b = readings(trial)
      assert.equal(trial.limits[0].pass, false)
      assert.ok(modeKeys.every((key) => !(key in b)))
      assert.equal(forceData(trial), undefined)
      assert.deepEqual(trial.limits.slice(1), ref.limits.slice(1))
      for (const key of ['residual', 'duration', 'settle', 'clamp', ...(revised ? ['faceError'] : [])])
        assert.equal(a[key], b[key])
      const comparison = compareDesign(c, wrong, trial, { values: v, revised }, ref)
      assert.ok(!comparison.data.rows.some(([name]) => String(name).includes('Hz')))
    }
    const altered = c.run({ ...v, mass: 0.4, stiffness: 40 })
    assert.notEqual(readings(altered).fn, a.fn)
    assert.deepEqual(altered.tables[0], ref.tables[0])
    assert.deepEqual(altered.tables[3], ref.tables[3])
    assert.equal(readings(altered).fitfd, a.fitfd)
    assert.equal(readings(altered).rms, a.rms)
  }
})

test('A direct sinusoidal force probes dynamic stiffness independently of the programmed command', () => {
  for (const revised of [false, true]) {
    const c = ghost(revised)
    for (const mass of [0.15, 0.2, 0.4]) {
      for (const stiffness of [40, 80, 120]) {
        const v = { ...c.start, fitHz: 100.65, fitZ: 2, mass, stiffness }
        const r = c.run(v)
        const m = mass + (revised ? 0.12 : 0)
        const k = stiffness * 1000
        const damping = 2 * 0.02 * Math.sqrt(k * m)
        const amplitude = (hz: number) => {
          const w = 2 * Math.PI * hz
          return 1000 / Math.hypot(k - m * w ** 2, w * damping)
        }
        const { fn, fd, peak } = readings(r)
        assert.ok(peak < fd && fd < fn)
        near(peak, Math.sqrt(k / m - 0.5 * (damping / m) ** 2) / (2 * Math.PI))
        for (const f of [peak - 0.0001, peak + 0.0001, fd, fn]) assert.ok(amplitude(f) < amplitude(peak))
        const rows = forceData(r)!.rows
        for (const [, hz, displacement] of rows) near(Number(displacement), amplitude(Number(hz)), 5e-7)
        for (const profile of [1, 2]) {
          const split = c.run({ ...v, profile, delay: 4.97 })
          assert.deepEqual(forceData(split), forceData(r))
          assert.notEqual(readings(split).residual, readings(r).residual)
        }
      }
    }
  }
})
