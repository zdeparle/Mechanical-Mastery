import test from 'node:test'
import assert from 'node:assert/strict'
import { mechanics } from '../../src/tools/mechanics'
import type { Values } from '../../src/tools/types'
import { driveShaft, tensileReadings } from '../../src/rigs/materials'

const cases = mechanics.flatMap((t) => t.cases)
function run(id: string, patch: Values = {}) {
  const c = cases.find((c) => c.id === id)!
  const values = { ...Object.fromEntries(c.inputs.map((f) => [f.key, f.initial])), ...patch }
  const result = c.solve(values)
  const reading = (key: string) => result.readings.find((r) => r.key === key)!
  function n(key: string) {
    const v = reading(key).value
    assert.ok(v !== null)
    return v
  }
  return { ...result, n, reading }
}
function close(actual: number, want: number) {
  if (want === 0) assert.equal(actual, 0)
  else assert.ok(Math.abs(actual - want) <= Math.abs(want) * 3e-13, `${actual} differs from ${want}`)
}

test('The reference steel tie misses a factor of two before first yield', () => {
  const { n, interpretation, caution } = run('round-bar')
  close(n('area'), 113.09733552923255)
  close(n('stress'), 132.62911924324612)
  close(n('strain'), 663.1455962162306)
  close(n('change'), 1.3262911924324614)
  close(n('factor'), 1.8849555921538759)
  close(n('allowed'), 125)
  close(n('capacity'), 14.137166941154067)
  assert.match(interpretation, /falls short/)
  assert.equal(caution, undefined)
})

test('Reversing the bar load reverses strain and movement and leaves a positive force limit', () => {
  for (const force of [1, 3, 8, 12, 17, 21]) {
    const pull = run('round-bar', { force })
    const push = run('round-bar', { force: -force })
    for (const key of ['area', 'factor', 'capacity', 'allowed']) close(push.n(key), pull.n(key))
    for (const key of ['stress', 'strain', 'change']) close(push.n(key), -pull.n(key))
    assert.match(push.caution!, /buckle/)
    assert.ok(push.n('capacity') > 0 && push.n('factor') > 0)
    const measured = tensileReadings(force * 1e3, pull.n('area') * 1e-6, pull.n('change') / 1000, 2)
    close(measured.stress, pull.n('stress') * 1e6)
    close(measured.strain, pull.n('strain') / 1e6)
  }
})

test('A zero bar load has an undefined safety ratio and a well-defined yield-based capacity', () => {
  const z = run('round-bar', { force: 0 })
  assert.equal(z.reading('factor').value, null)
  assert.match(z.reading('factor').note!, /no finite/)
  for (const key of ['stress', 'strain', 'change']) assert.equal(z.n(key), 0)
  close(z.n('capacity'), run('round-bar').n('capacity'))
  assert.doesNotMatch(z.interpretation, /exceeds the requirement/)
})

test('At the required factor, first yield and just beyond, the feedback follows unrounded values', () => {
  const force = 12.5 * Math.PI
  const q = (scale: number, target = 2) => run('round-bar', { force: force * scale, diameter: 20, target })
  for (const sign of [-1, 1]) {
    const exact = q(sign)
    close(exact.n('factor'), 2)
    assert.match(exact.interpretation, /exactly/)
    assert.match(q(sign * (1 - 1e-11)).interpretation, /exceeds the requirement/)
    assert.match(q(sign * (1 + 1e-11)).interpretation, /falls short/)
    const firstYield = q(2 * sign, 1)
    close(firstYield.n('factor'), 1)
    assert.match(firstYield.interpretation, /exactly/)
    assert.doesNotMatch(firstYield.caution ?? '', /exceeds the yield/)
    const overload = q(2 * sign * (1 + 1e-11), 1)
    assert.match(overload.caution!, /exceeds the yield/)
    assert.match(overload.reading('strain').note!, /beyond first yield/)
    assert.match(overload.reading('change').note!, /beyond first yield/)
    if (sign < 0) assert.match(overload.caution!, /buckle/)
  }
})

test('All eight illustrative materials can be replaced, and strength and stiffness affect different quantities', () => {
  const bar = cases.find((c) => c.id === 'round-bar')!
  const names = ['A36', '304', '6061-T6', 'Ti-6Al-4V', 'Annealed copper', 'C260 brass', 'ABS', 'Nylon 6/6']
  for (const m of names) {
    const item = bar.examples.find((e) => e.label.includes(m))
    assert.ok(item)
    assert.ok(item.values.modulus > 0 && item.values.yield > 0)
    const n = run('round-bar', item.values).n
    const softer = run('round-bar', { ...item.values, modulus: item.values.modulus / 2 }).n
    const stronger = run('round-bar', { ...item.values, yield: item.values.yield * 2 }).n
    close(softer('change'), 2 * n('change'))
    close(softer('stress'), n('stress'))
    close(softer('factor'), n('factor'))
    close(stronger('change'), n('change'))
    close(stronger('factor'), 2 * n('factor'))
    close(stronger('capacity'), 2 * n('capacity'))
  }
})

test('Strain-energy density times volume matches work in a gradual elastic push or pull', () => {
  for (const diameter of [5, 12.2, 37.5])
    for (const length of [0.05, 0.32, 1.68])
      for (const force of [-1.2, 0.2, 2.75]) {
        const { n } = run('round-bar', { diameter, length, force, modulus: 112 })
        const U = 0.5 * 112e9 * (n('strain') * 1e-6) ** 2 * length * Math.PI * (diameter / 2000) ** 2
        close(U, (force * n('change')) / 2)
        close(n('stress') * n('area'), force * 1000)
      }
})

