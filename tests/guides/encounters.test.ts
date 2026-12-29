import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getLesson } from '../../src/course/book'
import type { Values } from '../../src/rigs/types'

async function setup(id: string) {
  const { rig, guide } = await getLesson(id)
  assert.ok(guide, id)
  const read = (inputs: Values, t = 1) =>
    Object.fromEntries(rig.solve({ ...rig.defaults, ...inputs }, t).metrics.map((m) => [m.key, m.value]))
  return { read, g: guide, heading: rig.title }
}
const near = (x: number, y: number) => assert.ok(Math.abs(x - y) < 1e-8, x + ' vs ' + y)

test('Changing the reversal changes the wheel count needed to trigger at home', async () => {
  const { read } = await setup('01-03')
  // One meter per second outbound, half that on return. The gate arms only on the return leg.
  for (const reverse of [1.5, 2, 2.5]) {
    const home = read({ reverse, out: 1, back: 0.5, seconds: 3 * reverse })
    near(home.x, 0)
    near(home.velocity, -0.5)
    near(home.distance, 2 * reverse)
  }
})

test('The longer rail and shorter rail start with the same kinetic energy', async () => {
  const { read } = await setup('03-03')
  const energy = (12 * 2 ** 2) / 2
  for (const stroke of [0.8, 1.6]) {
    const stop = read({ stroke, mass: 12, speed: 2 })
    near(stop.absorbed, energy)
    near(stop.peak, (energy / stroke) * 2)
  }
})

test('A load cell sized for a single lamp needs a second look beyond the roller', async () => {
  const { read, g } = await setup('04-02')
  assert.doesNotMatch(g.encounter, /reads more|carry more|exceeds|pulls down/i)
  for (const position of [3, 4, 5]) {
    const z = read({ load: 600, span: 4, position })
    near(z.right, (600 * position) / 4)
    near(z.left + z.right, 600)
  }
})

test('The backup pin is still short of contact at the travel named in the prediction', async () => {
  const { read, g } = await setup('05-03')
  assert.doesNotMatch(g.encounter, /gauge .*quiet|carries nothing/i)
  // At 1 kN final pull, a 96% ramp applies 960 N. A has E = 200,000 N/mm².
  const travel = read({ areaA: 80, length: 500, slack: 0.05, load: 1 }, 0.96)
  near(travel.extension, (960 * 500) / (80 * 200000))
  near(travel.extension, 0.03)
  near(travel.B, 0)
  near(travel.threshold, (0.05 * 80 * 200000) / 500 / 1000)
})

test('The first camera question stays about location, with the remedy withheld', async () => {
  const { g, heading } = await setup('06-03')
  assert.doesNotMatch([heading, g.objective, g.encounter].join(' '), /orient|turn|on edge|rotat|90°|sixteen/i)
})

test('Both sealed piston runs agree on their endpoints and only some entries in the energy ledger', async () => {
  const { read, g } = await setup('09-03')
  assert.doesNotMatch(g.encounter, /heat.*(disagree|differ)|different heat/i)
  const nR = 0.05 * 8.31446261815324
  for (const order of [0, 1]) {
    const z = read({ order, temperature: 450, ratio: 1.5 })
    near(z.volume, 1.8)
    near(z.temperature, 450)
    const work = nR * (order === 0 ? 450 : 300) * Math.log(1.5)
    near(z.work, work)
    near(z.heat - work, 2.5 * nR * 150)
  }
})

test('Opening the bypass changes each absolute flow while preserving the two cooler shares relative to one another', async () => {
  const { read, g } = await setup('10-04')
  assert.doesNotMatch(g.encounter, /meter rises|branch flow alarm/i)
  const states = [0, 25, 100].map((bypass) => read({ lossA: 0.16, lossB: 0.36, speed: 90, bypass }))
  for (const [i, z] of states.entries()) {
    near(z.A / z.B, Math.sqrt(0.36 / 0.16))
    near(z.A + z.B + z.bypass, z.flow)
    near(0.16 * z.A ** 2 + 0.015 * z.flow ** 2, 12 * 0.9 ** 2 - 0.035 * z.flow ** 2)
    if (i) {
      assert.ok(z.flow > states[i - 1].flow)
      assert.ok(z.A < states[i - 1].A && z.B < states[i - 1].B)
    }
  }
})

test('A powered and unpowered case can start at the same temperature and cool to different limits', async () => {
  const { read, g } = await setup('11-04')
  assert.doesNotMatch(g.encounter, /settle.*above|warmer than the room/i)
  for (const power of [0, 12]) {
    const z = read({ power, start: 72, ambient: 24, h: 25, fins: 500, emissivity: 0 })
    const area = 0.02 + 0.8 * 0.05
    near(z.steady, 24 + power / (25 * area))
    assert.ok(z.steady < z.T && z.T < 72)
  }
})
