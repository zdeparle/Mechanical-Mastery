import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig, gearPair, type Values } from '../../src/rigs'
import { fixed, digits, readable } from '../../src/rigs/format'
import { sledBoundary } from '../../src/rigs/forces'
import { stage } from '../../src/rigs/statics'
import { beamCut, mast } from '../../src/rigs/beams'
import { inputShape } from '../../src/rigs/vibration'
import { cylinder, gasProcess, twoLeg } from '../../src/rigs/thermo'
import { pipeLeg } from '../../src/rigs/fluids'
import { trialEvidence } from '../../src/rigs/judgment'

// Each row changes one independent design variable in two different briefs.
// The final pair tests an easier or different load case with the reference design.
type ChallengeSample = [
  design: string,
  originalFit: number,
  changedFit: number,
  originalMiss: number,
  changedMiss: number,
  required: string,
  overwritten: number,
]
const cases: Record<string, ChallengeSample> = {
  '01-04': ['release', 2.95, 2.9, 2.25, 2.25, 'sensor', 0],
  '02-04': ['v1', 0.64, 0.72, 0.63, 0.7, 'duration', 4.5],
  '03-04': ['duration', 0.51, 0.53, 0.25, 0.25, 'mass', 14],
  '04-04': ['position', 3.25, 3.3, 4, 4, 'push', 290],
  '05-04': ['outer', 23.5, 31.5, 23, 29, 'torque', 90],
  '06-04': ['height', 17.5, 19.5, 10, 19, 'length', 1.9],
  '07-04': ['delay', 4.96, 5.54, 2, 2, 'frequency', 100],
  '08-04': ['torque', 23.5, 27.5, 15, 27, 'minimum', 3],
  '09-04': ['hot', 595, 630, 650, 650, 'cold', 325],
  '10-04': ['speed', 96, 108, 110, 110, 'lossA', 0.13],
  '11-04': ['h', 23.5, 16, 23, 14, 'duration', 120],
  '12-04': ['cad', 39.89, 39.88, 39.91, 39.9, 'hot', 65],
}
// Use measured quantities from the model to keep the alternate-design prose
// consistent when a reference setting or a material parameter changes.
type Evidence = [metric: string, places: number, scale?: number]
const evidence: Record<string, [Evidence, Evidence]> = {
  '01-04': [
    ['miss', 0, 1000],
    ['miss', 0, 1000],
  ],
  '02-04': [
    ['error', 0],
    ['error', 0],
  ],
  '03-04': [
    ['peak', 2],
    ['peak', 2],
  ],
  '04-04': [
    ['tip', 0],
    ['left', 1],
  ],
  '05-04': [
    ['twist', 3],
    ['twist', 3],
  ],
  '06-04': [
    ['critical', 3],
    ['critical', 3],
  ],
  '07-04': [
    ['residual', 5],
    ['residual', 5],
  ],
  '08-04': [
    ['peak', 2],
    ['peak', 2],
  ],
  '09-04': [
    ['efficiency', 2],
    ['peak', 2],
  ],
  '10-04': [
    ['B', 3],
    ['B', 3],
  ],
  '11-04': [
    ['error', 3],
    ['T', 2],
  ],
  '12-04': [
    ['min', 5],
    ['max', 5],
  ],
}
for (const [id, [design, fit, revisedFit, miss, revisedMiss, required, overwritten]] of Object.entries(cases)) {
  test(id + ' accepts alternatives, detects missed constraints and rejects the wrong brief', async () => {
    const r = await loadRig(id),
      c = r.challenge
    assert.ok(c)
    for (const changed of [false, true]) {
      const answer = changed ? c.alternate : c.answer
      const trial = { ...answer, [design]: changed ? revisedFit : fit }
      assert.notEqual(trial[design], answer[design])
      for (const control of r.controls) {
        const tick = (trial[control.key] - control.min) / control.step
        assert.ok(
          Math.abs(tick - Math.round(tick)) < 1e-7,
          'Cannot set ' + control.label + ' with the control.',
        )
      }
      const [key, places, scale = 1] = evidence[id][changed ? 1 : 0]
      const reading = r.solve(trial).metrics.find((m) => m.key === key)!
      const quoted = fixed(Math.abs(reading.value) * scale, places)
      assert.ok(c.tradeoff.includes(quoted), id + ' tradeoff needs ' + quoted + ' for ' + key)
      const score = c.check(trial, changed)
      assert.ok(score.pass, score.reason)
      for (const invalid of [
        { ...answer, [design]: changed ? revisedMiss : miss },
        { ...answer, [required]: overwritten },
        changed ? c.answer : c.alternate,
      ]) {
        const result = c.check(invalid, changed)
        assert.equal(result.pass, false)
        assert.ok(result.reason.trim().length > 0)
      }
    }
  })
}

