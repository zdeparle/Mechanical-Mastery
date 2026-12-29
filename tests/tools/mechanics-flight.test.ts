import test from 'node:test'
import assert from 'node:assert/strict'
import { mechanics } from '../../src/tools/mechanics'
import type { Values } from '../../src/tools/types'
import { drop } from '../../src/rigs/motion'

const flight = mechanics.find((t) => t.id === 'projectile-calc')!.cases[0]

function trial(v: Values = {}) {
  const answer = flight.solve({ ...Object.fromEntries(flight.inputs.map((f) => [f.key, f.initial])), ...v })
  function n(name: string) {
    const reading = answer.readings.find((r) => r.key === name)
    assert.ok(reading && reading.value !== null)
    return reading.value
  }
  return { n, ...answer }
}

function close(a: number, b: number, rtol = 2e-12) {
  if (b === 0) assert.equal(a, 0)
  else assert.ok(Math.abs(a - b) <= rtol * Math.abs(b), `${a} differs from ${b}`)
}

test('The level reference flight and the worked launch recover textbook time, range and apex', () => {
  const { n } = trial()
  close(n('range'), 625 / 9.81)
  close(n('apex'), 625 / (4 * 9.81))
  close(n('flight-time'), (25 * Math.SQRT2) / 9.81)
  close(n('apex-time'), n('flight-time') / 2)
  close(n('contact-speed'), 25)
  const worked = trial({ speed: 20, angle: 30 }).n
  close(worked('vertical'), 10)
  close(worked('horizontal'), 10 * Math.sqrt(3))
  close(worked('range'), (200 * Math.sqrt(3)) / 9.81)
  assert.equal(worked('range').toFixed(2), '35.31')
  assert.equal(worked('flight-time').toFixed(2), '2.04')
})

test('Two complementary angles have equal ranges only at equal launch and landing levels', () => {
  for (const angle of [1, 15, 31, 44]) {
    const low = trial({ angle }).n,
      high = trial({ angle: 90 - angle }).n
    close(low('range'), high('range'))
    assert.ok(low('apex') < high('apex'))
    assert.ok(low('range') < trial().n('range'))
    const elevatedLow = trial({ height: 1.25, angle }).n
    const elevatedHigh = trial({ height: 1.25, angle: 90 - angle }).n
    assert.ok(elevatedLow('range') > elevatedHigh('range'))
  }
})

test('At a raised chute, doubling horizontal speed changes range alone among the vertical channels', () => {
  const first = trial({ speed: 3, height: 1.25, angle: 0 }).n
  const second = trial({ speed: 6, height: 1.25, angle: 0 }).n
  close(first('flight-time'), Math.sqrt(2.5 / 9.81))
  for (const key of ['apex', 'apex-time', 'flight-time', 'vertical', 'contact-vertical'])
    close(first(key), second(key))
  close(first('range') * 2, second('range'))
  const fromRest = trial({ speed: 0, height: 1.25, angle: 73 })
  const parcel = drop({ height: 1.25, release: 1, reverse: 2, out: 1, back: 1 })
  close(fromRest.n('flight-time'), parcel.fall)
  close(fromRest.n('contact-speed'), parcel.impactSpeed)
  close(fromRest.n('range'), 0)
  assert.match(fromRest.interpretation, /starts at rest/)
})

test('A nonascending object on the surface has immediate contact at its original speed', () => {
  for (const angle of [-90, -45, 0, 30])
    for (const speed of [0, 19]) {
      if (speed > 0 && angle > 0) continue
      const { n, interpretation } = trial({ speed, angle })
      for (const key of ['flight-time', 'range', 'apex-time', 'apex']) assert.equal(n(key), 0)
      close(n('contact-speed'), speed)
      close(n('contact-vertical'), n('vertical'))
      assert.match(interpretation, /time zero/)
    }
})

