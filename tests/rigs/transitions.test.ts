import test from 'node:test'
import assert from 'node:assert/strict'
import { joint, loadRig, transitionGap } from '../../src/rigs'
import { conveyor } from '../../src/rigs/motion'
import { depthProbe, pipeLeg } from '../../src/rigs/fluids'
import { advanceThermal, heatTrace } from '../../src/rigs/heat'
import { cameraPath } from '../../src/rigs/calculus'
import { constantStop } from '../../src/rigs/forces'
import { tiePair } from '../../src/rigs/materials'
import { pulley } from '../../src/rigs/vibration'

test('Control grids reach all endpoints, defaults, presets and reference solutions', async () => {
  let checked = 0
  for (let n = 1; n <= 12; n++)
    for (let i = 1; i <= 4; i++) {
      const id = String(n).padStart(2, '0') + '-0' + i
      const r = await loadRig(id)
      const settings = [r.defaults, ...r.presets.map((p) => p.values)]
      if (r.challenge) settings.push(r.challenge.answer, r.challenge.alternate)
      for (const c of r.controls) {
        checked++
        for (const v of [c.min, c.max, ...settings.map((p) => p[c.key])]) {
          const tick = (v - c.min) / c.step
          assert.ok(Math.abs(tick - Math.round(tick)) < 1e-8, id + ' ' + c.label + ' cannot reach ' + v)
        }
        if (c.options) {
          assert.deepEqual([c.min, c.step, c.max], [0, 1, c.options.length - 1])
          assert.equal(new Set(c.options).size, c.options.length)
        }
      }
    }
  assert.ok(checked >= 219)
})

test('A physical transition preserves genuine differences at every SI scale', () => {
  for (const x of [1e-15, 1e-8, 0.04, 1, 6e4, 3e9]) {
    assert.equal(transitionGap(x * (1 + Number.EPSILON), x), 0)
    assert.ok(transitionGap(x * (1 + 1e-12), x) > 0)
    assert.ok(transitionGap(x * (1 - 1e-12), x) < 0)
    assert.ok(transitionGap(0, x) < 0)
  }
})

// Expected counts come from enumerating the allowed grids with rational arithmetic.
test('Motor commands ending at zero velocity have zero inward acceleration', async () => {
  let checked = 0
  for (let a = 10; a <= 1200; a += 10)
    for (let duration = 2; duration <= 20; duration++) {
      if (a * duration > 12000 || (a * duration) % 100) continue
      const v = { speed: (a * duration) / 20, rate: -a, duration: duration / 20, radius: 10 }
      const z = pulley(v)
      assert.equal(z.omega, 0)
      assert.equal(z.velocity, 0)
      assert.equal(z.normal, 0)
      assert.ok(z.tangent < 0)
      assert.ok(pulley(v, 1 - 1e-10).omega > 0)
      assert.ok(pulley({ ...v, speed: v.speed * (1 - 1e-10) }).omega < 0)
      checked++
    }
  assert.equal(checked, 509)
  const r = await loadRig('07-01')
  assert.match(r.solve({ speed: 15, rate: -20, duration: 0.75 }).feedback, /velocity is zero/i)
  assert.match(r.solve({ speed: 0, rate: 0 }).feedback, /stationary/i)
  assert.throws(() => pulley({ ...r.defaults, rate: NaN }), RangeError)
})

test('At an exact stop the brake releases, including at nonbinary observation times', async () => {
  let checked = 0
  // Work in integer halves of a kilogram and tenths of a metre per second.
  for (let m = 16; m <= 48; m++)
    for (let u = 5; u <= 40; u++)
      for (let f = 10; f <= 120; f++) {
        if ((m * u) % (2 * f) || m * u < 10 * f) continue
        const stop = (m * u) / (20 * f),
          mass = m / 2,
          speed = u / 10
        const z = constantStop(mass, speed, f, stop)
        assert.equal(z.acceleration, 0)
        assert.equal(z.final, 0)
        assert.equal(z.x, z.stroke)
        const before = constantStop(mass, speed, f, stop * (1 - 1e-10))
        assert.ok(before.final > 0 && before.acceleration < 0)
        checked++
      }
  assert.equal(checked, 4045)
  const r = await loadRig('03-02')
  assert.match(r.solve({ mass: 11, speed: 3, brake: 10, record: 3.3 }).feedback, /released/)
})

test('At slot closure the second tie carries zero force and never develops compression', async () => {
  let checked = 0
  // Elastic threshold in N equals 2000 A s / L for s hundredths of a millimeter.
  for (let A = 60; A <= 200; A += 5)
    for (let L = 300; L <= 800; L += 10)
      for (let s = 1; s <= 40; s++) {
        if ((20 * A * s) % L || 20 * A * s > 100 * L) continue
        const load = (2 * A * s) / L
        const v = { areaA: A, areaB: 160, length: L, slack: s / 100, load }
        const z = tiePair(v)
        assert.equal(z.engaged, false)
        assert.equal(z.a, load * 1000)
        assert.equal(z.b, 0)
        const after = tiePair({ ...v, load: load * (1 + 1e-10) })
        assert.ok(after.b > 0 && after.engaged)
        checked++
      }
  assert.equal(checked, 3471)
  const r = await loadRig('05-03')
  assert.match(r.solve({ areaA: 90, length: 400, load: 2.7, slack: 0.06 }).feedback, /just reaches/)
  assert.match(r.solve({ slack: 0 }, 0).feedback, /zero force/)
})

