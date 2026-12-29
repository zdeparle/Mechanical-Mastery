import test from 'node:test'
import { strict as assert } from 'node:assert'
import { guideFor } from '../../src/course/coach'
import { shortStudy } from '../../src/course/shortSession'
import { loadRig } from '../../src/rigs'
import { moveCheck } from '../../src/rigs/calculus'

async function example(skill: string, topic: string) {
  const guide = await guideFor(skill)
  const probe = guide?.probes.find((p) => p.topic === topic)
  assert(probe, skill + ' ' + topic)
  return probe
}
const close = (x: number, y: number) =>
  assert(Math.abs(x - y) < 1e-9 * Math.max(1, Math.abs(y)), x + ' vs ' + y)

test('the pin is judged by Euclidean offset even when a single coordinate favors the other hole', async () => {
  const a = await example('01-02', 'pin-offset')
  const offsets = [
    [3, 4],
    [1, 5],
  ]
  const length = offsets.map(([x, y]) => Math.hypot(x, y))
  assert.equal(a.right, length[0] < length[1] ? 'A' : 'B')
  assert(offsets[0][0] > offsets[1][0])
  close(length[0] ** 2, 25)
  close(length[1] ** 2, 26)
  const leg = await example('01-03', 'round-trip')
  const time = [2, 4],
    speed = [1, -0.5]
  const steps = time.map((t, i) => t * speed[i])
  close(steps[0] + steps[1], 0)
  assert(leg.right.includes(time[0] + time[1] + ' s'))
  assert(leg.right.includes(Math.abs(steps[0]) + Math.abs(steps[1]) + ' m'))
})

test('clock offsets and sign changes use the start of the indicated interval', async () => {
  const first = await example('01-04', 'trigger-delay')
  const initial = 4,
    acceleration = 10
  const release = -initial / acceleration
  assert(first.right.includes(-release + ' s earlier'))
  close(initial + acceleration * release, 0)
  const change = await example('02-03', 'segment-width')
  const samples = Array.from({ length: 30 }, () => -0.2)
  const distance = samples.reduce((x, d) => x + d, 0)
  assert.equal(change.right, '−' + Math.abs(distance).toFixed(0) + ' mm')
  const rate = await example('02-01', 'rate-unit')
  assert.equal(rate.right, (14 - 2) / 3 + ' N/s')
})

test('the faster ceiling admits the revised move while the recorded command fails both runs', async () => {
  const stage = await loadRig('02-04')
  const { rows } = shortStudy(stage)
  for (const [i, row] of rows.entries()) {
    const v = row.inputs
    const t = v.duration / 4
    const envelope = [0, 1, 2, 3, 4].map((j) => Math.min(j * t * v.accel, (4 - j) * t * v.accel, v.limit))
    const area = envelope.slice(1).reduce((x, u, j) => x + ((u + envelope[j]) * t) / 2, 0)
    const original = moveCheck(v)
    close(original.capacity, area)
    close(original.q.end.x, 2.1)
    assert(original.q.acceleration > v.accel)
    assert.equal(original.pass, false)
    assert.equal(moveCheck({ ...v, v1: envelope[1], v2: envelope[2], v3: envelope[3] }).pass, i === 1)
  }
})

test('separate the work of one moving contact from net power and signed rotor energy', async () => {
  const force = 50,
    up = 0.8
  const contact = await example('03-03', 'moving-contact')
  assert.equal(contact.right, '+' + force * up + ' J')
  close(force * up + -force * up, 0)
  const tie = await example('03-03', 'equal-energy')
  assert(tie.explanation.includes(60 * 3 + ' J'))
  close(60 * 3, 45 * 4)
  const rotor = await example('03-03', 'signed-power')
  const inOut = [55 * 2, -30 * 5]
  assert(Math.abs(inOut[1]) > Math.abs(inOut[0]))
  assert(rotor.right.includes(Math.abs(inOut[1]) + ' J'))
  const pulse = await example('03-04', 'residual-momentum')
  const pending = -(6 - 9)
  assert(pulse.right.includes(pending + ' N·s to the right'))
})

test('the elastic return and locking examples obey different energy balances', async () => {
  const hit = await example('03-04', 'elastic-return')
  const m = 2,
    n = 7,
    u = 7,
    v = -2
  const afterA = ((m - n) * u + 2 * n * v) / (m + n)
  const afterB = ((n - m) * v + 2 * m * u) / (m + n)
  close(afterA, -u)
  close(afterB, -v)
  assert(hit.right.includes('reverses'))
  const captured = await example('03-04', 'coupled-carts')
  const shared = (m * u) / (2 * m)
  close((2 * m * shared ** 2) / (m * u ** 2), 0.5)
  assert(captured.explanation.includes('half the original kinetic energy'))
})