test('Ten kilowatts at 1,500 rpm gives the same twist as the solid-shaft lesson at that torque', () => {
  const { n, interpretation } = run('power')
  close(n('torque'), 200 / Math.PI)
  close(n('polar'), 79521.56404399163)
  close(n('stress'), 12.008436579832626)
  close(n('twist'), 0.5806183414134367)
  close(n('omega'), 50 * Math.PI)
  close(n('shear-capacity'), 318.0862561759665)
  close(n('twist-capacity'), 109.64513639335208)
  assert.match(interpretation, /twist limit first/)
  const lab = driveShaft({ outer: 30, bore: 0, length: 1, modulus: 79, torque: n('torque') })
  close(n('polar'), lab.J * 1e12)
  close(n('twist'), lab.degrees)
  close(n('stress'), lab.stress / 1e6)
})

test('Power, torque and speed agree in all four operating quadrants', () => {
  for (const power of [-24, -0.25, 0, 0.25, 24])
    for (const speed of [-3000, -750, 750, 3000]) {
      const q = run('power', { power, speed })
      const torque = q.n('torque')
      const back = run('torque', { torque, speed })
      close(2 * Math.PI * torque, (60 * 1000 * power) / speed)
      close(back.n('power'), power)
      for (const key of ['stress', 'twist', 'polar', 'omega']) close(back.n(key), q.n(key))
      assert.ok(q.n('stress') >= 0)
      assert.equal(Math.sign(q.n('twist')), Math.sign(torque))
      if (power < 0) assert.match(q.interpretation, /opposes/)
      if (power > 0) assert.match(q.interpretation, /same sign/)
    }
})

test('Stationary torque can produce strain at zero power, while a prescribed power alone gives no torque at stall', () => {
  const held = run('torque')
  close(held.n('power'), 0)
  close(held.n('omega'), 0)
  assert.ok(held.n('twist') > 0 && held.n('stress') > 0)
  assert.match(held.interpretation, /at rest/)
  assert.throws(() => run('power', { speed: 0, power: 0 }), /torque unknown/)
  assert.throws(() => run('power', { speed: 0, power: -1 }), /nonzero mechanical power/)
  const zero = run('torque', { torque: 0, speed: 500 })
  for (const key of ['stress', 'power', 'twist']) close(zero.n(key), 0)
})

test('Integrating the linear radial shear field recovers torque and total shaft strain energy', () => {
  for (const torque of [-92, -0.6, 18, 43])
    for (const diameter of [21, 50, 110])
      for (const length of [0.07, 0.65, 1.25]) {
        const { n } = run('torque', { torque, diameter, length, modulus: 26 })
        const phi = (n('twist') * Math.PI) / 180
        const R = diameter / 2000
        // Surface traction times pi R³/2 follows by integrating a linear shear
        // field over concentric rings. Integrate tau²/(2G) over the same rings.
        const surface = Math.sign(phi) * n('stress') * 1e6
        close((surface * Math.PI * R ** 3) / 2, torque)
        close((Math.PI * length * R ** 2 * surface ** 2) / (4 * 26e9), (torque * phi) / 2)
        close((phi * R) / length, surface / 26e9)
      }
})

test('Shortening changes the twist capacity alone and can switch the controlling limit', () => {
  const q = run('torque')
  const short = run('torque', { length: 0.25 })
  close(short.n('stress'), q.n('stress'))
  close(short.n('twist'), q.n('twist') / 4)
  close(short.n('twist-capacity'), 4 * q.n('twist-capacity'))
  close(short.n('shear-capacity'), q.n('shear-capacity'))
  assert.match(q.interpretation, /twist limit first/)
  assert.match(short.interpretation, /shear reaches its limit first/)
  assert.match(run('power', { speed: 750 }).interpretation, /rotate too far/)
  const wide = run('torque', { diameter: 60 })
  close(wide.n('stress'), q.n('stress') / 8)
  close(wide.n('twist'), q.n('twist') / 16)
})

test('Exact shear and twist boundaries meet both limits, with smaller limits rejected independently', () => {
  const { n } = run('torque', { torque: -80 })
  const setup = { torque: -80, 'stress-limit': n('stress'), 'twist-limit': -n('twist') }
  const q = run('torque', setup)
  assert.match(q.interpretation, /same torque/)
  assert.match(q.interpretation, /meets both/)
  assert.match(
    run('torque', { ...setup, 'stress-limit': n('stress') * (1 - 1e-11) }).interpretation,
    /shear is too high/,
  )
  assert.match(
    run('torque', { ...setup, 'twist-limit': -n('twist') * (1 - 1e-11) }).interpretation,
    /rotate too far/,
  )
  assert.match(run('torque', { ...setup, torque: -80.00000001 }).interpretation, /exceeds both/)
  assert.match(run('torque', { torque: 6000 }).caution!, /shear strain/)
})

test('A high supplied strength cannot make impossible linear compression valid', () => {
  const q = run('round-bar', { modulus: 1, yield: 1000, force: 5 })
  assert.match(q.caution!, /small-strain/)
  assert.throws(() => run('round-bar', { modulus: 1, yield: 1000, force: -120 }), /shorten/)
})

test('Interpretation follows the live demand and suppresses rounded equality near a limit', () => {
  assert.match(run('round-bar').interpretation, /106\.1%/)
  assert.match(run('round-bar', { force: -7.5 }).interpretation, /53\.1%/)
  const limit = run('round-bar').n('capacity')
  const near = run('round-bar', { force: limit * 1.000000001 })
  assert.match(near.interpretation, /falls short/)
  assert.doesNotMatch(near.interpretation, /100%/)
  assert.match(run('power').interpretation, /58\.1%/)
  assert.match(run('power', { speed: 3000 }).interpretation, /29%/)
})
