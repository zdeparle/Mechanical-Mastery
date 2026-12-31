import assert from 'node:assert/strict'
import test from 'node:test'
import { loadRig } from '../../src/rigs'
import { cancels } from '../../src/inspection/exact'
import { displayPair } from '../../src/inspection/display'
import { inspectChange, type Inspection } from '../../src/inspection/inspect'

function tie(x: Inspection) {
  const displayed = displayPair(x)
  assert.equal(x.outcome, 'tie', x.id + ' ' + JSON.stringify(x.before.values))
  assert.equal(displayed.first, displayed.second)
  const a = x.before.reading!.value,
    b = x.after.reading!.value
  if (a !== b) {
    assert.ok(displayed.raw?.length && displayed.note)
    assert.ok(Math.abs(a - b) < 1e-10, 'Analytic cancellation must agree with the underlying solver')
  }
}

test('Decimal identities work at unequal scales without widening the zero set', () => {
  assert.ok(cancels([0.1, 0.2], [-0.02]))
  assert.ok(cancels([1.2e-12, 2.5e6], [-0.000003]))
  assert.ok(!cancels([1.200000000001e-12, 2.5e6], [-0.000003]))
  assert.ok(!cancels([1e-220, 1e-120]))
  assert.ok(!cancels([0.1 + 0.2], [-0.3]))
})

test('The east sensor vanishes only for a strictly perpendicular axis', async () => {
  const r = await loadRig('01-02')
  for (const angle of [-90, 90]) {
    const x = inspectChange(r, { angle, speed: 0.8 })
    tie(x)
    assert.equal(displayPair(x).first, '0 m/s')
    assert.equal(x.before.reading!.value, 0)
    assert.equal(x.after.reading!.value, 0)
    assert.equal(displayPair(x).raw, undefined)
    assert.equal(inspectChange(r, { angle: angle * (1 - 1e-12), speed: 0.8 }).outcome, 'rise')
    assert.equal(inspectChange(r, { angle: angle * (1 + 1e-12), speed: 0.8 }).outcome, 'fall')
  }
})

test('26 exact cable balances agree across isolated bodies, with response on either side', async () => {
  const r = await loadRig('03-01')
  for (let drag = 0; drag <= 25; drag++) {
    const v = { drag, pull: 2 * drag, angle: 60 }
    tie(inspectChange(r, v))
    assert.equal(inspectChange(r, { ...v, pull: v.pull + 1e-9 }).outcome, 'fall')
    if (drag > 0) assert.equal(inspectChange(r, { ...v, pull: v.pull - 1e-9 }).outcome, 'rise')
  }
})

test('A through-pivot pull leaves the couple and a balanced pull leaves zero residual', async () => {
  const r = await loadRig('04-01')
  const aligned = inspectChange(r, { angle: 180, couple: -2, length: 0.4, force: 150 })
  tie(aligned)
  assert.equal(displayPair(aligned).first, '−2 N·m')
  assert.equal(displayPair(inspectChange(r, { angle: 30, couple: -15 })).first, '0 N·m')
  assert.notEqual(displayPair(inspectChange(r, { angle: 30, couple: -15.00000001 })).first, '0 N·m')
})

test('Equal slip and requested loads are a tie until the push is raised', async () => {
  const r = await loadRig('04-04')
  const v = { position: 2, push: 500, mu: 0.35, height: 2, load: 500 }
  tie(inspectChange(r, v, 0.49))
  assert.equal(inspectChange(r, v, 0.490000001).outcome, 'rise')
  tie(inspectChange(r, v, 0.489999999))
})

test('967 first-yield coincidences across the control grids preserve the elastic limit', async () => {
  const r = await loadRig('05-02')
  let matches = 0
  for (let E = 50; E <= 220; E += 5)
    for (let yieldMPa = 100; yieldMPa <= 500; yieldMPa += 5) {
      const stiffer = Math.max(E, E <= 150 ? 200 : 100)
      const ticks = (20 * yieldMPa) / stiffer
      if (!Number.isInteger(ticks) || ticks < 2 || ticks > 160) continue
      const v = { peak: ticks / 200, modulus: E, yield: yieldMPa }
      tie(inspectChange(r, v))
      if (ticks < 160) assert.notEqual(inspectChange(r, { ...v, peak: v.peak + 1e-10 }).outcome, 'tie')
      matches++
    }
  assert.equal(matches, 967)
})

