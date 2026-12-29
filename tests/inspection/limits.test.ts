import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig, type Values } from '../../src/rigs'
import { cases, contrastFor, inspectChange, tryCondition } from '../../src/inspection/inspect'
import { displayPair, warnings } from '../../src/inspection/display'

const trial = async (id: string, v: Values = {}, t = 1) => inspectChange(await loadRig(id), v, t)

test('Fourteen experiments reverse the response to exactly the same pair of input settings', async () => {
  for (const id of [
    '01-02',
    '01-04',
    '02-02',
    '03-01',
    '03-02',
    '07-01',
    '07-04',
    '08-04',
    '09-02',
    '09-03',
    '10-01',
    '11-03',
    '11-04',
    '12-04',
  ]) {
    const r = await loadRig(id)
    const { conditions, input } = cases[id]
    const control = r.controls.find((c) => c.key === input)!
    for (const value of [control.min, r.defaults[input], control.max]) {
      const base = inspectChange(r, { [input]: value })
      const [a, b] = conditions.map((c) => tryCondition(r, base, c))
      assert.deepEqual([a.from, a.to], [b.from, b.to], id)
      assert.deepEqual([a.outcome, b.outcome].sort(), ['fall', 'rise'], id)
    }
  }
})

test('An unconstrained peak outside the available pulley range is identified on both sides', async () => {
  const small = await trial('07-02', { mass: 0.5, rotor: 5, radius: 8 })
  const large = await trial('07-02', { mass: 0.1, rotor: 80, radius: 8 })
  assert.equal(small.outcome, 'fall')
  assert.match(small.explanation, /below the 5 mm minimum/)
  assert.equal(large.outcome, 'rise')
  assert.match(large.explanation, /beyond the 25 mm maximum/)
})

test('The return speed matters only after reversal. A taller chute can move the tray error either way', async () => {
  const tray = { out: 1, back: 0.25, seconds: 5, reverse: 3 }
  assert.equal((await trial('01-03', tray, 0.6)).outcome, 'tie')
  const after = await trial('01-03', tray, 0.60000001)
  assert.equal(after.outcome, 'fall')
  assert.notEqual(displayPair(after).first, displayPair(after).second)
  const early = await trial('01-04', { release: 1, height: 0.49 }, 0.174)
  const late = await trial('01-04', { release: 3, height: 0.49 }, 0.174)
  assert.equal(early.outcome, 'rise')
  assert.equal(late.outcome, 'fall')
  assert.match((await trial('01-04', { release: 2.5, height: 0.49 })).explanation, /straddle/)
})

test('At the velocity knots, the outgoing slope changes sign of sensitivity and then loses it', async () => {
  const r = await loadRig('02-02')
  const read = (shutter: number) => inspectChange(r, { shutter, v2: 0.8 })
  assert.deepEqual(
    [24.99999, 25, 49.99999, 50, 74.99999, 75].map((s) => read(s).outcome),
    ['tie', 'fall', 'fall', 'rise', 'rise', 'tie'],
  )
  assert.ok(read(25).before.warning)
  assert.equal(read(49.99999).before.warning, undefined)
  assert.equal((await trial('02-01', { window: 1 })).outcome, 'tie')
  assert.equal((await trial('02-03', { v2: 0, v3: 0.8 })).outcome, 'tie')
  assert.equal((await trial('02-04', { duration: 2, accel: 0.2, limit: 0.2 })).outcome, 'tie')
})

test('A stronger brake initially gives more negative acceleration, then zero while the other brake still acts', async () => {
  const r = await loadRig('03-02'),
    v = { brake: 24, mass: 12, speed: 2, record: 1 }
  assert.equal(inspectChange(r, v, 1 / 3 - 1e-9).outcome, 'fall')
  const stop = inspectChange(r, v, 1 / 3)
  assert.deepEqual([stop.before.facts.a, stop.after.facts.a], [-2, 0])
  assert.equal(stop.outcome, 'rise')
  assert.equal(inspectChange(r, v, 1).outcome, 'tie')
  const signed = await trial('03-03', { stroke: 0.4 }, 0.5)
  assert.equal(signed.outcome, 'rise')
  assert.ok(signed.before.facts.power < 0 && signed.after.facts.power < 0)
  assert.equal((await trial('03-04', { profile: 2 })).outcome, 'tie')
})

