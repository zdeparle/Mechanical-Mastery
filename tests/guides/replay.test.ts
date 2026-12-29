import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getLesson } from '../../src/course/book'
import type { Values } from '../../src/rigs/types'

// Changing a single input preserves the current stop. A half-completed
// sweep and a fully applied load can both be legitimate saved states.
type Expected = Record<string, number>
interface Example {
  id: string
  inputs: Values
  at: (t: number) => Expected
}

const trials: Example[] = [
  {
    id: '02-02',
    inputs: { duration: 4, shutter: 25, v1: 0.8, v2: 0.4, interval: 200 },
    at: (t) => {
      // The shutter control is a fraction of the 4 s take. The player
      // advances from 10% of that take to the chosen shutter setting.
      const time = 0.4 + 0.6 * t
      return { time, local: 0.8 * time, aLeft: 0.8, aRight: t === 1 ? -0.4 : 0.8 }
    },
  },
  {
    id: '04-01',
    inputs: { length: 0.3, force: 100, angle: 30, couple: 0 },
    at: (t) => ({ arm: 0.15, M: 0.15 * 100 * t }),
  },
  {
    id: '04-03',
    inputs: { span: 4, load: 600, height: 1 },
    at: (t) => ({ support: 300 * t, chord: 300 * t * 2 }),
  },
  {
    id: '05-04',
    inputs: { torque: 100, outer: 20, bore: 0, length: 0.8, modulus: 80 },
    at: (t) => ({
      stress: (16 * 100000 * t) / (Math.PI * 20 ** 3),
      twist: (((32 * 100000 * t * 800) / (Math.PI * 20 ** 4 * 80000)) * 180) / Math.PI,
    }),
  },
  {
    id: '06-03',
    inputs: { position: 0.5, edge: 0 },
    at: (t) => {
      const x = 0.5 * t
      return { right: 100 * x, M: 100 * x * (1 - x), sag: 3.125 * (4 * x * (1 - x)) ** 2 }
    },
  },
  {
    id: '10-01',
    inputs: { depth: 1.65, density: 930, cover: -5.5 },
    at: (t) => ({ depth: 1.65 * t, gauge: (930 * 9.81 * 1.65 * t) / 1000 - 5.5 }),
  },
  {
    id: '10-02',
    inputs: { flow: 15.5, boreA: 12, boreB: 18, share: 37 },
    at: (t) => ({ A: 15.5 * 0.37 * t, B: 15.5 * 0.63 * t }),
  },
  {
    id: '10-03',
    inputs: { flow: 1.5, bore: 18, length: 9, lift: 0.8, roughness: 35, fittings: 5 },
    at: (t) => {
      const q = (1.5 * t) / 60000,
        velocity = (4 * q) / (Math.PI * 0.018 ** 2)
      // Integrate the laminar pressure law. Fitting K remains fixed here.
      const major = (128 * 1e-6 * 9 * q) / (Math.PI * 0.018 ** 4 * 9.81)
      return { Re: (velocity * 0.018) / 1e-6, major, head: 0.8 + major + (5 * velocity ** 2) / (2 * 9.81) }
    },
  },
  {
    id: '11-02',
    inputs: { power: 26, ambient: 31, h: 28, fins: 650, efficiency: 0.65 },
    at: (t) => ({ source: 31 + (26 * t) / (28 * 0.06225) }),
  },
  {
    id: '11-03',
    inputs: { surface: 45, surroundings: 92, emissivity: 0.75, area: 350 },
    at: (t) => {
      const Ts = 365.15 - 47 * t,
        Tw = 365.15
      return { Ts, Tw, net: 0.75 * 0.035 * 5.670374419e-8 * (Ts ** 4 - Tw ** 4) }
    },
  },
]
test('The end positions in the ten instructions refer to the full command, even after resuming a partial trial', async () => {
  for (const { id, inputs, at } of trials) {
    const { rig: r, guide } = await getLesson(id)
    assert.ok(guide)
    assert.match(guide.investigate, /100%/, id)
    const v = r.normalize({ ...r.defaults, ...inputs })
    for (const t of [0.5, 1]) {
      const metrics = r.solve(v, t).metrics
      for (const [key, target] of Object.entries(at(t))) {
        const m = metrics.find((m) => m.key === key)
        assert.ok(m, id + ' ' + key)
        assert.ok(Math.abs(m.value - target) < 1e-8, id + ' ' + key + ' at ' + t)
        if (id === '11-03' && key === 'Ts') {
          assert.equal(m.unit, 'K')
          if (t === 1) assert.ok(guide.investigate.includes(m.value.toFixed(2) + ' K'))
        }
      }
    }
  }
})

test('The opening dolly shot moves forward. The later reversing edit needs more than two position readings.', async () => {
  const { rig: r, guide: g } = await getLesson('02-01')
  assert.ok(g)
  const read = (v: Values) => Object.fromEntries(r.solve(v, 1).metrics.map((m) => [m.key, m.value]))
  const opening = read(r.defaults)
  const trimmed = read({ ...r.defaults, window: 2 })
  for (const v of [opening, trimmed]) assert.equal(v.average, v.speed)
  assert.ok(Math.abs(trimmed.speed - 0.7) < 1e-9)
  assert.ok(Math.abs(opening.speed - 0.5) < 1e-9)
  const reversing = read({ ...r.defaults, window: 2, origin: -1.2, v1: 0.9, v2: 0.3, v3: -0.6 })
  assert.ok(Math.abs(reversing.speed - reversing.average - (2 * 0.2) / 2) < 1e-9)
  assert.doesNotMatch(g.encounter, /backs up/)
})

test('On the printed force pairs, both entries change sign when the receiving body changes', async () => {
  const { rig: r } = await getLesson('03-01')
  const coast = r.presets.find((p) => p.name === 'Coasting with drag')!.values
  const a = r.solve({ ...coast, boundary: 1 }),
    b = r.solve({ ...coast, boundary: 2 })
  const pair = (data: typeof a, name: string) =>
    data.plots[0].series.find((s) => s.label === name)!.points.at(-1)!
  const [x, y] = pair(a, 'Mount')
  assert.ok(Math.abs(x - 2 * (-8 / 12)) < 1e-9)
  assert.ok(Math.abs(y - 2 * 9.81) < 1e-9)
  assert.deepEqual(pair(b, 'Instrument'), [-x, -y])
})
