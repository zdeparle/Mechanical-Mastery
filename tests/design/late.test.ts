import { strict as assert } from 'node:assert'
import test from 'node:test'
import { loadRig, type Rig, type Values } from '../../src/rigs'
import { conditions } from '../../src/design/conditions'
import { assess, evaluate, justified } from '../../src/design/evaluate'
import { swaps } from '../../src/design/trial'

/** The cases below use the prescribed operating conditions only. Check
 * feasibility and the signed quantity independently in the units printed
 * on each question. Rank the two readings at the specified precision. */
type Key = { passes: boolean; rank: number; target: number }
function predict(id: string, v: Values, revised: boolean): Key {
  switch (id) {
    case '07-04': {
      const k = 1000 * v.stiffness
      const w = Math.sqrt(k / v.mass)
      const d = v.profile ? v.delay / 1000 : 0
      const decay = Math.exp(-v.damping * w * d)
      const second = !v.profile ? 0 : v.profile === 1 ? 0.5 : decay / (1 + decay)
      const magnitude = (p: number, q: number, angle: number) =>
        Math.sqrt((p - q) ** 2 + 4 * p * q * Math.cos(angle / 2) ** 2)
      const f = Math.sqrt(1 - v.damping ** 2)
      const residual = (400 * magnitude((1 - second) * decay, second, w * f * d)) / f
      const drive = 2 * Math.PI * v.frequency
      const force = v.force * magnitude(1 - second, second, drive * d)
      const response = (1e6 * force) / Math.hypot(k - v.mass * drive ** 2, 2 * v.damping * v.mass * w * drive)
      return {
        passes: residual <= 6 && response <= 25 && 1000 * d <= (revised ? 5.8 : 5.2) + 1e-12,
        rank: -Math.round(100 * (revised ? residual : 80 + 1000 * d)),
        target: revised ? 25 - response : 6 - residual,
      }
    }
    case '08-04': {
      // A passing design still has clamp at the weakest preload. For
      // such designs the largest mean plus amplitude penalty occurs at
      // the greatest preload, with the same stress range across the lot.
      const C = v.fraction
      const low = v.torque / (2 * (1 + v.scatter / 100))
      const high = v.torque / (2 * (1 - v.scatter / 100))
      const clamp = Math.max(0, low - v.maximum * (1 - C))
      const peak = (1000 * Math.max(high + C * v.maximum, v.maximum)) / 58
      const amp = (500 * C * (v.maximum - v.minimum)) / 58
      const U = amp / 100 + (peak - amp) / 800
      const spread = !revised || (v.scatter >= 10 && v.scatter <= 20)
      return {
        passes: spread && clamp >= 0.5 - 1e-12 && peak <= 360 + 1e-12 && U <= 0.7 + 1e-12,
        rank: revised ? Math.round(1000 * clamp) : -Math.round(10 * peak),
        target: revised ? 360 - peak : clamp - 0.5,
      }
    }
    case '09-04': {
      const nR = 0.05 * 8.31446261815324
      const pressure = (nR * v.hot) / 1.2
      const work = nR * (v.hot - v.cold) * Math.log(v.ratio)
      const rejected = nR * (v.cold * Math.log(v.ratio) + 2.5 * (1 - v.recovery / 100) * (v.hot - v.cold))
      const supplied = work + rejected
      return {
        passes:
          v.recovery <= 95 &&
          pressure <= 220 &&
          v.ratio <= (revised ? 2.25 : 2) &&
          work >= (revised ? 90 : 80) &&
          work / supplied >= (revised ? 0.41 : 0.42),
        rank: revised ? Math.round(100 * work) : -Math.round(100 * pressure),
        target: revised ? 220 - pressure : work / 0.42 - supplied,
      }
    }
    case '10-04': {
      const conductance = 1 / Math.sqrt(v.lossA) + 1 / Math.sqrt(v.lossB) + v.bypass / 100 / Math.sqrt(0.18)
      const branch = (12 * (v.speed / 100) ** 2) / (1 + 0.05 * conductance ** 2)
      const A = Math.sqrt(branch / v.lossA)
      const B = Math.sqrt(branch / v.lossB)
      const C = (Math.sqrt(branch / 0.18) * v.bypass) / 100
      const Q = A + B + C
      const W = (((9.81 * Q) / 60) * (branch + 0.015 * Q ** 2)) / 0.65
      return {
        passes: A >= 6 && B >= 4 && C >= 1 && W <= (revised ? 28 : 20),
        rank: revised ? -Math.round(100 * W) : Math.round(1000 * Math.min(A - 6, B - 4)),
        target: revised ? B - 4 : branch - Math.max(36 * v.lossA, 16 * v.lossB),
      }
    }
    case '11-04': {
      if (!revised) {
        let squares = 0
        for (let i = 0; i <= 60; i++) squares += (60 * (Math.exp((-i * v.h) / 1200) - Math.exp(-i / 50))) ** 2
        return { passes: squares <= 61 * 0.5 ** 2, rank: -Math.round(10 * v.h), target: -0.05 * v.h }
      }
      // Integrate excess temperature with an explicit midpoint method.
      // Expand the difference of the fourth powers for small increments.
      const K = 308.15
      const rate = (rise: number) => {
        const air = v.h * (0.02 + 0.00008 * v.fins)
        const rays = v.emissivity * 0.02 * 5.670374419e-8 * (2 * K + rise) * (K ** 2 + (K + rise) ** 2)
        return (20 - (air + rays) * rise) / 60
      }
      let rise = 0
      for (let i = 0; i < 1800; i++) rise += 0.1 * rate(rise + 0.05 * rate(rise))
      return {
        passes: v.h <= 16 && v.fins <= 500 && rise <= 19,
        rank: -Math.round((35 + rise) * 100),
        target: rate(rise),
      }
    }
    case '12-04': {
      const alpha = v.model ? v.alpha : 23
      const matches = [-0.023, -0.046, -0.069, -0.091].every(
        (q, i) => Math.abs(q - 10 * (i + 1) * (40 * 23 - 39.74 * alpha) * 1e-6) <= 0.005 + 1e-9,
      )
      const body = 0.995 * v.cad
      const wall = (body - v.tolerance - 36.2) / 2
      const gaps = []
      for (const s of [-1, 1])
        for (const t of [-1, 1])
          for (const u of [-1, 1])
            for (const dT of [0, v.hot - 20])
              gaps.push(
                (40 + 0.02 * s) * (1 + dT * 23e-6) -
                  (body + t * v.tolerance) * (1 + dT * (alpha + (v.model ? 3 * u : 0)) * 1e-6),
              )
      const low = Math.min(...gaps),
        high = Math.max(...gaps)
      return {
        passes: matches && wall >= 1.6 - 1e-9 && low >= 0.1 - 1e-9 && high <= 0.42 + 1e-9,
        rank: revised ? Math.round(low * 10000 + 1e-8) : -Math.round(high * 10000 + 1e-8),
        target: 1000 * (revised ? wall - 1.6 : low - 0.1),
      }
    }
    default:
      throw new Error('Missing independent solution for ' + id)
  }
}