test('237 different pulley pairs having r₁r₂ = J/m give the same belt force', async () => {
  const r = await loadRig('07-02')
  let matches = 0
  for (let m = 10; m <= 50; m++)
    for (let d = 10; d <= 50; d++) {
      const other = d / 2 <= 10.25 ? 25 : 16
      const rotor = (m * d * other) / 400
      if (!Number.isInteger(rotor) || rotor < 5 || rotor > 80) continue
      const v = { radius: d / 2, mass: m / 100, rotor }
      tie(inspectChange(r, v))
      if (rotor < 80) assert.notEqual(inspectChange(r, { ...v, rotor: rotor + 1e-10 }).outcome, 'tie')
      matches++
    }
  assert.equal(matches, 237)
})

test('Equal split phases, exact cancellation and asymmetric damping weights remain distinct', async () => {
  const r = await loadRig('07-04')
  let matches = 0
  for (let frequency = 20; frequency <= 200; frequency++)
    for (let d = 200; d <= 1800; d++) {
      const other = d <= 600 ? 800 : 400
      if ((frequency * (d + other)) % 100000 !== 0 && (frequency * (d - other)) % 100000 !== 0) continue
      tie(inspectChange(r, { profile: 1, frequency, delay: d / 100 }))
      matches++
    }
  assert.equal(matches, 20)
  const v = { profile: 1, frequency: 125, delay: 4 }
  const exact = inspectChange(r, v)
  assert.equal(displayPair(exact).first, '0 mm')
  assert.ok(displayPair(exact).raw)
  assert.notEqual(displayPair(inspectChange(r, { ...v, profile: 2 })).first, '0 mm')
  assert.notEqual(displayPair(inspectChange(r, { ...v, delay: 4.000000001 })).first, '0 mm')
})

test('A vented tap reports depth in each liquid, even at a non-grid depth and replay instant', async () => {
  const r = await loadRig('10-01')
  const values = { depth: 2.345678, density: 930 }
  tie(inspectChange(r, values, 0.834915))
  const small = inspectChange(r, { ...values, cover: 1e-10 }, 0.834915)
  assert.equal(small.outcome, 'fall')
  assert.notEqual(displayPair(small).first, displayPair(small).second)
  assert.equal(inspectChange(r, { ...values, cover: -1e-10 }, 0.834915).outcome, 'rise')
})

test('Width and tolerance arithmetic resolves exact contact independently of display precision', async () => {
  const fit = await loadRig('12-01'),
    stack = await loadRig('12-02'),
    wall = await loadRig('12-03')
  assert.equal(
    displayPair(inspectChange(fit, { slot: 40, slotTol: 0.02, width: 39.9, tolerance: 0.08 })).first,
    '0 mm',
  )
  assert.equal(displayPair(inspectChange(stack, { width: 39.84 })).first, '0 mm')
  assert.equal(
    displayPair(
      inspectChange(wall, { cad: 39.88, shrink: 0, pocket: 36.2, paths: 4, bead: 0.45, tolerance: 0.08 }),
    ).first,
    '0 mm',
  )
  const trial = await loadRig('12-04')
  let pairs = 0
  for (let i = 3950; i <= 4040; i++) {
    const tolerance = (3998000 - 995 * i) / 100000
    if (tolerance < 0.03 || tolerance > 0.15) continue
    const v = { cad: i / 100, tolerance, model: 0 }
    const x = inspectChange(trial, v)
    tie(x)
    assert.equal(displayPair(x).first, '0 mm')
    assert.equal(inspectChange(trial, { ...v, tolerance: tolerance + 1e-7 }).outcome, 'fall')
    assert.equal(inspectChange(trial, { ...v, tolerance: tolerance - 1e-7 }).outcome, 'rise')
    pairs++
  }
  assert.equal(pairs, 12)
})
