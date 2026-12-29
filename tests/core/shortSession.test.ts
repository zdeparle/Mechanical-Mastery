import test from 'node:test'
import { strict as assert } from 'node:assert'
import { shortStudy, studies } from '../../src/course/shortSession'
import { loadRig } from '../../src/rigs'
import { skills } from '../../src/course/catalog'
import { transferable } from '../../src/core/records'
import { dayPlan, makeDay, reviseTrial, updateTask } from '../../src/core/daily'
import { evidenceFor } from '../../src/core/study'

// Independent checks in the displayed units of each short experiment.
// The split command is advanced to the second step in displacement
// and velocity, then the new free envelope is recovered from that state.
const ramp = (t: number) => 12 * (3 * t - 5 * t * t) * 2 * Math.PI
const head = (r: number) => (0.09 * r) / (24e-6 + 0.16 * r * r)
function residual(compensate: boolean) {
  const wn = Math.sqrt(72000 / 0.32),
    z = 0.035 * wn,
    w = Math.sqrt(wn * wn - z * z),
    t = 0.00663
  const share = compensate ? 1 / (1 + Math.exp(-z * t)) : 0.5
  const start = -0.4 * share
  const x = start * Math.exp(-z * t) * (Math.cos(w * t) + (z / w) * Math.sin(w * t)) - 0.4 * (1 - share)
  const v = ((-start * wn * wn) / w) * Math.exp(-z * t) * Math.sin(w * t)
  return Math.hypot(x, (v + z * x) / w)
}
const inputPower = (1200 / 60) * 2 * Math.PI * 4
const R = 8.31446261815324
const cycle = 0.05 * R * (600 - 300) * Math.log(2)
const hose = (share: number) => (15.5 * share) / 60000 / (Math.PI * 0.006 ** 2)
function lineHead() {
  const v = 12 / 60000 / (Math.PI * 0.009 ** 2)
  const re = (v * 0.018) / 1e-6
  let root = 6
  for (let i = 0; i < 30; i++) root = -2 * Math.log10(35e-6 / 0.018 / 3.7 + (2.51 * root) / re)
  return 0.8 + ((500 / root ** 2 + 5) * v * v) / (2 * 9.81)
}
function flow(open: boolean) {
  // Invert the pump and each branch separately, then balance volume at
  // the headers by bisection over their shared head drop (in meters).
  let lo = 0,
    hi = 12 * 0.9 ** 2
  for (let i = 0; i < 70; i++) {
    const h = (lo + hi) / 2
    const available = Math.sqrt((12 * 0.9 ** 2 - h) / (0.035 + 0.015))
    const through = Math.sqrt(h / 0.16) + Math.sqrt(h / 0.36) + (open ? Math.sqrt(h / 0.18) : 0)
    if (available > through) lo = h
    else hi = h
  }
  return Math.sqrt((12 * 0.9 ** 2 - lo) / 0.05)
}
const net = (e: number) => e * 5.670374419e-8 * 0.035 * (318.15 ** 4 - 365.15 ** 4)
const cooled = (end: number) => end + (72 - end) * Math.exp(-80 / 40)
const wall = (size: number) => (size * 0.995 - 0.08 - 36.2) / 2 - 4 * 0.45
const limit = (alpha: number) =>
  Math.max(
    ...[-0.023, -0.046, -0.069, -0.091].map((m, i) =>
      Math.abs(m - 10 * (i + 1) * (40 * 23 - 39.74 * alpha) * 1e-6),
    ),
  )