/** Enumerate designs at the marked settings. Omit only the hidden-trace
 * switch and, in the revised cooler, settings forbidden by the h and area caps.
 * Manual typed input is continuous and tested separately. */
function* settings(r: Rig, revised: boolean): Generator<Values> {
  const fixed = conditions(r, revised)
  const axes = r.controls.filter((c) => !Object.hasOwn(fixed, c.key) && c.key !== 'trace')
  const base = revised ? r.challenge!.alternate : r.challenge!.answer
  function* walk(v: Values, i: number): Generator<Values> {
    const c = axes[i]
    if (!c) {
      yield v
      return
    }
    for (let tick = 0; tick <= Math.round((c.max - c.min) / c.step); tick++) {
      const value = Number((c.min + c.step * tick).toFixed(7))
      if (r.id === '11-04' && revised && ((c.key === 'h' && value > 16) || (c.key === 'fins' && value > 500)))
        break
      yield* walk({ ...v, [c.key]: value }, i + 1)
    }
  }
  yield* walk(base, 0)
}

// A preferred, B preferred, genuine ties and B failing a hard constraint.
// The first three counts include only pairs in which both designs pass.
const table = {
  '07-04': [
    [5, 5, 0, 0],
    [5, 4, 0, 2],
  ],
  '08-04': [
    [56, 73, 0, 17],
    [3, 17, 0, 12],
  ],
  '09-04': [
    [21, 19, 22, 6],
    [2, 2, 0, 3],
  ],
  '10-04': [
    [6, 3, 0, 5],
    [2, 7, 0, 5],
  ],
  '11-04': [
    [1, 1, 0, 1],
    [15, 27, 1, 20],
  ],
  '12-04': [
    [6, 11, 0, 0],
    [18, 14, 0, 0],
  ],
}
for (const [id, keys] of Object.entries(table)) {
  for (const revised of [false, true])
    test(
      id + ' · a genuine choice between two passing designs · ' + (revised ? 'revised' : 'initial'),
      async (t) => {
        const r = await loadRig(id)
        const count = [0, 0, 0, 0]
        const example = revised ? r.challenge!.alternate : r.challenge!.answer
        const prior = evaluate(r, example, revised, 1)
        const updated = evaluate(r, example, revised)
        assert.deepEqual(prior.b.values, updated.b.values)
        assert.equal(prior.quantity.target, updated.quantity.target)
        assert.equal(prior.preferred, updated.preferred)
        let total = 0
        for (const v of settings(r, revised)) {
          total++
          const ka = predict(id, v, revised)
          const ok = r.challenge!.check(v, revised).pass
          if (ok !== ka.passes) assert.fail('Feasibility differs on ' + JSON.stringify(v))
          if (!ok) continue
          const ev = evaluate(r, v, revised)
          const { a, b, priority } = ev
          assert.deepEqual(a.values, v)
          assert.notDeepEqual(a.values, b.values)
          assert.deepEqual(b.values, r.normalize(b.values))
          for (const key of Object.keys(conditions(r, revised))) assert.equal(b.values[key], v[key])
          const kb = predict(id, b.values, revised)
          assert.equal(kb.passes, b.feasible, JSON.stringify(b.values))
          const best = !kb.passes || ka.rank > kb.rank ? 'a' : ka.rank === kb.rank ? 'equal' : 'b'
          assert.equal(ev.preferred, best, JSON.stringify({ v, proposed: b.values }))
          assert.ok(
            Math.abs(kb.target - ev.quantity.target) <= 1e-6,
            [kb.target, ev.quantity.target].join(' vs '),
          )
          const score = assess(ev, { choice: best, numeric: String(kb.target), probe: ev.probe.correct })
          assert.ok(justified(score))
          assert.ok(swaps(r, a, b).length > 5)
          if (best === 'equal') assert.notEqual(priority.other.at(a), priority.other.at(b))
          count[!kb.passes ? 3 : best === 'a' ? 0 : best === 'b' ? 1 : 2]++
        }
        assert.deepEqual(count, keys[Number(revised)])
        t.diagnostic(
          total +
            ' tested designs. Passing pairs by winner, A ' +
            count[0] +
            ', B ' +
            count[1] +
            ', tied ' +
            count[2],
        )
      },
    )
}

