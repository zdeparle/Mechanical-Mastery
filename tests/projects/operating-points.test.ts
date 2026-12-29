import assert from 'node:assert/strict'
import test from 'node:test'
import { cameraTest, coolingCase } from '../../src/projects/cooling'
import { ghost, mount, spacingTrial } from '../../src/projects/ghost'
import { fresh, score } from '../../src/projects/review'

test('A fine joint probe distinguishes a small closing force, the onset of opening and an open joint', () => {
  const c = ghost()
  for (const probe of [15.99997, 16, 16.00003]) {
    const bolt = Math.max(probe, 12 + 0.25 * probe)
    const clamp = bolt - probe
    const z = mount(probe)
    assert.ok(Math.abs(z.bolt - bolt) < 1e-12)
    assert.ok(Math.abs(z.clamp - clamp) < 1e-12)
    const r = c.run({ ...c.start, probe })
    const row = r.tables
      .find((t) => t.title.startsWith('Mount under'))!
      .rows.find((row) => String(row[0]).endsWith(' · probe'))!
    assert.equal(row[0], String(probe) + ' · probe')
    if (clamp > 0) {
      assert.equal(row[1], '<16')
      assert.equal(row[2], '<0.0001')
      assert.match(String(row[3]), /^Closed/)
    } else {
      assert.equal(Number(row[1]), probe)
      assert.equal(row[2], '0')
      assert.match(String(row[3]), probe === 16 ? /^At opening/ : /^Open,/)
    }
    assert.equal(r.result.find((m) => m.key === 'clamp')!.value, 6)
  }
})

test('The same command deadline governs the revised verdict, replay, score and zero-offset timing trial', () => {
  const c = ghost(true)
  // Every other limit clears. The 13 ms gap is part of the 19 ms deadline.
  for (const delay of [5.999999, 6, 6.00000000000002, 6.000001]) {
    const v = { ...c.start, fitHz: 100.7, fitZ: 2, mass: 0.15, stiffness: 74, profile: 1, delay }
    const r = c.run(v)
    const pass = delay <= 6.00000000000002 // remains inside the existing 19 ms roundoff allowance
    assert.equal(r.limits.find((l) => l.name === 'Command duration')!.pass, pass)
    assert.equal(score(r, fresh(c)).optimized, pass)
    assert.equal(spacingTrial(v, true, 0).timeOk, pass)
    assert.equal(r.decision.title.includes('clears'), pass)
    assert.ok(Math.abs(r.live(r.decision.at)[0].value - Math.min(19, 13 + delay)) < 1e-12)
    if (!pass) {
      assert.match(r.decision.evidence, /less than 0\.00001 ms late/)
      assert.match(r.caption(r.decision.at), /still has a command/)
    }
  }
})

test('A stopped fan cannot separate the two inlets. The diagnostic asks for a powered comparison.', () => {
  const c = coolingCase(true)
  for (const repair of [0, 1, 2]) {
    const stopped = { ...c.start, repair, speed: 0 }
    const z = cameraTest(stopped, true)
    assert.equal(z.flow, 0)
    assert.equal(z.fanWatts, 0)
    const r = c.run(stopped)
    if (repair !== 2) assert.match(r.decision.investigate, /zero flow.*full speed/)
    // Independently solve 60 − 250000 Q² = b Q² with the fan at rated speed.
    const rated = cameraTest({ ...stopped, speed: 20 }, true)
    const b = repair === 2 ? 350000 : 1500000
    assert.ok(Math.abs(rated.flow - Math.sqrt(60 / (250000 + b))) < 1e-14)
  }
})

test('Printer summaries distinguish near misses from the inclusive residual cutoff on both slider grids', () => {
  for (const [revised, mass, stiffness, profile, delay] of [
    [false, 0.29, 113, 2, 5.1],
    [true, 0.22, 91, 1, 5.93],
    [true, 0.15, 63, 1, 5.79],
  ] as const) {
    const c = ghost(revised)
    const r = c.run({ ...c.start, fitHz: 100.7, fitZ: 2, mass, stiffness, profile, delay })
    // Recover the envelope from two replay positions a quarter period apart,
    // compensating for the decay before the second reading.
    const omega = Math.sqrt((stiffness * 1000) / (mass + (revised ? 0.12 : 0)))
    const quarter = Math.PI / (2 * omega * Math.sqrt(1 - 0.02 ** 2))
    const end = delay / 1000 + (revised ? 0.013 : 0)
    const error = (t: number) => r.live(t / 0.12).find((m) => m.key === 'error')!.value
    const envelope = Math.hypot(error(end), error(end + quarter) * Math.exp(0.02 * omega * quarter))
    assert.ok(Math.abs(envelope - 0.008) < 0.000005)
    const passes = envelope <= 0.008
    assert.equal(score(r, fresh(c)).optimized, passes)
    assert.ok(r.limits.find((l) => l.name === 'Settling time')!.pass)
    assert.match(r.summary, passes ? /just under 0\.008 mm/ : /just over 0\.008 mm/)
    if (!passes) assert.match(r.decision.evidence, /just over 0\.008 mm.*velocity/)
  }
})
