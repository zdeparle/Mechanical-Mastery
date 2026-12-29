/** Independent scalar checks. Use SI or explicitly converted chart units.
 * No rig helpers here, only the public interactive evaluation as the system
 * under test. The 24 comparison choices and 24 probes are hand keyed. */
import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig, type Values } from '../../src/rigs'
import {
  evaluate,
  assess,
  checked,
  justified,
  emptyDecision,
  numericalFeedback,
  probeFeedback,
  decisionFeedback,
} from '../../src/design/evaluate'
import { station } from '../../src/design/moment'
import { validAssessment } from '../../src/design/schema'
import type { Disposition, Selection } from '../../src/design/schema'

function near(x: number, y: number, tol = 1e-8) {
  assert.ok(Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) < tol, x + ' differs from ' + y)
}

function corner(v: Values) {
  const w = Math.sqrt((1000 * v.stiffness) / v.mass),
    d = v.delay / 1e3,
    z = v.damping
  const free = w * Math.sqrt(1 - z ** 2),
    omega = 2 * Math.PI * v.frequency
  assert.equal(v.profile, 2)
  const weight = 1 / (1 + Math.exp(z * w * d))
  // Two equal phasor lengths at the instant of the final command.
  const corner = (800 * weight * Math.abs(Math.cos(0.5 * free * d))) / Math.sqrt(1 - z ** 2)
  // The forced amplitude uses the undiminished weights. Sum their
  // squares and cross term independently of the solver's complex form.
  const vector = Math.sqrt(weight ** 2 + (1 - weight) ** 2 + 2 * weight * (1 - weight) * Math.cos(omega * d))
  const magnitude =
    (1e6 * v.force * vector) /
    Math.hypot(1000 * v.stiffness - v.mass * omega ** 2, 2 * z * v.mass * w * omega)
  return { corner, magnitude }
}
const chamber = (v: Values) => {
  const nR = 0.05 * 8.31446261815324
  const hot = nR * v.hot * Math.log(v.ratio)
  const cold = nR * v.cold * Math.log(v.ratio)
  const unrecovered = (nR * 2.5 * (v.hot - v.cold) * (100 - v.recovery)) / 100
  return { available: (hot - cold) / 0.42 - hot - unrecovered, peak: (nR * v.hot) / 1.2 }
}
function loop(v: Values) {
  // Solve for branch drop by summing branch laws. Use Q in L/min.
  const conductance = 1 / Math.sqrt(v.lossA) + 1 / Math.sqrt(v.lossB) + v.bypass / 100 / Math.sqrt(0.18)
  const split = (12 * (v.speed / 100) ** 2) / (1 + 0.05 * conductance ** 2)
  return { split, B: Math.sqrt(split / v.lossB) }
}
function storageSlope(v: Values) {
  const area = (200 + 0.8 * v.fins) / 1e4
  const dT = (T: number) =>
    (v.power -
      v.h * area * (T - v.ambient) -
      v.emissivity * 0.02 * 5.670374419e-8 * ((T + 273.15) ** 4 - (v.ambient + 273.15) ** 4)) /
    60
  // Independent explicit midpoint integration instead of step-doubled RK4.
  let T = v.start
  const h = v.duration / 25000
  for (let i = 0; i < 25000; i++) T += h * dT(T + (h * dT(T)) / 2)
  return dT(T)
}

function answer(id: string, v: Values, changed: boolean) {
  switch (id) {
    case '01-04': {
      const time = v.release + Math.sqrt((2 * v.height) / 9.81)
      assert.ok(time > 3)
      const x = 3 - (time - 3) / 2
      return 1000 * (changed ? x - 2.65 : 2.85 - x)
    }
    case '02-04': {
      const { v1, v2, v3 } = v
      const peak = Math.max(...[v1, v2, v3].map(Math.abs))
      const ramp = (Math.max(...[v1, v2 - v1, v3 - v2, v3].map(Math.abs)) * 4) / v.duration
      return changed ? 0.85 - peak : 0.7 - ramp
    }
    case '03-04': {
      assert.equal(v.profile, 2)
      return changed ? 90 - (Math.PI * v.mass * v.speed) / (2 * v.duration) : 520 - 500 * v.speed * v.duration
    }
    case '04-04': {
      const tip = (800 * 4 - 200 * 2 - 600 * v.position) / v.height
      return (changed ? Math.min(0.55 * 800, tip) : tip) - 300
    }
    case '05-04': {
      const D = v.outer * 1e-3,
        d = (D * v.bore) / 100
      const J = (Math.PI / 32) * (D ** 4 - d ** 4)
      const theta = (v.torque * v.length) / (v.modulus * 1e9 * J)
      return changed
        ? 2700 - ((7800e3 * v.length * Math.PI) / 4) * (D ** 2 - d ** 2)
        : 2 - (theta * 180) / Math.PI
    }
    case '06-04': {
      const a = 400e-6
      const dim = Math.min(v.height, 400 / v.height) * 1e-3
      const I = (a * dim ** 2) / 12
      const critical = (Math.PI ** 2 * 200e9 * I) / (changed ? 4 : 2) ** 2
      return changed ? critical / 1.5 : critical / 1000 - 4.5
    }
    case '07-04':
      return changed ? 25 - corner(v).magnitude : 6 - corner(v).corner
    case '08-04': {
      const preload = v.torque / (0.2 * (1 + ((changed ? -1 : 1) * v.scatter) / 100) * 0.01)
      const shared = v.fraction * v.maximum * 1000
      return changed ? 360 - (preload + shared) / 58 : (preload + shared) / 1000 - v.maximum - 0.5
    }
    case '09-04':
      return changed ? 220 - chamber(v).peak : chamber(v).available
    case '10-04':
      return changed ? loop(v).B - 4 : loop(v).split - 4.32
    case '11-04':
      return changed ? storageSlope(v) : -v.h * 0.05
    case '12-04': {
      const body = v.cad * 0.995
      if (changed) return 1000 * ((body - 0.05 - 36.2) / 2 - 1.6)
      const hotGap = 39.98 * (1 + 23e-6 * 40) - (body + 0.08) * (1 + (v.alpha + 3) * 1e-6 * 40)
      return 1000 * (hotGap - 0.1)
    }
    default:
      throw Error(id)
  }
}

