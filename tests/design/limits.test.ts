import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig, type Rig, type Values } from '../../src/rigs'
import { conditions, transfer, margins, remaining } from '../../src/design/conditions'
import {
  assess,
  evaluate,
  goal,
  justified,
  numericalFeedback,
  probeFeedback,
  decisionFeedback,
  type Evaluation,
} from '../../src/design/evaluate'
import { station } from '../../src/design/moment'
import { controls, swaps } from '../../src/design/trial'
import { probes } from '../../src/design/probes'

const ids = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0') + '-04')
const expected: Record<string, [string, string?]> = {
  '01-04': ['release sensor'],
  '02-04': ['v1 v2 v3'],
  '03-04': ['profile duration'],
  '04-04': ['position prediction'],
  '05-04': ['outer bore'],
  '06-04': ['height'],
  '07-04': ['profile delay'],
  '08-04': ['torque fraction', 'torque fraction scatter'],
  '09-04': ['hot ratio recovery'],
  '10-04': ['speed bypass'],
  '11-04': ['h', 'h fins emissivity trace'],
  '12-04': ['model alpha cad'],
}
function normalized(r: Rig, e: Evaluation) {
  assert.deepEqual(e.a.values, r.normalize(e.a.values))
  assert.deepEqual(e.b.values, r.normalize(e.b.values))
  assert.notDeepEqual(e.a.values, e.b.values)
  assert.ok(e.moment.at >= 0 && e.moment.at <= 1)
  const text = [
    controls(r, e.a.values),
    swaps(r, e.a, e.b),
    goal(e),
    station(r.id, e.a, e.moment.at),
    e.moment.label,
    e.moment.detail,
    e.quantity.method,
    e.quantity.prompt,
  ]
  assert.ok(text.every((v) => !!v.trim() && !/NaN|Infinity|undefined/.test(v)))
  assert.ok(r.solve(e.a.values, e.moment.at).metrics.every((x) => Number.isFinite(x.value)))
  for (const t of [e.a, e.b]) {
    const limits = margins(r.id, t, e.twist)
    assert.ok(limits.length > 0)
    for (const line of limits) {
      assert.ok(Number.isFinite(line.remaining))
      assert.doesNotMatch(remaining(line), /NaN|undefined|Infinity/)
      if (t.feasible)
        assert.ok(
          line.relation === '>' ? line.remaining > 0 : line.remaining >= 0,
          r.id + ' ' + line.name + ' ' + line.remaining,
        )
    }
  }
  const g = assess(e, {
    choice: e.preferred,
    numeric: String(e.quantity.target) + e.quantity.unit,
    probe: e.probe.correct,
  })
  assert.equal(justified(g), e.a.feasible)
  assert.ok(g.comparison && g.calculation && g.tested)
  assert.ok(
    [numericalFeedback(e, g), probeFeedback(e, g), decisionFeedback(e, g)].every(
      (x) => !!x && !/NaN|undefined|Infinity/.test(x),
    ),
  )
}
for (const id of ids)
  test(id + ' · changed conditions preserve real design choices at all control extremes', async () => {
    const r = await loadRig(id)
    const c = r.challenge!
    const lows = Object.fromEntries(r.controls.map((c) => [c.key, c.min]))
    const highs = Object.fromEntries(r.controls.map((c) => [c.key, c.max]))
    let word = Number(id.slice(0, 2)) + 819147
    const random = () => (word = (Math.imul(1664525, word) + 1013904223) >>> 0) / 2 ** 32
    const free = Array.from({ length: 12 }, () =>
      Object.fromEntries(
        r.controls.map((c) => {
          const x = c.min + (c.max - c.min) * random()
          return [c.key, c.options || c.integer ? Math.round(x) : x]
        }),
      ),
    )
    for (const changed of [false, true]) {
      const fixed = conditions(r, changed)
      const open = (expected[id][Number(changed)] ?? expected[id][0]).split(' ')
      assert.deepEqual(
        r.controls
          .map((c) => c.key)
          .filter((k) => !Object.hasOwn(fixed, k))
          .sort(),
        open.sort(),
      )
      assert.doesNotMatch(controls(r, fixed), /undefined/)
      for (const v of [r.defaults, c.answer, c.alternate, lows, highs, ...free]) {
        const before = structuredClone(v)
        const adapted = transfer(r, v, changed)
        for (const k of open) assert.equal(adapted[k], v[k])
        for (const [k, x] of Object.entries(fixed)) assert.equal(adapted[k], x)
        normalized(r, evaluate(r, adapted, changed))
        normalized(r, evaluate(r, v, changed))
        assert.deepEqual(v, before)
      }
    }
    // The original reference pick happens to catch both drops. Requiring a
    // different free control would wrongly reject the valid transfer.
    assert.equal(c.check(transfer(r, c.answer, true), true).pass, id === '01-04')
  })

test('slide/lift equality fails at the operating push and has its own valid prediction at a higher threshold', async () => {
  const r = await loadRig('04-04')
  const coincident = evaluate(r, { ...r.challenge!.answer, position: 3.6, prediction: 3 })
  assert.equal(coincident.a.feasible, true)
  assert.equal(coincident.b.values.prediction, 2)
  assert.equal(coincident.b.feasible, true)
  const boundary = evaluate(r, { ...r.challenge!.answer, position: 4 - 200 / 600, prediction: 2 })
  assert.equal(boundary.a.feasible, false)
  assert.equal(boundary.moment.at, 1)
  assert.equal(remaining(margins(r.id, boundary.a, false)[2]), 'Limit reached · fails')
  const failed = evaluate(r, { ...r.challenge!.answer, position: 3.9, prediction: 2 })
  assert.ok(Math.abs(failed.moment.at - 230 / 300) < 1e-10)
})