test('sum of support forces can look right when the moment balance is impossible', async () => {
  const a = await example('04-02', 'station-check')
  const R = (300 * 2) / 6
  assert.equal(100 + 200, 300)
  assert.notEqual(200 * 6 - 300 * 2, 0)
  assert(a.explanation.includes(R + ' N at a 6 m arm'))
  const b = await example('12-04', 'antisymmetric-load')
  const right = (100 * 0.5) / 2
  assert(b.explanation.includes(right + ' N on the right'))
  const bar = await example('04-03', 'project-twice')
  const theta = Math.PI / 3
  // Independent small-displacement energy curvature for a unit-length tie.
  const heave = 1e-6
  const elongation = Math.hypot(Math.sin(theta), Math.cos(theta) + heave) - 1
  assert(Math.abs((elongation / heave) ** 2 - 1 / 4) < 1e-6)
  assert.equal(bar.right, 'k/4')
})

test('one service load and two separate limits for an elastic member', async () => {
  const rod = await example('05-03', 'stiffness-unit')
  const modulus = 100e9,
    area = 40e-6,
    length = 0.5
  const extensionFor1kN = (1000 * length) / (area * modulus)
  close(Number.parseFloat(rod.right), 1 / (extensionFor1kN * 1000))
  assert.match(rod.right, /kN of additional pull per millimeter/)
  const column = await example('06-04', 'elastic-screen')
  const first = Math.min(80e-6 * 200e6, 20000)
  close(Number(column.right.match(/([0-9.]+) kN/)?.[1]), first / 1000)
  const crooked = await example('06-04', 'offset-moment')
  assert.equal(crooked.right, 5000 * 0.002 + ' N·m')
})

test('the bending examples use signed trapezoids and the second moment of removed material', async () => {
  const cut = await example('06-01', 'moment-area')
  const plus = 0.5 * 1.5 * 6,
    minus = 0.5 * 0.5 * 2
  assert(cut.right.includes(5 + plus - minus + ' N·m'))
  const holes = await example('06-02', 'paired-holes')
  const distances = [-2, 2]
  const lost = distances.reduce((sum, y) => sum + 5 * y * y + 3, 0)
  assert.equal(holes.right, lost + ' mm⁴')
  const offset = await example('06-02', 'offset-squared')
  assert(offset.right.includes(20 * 2 ** 2 + ' to ' + 20 * 4 ** 2 + ' mm⁴'))
})

test('the free responses use fractional decay and the gear calculation uses tooth travel', async () => {
  const ratio = await example('07-04', 'crest-ratio')
  const a = 1 - 7 / 10,
    b = 1 - 2 / 4
  assert(b > a && ratio.right.startsWith('B'))
  const ring = await example('07-04', 'free-peaks')
  const logDec = Math.log(9 / 4) / 2
  const zeta = logDec / Math.hypot(2 * Math.PI, logDec)
  assert(zeta > 0 && zeta < 1 && ring.right.includes('underdamped'))
  const gear = await example('08-01', 'angular-travel')
  const signedWheel = -(-90 * 20) / 80
  assert.equal(gear.right, 'Counterclockwise by ' + signedWheel + '°.')
})

test('compare state ratios, mass accumulation and the pressure offset separately', async () => {
  const tank = await example('09-01', 'rate-balance')
  const inventory = 60 + Array.from({ length: 10 }, () => 8 - 6).reduce((sum, next) => sum + next, 0)
  assert.equal(tank.right, inventory + ' g')
  const bulb = await example('09-02', 'absolute-ratio')
  assert(bulb.right.includes(Math.round(100 * (273.15 / 253.15 - 1)) + '%'))
  const water = await example('10-01', 'depth-slope')
  const density = [8000 / 9.81, 10000 / 9.81]
  close(density[1] / density[0], 10 / 8)
  assert(water.right.includes('lower interval has greater mean density'))
  const diffuser = await example('10-03', 'pressure-recovery')
  const recovery = ((5 ** 2 - 3 ** 2) * 1000) / 2
  assert(diffuser.right.includes(recovery / 1000 + ' kPa rise'))
})

test('at the same 20 K difference the radiation scale changes with absolute temperature', async () => {
  const absorption = await example('11-03', 'hot-walls')
  const gain = (s: number) => (s + 20) ** 4 - s ** 4
  assert(gain(320) > gain(280))
  assert.equal(absorption.right, 'The 340 K enclosure.')
  const network = await example('11-01', 'common-junction')
  const temperature = 4 * (1 + 1 / (1 / 6 + 1 / 6))
  assert.equal(network.right, temperature + ' K')
  const slot = await example('12-01', 'common-basic')
  const width = 25000
  assert.equal(slot.right, '+' + (width - 4 - (width - 9)) + ' μm')
  const bound = await example('12-02', 'inclusive-limit')
  assert(bound.right.includes('Hold'))
  assert([0.2, 0.21, 0.22].filter((x) => x >= 0.1 && x <= 0.2).length === 1)
  const corner = await example('12-04', 'local-refinement')
  assert(corner.right.includes((100 * (100 - 80)) / 80 + '%'))
})
