import test from 'node:test'
import assert from 'node:assert/strict'
import { cases, fresh, revision, score, submit } from '../../src/projects/review'
import { answerWithUnit, directionCheck, quantityFeedback, reasoning } from '../../src/projects/feedback'
import { lift, ranking, rover } from '../../src/projects/rover'
import { fitRelease, ghost, printRun } from '../../src/projects/ghost'
import { coolingCase, fanTrials } from '../../src/projects/cooling'
import { compareDesign } from '../../src/projects/comparison'
import type { ProjectKey } from '../../src/projects/types'

const ids: ProjectKey[] = ['rover', 'ghost', 'cooling']
const near = (actual: number, expected: number, eps = 1e-10) =>
  assert.ok(Math.abs(actual - expected) < eps, actual + ' vs ' + expected)

test('The nominal rail limits are inclusive at the replay crossing and fail immediately afterward', () => {
  for (const r of [false, true]) {
    const c = rover(r)
    for (const z of ranking(r)) {
      const report = c.run({ section: z.section })
      const d = report.decision
      const expected = lift(z.section, r, d.at)
      assert.equal(expected.feasible, z.feasible)
      assert.equal(
        report.limits.every((l) => l.pass),
        z.feasible,
      )
      if (!z.feasible) {
        const at = report.events!.find(([, label]) => label.includes('reaches'))![0]
        const crossing = lift(z.section, r, at)
        near(z.sagOk ? crossing.stress : crossing.sag, z.sagOk ? 30 : 2)
        assert.equal(crossing.feasible, true)
        assert.equal(lift(z.section, r, at + 1e-7).feasible, false)
        assert.equal(lift(z.section, r, at - 1e-7).feasible, true)
        assert.match(report.caption(at), /exactly allowed/)
        assert.match(report.caption(d.at), z.sagOk ? /Stress over/ : /Sag over/)
        assert.match(d.title, z.sagOk ? /stress/ : /alignment/)
      } else {
        assert.equal(d.at, 1)
        assert.match(d.title, report.objective!.pass ? /lightest/ : /extra mass/)
      }
    }
    assert.ok(c.given.some((x) => x.includes('g = 10 m/s²')))
  }
})

test('All 126 cooling trials separate the equality frame from the overheating frame and diagnose service vs speed', () => {
  let crossings = 0
  for (const revised of [false, true]) {
    const c = coolingCase(revised)
    for (const q of fanTrials(revised)) {
      const report = c.run({ ...c.start, repair: q.repair, speed: q.level })
      const d = report.decision
      if (q.feasible) {
        assert.equal(d.at, 1)
        assert.match(d.title, report.objective!.pass ? /minimum power/ : /costs more/)
        assert.ok(q.at(1800).module <= 55)
      } else {
        const event = report.events!.find(([, label]) => label.includes('reaches'))!
        near(q.at(1800 * event[0]).module, 55)
        near((d.at - event[0]) * 1800, 30)
        assert.match(report.caption(event[0]), /exactly at/)
        assert.match(report.caption(d.at), /passed the studio limit/)
        assert.ok(q.at(1800 * d.at).module > 55)
        const fixed = q.repair === (revised ? 2 : 1)
        assert.equal(d.lesson, fixed ? '11-02' : revised ? '10-04' : '11-01')
        crossings++
      }
    }
  }
  assert.equal(crossings, 126 - (12 + 3))
})

