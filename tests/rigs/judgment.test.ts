import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig, type Values } from '../../src/rigs'
import { carriageTrial, fitLimits, printBudget, toleranceStack, trialEvidence } from '../../src/rigs/judgment'

const near = (x: number, z: number, e = 1e-9) =>
  assert.ok(Math.abs(x - z) <= e * Math.max(1, Math.abs(z)), x + ' vs ' + z)

test('Fits • direct corner checks and equal-coefficient scaling', () => {
  for (const T of [0, 20, 60, 80]) {
    const z = fitLimits(0.04, 0.00002, 0.03995, 0.00008, T)
    const corners = [39.98, 40.02].flatMap((a) =>
      [39.87, 40.03].map((b) => a - b + (a * 23 - b * 80) * (T - 20) * 1e-6),
    )
    near(z.min * 1e3, Math.min(...corners))
    near(z.max * 1e3, Math.max(...corners))
    const match = fitLimits(0.04, 0.00002, 0.03995, 0.00008, T, 23e-6)
    near(match.nominal * 1000, 0.05 * (1 + 23e-6 * (T - 20)))
  }
  assert.throws(() => fitLimits(0.01, 0.011, 0.008, 0.001, 20), RangeError)
})

test('Stack • frame and two independent strips, separate gauge correction', async () => {
  const v = (await loadRig('12-02')).defaults
  const z = toleranceStack(v)
  near(z.min * 1e3, 0.1)
  near(z.max * 1e3, 0.42)
  near(z.corrected * 1e3, 0.11)
  near(z.lower * 1e3, 0.09)
  near(z.upper * 1e3, 0.13)
  assert.equal(z.lot, 'within')
  assert.equal(z.part, 'overlap')
  assert.equal(toleranceStack({ ...v, uncertainty: 0.005 }).part, 'within')
  assert.equal(toleranceStack({ ...v, strip: 0.05 }).lot, 'overlap')
  assert.ok(!toleranceStack({ ...v, reading: 0.54 }).consistent)
  assert.equal(toleranceStack({ ...v, reading: 0.56 }).part, 'outside')
})

test('Print • independent wall and clearance budgets, full pitches only', async () => {
  const r = await loadRig('12-03'),
    z = printBudget(r.defaults)
  near(z.width * 1e3, 39.7005)
  near(z.gap.min * 1e3, 0.1995)
  near(z.gap.max * 1e3, 0.3995)
  near(z.wall * 1e3, 1.71025)
  near(z.margin * 1e3, -0.08975)
  near(printBudget({ ...r.defaults, bead: 0.4 }).margin * 1e3, 0.11025)
  assert.throws(() => r.solve({ paths: 4.2 }), RangeError)
})

test('Validation • hold fixture data fixed, screen the proposal and sweep uncertainty corners', async () => {
  const r = await loadRig('12-04'),
    a = r.challenge!.answer,
    b = r.challenge!.alternate
  assert.ok(!trialEvidence(r.defaults).consistent)
  near(trialEvidence(a).maxError * 1000, 0.001224)
  near(trialEvidence({ ...a, cad: 40.4, tolerance: 0.15 }).maxError, trialEvidence(a).maxError)
  assert.ok(!r.challenge!.check({ ...r.defaults, cad: 39.9 }).pass)
  near(carriageTrial(a).min * 1000, 0.10421034)
  near(carriageTrial(b).min * 1000, 0.10860908925)
  for (const v of [a, b]) {
    const z = carriageTrial(v)
    const gaps: number[] = []
    for (const temperature of [20, v.hot])
      for (const frame of [39.98, 40.02]) {
        for (const sign of [-1, 1])
          for (const rate of [77, 83]) {
            const printed = v.cad * (1 - 0.005) + v.tolerance * sign
            gaps.push(frame - printed + ((frame * 23 - printed * rate) * (temperature - 20)) / 1e6)
          }
      }
    near(z.min * 1000, Math.min(...gaps))
    near(z.max * 1000, Math.max(...gaps))
  }
  assert.ok(!r.challenge!.check({ ...b, cad: 39.9 }, true).pass)
  assert.ok(r.solve(b).warning?.includes('extrapolation'))
})

test('Validation • invert each fixture reading before combining calibration and production bounds', async () => {
  const r = await loadRig('12-04'),
    c = r.challenge!,
    sample = trialEvidence(c.answer)
  near(sample.lower * 1e6, 77.25213890286864)
  near(sample.upper * 1e6, 83.54302969300453)
  for (const row of sample.rows) {
    // Directly expand both physical widths at each inferred coefficient.
    const change = (a: number) => 40 * (1 + 23e-6 * (row.T - 20)) - 39.74 * (1 + a * (row.T - 20)) - 0.26
    near(change(row.lower), row.reading * 1000 + 0.005, 1e-12)
    near(change(row.upper), row.reading * 1000 - 0.005, 1e-12)
    assert.ok(row.lower <= sample.lower && row.upper >= sample.upper)
  }
  for (const limit of [sample.lower, sample.upper]) {
    assert.ok(trialEvidence({ ...c.answer, alpha: limit * 1e6 }).consistent)
  }
  for (const other of [sample.lower * 1e6 - 0.001, sample.upper * 1e6 + 0.001]) {
    assert.equal(trialEvidence({ ...c.answer, alpha: other }).consistent, false)
  }
  const trials: [Values, number][] = [
    [c.answer, 0.0985726002919],
    [{ ...c.answer, cad: 39.89 }, 0.1085570444177],
    [c.alternate, 0.10086498207335],
    [{ ...c.alternate, cad: 39.88 }, 0.11086234274635],
  ]
  for (const [trial, target] of trials) {
    const x = carriageTrial(trial)
    near(x.wide.min * 1e3, target)
    assert.ok(x.wide.min < x.min)
    near(x.wide.max, x.max)
    const gaps: number[] = []
    for (let T = 20; T <= trial.hot; T++)
      for (const frame of [39.98, 40.02])
        for (const allowance of [-trial.tolerance, trial.tolerance])
          for (const nominal of [sample.lower, sample.upper])
            for (const variation of [-3e-6, 3e-6]) {
              const width = trial.cad * 0.995 + allowance
              gaps.push(frame * (1 + 23e-6 * (T - 20)) - width * (1 + (nominal + variation) * (T - 20)))
            }
    near(x.wide.min * 1000, Math.min(...gaps))
    near(x.wide.max * 1000, Math.max(...gaps))
    assert.throws(() => x.at(19), RangeError)
  }
  assert.ok(c.check(c.answer).pass)
  assert.match(r.solve(c.answer).feedback, /ungraded check/)
  assert.match(r.solve(c.answer).feedback, /0\.098573 mm/)
  assert.match(c.tradeoff, /0\.10856 mm/)
})
