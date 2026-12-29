import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig, type Values } from '../../src/rigs'
import { cases, inspectChange, tryCondition, type Inspection } from '../../src/inspection/inspect'

/** Separate reference calculations. No rig helpers or solver metrics feed
 * these estimates. All quantities here use the stated laboratory units. */
type Reference = (v: Values, t: number) => number | undefined
type Equation = [input: string, metric: string, unit: string, evaluate: Reference]
const R = 8.31446261815324
const pi = Math.PI

function integrateSpeed(v: Values, t: number) {
  const knots = [0, v.v1, v.v2, v.v3, 0]
  let sum = 0
  for (let i = 0; i < 4; i++) {
    const u = Math.min(1, Math.max(0, 4 * t - i))
    const start = knots[i],
      end = start + (knots[i + 1] - start) * u
    const dt = (v.duration * u) / 4
    if (start * end < 0) {
      const crossing = (dt * start) / (start - end)
      sum += (Math.abs(start) * crossing) / 2 + (Math.abs(end) * (dt - crossing)) / 2
    } else sum += (dt * Math.abs(start + end)) / 2
  }
  return sum
}

function harmonic(v: Values) {
  const k = v.stiffness * 1000,
    w = 2 * pi * v.frequency,
    delay = v.profile ? v.delay / 1000 : 0
  const phase = (w * delay) / 2
  const imbalance = v.profile === 2 ? Math.tanh((v.damping * Math.sqrt(k / v.mass) * delay) / 2) : 0
  const resultant = Math.hypot(Math.cos(phase), imbalance * Math.sin(phase))
  const impedance = Math.hypot(k - v.mass * w * w, 2 * v.damping * Math.sqrt(v.mass * k) * w)
  return ((v.force * resultant) / impedance) * 1000
}

function fatigue(v: Values) {
  // With the supplied strengths the index is proportional to 9Fmax − 7Fmin.
  // As preload rises its slope is zero with both ends open, negative with
  // only the upper pull open and positive with both shut. Check both ends.
  const U = (spread: number) => {
    const preload = v.torque / (2 * (1 + spread))
    const bolt = (load: number) => Math.max(load, preload + v.fraction * load)
    return (1000 * (9 * bolt(v.maximum) - 7 * bolt(v.minimum))) / (1600 * 58)
  }
  return Math.max(U(-v.scatter / 100), U(v.scatter / 100))
}

function factor(v: Values, t: number) {
  const reynolds = (4 * v.flow * t) / 60000 / (pi * v.bore * 1e-9)
  if (!reynolds) return undefined
  if (reynolds <= 2300) return 64 / reynolds
  // Independently iterate 1/√f. The production solver brackets a root.
  const re = Math.max(4000, reynolds)
  let x = 5
  for (let i = 0; i < 32; i++) x = -2 * Math.log10(v.roughness / (3700 * v.bore) + (2.51 * x) / re)
  if (reynolds >= 4000) return 1 / (x * x)
  return (((4000 - reynolds) * 64) / 2300 + (reynolds - 2300) / (x * x)) / 1700
}

function caseTemperature(v: Values, t: number) {
  const seconds = v.duration * t,
    convection = (v.h * (200 + 0.8 * v.fins)) / 1e4
  if (!v.emissivity) {
    const fraction = -Math.expm1((-seconds * convection) / 60)
    return v.start + (v.ambient - v.start + v.power / convection) * fraction
  }
  // Midpoint with Richardson extrapolation, independent of production RK4.
  const wall = v.ambient + 273.15
  const derivative = (c: number) => {
    const k = c + 273.15
    const radiation = 0.02 * v.emissivity * 5.670374419e-8 * (k + wall) * (k * k + wall * wall)
    return (v.power - (convection + radiation) * (c - v.ambient)) / 60
  }
  const march = (steps: number) => {
    const h = seconds / steps
    let c = v.start
    for (let i = 0; i < steps; i++) c += h * derivative(c + 0.5 * h * derivative(c))
    return c
  }
  const count = Math.max(1, Math.ceil(seconds / 0.02))
  const a = march(count),
    b = march(count * 2)
  return b + (b - a) / 3
}