test('The release diagnostic selects the actual worst sample. A corrected fit can still fail the drive.', () => {
  for (const revised of [false, true]) {
    const c = ghost(revised)
    for (const fitHz of [65, 92, 100.7, 140]) {
      for (const fitZ of [0.5, 2, 4, 8]) {
        const fit = fitRelease(fitHz, fitZ)
        const report = c.run({ ...c.start, fitHz, fitZ })
        if (fit.rms > 0.008) {
          const metrics = report.live(report.decision.at)
          const actual = metrics.find((m) => m.key === 'release')!.value
          const predicted = metrics.find((m) => m.key === 'fit')!.value
          near(
            Math.abs(actual - predicted),
            Math.max(...fit.samples.map((s) => Math.abs(s.actual - s.guess))),
          )
          assert.match(report.decision.title, /fitted release/)
        } else {
          assert.match(report.decision.title, /abrupt/)
          assert.equal(report.limits[1].pass, false)
        }
      }
    }
    const profile = { ...c.start, fitHz: 100.7, fitZ: 2, profile: 2 }
    const late = c.run({ ...profile, delay: 7 })
    assert.match(late.decision.title, /deadline/)
    assert.match(late.caption(late.decision.at), /still has a command/)
    const mistimed = c.run({ ...profile, delay: 4 })
    assert.match(mistimed.decision.title, /motion left/)
    assert.equal(mistimed.decision.at, printRun({ ...profile, delay: 4 }, revised).duration / 0.12)
    const good = c.run(c.examples[2].values)
    assert.match(good.decision.title, /clears/)
    assert.match(good.caption(good.decision.at), /Every later peak/)
    if (revised) {
      const edge = good.events!.find(([, label]) => label === 'Trailing edge')![0]
      const at = (t: number, k: string) => good.live(t).find((m) => m.key === k)!.value
      near(at(edge, 'print'), at(edge - 1e-10, 'print'), 1e-8)
      assert.equal(at(edge, 'target'), 0)
      assert.equal(at(edge - 1e-10, 'target'), 0.4)
    }
  }
})

test('Students can earn full credit with genuinely different print settings on both briefs', () => {
  for (const revised of [false, true]) {
    const c = ghost(revised)
    let count = 0
    for (const mass of [0.15, 0.17, 0.19, 0.21, 0.23, 0.25, 0.27, 0.29]) {
      for (const stiffness of [60, 73, 90, 99, 109, 120]) {
        const m = mass + (revised ? 0.12 : 0)
        const periodMs = (2000 * Math.PI) / Math.sqrt(((stiffness * 1e3) / m) * (1 - 0.02 ** 2))
        if (periodMs > 12) continue
        const chosen = {
          ...c.start,
          mass,
          stiffness,
          fitHz: 100.65,
          fitZ: 2,
          profile: 2,
          delay: Math.round(50 * periodMs) / 100,
        }
        const report = c.run(chosen)
        const result = score(report, {
          choice: report.test.answer,
          numeric: String(report.test.target),
          defense: 'Compared command latency and residual.',
          endorsed: true,
        })
        assert.equal(result.design, 1)
        assert.equal(result.points, 4)
        count++
      }
    }
    assert.ok(count > 8)
  }
})

test('A different command family can pass the return edge while leaving a visibly imperfect top face', () => {
  const c = ghost(true)
  const v = c.examples.find((x) => x.values.profile === 1)!.values
  const q = printRun(v, true)
  const one = printRun({ ...v, mass: v.mass + 0.12 }, false)
  near(one.residual, q.leadingResidual)
  near(q.duration, 0.019)
  near(q.residual, 0.00606643629803)
  assert.ok(q.leadingResidual > 0.008 && q.residual < 0.008)
  assert.ok(q.edge(0.0125).error > 0.01)
  assert.equal(score(c.run(v), fresh(c)).design, 1)
  assert.equal(score(c.run({ ...v, delay: 6.0000001 }), fresh(c)).design, 0)
})

test('Feasibility and minimum are distinct. Every permissible nonminimum alternative still earns design credit.', () => {
  for (const revised of [false, true]) {
    for (const id of ['rover', 'cooling'] as const) {
      const c = cases[id](revised)
      const settings =
        id === 'rover'
          ? ranking(revised).map((q) => ({ section: q.section }))
          : fanTrials(revised).map((q) => ({ ...c.start, repair: q.repair, speed: q.level }))
      let minimum = 0
      let partial = 0
      for (const v of settings) {
        const report = c.run(v)
        const result = score(report, {
          choice: report.test.answer,
          numeric: String(report.test.target),
          defense: '',
          endorsed: false,
        })
        const meets = report.limits.every((l) => l.pass)
        assert.equal(result.feasible, meets)
        if (!meets) assert.equal(result.design, 0)
        else if (report.objective!.pass) {
          assert.equal(result.design, 1)
          minimum++
        } else {
          assert.equal(result.design, 0.5)
          assert.equal(result.points, 2.5)
          partial++
        }
      }
      assert.equal(minimum, 1)
      assert.ok(partial > 0)
    }
  }
})