test('a cycle tied on peak pressure calls out the change in external heat, including a partial last step', async () => {
  const r = await loadRig('09-04')
  for (const recovery of [90, 92.25]) {
    const e = evaluate(r, { ...r.challenge!.answer, ratio: 1.95, hot: 615, recovery })
    assert.equal(e.b.values.recovery, 95)
    assert.equal(e.a.read('cycle'), e.b.read('cycle'))
    assert.equal(e.a.read('peak'), e.b.read('peak'))
    assert.ok(e.priority.other.at(e.a) > e.priority.other.at(e.b))
    assert.match(e.priority.explanation, /storage/)
    assert.equal(e.preferred, 'equal')
  }
})

test('a low torque and a different stiffness split need different engineering advice', async () => {
  const r = await loadRig('08-04')
  const v: Values = { ...r.challenge!.answer, fraction: 0.3 }
  const first = evaluate(r, v, false, 1),
    later = evaluate(r, v)
  assert.match(first.priority.explanation, /torque/)
  assert.match(later.priority.explanation, /larger C/)
  assert.equal(later.b.values.torque, v.torque)
  assert.equal(later.b.values.fraction, 0.275)
  assert.ok(later.b.read('peak') < later.a.read('peak'))
  assert.ok(later.b.read('clamp') < later.a.read('clamp'))
})

test('changing both the finish and the film coefficient is visible even at the limit', async () => {
  const r = await loadRig('11-04')
  const e = evaluate(r, { ...r.challenge!.alternate, h: 16 }, true)
  assert.match(swaps(r, e.a, e.b), /15.5.*Emissivity 1/)
  assert.match(e.priority.explanation, /radiation/)
  assert.ok(e.b.read('radiation') > e.a.read('radiation'))
  assert.ok(e.b.read('air') < e.a.read('air'))
})