const references: Record<string, Equation> = {
  '01-01': ['seconds', 'raw', 'mm', (v, t) => 1000 * v.speed * t * v.seconds],
  '01-02': [
    'speed',
    'vx',
    'm/s',
    (v) => (Math.abs(v.angle) === 90 ? 0 : v.speed * Math.sin(((90 - v.angle) * pi) / 180)),
  ],
  '01-03': [
    'back',
    'x',
    'm',
    (v, t) => v.out * Math.min(v.reverse, v.seconds * t) + v.back * Math.min(0, v.reverse - v.seconds * t),
  ],
  '01-04': [
    'height',
    'miss',
    'm',
    (v) => {
      const arrival = v.release + Math.sqrt(v.height / 4.905)
      return (
        (arrival <= v.reverse ? arrival * v.out : v.reverse * v.out + (v.reverse - arrival) * v.back) - 2.75
      )
    },
  ],
  '02-01': [
    'v3',
    'average',
    'm/s',
    (v) => [(v.v1 + v.v2 + v.v3) / 4, v.v1 / 2, (v.v1 + 2 * v.v2 + v.v3) / 4, v.v3 / 2][v.window],
  ],
  '02-02': [
    'v2',
    'aRight',
    'm/s²',
    (v, t) => {
      const index = Math.floor((10 + (v.shutter - 10) * t) / 25)
      return ([v.v1, v.v2 - v.v1, v.v3 - v.v2, -v.v3][index] * 4) / v.duration
    },
  ],
  '02-03': ['v3', 'distance', 'm', integrateSpeed],
  '02-04': [
    'limit',
    'capacity',
    'm',
    (v) => {
      const h = v.duration / 4,
        q = v.accel * h
      if (v.limit <= q) return 3 * h * v.limit
      if (v.limit >= 2 * q) return 4 * h * q
      return h * (2 * q + v.limit)
    },
  ],
  '03-01': [
    'boundary',
    'sumX',
    'N',
    (v, t) =>
      (v.pull * t * Math.cos((v.angle * pi) / 180) - v.drag) * [1, 2 / v.mass, 1 - 2 / v.mass][v.boundary],
  ],
  '03-02': [
    'brake',
    'a',
    'm/s²',
    (v, t) => (v.record * t * v.brake >= v.mass * v.speed ? 0 : -v.brake / v.mass),
  ],
  '03-03': ['stroke', 'power', 'W', (v, t) => (-0.5 * v.mass * v.speed ** 3 * (1 - t)) / v.stroke],
  '03-04': ['profile', 'stroke', 'm', (v) => (v.speed * v.duration) / (v.profile === 3 ? 3 : 2)],
  '04-01': [
    'force',
    'M',
    'N·m',
    (v, t) =>
      v.couple +
      ([0, 180].includes(v.angle) ? 0 : v.force * t * v.length * Math.cos(((90 - v.angle) * pi) / 180)),
  ],
  '04-02': ['span', 'left', 'N', (v, t) => (v.load * (v.span - t * v.position)) / v.span],
  '04-03': ['span', 'chord', 'N', (v, t) => (v.load * t * v.span) / (4 * v.height)],
  '04-04': [
    'mu',
    'force',
    'N',
    (v, t) => Math.min(t * v.push, (200 + v.load) * v.mu, (400 + (4 - v.position) * v.load) / v.height),
  ],
  '05-01': ['area', 'stress', 'MPa', (v, t) => (1000 * v.force * t) / v.area],
  '05-02': [
    'modulus',
    'plastic',
    '%',
    (v, t) => Math.max(0, v.peak * Math.min(1, t * 2) - v.yield / (10 * v.modulus)),
  ],
  '05-03': [
    'areaA',
    'B',
    'kN',
    (v, t) => {
      const ka = (200 * v.areaA) / v.length,
        kb = (70 * v.areaB) / v.length
      const extended = (v.load * t + kb * v.slack) / (ka + kb)
      return kb * Math.max(0, extended - v.slack)
    },
  ],
  '05-04': [
    'bore',
    'stress',
    'MPa',
    (v, t) => (16000 * v.torque * t * v.outer) / (pi * (v.outer ** 4 - ((v.outer * v.bore) / 100) ** 4)),
  ],
  '06-01': ['cut', 'V', 'N', (v, t) => v.load * ((v.cut * t < v.position ? 1 : 0) - v.position)],
  '06-02': [
    'web',
    'y',
    'mm',
    (v) => {
      const h = v.depth + v.thickness,
        box = v.flange * h,
        cut = (v.flange - v.web) * v.depth
      return (box * h - cut * v.depth) / (2 * (box - cut))
    },
  ],
  '06-03': [
    'edge',
    'stress',
    'MPa',
    (v, t) => {
      const a = t * v.position
      const section = (v.edge ? 10 * 40 ** 2 : 40 * 10 ** 2) / 6
      return (100000 * a * (1 - a)) / section
    },
  ],
  '06-04': [
    'ends',
    'critical',
    'kN',
    (v) =>
      (200 * pi ** 2 * ((400 * Math.min(v.height, 400 / v.height) ** 2) / 12)) /
      ((v.ends ? 2000 : 1000) * v.length) ** 2,
  ],
  '07-01': [
    'radius',
    'speed',
    'm/s',
    (v, t) => (pi * v.radius * (v.speed + v.rate * v.duration * t)) / 30000,
  ],
  '07-02': [
    'radius',
    'force',
    'N',
    (v) => (1000 * (v.torque - v.drag)) / (v.radius + v.rotor / (v.mass * v.radius)),
  ],
  '07-03': [
    'damping',
    'offset',
    'mm',
    (v, t) => {
      const phase = 0.12 * t * Math.sqrt((1000 * v.stiffness) / v.mass),
        u = Math.sqrt(1 - v.damping ** 2)
      return (v.amplitude * Math.exp(-v.damping * phase) * Math.cos(phase * u - Math.asin(v.damping))) / u
    },
  ],
  '07-04': ['delay', 'steady', 'mm', harmonic],
  '08-01': [
    'idler',
    'power',
    'W',
    (v, t) => ((v.speed * 2 * pi * v.torque * t) / 60) * v.efficiency * (v.idler ? v.efficiency : 1),
  ],
  '08-02': [
    'scatter',
    'highStretch',
    'µm',
    (v, t) => (v.torque * t * v.length) / (116 * v.factor * (1 - v.scatter / 100)),
  ],
  '08-03': ['preload', 'bolt', 'kN', (v, t) => Math.max(v.load * t, v.preload + v.load * t * v.fraction)],
  '08-04': ['fraction', 'index', '', fatigue],
  '09-01': [
    'volume',
    'n',
    'mol',
    (v, t) =>
      v.valve ? (0.05 * (1 + (v.volume / 1.2 - 1) * t)) / (1 + (v.temperature / 300 - 1) * t) : 0.05,
  ],
  '09-02': [
    'ratio',
    'stored',
    'J',
    (v, t) => 0.125 * R * 300 * ((1 + t * (v.ratio - 1)) ** [0, 1, -0.4][v.process] - 1),
  ],
  '09-03': [
    'order',
    'work',
    'J',
    (v, t) =>
      0.05 *
      R *
      (v.order ? 300 : v.temperature) *
      Math.log1p((v.ratio - 1) * (v.order ? Math.min(1, 2 * t) : Math.max(0, 2 * t - 1))),
  ],
  '09-04': [
    'recovery',
    'entropy',
    'J/K',
    (v) => (0.125 * R * (1 - v.recovery / 100) * (v.hot - v.cold) ** 2) / (v.hot * v.cold),
  ],
  '10-01': ['density', 'head', 'm', (v, t) => v.depth * t + (1000 * v.cover) / (9.81 * v.density)],
  '10-02': ['boreA', 'a', 'm/s', (v, t) => (v.flow * t * v.share * 2) / (3 * pi * v.boreA ** 2)],
  '10-03': ['flow', 'f', '', factor],
  '10-04': [
    'lossB',
    'A',
    'L/min',
    (v, t) => {
      const multiplier = 1 + Math.sqrt(v.lossA / v.lossB) + (v.bypass / 100) * Math.sqrt(v.lossA / 0.18)
      return ((v.speed * t) / 100) * Math.sqrt(12 / (v.lossA + 0.05 * multiplier ** 2))
    },
  ],
  '11-01': ['contact', 'joint', 'ΔK', (v, t) => v.power * t * v.contact],
  '11-02': [
    'efficiency',
    'rise',
    'ΔK',
    (v, t) => (v.power * t * 10000) / (v.h * (200 + v.fins * v.efficiency)),
  ],
  '11-03': [
    'emissivity',
    'net',
    'W',
    (v, t) => {
      const dt = t * (v.surface - v.surroundings),
        w = v.surroundings + 273.15,
        s = w + dt
      return 5.670374419e-12 * v.emissivity * v.area * dt * (s + w) * (s * s + w * w)
    },
  ],
  '11-04': ['h', 'T', '°C', caseTemperature],
  '12-01': [
    'temperature',
    'min',
    'mm',
    (v, t) => {
      const dt = t * (v.temperature - 20)
      return (v.slot - v.slotTol) * (1 + 23e-6 * dt) - (v.width + v.tolerance) * (1 + 80e-6 * dt)
    },
  ],
  '12-02': ['strip', 'min', 'mm', (v) => 52 - v.frame - 2 * (6 + v.strip) - v.width - v.tolerance],
  '12-03': [
    'paths',
    'margin',
    'mm',
    (v, t) => (v.cad * (1 - (t * v.shrink) / 100) - v.tolerance - v.pocket - 2 * v.paths * v.bead) / 2,
  ],
  '12-04': [
    'hot',
    'now',
    'mm',
    (v, t) => {
      const dt = t * (v.hot - 20)
      return (
        39.98 * (1 + 23e-6 * dt) -
        (0.995 * v.cad + v.tolerance) * (1 + (v.model ? v.alpha + 3 : 23) * 1e-6 * dt)
      )
    },
  ],
}