test('A larger span can reverse the anchor, and higher friction cannot undo lift', async () => {
  const overhang = await trial('04-02', { position: 4.5, span: 2.5 })
  assert.ok(overhang.before.facts.left < 0 && overhang.after.facts.left > 0)
  assert.equal(warnings(overhang)[0].label, 'Before')
  const slip = await trial('04-04', { mu: 0.25, push: 500, position: 2 })
  assert.equal(slip.outcome, 'rise')
  assert.deepEqual([slip.before.facts.force, slip.after.facts.force], [200, 500])
  const lift = await trial('04-04', { mu: 0.25, push: 500, position: 4, height: 3 })
  assert.equal(lift.outcome, 'tie')
  assert.equal(lift.before.facts.force, 400 / 3)
})

test('Plastic set survives unloading. A slack tie acquires force only beyond the closure pull', async () => {
  const v = { peak: 0.25, modulus: 100, yield: 250 }
  assert.equal((await trial('05-02', v, 0.25)).outcome, 'tie')
  const loaded = await trial('05-02', v, 0.5),
    unloaded = await trial('05-02', v, 1)
  assert.equal(loaded.after.facts.plastic, 0.125)
  assert.equal(unloaded.after.facts.plastic, loaded.after.facts.plastic)
  assert.equal(displayPair(unloaded).change, '+0.125 percentage points')
  assert.equal((await trial('05-03', { load: 1.6 })).outcome, 'tie')
  const taut = await trial('05-03', { load: 1.600000001 })
  assert.equal(taut.outcome, 'fall')
  assert.equal(taut.after.facts.B, 0)
  assert.ok(taut.before.facts.B > 0)
})

test('The right-hand shear jumps at a wheel. The bending comparison vanishes at both supports', async () => {
  const v = { position: 0.5, cut: 0.7 }
  assert.equal((await trial('06-01', v, 5 / 7 - 1e-8)).outcome, 'tie')
  const jump = await trial('06-01', v, 5 / 7)
  assert.deepEqual([jump.before.facts.V, jump.after.facts.V], [-50, 50])
  for (const position of [0, 1]) assert.equal((await trial('06-03', { position })).outcome, 'tie')
  const next = await trial('06-03', { position: 1 }, 0.99999999)
  assert.equal(next.outcome, 'fall')
  assert.equal(next.before.facts.stress / next.after.facts.stress, 4)
  assert.equal((await trial('06-04', { height: 20, ends: 1 }, 0)).outcome, 'rise')
})

test('A reversing motor and a decaying oscillation separate signed readings from magnitudes', async () => {
  const v = { radius: 8, speed: 300, rate: -1200, duration: 0.5 }
  const r = await loadRig('07-01')
  assert.deepEqual(
    [0.49, 0.5, 0.51].map((t) => inspectChange(r, v, t).outcome),
    ['rise', 'tie', 'fall'],
  )
  assert.equal((await trial('07-02', { torque: 0.04, drag: 0.04 })).outcome, 'tie')
  assert.equal((await trial('07-03', { damping: 0 }, 0)).outcome, 'tie')
  const negative = await trial('07-03', { damping: 0 }, 0.04)
  assert.ok(negative.before.facts.offset < 0 && negative.after.facts.offset < 0)
  assert.equal(negative.outcome, 'rise')
  assert.equal((await trial('07-04', { profile: 0 })).outcome, 'tie')
  assert.equal((await trial('07-04', { profile: 1, frequency: 50, delay: 4 })).outcome, 'fall')
  assert.equal((await trial('07-04', { profile: 1, frequency: 100, delay: 4 })).outcome, 'rise')
})

test('A high preload stays within the comparison domain and the fatigue trend reverses when clamp disappears', async () => {
  const r = await loadRig('08-03')
  const high = inspectChange(r, { preload: 22, load: 4 })
  const { next } = contrastFor(r, high)
  assert.equal(next.outcome, 'tie')
  assert.equal(next.before.facts.clamp, 0)
  assert.equal(next.after.facts.clamp, 0)
  const v = { fraction: 0.15, minimum: 2, maximum: 12, scatter: 0 }
  assert.equal((await trial('08-04', { ...v, torque: 24 })).outcome, 'rise')
  assert.equal((await trial('08-04', { ...v, torque: 10 })).outcome, 'fall')
  assert.equal((await trial('08-04', { ...v, torque: 10, minimum: 0 })).outcome, 'tie')
  assert.equal((await trial('08-01', { efficiency: 1 })).outcome, 'tie')
})

