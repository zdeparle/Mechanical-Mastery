import test from 'node:test'
import assert from 'node:assert/strict'
import { cameraTest, coolingCase } from '../../src/projects/cooling'
import { compareDesign } from '../../src/projects/comparison'
import { ghost, printRun } from '../../src/projects/ghost'
import { quantityFeedback } from '../../src/projects/feedback'
import { rover, sections } from '../../src/projects/rover'

test('Design questions allow a quiet return and a repaired joint that eliminates the fault', () => {
  const revised = ghost(true)
  const delay = Math.PI * 1000 / Math.sqrt((100000 / 0.32) * (1 - 0.02 ** 2))
  const settings = { ...revised.start, mass: 0.2, stiffness: 100, fitHz: 100.658, fitZ: 2, profile: 2, delay }
  const tool = printRun(settings, true)
  assert.ok(tool.leadingResidual < 1e-14 && tool.residual < 1e-14)
  const test = revised.run(settings).test
  assert.match(test.question, /any step spacing/)
  assert.match(test.options[1], /always/)
  const cool = coolingCase(true)
  const values = { ...cool.start, repair: 1, speed: 0 }
  const first = cameraTest(values, false)
  const second = cameraTest(values, true)
  assert.equal(second.R, first.R)
  assert.equal(second.UA, first.UA)
  assert.equal(second.flow, first.flow)
  const difference = second.ambient - first.ambient + (second.heat - first.heat) * (first.R + 1 / first.UA)
  assert.ok(Math.abs(second.module - first.module - difference) < 1e-12)
  const report = compareDesign(cool, values, cool.run(values), { revised: false, values })
  assert.match(report.change, /0\.156 °C/)
  assert.match(report.change, /same airflow and contact resistance/)
})

test('Rover feedback distinguishes lifting the trolley from including its weight in the rail load', () => {
  for (const revised of [false, true]) {
    const c = rover(revised)
    const r = c.run(c.start)
    const a = revised ? 0 : 2
    const speed = 1
    const input = (force: number) => `${(force * speed) / 0.8} W`
    const line = 150 * (10 + a)
    const liftingBoth = input((150 + 50) * (10 + a))
    const fromRailLoad = input(line + 50 * 10)
    assert.equal(quantityFeedback(c, r, input(line)), '')
    if (revised) {
      assert.equal(liftingBoth, fromRailLoad)
      assert.match(quantityFeedback(c, r, '2.5 kW'), /50 kg trolley.*constant speed/)
    } else {
      assert.equal(fromRailLoad, '2875 W')
      assert.equal(liftingBoth, '3000 W')
      assert.match(quantityFeedback(c, r, fromRailLoad), /500 N weight.*600 N for the trolley alone/)
      assert.match(quantityFeedback(c, r, liftingBoth), /200 kg upward at 2 m\/s²/)
    }
  }
})

test('Every heavier passing rail gets an attainable next cut and signed stress and sag comparisons', () => {
  let count = 0
  for (const revised of [false, true]) {
    const c = rover(revised)
    // Work in N and mm. W is the total weight distributed along the span.
    const candidates = sections.map(([b, h], section) => {
      const L = 3000
      const mass = 7800 * L * b * h * 1e-9
      const W = mass * 10
      const P = revised ? 2000 : 2300
      const I = (b * h ** 3) / 12
      const stressMargin = 30 - ((P / 4 + W / 8) * L * h) / (2 * I)
      const sagMargin = 2 - ((P / 48 + (5 * W) / 384) * L ** 3) / (200000 * I)
      return { section, b, h, mass, stressMargin, sagMargin }
    })
    const passing = candidates
      .filter((s) => s.stressMargin >= 0 && s.sagMargin >= 0)
      .sort((a, b) => a.mass - b.mass)
    const [best, ...others] = passing
    for (const other of others) {
      const { evidence, investigate } = c.run({ section: other.section }).decision
      const lighter = passing.filter((s) => s.mass < other.mass)
      if (revised) {
        assert.match(investigate, /lighter, deeper/)
        assert.ok(lighter.some((s) => s.h > other.h))
      } else {
        assert.match(investigate, /depth at 120 mm.*reduce the width/)
        assert.ok(lighter.some((s) => s.h === other.h && s.b < other.b))
      }
      const stress = other.stressMargin - best.stressMargin
      const sag = other.sagMargin - best.sagMargin
      assert.ok(evidence.includes(`${(other.mass - best.mass).toFixed(2)} kg more`))
      assert.ok(
        evidence.includes(`${Math.abs(stress).toFixed(3)} MPa ${stress > 0 ? 'more' : 'less'} stress margin`),
      )
      assert.ok(
        evidence.includes(`${Math.abs(sag).toFixed(3)} mm ${sag > 0 ? 'more' : 'less'} sag allowance`),
      )
      assert.ok(c.examples[other.section].why.includes(evidence))
      count++
    }
  }
  assert.equal(count, 4)
})

test('At the 55 °C crossing the sink and contact rises add to the observed rise, before equilibrium', () => {
  let count = 0
  for (const revised of [false, true]) {
    const c = coolingCase(revised)
    const ambient = revised ? 40 : 35
    const watts = revised ? 22 : 24
    for (let speed = 0; speed <= 20; speed++) {
      const report = c.run({ ...c.start, repair: revised ? 2 : 1, speed })
      const steadySinkRise = watts / (0.45 + 1.75 * Math.sqrt(speed / 20))
      const steadyDrop = watts * 0.2
      if (ambient + steadySinkRise + steadyDrop <= 55) continue
      const [t] = report.events!.find(([, name]) => name.includes('reaches 55 °C'))!
      const live = Object.fromEntries(report.live(t).map((m) => [m.key, m.value]))
      const rise = live.s - ambient
      const drop = live.contact * 0.2
      assert.ok(Math.abs(ambient + rise + drop - 55) < 1e-10)
      assert.ok(rise < steadySinkRise && drop < steadyDrop && live.contact < watts)
      const [crossing, steady] = report.decision.evidence.split('At steady state')
      assert.ok(crossing.includes(`${speed * 5}% fan speed`))
      assert.ok(crossing.includes(`${rise.toFixed(2)} K above the room`))
      assert.ok(crossing.includes(`${drop.toFixed(2)} K above the sink`))
      assert.ok(crossing.includes(`${live.contact.toFixed(2)} W`))
      assert.ok(steady.includes(`${watts} W`))
      assert.ok(steady.includes(`${steadySinkRise.toFixed(2)} K`))
      assert.ok(steady.includes(`${steadyDrop.toFixed(2)} K`))
      count++
    }
  }
  assert.equal(count, 9 + 18)
})

test('The unrepaired camera diagnosis labels the separate steady inspection even with the trial fan off', () => {
  for (const revised of [false, true]) {
    const c = coolingCase(revised)
    const r = c.run({ ...c.start, speed: 0 })
    assert.match(r.decision.evidence, /0% fan speed.*separate full-speed test at thermal equilibrium/)
    if (revised) {
      const restricted = 1000 * Math.sqrt(60 / (250000 + 1500000))
      assert.ok(r.decision.evidence.includes(`${restricted.toFixed(3)} L/s`))
      assert.match(r.decision.evidence, /10 L\/s.*4\.4 K/)
    } else {
      assert.match(r.decision.evidence, /both units move 10 L\/s.*16\.8 K.*4\.8 K/)
    }
  }
})
