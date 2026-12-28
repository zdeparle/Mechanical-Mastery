import test from 'node:test'
import assert from 'node:assert/strict'
import { cases } from '../../src/projects/review'
import { bound, type Values } from '../../src/projects/types'
import { liftBounds, lift, sections } from '../../src/projects/rover'
import { printBounds, printRun, ghost } from '../../src/projects/ghost'
import { cameraBounds, cameraTest, coolingCase, fanTrials } from '../../src/projects/cooling'

const inside = (lo: number, x: number, hi: number, slack = 1e-10) => {
  assert.ok(Number.isFinite(lo) && Number.isFinite(x) && Number.isFinite(hi))
  assert.ok(lo <= x + slack && x <= hi + slack, `${lo} ≤ ${x} ≤ ${hi}`)
}
const near = (x: number, value: number) => inside(value, x, value)

test('Original and changed briefs reject missing, inherited and out-of-domain settings before computing', () => {
  for (const make of Object.values(cases))
    for (const revised of [false, true]) {
      const c = make(revised)
      for (const v of [null, {}, [], Object.create(c.start)])
        assert.throws(() => c.run(v as Values), RangeError)
      for (const k of c.controls) {
        const bad = [
          k.min - k.step,
          k.max + k.step,
          NaN,
          -Infinity,
          Infinity,
          ...(k.options || k.integer ? [k.min + 0.5] : []),
        ]
        for (const x of bad)
          assert.throws(() => c.run({ ...c.start, [k.key]: x }), RangeError, c.id + ' ' + k.label)
        for (const x of [k.min, k.max]) {
          const z = c.run({ ...c.start, [k.key]: x })
          for (const f of [0, 0.5, 1]) {
            assert.ok(z.live(f).every((m) => Number.isFinite(m.value)))
            assert.ok(z.caption(f))
          }
        }
      }
      const report = c.run(c.start)
      for (const f of [-0.001, 1.0001, NaN, Infinity]) {
        assert.throws(() => report.live(f), RangeError)
        assert.throws(() => report.caption(f), RangeError)
      }
      const table = report.tables.at(-1)!
      assert.match(table.note!, /Ungraded sensitivity test/)
      assert.equal(table.rows.length, 3)
    }
})

test('Rover · bound all combinations of mass and instantaneous acceleration independently', () => {
  for (const revised of [false, true])
    for (const [i, [b, h]] of sections.entries()) {
      const [lo, nom, hi] = liftBounds(i, revised),
        target = lift(i, revised)
      near(nom.tension, target.tension)
      near(nom.stress, target.stress)
      near(nom.sag, target.sag)
      const I = (b * h ** 3) / 12,
        ownWeightN = 7800 * 10 * 3 * b * h * 1e-6
      for (const m of [148, 149.99, 151, 152])
        for (const da of [-0.1, -0.01, 0, 0.03, 0.1]) {
          const pull = m * (10 + (revised ? 0 : 2) + da)
          // N and mm throughout this independent evaluation.
          const moment = (pull + 500 + ownWeightN / 2) * 750
          const stress = (moment * h) / (2 * I)
          const sag = ((pull + 500 + (5 * ownWeightN) / 8) * 3000 ** 3) / (48 * 200000 * I)
          inside(lo.tension, pull, hi.tension)
          inside(lo.stress, stress, hi.stress)
          inside(lo.sag, sag, hi.sag)
        }
      if (i === (revised ? 0 : 3)) assert.ok(hi.feasible)
    }
})

test('Ghost · check timing bounds against quadrature from four actual signed step responses', () => {
  for (const revised of [false, true])
    for (const profile of [0, 1, 2])
      for (const mass of [0.15, 0.2, 0.4])
        for (const stiffness of [40, 80, 120])
          for (const delay of [2, 4.97, 5.62, 10]) {
            const input = { ...ghost(revised).start, mass, stiffness, profile, delay }
            const [lo, nom, hi] = printBounds(input, revised),
              p = printRun(input, revised)
            near(p.residual, nom.residual)
            near(p.fixed.clamp, nom.clamp)
            // Hold the command weights fixed. Vary only the second issue time on each edge.
            const omega = Math.sqrt((1000 * stiffness) / (mass + (revised ? 0.12 : 0)))
            const d = 0.02 * omega,
              w = Math.sqrt(omega ** 2 - d ** 2)
            const g = revised ? 0.013 : 0
            const r = (t: number) => Math.exp(-d * t) * (Math.cos(w * t) + (d / w) * Math.sin(w * t))
            for (let i = -20; i <= 20; i++) {
              const step = profile === 0 ? 0 : delay / 1e3 + (i * 0.00005) / 20
              const pair = (t: number) => 0.4 * (p.first * r(t) + p.second * r(t - step))
              const err = (t: number) => pair(t) - (revised ? pair(t - g) : 0)
              const finish = step + g
              const quarter = Math.PI / (2 * w)
              const amplitude = Math.hypot(err(finish), err(finish + quarter) * Math.exp(d * quarter))
              const settle = finish + (amplitude > 0.02 ? Math.log(amplitude / 0.02) / d : 0)
              inside(lo.residual, amplitude, hi.residual)
              inside(lo.duration, finish, hi.duration)
              inside(lo.settle, settle, hi.settle)
              if (!i) near(amplitude, nom.residual)
              const preload = 12 + (i * 0.6) / 20,
                load = revised ? 14 : 8
              inside(lo.clamp, Math.max(0, preload - 0.75 * load), hi.clamp)
              inside(lo.bolt, Math.max(preload + 0.25 * load, load), hi.bolt)
            }
          }
})

test('Cooling · check every service and speed with independent room, heat and resistance limits', () => {
  for (const revised of [false, true]) {
    const c = coolingCase(revised)
    const robust: number[] = []
    for (const t of fanTrials(revised)) {
      const v = { ...c.start, speed: t.level, repair: t.repair }
      const [lo, nom, hi] = cameraBounds(v, revised)
      near(nom.module, cameraTest(v, revised).module)
      const P = revised ? 22 : 24,
        A = revised ? 40 : 35
      for (const da of [-0.5, 0.25, 0.5])
        for (const dp of [-0.5, 0, 0.5])
          for (const dr of [-0.02, 0.003, 0.02]) {
            const Q = Math.sqrt(
              (60 * (t.level / 20) ** 2) / (250000 + (revised && t.repair !== 2 ? 1500000 : 350000)),
            )
            const ua = 0.45 + 1.75 * Math.sqrt(100 * Q)
            const R = !revised && t.repair !== 1 ? 0.7 : 0.2
            const temp = A + da + (P + dp) * (R + dr + 1 / ua)
            inside(lo.module, temp, hi.module)
            inside(hi.margin, 55 - temp, lo.margin)
          }
      if (hi.margin >= 0) robust.push(t.level * 5)
    }
    if (revised) assert.deepEqual(robust, [])
    else assert.equal(Math.min(...robust), 55)
  }
})

test('Interval bounds round away from their interior even for negative margins', () => {
  for (const x of [-10.0001, -0.0000001, 0.00999, 0.99999999, 18.569999999999997, 32.5041]) {
    const lo = Number(bound(x, 3, -1)),
      hi = Number(bound(x, 3, 1))
    inside(lo, x, hi, 1e-12)
    assert.ok(hi - lo <= 0.001000001)
  }
  assert.equal(bound(18.569999999999997, 3, -1), '18.570')
  assert.throws(() => bound(Infinity, 3, 1), RangeError)
})