test('Zero clamp and joint opening are the same event for every exact grid intersection', () => {
  let checked = 0
  // Loads and preloads are whole multiples of 500 N. C moves in parts of 40.
  for (let k = 4; k <= 20; k++)
    for (let units = 1; units <= 64; units++) {
      if ((units * (40 - k)) % 40 || units * (40 - k) > 44 * 40) continue
      const pull = 500 * units,
        preload = (pull * (40 - k)) / 40
      const z = joint(preload, k / 40, pull)
      assert.equal(z.separated, true)
      assert.equal(z.clamp, 0)
      assert.equal(z.bolt, pull)
      const before = joint(preload, k / 40, pull * (1 - 1e-10))
      assert.ok(before.clamp > 0 && !before.separated)
      checked++
    }
  assert.equal(checked, 107)
})

test('Signed velocity markers include exact stops and distinguish rest from a coming reversal', async () => {
  const q = cameraPath({ duration: 3.6, v1: 0.71, v2: -0.18, v3: 0.89 })
  for (let i = 0; i <= 4; i++) assert.equal(q.at(i * q.h).velocity, q.knots[i])
  const r = await loadRig('02-03')
  assert.match(r.solve({ v1: 0, v2: 0, v3: 0 }).feedback, /No travel/)
  assert.match(r.solve({}, 0.25).feedback, /first leftward motion/)
})

test('Conveyor uses the post-turn velocity at the switch and closes a completed trip', async () => {
  const command = { reverse: 1.2, out: 0.7, back: 0.4 }
  const at = conveyor(command, 1.2 * (1 - Number.EPSILON))
  assert.equal(at.v, -0.4)
  assert.equal(at.returning, 0)
  assert.equal(conveyor(command, 1.2 - 1e-10).v, 0.7)
  assert.equal(conveyor(command, 3.3).x, 0)
  const r = await loadRig('01-04')
  for (const height of [0.25, 1.22625, 2.5]) {
    const z = r.solve({ height })
    assert.equal(z.metrics.find((m) => m.key === 'gap')!.value, 0)
    assert.equal(z.plots[1].series[0].points.at(-1)![1], 0)
  }
})

test('Pipe correlations meet the declared Reynolds boundaries from either side', async () => {
  const r = await loadRig('10-03')
  for (let bore = 6; bore <= 25; bore += 0.5)
    for (const Re of [2300, 4000]) {
      const flow = (((Re * 1e-6 * Math.PI * bore) / 1000) * 60000) / 4
      const at = (scale: number) => pipeLeg({ ...r.defaults, bore, flow: flow * scale })
      assert.equal(at(1).reynolds, Re)
      assert.equal(at(1).transitional, false)
      assert.equal(at(1 - 1e-10).transitional, Re === 4000)
      assert.equal(at(1 + 1e-10).transitional, Re === 2300)
    }
  const reservoir = await loadRig('10-01')
  assert.throws(() => depthProbe({ ...reservoir.defaults, cover: NaN }), RangeError)
})

test('Thermal feedback distinguishes heating, cooling, an ambient start and an uninformative test', async () => {
  const r = await loadRig('11-04')
  const fit = (ambient: number, start: number, power: number) =>
    r.solve({ ambient, start, power, h: 10, trace: 1 })
  assert.match(fit(20, 80, 0).feedback, /loses heat/)
  assert.match(fit(30, 10, 0).feedback, /initially heats/)
  assert.match(fit(35, 35, 20).feedback, /same heating rate/)
  assert.match(fit(20, 20, 0).feedback, /every h/)
  const invalid = { emissivity: NaN, power: -1, ambient: -273.15, fins: -10 }
  for (const [key, value] of Object.entries(invalid))
    assert.throws(() => advanceThermal({ ...r.defaults, [key]: value }, 35, 1), RangeError)
  assert.throws(() => advanceThermal(r.defaults, -274, 1), RangeError)
  assert.throws(() => heatTrace({ ...r.defaults, duration: 301 }), RangeError)
})

test('Read-aloud descriptions give physical directions for signed heat, work and thermal storage', async () => {
  const path = await loadRig('09-02')
  const hot = path.solve({ process: 0, ratio: 1.5 })
  const cold = path.solve({ process: 0, ratio: 0.75 })
  assert.match(hot.description, /heat into the gas/)
  assert.match(hot.description, /work done by the gas/)
  assert.match(cold.description, /heat out of the gas/)
  assert.match(cold.description, /work done on the gas/)
  const insulated = path.solve({ process: 2, ratio: 0.75 })
  assert.match(insulated.description, /Net heat transfer is zero/)
  assert.match(insulated.description, /work done on the gas/)
  const two = await loadRig('09-03')
  assert.match(two.solve({ temperature: 410, order: 0 }, 0.25).description, /Net boundary work is zero/)
  assert.match(two.solve({ temperature: 250, order: 0 }, 0.25).description, /heat out of the gas/)
  const box = await loadRig('11-04')
  assert.match(box.solve({}).description, /decreasing/)
  assert.match(box.solve({ start: 20, ambient: 20, power: 10 }, 0).description, /increasing/)
  assert.match(box.solve({ start: 20, ambient: 20, power: 0 }).description, /steady/)
})
