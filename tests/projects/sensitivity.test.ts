import test from 'node:test'
import assert from 'node:assert/strict'
import { lift, liftReserve, sections } from '../../src/projects/rover'
import { certifySpacing, ghost, spacingTrial } from '../../src/projects/ghost'
import { cameraBounds, coolingCase, fanTrials, studioAllowance } from '../../src/projects/cooling'
import { cases, invalidReason, fresh } from '../../src/projects/review'
import { sensitivity } from '../../src/projects/sensitivity'
import type { Values } from '../../src/projects/types'

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, a + ' vs ' + b)
test('Line reserve · reconstruct both cutoff forces directly in N and mm from all eight submitted sections', () => {
  for (const revised of [false, true])
    for (let i = 0; i < 4; i++) {
      const z = lift(i, revised),
        r = liftReserve(i, revised)
      const [b, h] = sections[i],
        L = 3000,
        I = (b * h ** 3) / 12,
        w = z.w / 1000
      const fromStress = (4 * ((30 * 2 * I) / h - (w * L * L) / 8)) / L - 500
      const fromSag = (48 * 200000 * I * 2) / L ** 3 - (5 * w * L) / 8 - 500
      near(fromStress - z.tension, r.stress)
      near(fromSag - z.tension, r.sag)
      near(r.extra, revised ? 35.2 : 39.2)
      assert.equal(r.governs, fromStress < fromSag ? 'stress' : 'sag')
      near(r.margin, Math.min(fromStress, fromSag) - 152 * (revised ? 10.1 : 12.1))
      assert.equal(
        sensitivity(cases.rover(revised), { section: i }).outcome,
        r.margin >= 0 ? 'covered' : 'miss',
      )
    }
})

/** Recover the envelope from two signed samples of the response shifted
 * by a quarter damped cycle. The actual delay differs from the programmed
 * value and the step weights remain fixed.
 */
function residual(v: Values, revised: boolean, offset: number) {
  const w = Math.sqrt((1000 * v.stiffness) / (v.mass + (revised ? 0.12 : 0)))
  const alpha = 0.02 * w,
    b = Math.sqrt(w * w - alpha * alpha)
  const d = v.profile ? v.delay / 1000 : 0
  const dt = d ? d + offset / 1000 : 0
  const first = v.profile === 0 ? 1 : v.profile === 1 ? 0.5 : 1 / (1 + Math.exp(-alpha * d))
  const q = (t: number) => Math.exp(-alpha * t) * (Math.cos(b * t) + (alpha / b) * Math.sin(b * t))
  const edge = (t: number) => 0.4 * (first * q(t + dt) + (1 - first) * q(t))
  const sample = (t: number) => (revised ? edge(t + 0.013) - edge(t) : edge(t))
  const quarter = Math.PI / (2 * b)
  return Math.hypot(sample(0), sample(quarter) * Math.exp(alpha * quarter))
}

test('Controller timing · every reported timing miss has a witness, every guarantee bounds independently reconstructed errors', () => {
  let covered = 0,
    missed = 0
  for (const revised of [false, true]) {
    const c = ghost(revised)
    for (const mass of [0.15, 0.18, 0.2, 0.23, 0.27, 0.32, 0.4])
      for (const stiffness of [40, 74, 76, 80, 100, 120]) {
        const delay =
          Math.round(
            (1e5 * Math.PI) /
              Math.sqrt(((1000 * stiffness) / (mass + (revised ? 0.12 : 0))) * (1 - 0.02 ** 2)),
          ) / 100
        if (delay > 10) continue
        for (const profile of [0, 1, 2]) {
          const v = { ...c.start, profile, mass, stiffness, delay }
          const result = certifySpacing(v, revised)
          const assessment = sensitivity(c, v)
          assert.equal(result.outcome, assessment.outcome)
          assert.doesNotMatch(assessment.steps.join(' '), /NaN|undefined|Infinity/)
          if (result.outcome === 'miss') {
            missed++
            const trial = result.witness
            near(trial.residual, residual(v, revised, trial.errorMs))
            assert.ok(trial.residual > 0.008 || trial.spacing > 0.006)
          } else if (result.outcome === 'covered') {
            covered++
            assert.ok(result.upper <= 0.008)
            assert.ok(result.worstDuration <= (revised ? 0.019 : 0.006) + 1e-14)
          }
          for (let i = -20; i <= 20; i++) {
            const offset = i * 0.0025
            const actual = residual(v, revised, offset)
            const trial = spacingTrial(v, revised, offset)
            near(actual, trial.residual, 2e-12)
            if (result.outcome === 'covered') assert.ok(actual <= result.upper + 1e-12)
          }
        }
      }
  }
  assert.ok(covered > 10 && missed > 30)
})

test('A coarse bound can cross the threshold for a passing design. A late command at the exact deadline is a genuine counterexample.', () => {
  const c = ghost(true)
  const v = { ...c.start, mass: 0.15, stiffness: 76, profile: 1, delay: 5.92 }
  const proof = certifySpacing(v, true)
  assert.equal(proof.outcome, 'covered')
  assert.equal(proof.pieces, 16)
  near(proof.upper!, 0.007751475126985065)
  assert.match(sensitivity(c, v).steps[1], /16 equal timing intervals/)
  const exact = { ...v, stiffness: 74, delay: 6 }
  const miss = certifySpacing(exact, true)
  assert.equal(miss.outcome, 'miss')
  assert.equal(miss.witness?.errorMs, 0.05)
  assert.equal(miss.witness?.timeOk, false)
  assert.throws(() => spacingTrial(exact, true, 0.05001), RangeError)
})

test('Heat input · every inverted allowance reaches 55 °C at its warm corner and a slightly higher input fails', () => {
  for (const revised of [false, true]) {
    const c = coolingCase(revised)
    const works: number[] = []
    for (const q of fanTrials(revised)) {
      const v = { ...c.start, repair: q.repair, speed: q.level }
      const result = studioAllowance(v, revised)
      const warm = cameraBounds(v, revised)[2]
      const airflow =
        1000 * (q.level / 20) * Math.sqrt(60 / (250000 + (revised && q.repair !== 2 ? 1500000 : 350000)))
      const external = 10 / (4.5 + 17.5 * Math.sqrt(airflow / 10))
      const T = (heat: number) => q.ambient + 0.5 + (heat + 0.5) * (q.R + 0.02 + external)
      near(T(result.maximum), 55)
      assert.ok(T(result.maximum + 1e-7) > 55)
      assert.ok(T(result.maximum - 1e-7) < 55)
      near(result.warm, warm.module)
      assert.equal(result.margin >= 0, warm.module <= 55)
      assert.equal(sensitivity(c, v).outcome, warm.module <= 55 ? 'covered' : 'miss')
      if (warm.module <= 55) works.push(q.level * 5)
    }
    assert.deepEqual(works, revised ? [] : [55, 60, 65, 70, 75, 80, 85, 90, 95, 100])
  }
})

test('Quantities distinguish conductance and angular frequency from their requested units', () => {
  const hot = coolingCase()
  const rpm = ghost(true)
  assert.match(
    invalidReason(hot.run(hot.start), { ...fresh(hot), choice: 0, numeric: '2 W/K' }),
    /conductance/,
  )
  assert.match(
    invalidReason(rpm.run(rpm.start), { ...fresh(rpm), choice: 0, numeric: '447 rad\/s' }),
    /complete cycles/,
  )
})
