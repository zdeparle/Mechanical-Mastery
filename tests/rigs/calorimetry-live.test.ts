import { test } from 'node:test'
import assert from 'node:assert/strict'
import { coolingRig, enclosureParameters } from '../../src/rigs/heat'
import { liveTest, type Room } from '../../src/rigs/calorimetry/live'
import { heaterSettings } from '../../src/rigs/calorimetry/model'
import type { Values } from '../../src/rigs/types'

function near(actual: number, expected: number, eps = 1e-10) {
  assert.ok(Math.abs(actual - expected) <= eps, 'Expected ' + expected + ', received ' + actual)
}

function run(v: Values, t: number, change: number, room: Room = 'unchanged') {
  const q = liveTest(v, t, change, room)
  assert.equal(q.kind, 'run')
  return q
}

// Independent midpoint integration in seconds and kelvins. The enclosure
// radiates from its 0.020 m² base only. The fin efficiency applies to air.
function simulated(v: Values, seconds: number) {
  const wall = v.ambient + 273.15
  const g = v.h * (0.02 + v.fins * 8e-5)
  const rate = (T: number) =>
    (v.power - g * (T - wall) - 5.670374419e-8 * v.emissivity * 0.02 * (T ** 4 - wall ** 4)) / 60
  let temp = v.start + 273.15
  const initial = rate(temp),
    n = Math.max(2, 2 * Math.ceil(seconds / 0.02)),
    h = seconds / n
  const readings: number[] = []
  for (let i = 1; i <= n; i++) {
    temp += h * rate(temp + 0.5 * h * rate(temp))
    if (i === n / 2 || i === n) readings.push(temp - 273.15)
  }
  return { initial, readings }
}

test('11-04 · an unpowered flat trace hides h, while a powered plateau reveals the heat path', () => {
  const point = { ambient: 20, start: 35, power: 15, h: 20, fins: 375, emissivity: 0 }
  const { capacity, conductance } = enclosureParameters(point)
  near(capacity, 60)
  near(conductance, 15 / (35 - 20))
  near(conductance / (0.02 + 0.8 * 375e-4), 20)
  for (const position of [0, 0.001, 0.293, 1]) {
    const r = coolingRig.solve(point, position)
    near(r.metrics.find((m) => m.key === 'T')!.value, 35)
    assert.match(r.feedback, /powered equilibrium/)
  }
  for (const h of [5, 12.5, 20, 60]) {
    const unpowered = coolingRig.solve({ ...point, h, power: 0, start: 20 }, 1)
    near(unpowered.metrics.find((m) => m.key === 'T')!.value, 20)
    assert.match(unpowered.feedback, /every h/)
    if (h !== 20) assert.notEqual(coolingRig.solve({ ...point, h }).metrics.find((m) => m.key === 'T')!.value, 35)
  }
})

test('11-04 · warmer surroundings can hide, reverse or reinforce a real heater change', () => {
  const v = { power: 12, h: 60, fins: 375, emissivity: 0, ambient: 20, start: 80 }
  for (const t of [0, 0.001, 0.37, 1]) {
    const normal = run(v, t, -6)
    const meter = run(v, t, -6, 'display')
    const room = run(v, t, -6, 'warmer')
    assert.deepEqual(meter, { ...normal, display: 22 })
    assert.equal(meter.display, room.display)
    near(room.extra, 6)
    near(room.effective, 0)
    near(room.jump, 0)
    near(room.first.before, room.first.repeat)
    near(room.second.before, room.second.repeat)
    assert.equal(room.second.difference, 0)
    assert.equal(room.inferredCapacity, null)
    assert.equal(normal.inferredCapacity, 60)
    near(normal.jump, -0.1)
    if (t) assert.ok(normal.second.difference < 0)
  }
  for (const [fins, sign] of [
    [250, -1],
    [375 - 1e-7, -1],
    [375, 0],
    [375 + 1e-7, 1],
    [500, 1],
  ]) {
    const q = run({ ...v, fins }, 1, -6, 'warmer')
    assert.equal(Math.sign(q.jump), sign)
    assert.equal(Math.sign(q.second.difference), sign)
  }
  const withRays = run({ ...v, emissivity: 1 }, 1, -6, 'warmer')
  assert.ok(withRays.extra > 6 && withRays.jump > 0 && withRays.second.difference > 0)
  const onlyRoom = run(v, 1, 0, 'warmer')
  assert.ok(onlyRoom.jump > 0 && onlyRoom.second.difference > 0)
  assert.equal(onlyRoom.inferredCapacity, null)
  const reinforce = run(v, 1, 6, 'warmer')
  near(reinforce.effective, 12)
  near(reinforce.jump, 0.2)
})

