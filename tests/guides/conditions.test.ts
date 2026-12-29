import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getLesson } from '../../src/course/book'
import type { Values } from '../../src/rigs/types'

async function fixture(id: string) {
  const { rig, guide } = await getLesson(id)
  assert.ok(guide, id)
  const read = (changes: Values, t = 1) => {
    const v = rig.normalize({ ...rig.defaults, ...changes })
    return Object.fromEntries(rig.solve(v, t).metrics.map((m) => [m.key, m.value]))
  }
  return { read, g: guide }
}
function near(actual: number, expected: number, epsilon = 1e-8) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) < epsilon, actual + ' vs ' + expected)
}

test('The sorter returns displacement even if the receiving mark has a different origin', async () => {
  const { read, g } = await fixture('01-02')
  const z = read({ speed: 1.6, angle: 120, seconds: 2 })
  near(z.x, -1.6)
  near(z.y, 1.6 * Math.sqrt(3))
  const start = [2.5, -1]
  near(start[0] + z.x, 0.9)
  near(start[1] + z.y, 1.77128, 0.00001)
  assert.match(g.explain.join(' '), /starting coordinates/)
})

test('A reversal can give zero average velocity and a mean speed between the two leg speeds', async () => {
  const { read, g } = await fixture('01-03')
  const z = read({ out: 1.2, back: 0.8, reverse: 2, seconds: 5 })
  near(z.avgV, 0)
  near(z.avgS, (2 * 1.2 + 3 * 0.8) / 5)
  assert.ok(z.avgS > 0.8 && z.avgS < 1.2)
  assert.match(g.example.check, /0.96 m.s average speed/)
})

test('The lamp increment is compared in newtons for both limits', async () => {
  const { read, g } = await fixture('04-04')
  const scene = { mu: 0.45, height: 2, position: 3.8, push: 650 }
  const z = read({ ...scene, load: 600 })
  const frameMoment = 200 * 2
  const liftIncrement = z.tip - frameMoment / scene.height
  const slipIncrement = z.slide - 200 * scene.mu
  near(liftIncrement, (600 * (4 - 3.8)) / scene.height)
  near(slipIncrement, 600 * scene.mu)
  near(liftIncrement / 600, 0.1)
  near(slipIncrement / 600, 0.45)
  assert.match(g.example.estimate, /push needed for lift/)
})

test('A translation adds zero strain to an already loaded gauge', async () => {
  const { read, g } = await fixture('05-01')
  const z = read({ gauge: 175, extension: 0.21, force: 9, area: 75 })
  for (const shift of [-1, 0, 1]) {
    const final = 175.21 + shift - shift
    near(z.length, final)
    near(z.strain, 100 * (final / 175 - 1))
  }
  assert.match(g.example.check, /strain remains 0.12%/)
})

test('Straight equilibrium and stability are distinct at the ideal pinned Euler load', async () => {
  const { read, g } = await fixture('06-04')
  // A first-mode perturbation has curvature magnitude (π/L)² times
  // its displacement. Compare EI times that curvature with load × offset.
  const EI = 200000 * ((40 * 10 ** 3) / 12)
  const restoring = (mm: number) => EI * (Math.PI / 2000) ** 2 * mm
  for (const load of [1, 3]) {
    const z = read({ load, ends: 0, length: 2, height: 10 })
    near(z.critical * 1000, restoring(1))
    near(restoring(0) - load * 1000 * 0, 0)
    assert.equal(restoring(0.5) > load * 1000 * 0.5, load === 1)
  }
  assert.match(g.explain[0], /unstable/)
})

test('Normalize temperature against the powered equilibrium before taking the logarithm', async () => {
  const { read, g } = await fixture('11-04')
  const inputs = { power: 12, h: 25, fins: 500, emissivity: 0, start: 72, ambient: 24 }
  const steady = 24 + 12 / (25 * (0.02 + 0.8 * 0.05))
  for (const duration of [40, 80, 120]) {
    const z = read({ ...inputs, duration })
    near(Math.log((z.T - steady) / (72 - steady)), -duration / 40)
    assert.ok(Math.log((z.T - 24) / (72 - 24)) > -duration / 40)
  }
  near(read({ ...inputs, start: 32 }).T, steady)
  assert.match(g.explain.join(' '), /ln\[\(T − T∞\)\/\(T₀ − T∞\)\]/)
})

test('A passing reference fixture and nominal carriage leave a failing extreme in the allowed batch', async () => {
  const { read, g } = await fixture('12-04')
  const z = read({ model: 1, cad: 39.91, tolerance: 0.08, alpha: 78, hot: 60 })
  const gap = (slot: number, offset: number, alpha: number) => {
    const width = 39.91 * 0.995 + offset
    const change = (slot * 23 - width * alpha) * 40e-6
    return slot - width + change
  }
  const trials = []
  for (const slot of [39.98, 40.02])
    for (const offset of [-0.08, 0.08]) for (const alpha of [75, 81]) trials.push(gap(slot, offset, alpha))
  near(gap(40, 0, 78), 0.202453396)
  near(z.min, Math.min(...trials))
  near((0.1 - z.min) * 1000, 2.589458)
  assert.ok(z.error < 0.005 && gap(40, 0, 78) > 0.1 && z.min < 0.1)
  assert.match(g.example.brief, /every allowed assembly/)
})