function checkBoth(x: Inspection, eq: Equation) {
  const [input, metric, unit, estimate] = eq
  assert.equal(x.control.key, input)
  assert.equal(x.metric, metric)
  assert.equal(x.unit, unit)
  const predicted = [x.before, x.after].map((s) => {
    const expected = estimate(s.values, x.t)
    if (expected === undefined) {
      assert.equal(s.reading, undefined)
      return undefined
    }
    const y = s.reading!.value
    // Test tolerance for the two independent calculations only. No answer
    // threshold or mock operating margin is introduced by the exercise.
    const tolerance = x.id === '11-04' ? 2e-6 : 1e-10 * Math.max(1, Math.abs(expected))
    assert.ok(
      Math.abs(y - expected) <= tolerance,
      `${x.id} at ${x.t}, expected ${expected} ${unit}, received ${y}`,
    )
    return expected
  })
  const [a, b] = predicted
  if (a === undefined || b === undefined) assert.equal(x.outcome, 'unavailable')
  else if (a === b) assert.equal(x.outcome, 'tie')
  else if (Math.abs(b - a) > 1e-11) assert.equal(x.outcome, a < b ? 'rise' : 'fall')
}

test('Every experiment has an independent reference check', () => {
  assert.equal(Object.keys(references).length, 48)
  assert.deepEqual(Object.keys(cases).sort(), Object.keys(references).sort())
})
for (const [id, ref] of Object.entries(references)) {
  test(`${id} · ${ref[0]} to ${ref[1]} · physical check of both readings`, async () => {
    const r = await loadRig(id)
    const base = inspectChange(r)
    checkBoth(base, ref)
    for (const t of [0, 0.175, 0.375, 0.5625, 0.734531, 0.9375])
      checkBoth(inspectChange(r, r.defaults, t), ref)
    const both = cases[id].conditions.map((condition) => tryCondition(r, base, condition))
    for (const example of both) checkBoth(example, ref)
    assert.notEqual(both[0].outcome, both[1].outcome)
    for (const { values } of r.presets) checkBoth(inspectChange(r, values, 0.621731), ref)
    for (const endpoint of ['min', 'max'] as const) {
      const corner = Object.fromEntries(r.controls.map((c) => [c.key, c[endpoint]]))
      checkBoth(inspectChange(r, corner, 0.836425), ref)
    }
    if (r.challenge)
      for (const design of [r.challenge.answer, r.challenge.alternate]) {
        checkBoth(inspectChange(r, design, 0.317654), ref)
      }
  })
}