test('A changed brief compares first, same settings under new conditions and the submitted redesign independently', () => {
  for (const id of ids) {
    const a = cases[id](),
      b = cases[id](true)
    const start = { ...fresh(a), choice: 0, numeric: '1' }
    const first = submit(id, start, 'start', 1, false)
    const next = revision(first)
    const best = b.examples.find((o) => {
      const r = b.run(o.values)
      return r.limits.every((l) => l.pass) && (r.objective?.pass ?? true)
    })!
    const now = b.run(best.values)
    const result = compareDesign(b, best.values, now, next.baseline!)
    assert.equal(result.changedBrief, true)
    if(id==='cooling'){
      assert.match(result.change,/new inspection readings/)
      assert.doesNotMatch(result.change,/fault|blocked|reseat|clear the inlet/i)
    }
    assert.deepEqual(result.before.result, a.run(start.values).result)
    assert.deepEqual(result.held.result, b.run(start.values).result)
    assert.equal(result.data.headers.length, 4)
    assert.ok(result.data.rows.every((row) => row.length === 4))
    assert.equal(result.data.rows.at(-1)!.at(-1), 'All limits met')
    const alone = compareDesign(b, best.values, now, { revised: true, values: start.values })
    assert.equal(alone.changedBrief, false)
    assert.equal(alone.data.headers.length, 3)
    assert.equal(alone.change, '')
    const same = compareDesign(b, start.values, b.run(start.values), next.baseline!)
    assert.equal(same.controls.length, 0)
    assert.ok(same.data.rows.every((row) => row[2] === row[3]))
    assert.equal(result.controls.length > 0, true)
  }
})

test('The explanation responds to the selected alternative and the physical magnitude after conversion', () => {
  const examples: Record<ProjectKey, [string, RegExp][][]> = {
    rover: [
      [
        ['1800 W', /mechanical output/],
        ['2.875', /lift the 50/],
        ['1.875', /steady/],
      ],
      [
        ['1500 W', /mechanical output/],
        ['2.25', /first take/],
      ],
    ],
    ghost: [
      [
        ['12000 N', /preload/],
        ['48', /bolt fraction/],
        ['8', /service pull/],
      ],
      [
        ['447.21', /radians/],
        ['0.10066 kHz', /original head/],
      ],
    ],
    cooling: [
      [
        ['200 K\/kW', /healthy interface/],
        ['16.8', /kelvins/],
        ['1.1545', /entire/],
      ],
      [
        ['700 K\/kW', /15.4 K/],
        ['5', /reciprocal/],
      ],
    ],
  }
  for (const id of ids)
    for (const revised of [false, true]) {
      const c = cases[id](revised),
        r = c.run(c.start),
        t = r.test
      const wrong = t.options.map((_, i) => i).filter((i) => i !== t.answer)
      assert.notEqual(reasoning(c, wrong[0]), reasoning(c, wrong[1]))
      assert.equal(quantityFeedback(c, r, String(t.target)), '')
      assert.equal(quantityFeedback(c, r, '-1'), directionCheck(t))
      assert.match(quantityFeedback(c, r, String(1000 * t.target)), /factor of 1,000/)
      assert.equal(answerWithUnit('1e-3', t), '1e-3 ' + t.unit)
      assert.equal(answerWithUnit('1e-3 ' + t.unit, t), '1e-3 ' + t.unit)
      for (const [value, pattern] of examples[id][+revised])
        assert.match(quantityFeedback(c, r, value), pattern)
    }
})