test('Every compact experiment changes at least one displayed reading with its first control', async () => {
  for (let n = 1; n <= 12; n++)
    for (let i = 1; i <= 4; i++) {
      const id = String(n).padStart(2, '0') + '-0' + i,
        r = await loadRig(id),
        c = r.controls[0]
      // The same angle can appear at both endpoints. Include the default too.
      const levels = [c.min, r.defaults[c.key], c.max]
      for (const t of [0.35, 1]) {
        const readings = new Set(
          levels.map((value) =>
            r
              .solve({ [c.key]: value }, t)
              .metrics.map((m) => digits(m.value, m.digits) + ' ' + m.unit)
              .join('|'),
          ),
        )
        assert.ok(readings.size > 1, id + ' ' + c.label + ' did not change a displayed reading at t = ' + t)
      }
    }
})

test('SI display rounds decimal ties symmetrically, trims zeros and preserves a mathematical minus', () => {
  assert.equal(fixed(3.125), '3.13')
  assert.equal(fixed(-3.125), '-3.13')
  assert.equal(fixed(1.005), '1.01')
  assert.equal(fixed(1.004999999999), '1.00')
  assert.equal(fixed(-1e-12), '0.00')
  assert.equal(fixed(1e-16, 15), '0.000000000000000')
  assert.equal(fixed(2, 15), '2.000000000000000')
  assert.equal(fixed(2e15, 0), '2000000000000000')
  assert.equal(digits(-3.125), '−3.13')
  assert.equal(readable(3.4, 4), '3.4')
  assert.equal(readable(-10, 0), '−10')
  assert.equal(readable(100), '100')
  assert.equal(digits(NaN), '—')
  assert.equal(digits(Infinity), '—')
  for (const places of [-1, 0.5, 16]) assert.throws(() => fixed(1, places), RangeError)
})

test('Rounded stopping error cannot change a decision at the ±10 mm boundary', async () => {
  const r = await loadRig('02-04'),
    task = r.challenge!
  const show = (v: Values) => {
    const m = r.solve(v).metrics.find((m) => m.key === 'error')!
    return digits(m.value, m.digits)
  }
  for (const [onLimit, outside] of [
    [0.64, 0.639999],
    [0.66, 0.660001],
  ]) {
    const a = { ...task.answer, v1: onLimit },
      b = { ...task.answer, v1: outside }
    assert.equal(show(a), show(b))
    assert.equal(task.check(a).pass, true)
    assert.equal(task.check(b).pass, false)
  }
})

test('The stage distinguishes simultaneous onset from either failure in isolation', async () => {
  const c = (await loadRig('04-04')).challenge!
  const base = { ...c.answer, position: 3.6 }
  const result = stage(base)
  assert.ok(Math.abs(result.slide - result.tip) < 1e-8)
  for (const prediction of [0, 1, 2, 3]) assert.equal(c.check({ ...base, prediction }).pass, prediction === 3)
})

test('Direct solver calls reject nonexistent physical states, including at the start of a run', async () => {
  const invalid: [string, (v: Values) => unknown, string, number][] = [
    ['03-01', sledBoundary, 'boundary', 3],
    ['04-04', stage, 'position', 4.01],
    ['06-04', mast, 'ends', 1.5],
    ['07-04', inputShape, 'profile', 4],
    ['08-01', gearPair, 'idler', -1],
    ['09-01', cylinder, 'valve', 2],
    ['09-02', gasProcess, 'process', 0.5],
    ['09-03', twoLeg, 'order', 2],
    ['10-03', (v) => pipeLeg(v, 0), 'length', 0],
    ['12-04', trialEvidence, 'model', 2],
  ]
  for (const [id, calculate, key, value] of invalid) {
    const r = await loadRig(id)
    assert.doesNotThrow(() => calculate(r.defaults), id)
    assert.throws(() => calculate({ ...r.defaults, [key]: value }), RangeError, id)
  }
  assert.throws(() => beamCut(100, 0.2, 1.1), RangeError)
  assert.throws(() => beamCut(100, -0.001, 0.1), RangeError)
})

test('At high pull, both ends of the preload interval can lose clamp', async () => {
  const r = await loadRig('08-04')
  const v = { torque: 10, scatter: 10, maximum: 20, fraction: 0.25 }
  const result = r.solve(v, 0.5)
  assert.match(result.feedback, /highest preload loses clamp/i)
  const [low, high] = result.plots[1].series
  for (const s of [low, high]) assert.equal(s.points[50][1], 0)
})

test('A stopped pump has no drive head. No plot extrapolates into the negative head region.', async () => {
  const r = await loadRig('10-04')
  for (const t of [0, 1e-9, 0.5, 1])
    for (const speed of [50, 110]) {
      const z = r.solve({ speed }, t)
      for (const line of z.plots[0].series)
        for (const [x, y] of line.points) {
          assert.ok(x >= 0 && y >= 0)
          if (!t) assert.ok(x === 0 && y === 0)
        }
      if (!t) for (const m of z.metrics) assert.equal(m.value, 0)
    }
})