const pairs: Record<string, [string, string, number, number]> = {
  '01-01': ['sensor', 'm', 1800, 1.8],
  '01-02': ['angle', 'm/s', (1.2 * Math.sqrt(3)) / 2, 0],
  '01-03': ['@', 'm', 2, 2 + 0.5 * 4],
  '01-04': ['sensor', 'm', 3 + 0.5 * 0.5, 3 - 0.5 * 0.5],
  '02-01': ['origin', 'm/s', 1.4 / 2, (4.8 - 3.4) / 2],
  '02-02': ['interval', 'm/s', 0.8 - (0.8 * 0.2) / 2, 0.8 - (0.8 * 0.01) / 2],
  '02-03': ['@', 'm', 0.8, 0],
  '02-04': ['limit', 'm', 0.55 * 2 + 0.7, 0.55 * 2 + 0.9],
  '03-01': ['boundary', 'm/s²', -8 / 12, -8 / 12],
  '03-02': ['mass', 'm', (12 * 2) / 36, (24 * 2) / 36],
  '03-03': ['stroke', 'W', (24 / 0.8) * 2, (24 / 1.6) * 2],
  '03-04': ['profile', 'm', 0.5, (2 * 0.5) / 3],
  '04-01': ['angle', 'N·m', 0.3 * 50, 0.3 * 50],
  '04-02': ['position', 'N', 600, (600 * 5) / 4],
  '04-03': ['height', 'N', 300, 600],
  '04-04': ['mu', 'N', 800 * 0.45, 800 * 0.25],
  '05-01': ['gauge', '%', (0.12 / 200) * 100, (0.12 / 100) * 100],
  '05-02': ['@', '%', 0.25, 0.25 - (100 * 250) / 200000],
  '05-03': ['load', 'kN', 0, (0.4 * 22.4) / (32 + 22.4)],
  '05-04': [
    'length',
    '°',
    (((100 * 0.4) / ((80e9 * Math.PI * 0.02 ** 4) / 32)) * 180) / Math.PI,
    (((100 * 0.8) / ((80e9 * Math.PI * 0.02 ** 4) / 32)) * 180) / Math.PI,
  ],
  '06-01': ['cut', 'N', 60, -40],
  '06-02': ['flange', 'mm', (25 * 200 + 52.5 * 100) / 300, (25 + 52.5) / 2],
  '06-03': ['edge', 'mm', 3.125, 3.125 / 16],
  '06-04': ['height', 'kN', Math.PI ** 2 / 6, Math.PI ** 2 / 6],
  '07-01': ['@', 'mm', ramp(0.2), ramp(0.4)],
  '07-02': ['radius', 'm/s²', head(0.012), head(0.024)],
  '07-03': ['damping', 's⁻¹', 0.04 * Math.sqrt(80000 / 0.2), 0.03 * Math.sqrt(80000 / 0.2)],
  '07-04': ['profile', 'mm', residual(false), residual(true)],
  '08-01': ['idler', 'W', inputPower * 0.9, inputPower * 0.81],
  '08-02': ['scatter', 'kN', 24 / 0.2 / 0.01 / 1000, 24 / 0.15 / 0.01 / 1000],
  '08-03': ['load', 'kN', 12.5, 15],
  '08-04': ['@', 'MPa', (21 / 0.24 / 0.01 + 2000 * 0.25) / 58, 14000 / 58],
  '09-01': ['valve', 'mol', 0.05, 0.05 * 2],
  '09-02': ['process', 'K', 300, 300 * 2 ** -0.4],
  '09-03': ['order', 'J', 0.05 * 2.5 * R * 150, 0.05 * 2.5 * R * 150],
  '09-04': ['recovery', 'J', cycle, cycle],
  '10-01': ['cover', 'kPa', 0.93 * 9.81 * 1.65 - 5.5, 0.93 * 9.81 * 1.65],
  '10-02': ['share', 'm/s', hose(0.37), hose(0.3)],
  '10-03': ['flow', 'm', 0.8, lineHead()],
  '10-04': ['bypass', 'L/min', flow(false), flow(true)],
  '11-01': ['k', '°C', 39 + 9.8 + 4.2, 39 + 9.8 + 2.1],
  '11-02': ['fins', 'cm²', 200, 200 + 650 * 0.65],
  '11-03': ['emissivity', 'W', net(0.3), net(0.75)],
  '11-04': ['power', '°C', cooled(32), cooled(24)],
  '12-01': ['temperature', 'mm', 39.98 - 40.03, 39.98 * (1 + 23e-6 * 40) - 40.03 * (1 + 80e-6 * 40)],
  '12-02': ['uncertainty', 'mm', 0.11 - 0.02, 0.11 - 0.005],
  '12-03': ['cad', 'mm', wall(39.9), wall(40.2)],
  '12-04': ['model', 'mm', limit(23), limit(80)],
}