test('11-04 · the instantaneous rate test survives radiation, the finite exponential fit does not', () => {
  const v = { power: 7, ambient: 35, start: 105, duration: 220 }
  const air = run(v, 1, 12),
    gray = run({ ...v, emissivity: 0.9 }, 1, 12)
  near(air.jump, 0.2)
  near(gray.jump, air.jump)
  near(gray.altered - gray.initial, 0.2)
  assert.equal(air.sameLinearPath, true)
  assert.equal(gray.sameLinearPath, false)
  near(gray.inferredCapacity!, 60)
  assert.ok(gray.second.difference > 0 && gray.second.difference < air.second.difference)
  const none = run({ ...v, emissivity: 1 }, 1, 0)
  assert.equal(none.inferredCapacity, null)
  assert.equal(none.first.difference, 0)
  assert.equal(none.second.difference, 0)
  const start = run(v, 0, -6)
  assert.equal(start.elapsed, 0)
  near(start.first.difference, 0)
  near(start.second.difference, 0)
  near(start.inferredCapacity!, 60)
})

test('11-04 · 144 live comparisons agree with independent heat storage, radiation and the original run', () => {
  let seed = 110409
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32
  for (let i = 0; i < 144; i++) {
    const change = heaterSettings[i % heaterSettings.length] - 6
    const room = (['unchanged', 'display', 'warmer'] as const)[i % 3]
    const pos = [0.001, 0.221, 0.587, 1, rand()][i % 5]
    const power = Math.max(0, -change) + rand() * (30 - Math.abs(change))
    const v = coolingRig.normalize({
      power,
      ambient: -10 + 53 * rand(),
      start: 10 + 110 * rand(),
      duration: 10 + 290 * rand(),
      fins: 800 * rand(),
      h: 5 + 55 * rand(),
      emissivity: i % 4 === 0 ? 0 : i % 4 === 1 ? 1 : rand(),
      trace: i % 2,
    })
    const frozen = Object.freeze({ ...v })
    const q = run(frozen, pos, change, room)
    const next = { ...v, power: v.power + change, ambient: v.ambient + (room === 'warmer' ? 2 : 0) }
    const base = simulated(v, q.elapsed),
      repeat = simulated(next, q.elapsed)
    near(q.initial, base.initial)
    near(q.altered, repeat.initial)
    near(q.jump, repeat.initial - base.initial)
    near(q.conductance, (v.h * (200 + 0.8 * v.fins)) / 1e4)
    for (const [j, x] of [q.first, q.second].entries()) {
      near(x.before, base.readings[j], 3e-6)
      near(x.repeat, repeat.readings[j], 3e-6)
      near(x.difference, repeat.readings[j] - base.readings[j], 5e-6)
      near(x.seconds, (pos * v.duration * (j + 1)) / 2)
    }
    near(q.second.before, coolingRig.solve(v, pos).metrics.find((m) => m.key === 'T')!.value)
    if (room !== 'warmer' && change) near(q.inferredCapacity!, 60)
    assert.deepEqual(frozen, v)
  }
})

test('11-04 · exact endpoints work; unavailable power and room combinations are never clipped', () => {
  assert.equal(run({ power: 6 }, 1, -6).watts, 0)
  assert.equal(run({ power: 18 }, 1, 12).watts, 30)
  assert.equal(run({ ambient: 43 }, 1, 0, 'warmer').air, 45)
  assert.equal(run({ ambient: 45 }, 1, 0, 'display').display, 47)
  assert.equal(liveTest({ power: 5.999999 }, 1, -6, 'unchanged').kind, 'power-limit')
  assert.equal(liveTest({ power: 18.000001 }, 1, 12, 'unchanged').kind, 'power-limit')
  assert.equal(liveTest({ ambient: 43.00001 }, 1, 0, 'warmer').kind, 'room-limit')
  for (const bad of [
    () => run({ power: -1 }, 1, 1),
    () => run({}, 1, NaN),
    () => run({}, 1.00001, 0),
    () => run({ h: 61 }, 1, 0),
    () => run({}, 1, 0, 'wind' as Room),
  ])
    assert.throws(bad, RangeError)
})