test('comparison ranking allows an actual tie, and a displayed tie at the stop limit never awards feasibility', async () => {
  const r = await loadRig('02-04'),
    base = r.challenge!.answer
  const tie = evaluate(r, { ...base, v1: 0.68, v2: 0.69, v3: 0.63 })
  assert.ok(tie.a.feasible && tie.b.feasible)
  assert.equal(tie.preferred, 'equal')
  assert.notEqual(tie.a.read('acceleration'), tie.b.read('acceleration'))
  const exact = evaluate(r, { ...base, v1: 0.64 })
  const miss = evaluate(r, { ...base, v1: 0.639999 })
  assert.equal(exact.a.feasible, true)
  assert.equal(miss.a.feasible, false)
  assert.equal(miss.preferred, 'reject')
  assert.equal(remaining(margins(r.id, exact.a, false)[0]), 'At limit')
  assert.equal(remaining(margins(r.id, miss.a, false)[0]), '−0.001 mm')
  const saturated = evaluate(r, { ...base, v1: 1.5, v3: -1.5 })
  assert.ok(saturated.b.values.v1 < 1.5 && saturated.b.values.v3 === -1.5)
})

test('a cheap, attractive pump that starves the restricted branch cannot win on power', async () => {
  const r = await loadRig('10-04')
  const e = evaluate(r, { ...r.challenge!.alternate, speed: 106 }, true)
  assert.ok(e.a.feasible && !e.b.feasible)
  assert.equal(e.preferred, 'a')
  assert.ok(e.b.read('power') < e.a.read('power') && e.b.read('B') < 4)
  assert.ok(e.quantity.target < 0)
  const s = assess(e, { choice: 'b', probe: e.probe.correct, numeric: String(-e.quantity.target) })
  assert.ok(!s.calculation && !s.comparison)
  assert.match(numericalFeedback(e, s), /sign is reversed/)
  assert.match(decisionFeedback(e, s), /Only A passes/)
})

test('all test choices have distinct reasons with balanced positions and a different comparison under the new brief', async () => {
  const keys: Record<string, number> = { a: 0, b: 0, c: 0 }
  const prompts = new Set<string>(),
    options = new Set<string>(),
    reasons = new Set<string>()
  for (const id of ids) {
    const [a, b] = probes[id]
    assert.notEqual(a.correct, b.correct)
    for (const p of [a, b]) {
      ++keys[p.correct]
      prompts.add(p.prompt)
      for (const [action, why] of Object.values(p.options)) {
        assert.ok(action.length > 25 && why.length > 35)
        options.add(action)
        reasons.add(why)
      }
    }
  }
  assert.equal(prompts.size, 24)
  assert.equal(options.size, 72)
  assert.equal(reasons.size, 72)
  assert.deepEqual(keys, { a: 8, b: 8, c: 8 })
})

test('representative decision frames land on observable physical events', async () => {
  const check = async (id: string, v: Values, m: string, target: number) => {
    const r = await loadRig(id),
      e = evaluate(r, { ...r.challenge!.answer, ...v })
    const at = r.solve(e.a.values, e.moment.at).metrics.find((q) => q.key === m)
    assert.ok(at && Math.abs(at.value - target) < 1e-7, id + ' ' + m + ' ' + at?.value)
  }
  await check('01-04', {}, 'gap', 0)
  await check('02-04', { v2: 1.1 }, 'current', 0.65 / 2 + (0.65 + 1.1) / 2)
  await check('03-04', {}, 'force', -24 * Math.PI)
  await check('03-04', { profile: 3, duration: 0.4 }, 'force', -120)
  await check('04-04', { position: 3.9, prediction: 2 }, 'force', 230)
  await check('05-04', { outer: 20 }, 'twist', 2)
  await check('06-04', { height: 10 }, 'ratio', 100 / 1.5)
  await check('08-04', {}, 'current', 12)
  await check('09-04', {}, 'temperature', 600)
  await check('10-04', { speed: 110 }, 'power', 20)
  await check('11-04', {}, 'time', 60)
  await check('12-04', {}, 'temperature', 60)
  const ghost = await loadRig('07-04')
  assert.equal(evaluate(ghost, ghost.challenge!.alternate, true).moment.at, 5.55 / 100)
  const heat = await loadRig('11-04')
  const ev = evaluate(heat, { ...heat.challenge!.answer, h: 23.5 })
  const [trial, target] = ev.a.result.plots[0].series
  const residues = trial.points.map(([, y], i) => Math.abs(y - target.points[i][1]))
  assert.equal(ev.moment.at, residues.indexOf(Math.max(...residues)) / 60)
})

test('the comparison rounds the clearance half-tick after subtracting two lengths near 40 mm', async () => {
  const r = await loadRig('12-04'),
    e = evaluate(r, r.challenge!.answer)
  const s = assess(e, { choice: 'a', numeric: '14.19 µm', probe: 'a' })
  assert.match(decisionFeedback(e, s), /0\.4095 mm for B/)
  assert.ok(Math.abs(e.b.read('max') - 0.40945) < 1e-12)
  assert.equal(e.preferred, 'a')
})

test('the printed correction itself is an acceptable answer with its displayed unit in all 24 briefs', async () => {
  for (const id of ids) {
    const r = await loadRig(id)
    for (const revised of [false, true]) {
      const e = evaluate(r, revised ? r.challenge!.alternate : r.challenge!.answer, revised)
      const attempt = { choice: e.preferred, numeric: '1234', probe: e.probe.correct }
      const output = numericalFeedback(e, assess(e, attempt))
      const numeric = output.match(/For B, that gives (.+)\.$/)?.[1]
      assert.ok(numeric, id)
      assert.equal(assess(e, { ...attempt, numeric }).calculation, true, id + ' ' + numeric)
    }
  }
})