test('every short session changes exactly one control or the instant, then measures the named quantity twice', async (t) => {
  const questions = new Set<string>()
  assert.equal(Object.keys(pairs).length, 48)
  assert.deepEqual(
    Object.keys(studies),
    skills.map((s) => s.id),
  )
  let instants = 0
  for (const { id } of skills) {
    const r = await loadRig(id)
    const { study, rows, column } = shortStudy(r)
    const [key, unit, a, b] = pairs[id]
    const [before, after] = rows
    const changes = Object.keys(before.inputs).filter((k) => before.inputs[k] !== after.inputs[k])
    if (before.fraction !== after.fraction) {
      changes.push('@')
      instants++
    }
    assert.deepEqual(changes, [key], id)
    for (const [i, row] of rows.entries()) {
      const metric = row.readings[column]
      const target = i ? b : a
      assert.equal(metric.key, study.track, id)
      assert.equal(metric.unit, unit, id)
      assert(
        Math.abs(metric.value - target) < 1e-9 * Math.max(1, Math.abs(target)),
        id + ' ' + metric.key + ' ' + metric.value + ' vs ' + target,
      )
      assert.deepEqual(r.normalize(row.inputs), row.inputs, id)
    }
    assert(study.follow.title && study.follow.title.length <= 48, id + ' follow-up heading')
    for (const check of [study, study.follow]) {
      assert(check.prompt.endsWith('?'), id + ' question')
      assert(!questions.has(check.prompt), id + ' repeated question')
      questions.add(check.prompt)
      assert(check.other && check.right && check.other !== check.right, id)
      assert(check.why.length > 65, id + ' explanation')
    }
  }
  t.diagnostic(
    48 - instants + ' input changes, ' + instants + ' time comparisons and ' + questions.size + ' prompts',
  )
})

test('an old day keeps its original reading order, with strict validation on new predictions and linked readings', () => {
  const plan = makeDay('shortsession', dayPlan(evidenceFor([]), 5, 'build'), 'build', 5)
  const valid = (patch: Record<string, unknown>) =>
    transferable({
      key: 'agenda:shortsession',
      rev: 'r1',
      at: 10,
      value: JSON.parse(JSON.stringify({ ...plan, trial: { ...plan.trial, ...patch } })),
    })
  assert.equal(plan.trial.edition, 2)
  assert(valid({}))
  assert(
    valid({
      opened: true,
      prediction: '?',
      seen: [0, 1],
      interpret: true,
      follow: { choice: 'b', checked: true },
      runs: ['saved14x', ''],
    }),
  )
  assert(
    valid({
      edition: undefined,
      opened: true,
      prediction: 'b',
      seen: [0, 2, 3],
      selected: 3,
      interpret: true,
    }),
  )
  assert(!valid({ edition: 42 }))
  assert(!valid({ seen: [0, 1], selected: 3 }))
  assert(!valid({ opened: true, prediction: 'b', seen: [1], selected: 1 }))
  assert(!valid({ opened: true, prediction: 'a', seen: [0], selected: 0, interpret: true }))
  assert(
    !valid({
      opened: true,
      prediction: 'a',
      seen: [0, 1],
      selected: 0,
      follow: { choice: 'a', checked: true },
    }),
  )
  assert(!valid({ runs: ['one'] }))
  assert(!valid({ edition: undefined, follow: { choice: 'a', checked: true } }))
  assert(!valid({ edition: undefined, runs: ['one', 'two'] }))
  assert(!valid({ opened: true, prediction: 'a', seen: [0, 1], interpret: true, runs: ['one', 'one'] }))
  assert(!valid({ runs: ['../bad', ''] }))
  assert(!valid({ follow: { choice: '', checked: true } }))
  assert(!valid({ follow: { choice: 'c', checked: false } }))
})

test('a delayed field edit cannot undo a recorded reading, choice or completed plan', () => {
  const base = makeDay('anothertrial', dayPlan(evidenceFor([]), 5, 'build'), 'build', 1)
  const first = reviseTrial(base, base, { prediction: 'b', opened: true, seen: [0] })
  const both = reviseTrial(first, first, { seen: [0, 1], selected: 1, interpret: true })
  const right = reviseTrial(both, both, { runs: ['', 'right'] })
  const note = reviseTrial(both, right, { note: 'Repeat with the same load.' })
  const left = reviseTrial(both, note, { runs: ['left', ''] })
  const answer = reviseTrial(left, left, { follow: { choice: '?', checked: true } })
  const delayed = reviseTrial(first, answer, { selected: 0, seen: [0] })
  assert.deepEqual(delayed.trial.runs, ['left', 'right'])
  assert.equal(delayed.trial.note, 'Repeat with the same load.')
  assert.equal(delayed.trial.interpret, true)
  assert.deepEqual(delayed.trial.seen, [0, 1])
  assert.equal(reviseTrial(base, answer, { prediction: 'a' }), answer)
  assert.equal(reviseTrial(both, answer, { follow: { choice: 'b', checked: false } }), answer)
  const done = updateTask(answer, 0, { status: 'done' })
  assert.equal(reviseTrial(first, done, { note: 'Late note' }), done)
  assert.equal(
    reviseTrial(first, { ...done, finished: 2 }, { note: 'Late note' }).trial.note,
    answer.trial.note,
  )
  assert(transferable({ key: 'agenda:anothertrial', value: delayed, rev: 'v10', at: 22 }))
})