// Unit, multiplier from display value to an equivalent answer with explicit
// dimensions, and the two hand-set alternate controls for a second pass.
type Conversion = [unit: string, multiplier: number]
type TestCase = [
  key: string,
  field: string,
  first: number,
  second: number,
  initial: Conversion,
  revision: Conversion,
]
const book: Record<string, TestCase> = {
  '01-04': ['babc', 'release', 2.95, 2.9, ['cm', 0.1], ['m', 0.001]],
  '02-04': ['baab', 'v1', 0.64, 0.72, ['mm/s²', 1000], ['km/h', 3.6]],
  '03-04': ['abca', 'duration', 0.51, 0.53, ['m', 0.001], ['kN', 1e-3]],
  '04-04': ['babc', 'position', 3.25, 3.3, ['kN', 0.001], ['mN', 1e3]],
  '05-04': ['baac', 'outer', 23.5, 31.5, ['rad', Math.PI / 180], ['kg', 0.001]],
  '06-04': ['aaca', 'height', 17.5, 19.5, ['N', 1e3], ['kN', 1e-3]],
  '07-04': ['baba', 'delay', 4.96, 5.54, ['mm', 0.001], ['nm', 1e3]],
  '08-04': ['bacb', 'torque', 23.5, 27.5, ['N', 1e3], ['Pa', 1e6]],
  '09-04': ['baab', 'hot', 595, 630, ['kJ', 0.001], ['Pa', 1e3]],
  '10-04': ['abca', 'speed', 96, 108, ['cm', 1e2], ['m³/s', 1 / 60000]],
  '11-04': ['babc', 'h', 23.5, 16, ['K/min', 60], ['°F/s', 1.8]],
  '12-04': ['abab', 'cad', 39.89, 39.88, ['m', 1e-6], ['mm', 1e-3]],
}

for (const [id, [key, field, first, second, conversion, revision]] of Object.entries(book)) {
  for (const changed of [false, true])
    test(
      id +
        ' ' +
        (changed ? 'changed' : 'initial') +
        ' · independent quantity, choice and acceptable alternative',
      async () => {
        const r = await loadRig(id)
        const base = changed ? r.challenge!.alternate : r.challenge!.answer
        const [unit, factor] = changed ? revision : conversion
        for (const values of [base, { ...base, [field]: changed ? second : first }]) {
          const e = evaluate(r, values, changed),
            k = Number(changed)
          assert.ok(e.a.feasible, e.a.reason)
          if (base === values) assert.equal(e.preferred, key[k])
          assert.equal(e.probe.correct, key[2 + k])
          const target = answer(id, e.b.values, changed)
          near(target, e.quantity.target)
          assert.notDeepEqual(e.a.values, e.b.values)
          const full = {
            choice: e.preferred,
            probe: e.probe.correct,
            numeric: String(target * factor) + ' ' + unit,
          }
          const s = assess(e, full)
          assert.equal(justified(s), true, JSON.stringify(s))
          assert.ok(validAssessment(s))
          assert.equal(checked(s), 3)
          assert.deepEqual(e.a.values, s.values)
          assert.match(numericalFeedback(e, s), /Within tolerance/)
          assert.ok(probeFeedback(e, s).length > 25)
          assert.ok(decisionFeedback(e, s).includes(e.priority.explanation))
          assert.ok(station(r.id, e.a, s.at).length >= 3)
          assert.equal(checked(assess(e, emptyDecision())), 0)
          for (const choice of ['a', 'b', 'equal', 'reject'] as Disposition[]) {
            const grade = assess(e, { ...full, choice })
            assert.equal(checked(grade), choice === e.preferred ? 3 : 2)
            assert.equal(justified(grade), choice === e.preferred)
          }
          for (const probe of ['a', 'b', 'c'] as Selection[]) {
            const grade = assess(e, { ...full, probe })
            assert.equal(checked(grade), probe === e.probe.correct ? 3 : 2)
            assert.ok(probeFeedback(e, grade).includes(e.probe.options[e.probe.correct][1]))
          }
          for (const numeric of [
            'nonsense',
            '0.1 A',
            '1 J/K',
            'NaN',
            '',
            String(target + 1.01 * e.quantity.tolerance),
          ]) {
            const grade = assess(e, { ...full, numeric })
            assert.equal(checked(grade), 2)
            assert.ok(!justified(grade))
            assert.ok(numericalFeedback(e, grade).trim())
          }
          for (const sign of [1, -1])
            assert.ok(
              assess(e, { ...full, numeric: String(e.quantity.target + sign * e.quantity.tolerance) })
                .calculation,
            )
        }
      },
    )
}