test('Exactly vertical launches have zero range, and neighboring angles and shallow launches retain their motion', () => {
  for (const angle of [-90, 90]) {
    const { n } = trial({ angle, speed: 16, height: 3 })
    assert.equal(n('range'), 0)
    assert.equal(n('horizontal'), 0)
    assert.equal(n('vertical'), Math.sign(angle) * 16)
    const near = trial({ angle: angle - Math.sign(angle) * Number.EPSILON * 64, speed: 16, height: 3 }).n
    assert.ok(near('horizontal') > 0)
    assert.ok(near('range') > 0)
    close(near('flight-time'), n('flight-time'))
  }
  const low = trial({ angle: 1e-9, speed: 1, height: 0 }).n
  assert.ok(low('apex') > 0 && low('flight-time') > 0)
  close(low('range'), Math.sin((Math.PI * 2e-9) / 180) / 9.81)
})

test('The descending root stays positive close to contact where subtracting velocities loses the flight', () => {
  const { n } = trial({ speed: 1e8, angle: -90, height: 1e-12 })
  assert.equal(Math.sqrt(1e16 + 2 * 9.81e-12) - 1e8, 0)
  close(n('flight-time'), 1e-20)
  assert.equal(n('apex-time'), 0)
  close(n('apex'), 1e-12)
  close(n('contact-vertical'), -1e8)
})

test('A large, finite fall need not square the final speed', () => {
  const { n } = trial({ height: 1e200, gravity: 1e200, speed: 0 })
  close(n('contact-speed'), Math.SQRT2 * 1e200)
  close(n('flight-time'), Math.SQRT2)
})

test('Independent event bisection and energy balance for 257 descending, rising and zero-speed releases', () => {
  let seed = 124685
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32
  for (let i = 0; i < 257; i++) {
    const speed = i % 13 === 0 ? 0 : 70 * random()
    const gravity = 0.25 + 19 * random()
    const angle = -89 + 178 * random()
    const height = i % 5 === 0 ? 0 : 15 * random()
    const vx = speed * Math.cos((angle * Math.PI) / 180)
    const vy = speed * Math.sin((angle * Math.PI) / 180)
    const y = (t: number) => height + t * (vy - 0.5 * gravity * t)
    const { n } = trial({ speed, angle, gravity, height })
    let lo = 0,
      hi = 1
    if (height === 0 && vy <= 0) hi = 0
    else {
      while (y(hi) > 0) hi *= 2
      for (let j = 0; j < 80; j++) {
        const mid = (lo + hi) / 2
        if (y(mid) > 0) lo = mid
        else hi = mid
      }
    }
    const contactTime = (lo + hi) / 2
    close(n('flight-time'), contactTime)
    close(n('range'), vx * contactTime)
    close(n('apex'), y(n('apex-time')))
    if (vy > 0) close(gravity * n('apex-time'), vy)
    else assert.equal(n('apex-time'), 0)
    close(n('contact-vertical'), vy - gravity * contactTime)
    close(n('contact-speed') ** 2, speed ** 2 + 2 * gravity * height)
    assert.ok(n('contact-vertical') <= 0)
    assert.ok(n('apex-time') <= contactTime)
  }
})

test('The standard gravity example recovers the previous calculator and quantifies rounding to the workshop value', () => {
  const standard = flight.examples.find((x) => x.label === 'Standard gravity')!
  assert.equal(standard.values.gravity, 9.80665)
  const old = trial(standard.values)
  close(old.n('range'), 63.73226331112052)
  close(old.n('range') - trial().n('range'), 0.021763820804515888)
})

test('A finite apex survives both underflow and overflow in the square of the ascent time', () => {
  for (const gravity of [1e200, 1e-200]) {
    const { n } = trial({ speed: 1, angle: 90, height: 0, gravity })
    close(n('apex'), 0.5 / gravity)
    close(n('apex-time'), 1 / gravity)
    close(n('flight-time'), 2 / gravity)
    close(n('range'), 0)
  }
})

test('A raised launch updates the share of time spent climbing and reports no false symmetry', () => {
  const q = trial({ speed: 10, angle: 90, height: 15, gravity: 10 })
  close(q.n('apex-time'), 1)
  close(q.n('flight-time'), 3)
  assert.match(q.interpretation, /33\.3%/)
  const tiny = trial({ speed: 10, angle: 90, height: 1e-8, gravity: 10 })
  assert.doesNotMatch(tiny.interpretation, /50%/)
})