test('A changed gas boundary alters inventory and a changed path can reverse stored energy at identical stroke fractions', async () => {
  const v = { volume: 1.2, temperature: 400, surroundings: 120 }
  assert.equal((await trial('09-01', { ...v, valve: 0 }, 0.43)).outcome, 'tie')
  assert.equal((await trial('09-01', { ...v, valve: 1 }, 0.43)).outcome, 'rise')
  const r = await loadRig('09-02')
  assert.deepEqual(
    [0, 1, 2].map((process) => inspectChange(r, { process, ratio: 2 }, 0.43).outcome),
    ['tie', 'fall', 'rise'],
  )
  assert.equal((await trial('09-03', { ratio: 1.5, temperature: 450 }, 0.5)).outcome, 'rise')
  assert.equal((await trial('09-03', { ratio: 1.5, temperature: 450 }, 1)).outcome, 'fall')
  assert.equal((await trial('09-03', { ratio: 1 }, 1)).outcome, 'tie')
})

test('A stopped pipe has no friction factor. With flow on one side, preserve the one valid reading', async () => {
  const r = await loadRig('10-03')
  const off = inspectChange(r, r.defaults, 0)
  assert.equal(off.outcome, 'unavailable')
  assert.equal(off.before.reading, undefined)
  assert.equal(off.after.reading, undefined)
  assert.equal(off.before.facts.head, r.defaults.lift)
  const start = inspectChange(r, { flow: 0 })
  assert.equal(start.outcome, 'unavailable')
  assert.equal(displayPair(start).first, 'Unavailable')
  assert.ok(start.after.reading!.value > 0)
  assert.equal(displayPair(start).change, undefined)
  assert.ok(['rise', 'fall'].includes(contrastFor(r, start).next.outcome))
  const flowFor = (re: number) => (re * Math.PI * 0.012 * 1e-6 * 60000) / 4
  for (const [re, warning] of [
    [2300, false],
    [2300.01, true],
    [3999.99, true],
    [4000, false],
  ] as const) {
    const x = inspectChange(r, { flow: flowFor(re) })
    assert.equal(!!x.before.warning, warning)
    assert.ok(Math.abs(x.before.facts.Re - re) < 1e-9)
  }
})

test('A metered hose can be idle, and restricting B in a shared loop can raise A while the total flow falls', async () => {
  assert.equal((await trial('10-02', { share: 0 })).outcome, 'tie')
  const pump = await trial('10-04', { lossB: 0.18, bypass: 33 }, 0.617234)
  assert.equal(pump.outcome, 'rise')
  assert.ok(pump.after.facts.flow < pump.before.facts.flow)
  assert.equal((await trial('10-04', {}, 0)).outcome, 'tie')
})

test('Thermal intervals keep their delta units. A cold receiver and a powered cold start can reverse a familiar trend', async () => {
  const pad = await trial('11-01')
  assert.equal(displayPair(pad).change, '+6 ΔK')
  assert.equal((await trial('11-02', { fins: 0 })).outcome, 'tie')
  const cold = await trial('11-03', { emissivity: 0.2, surface: 20, surroundings: 80 })
  assert.equal(cold.outcome, 'fall')
  assert.ok(cold.after.facts.net < 0)
  assert.equal((await trial('11-03', { surface: 25, surroundings: 25 })).outcome, 'tie')
  const v = { start: 10, ambient: 20, h: 10, power: 20, fins: 375, duration: 300 }
  const early = await trial('11-04', v, 0.02),
    late = await trial('11-04', v, 1)
  assert.equal(early.outcome, 'rise')
  assert.equal(late.outcome, 'fall')
  assert.match(displayPair(late).change!, /Δ°C/)
  assert.equal((await trial('11-04', { start: 20, ambient: 20, power: 0, emissivity: 1 })).outcome, 'tie')
})

test('A single-material fit enlarges an existing gap or interference while the faster-expanding tongue consumes clearance', async () => {
  const v = { hot: 50, model: 0, cad: 39.95, tolerance: 0.08 }
  assert.equal((await trial('12-04', v, 0)).outcome, 'tie')
  assert.equal((await trial('12-04', v, 0.67)).outcome, 'rise')
  const interference = await trial('12-04', { ...v, cad: 40.3 })
  assert.equal(interference.outcome, 'fall')
  assert.ok(interference.before.facts.now < 0)
  const two = await trial('12-04', { ...v, model: 1 })
  assert.equal(two.outcome, 'fall')
  assert.equal(two.before.warning, undefined)
  assert.match(two.after.warning!, /extrapolation/)
})
