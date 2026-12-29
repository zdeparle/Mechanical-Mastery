import assert from 'node:assert/strict'
import test from 'node:test'
import { convertQuantity, unitChoices } from '../../src/bank/units'
import { evaluate, starting } from '../../src/tools/engine'
import { thermal } from '../../src/tools/thermal'
import type { Reading, Values } from '../../src/tools/types'

function near(x: number, y: number) {
  assert.ok(Number.isFinite(x) && Number.isFinite(y))
  assert.ok(Math.abs(x - y) <= 1e-10 * Math.max(1, Math.abs(y)), String(x) + ' vs ' + y)
}

test('Retyping a preset in equivalent units preserves its physical result', () => {
  for (const tool of thermal)
    for (const c of tool.cases) {
      for (const index of [null, ...c.examples.keys()]) {
        const draft = starting(c, index)
        const before = evaluate(c, draft)
        assert.ok(before.result)
        // Change the submitted reading itself. A display-only menu switch leaves
        // the original number in the saved draft and exercises a different path.
        for (const field of c.inputs)
          for (const unit of unitChoices(field.unit)) {
            draft.values[field.key] = {
              unit,
              text: String(convertQuantity(before.values[field.key], field.unit, unit)),
            }
            const after = evaluate(c, draft)
            assert.ok(after.result, tool.id + '/' + c.id + ' ' + field.key + ' in ' + unit)
            for (const [i, original] of before.result.readings.entries()) {
              const current: Reading = after.result.readings[i]
              assert.equal(current.key, original.key)
              if (original.value === null) assert.equal(current.value, null)
              else {
                assert.notEqual(current.value, null)
                near(current.value!, original.value)
              }
            }
          }
      }
    }
})

function sample(seed: number) {
  return (lo: number, hi: number) => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return lo + (hi - lo) * (seed / 2 ** 32)
  }
}
function run(tool: string, id: string, v: Values) {
  const c = thermal.find((t) => t.id === tool)?.cases.find((c) => c.id === id)
  assert.ok(c)
  const readings = c.solve(v).readings
  return Object.fromEntries(
    readings.map((r) => {
      assert.ok(r.value !== null && Number.isFinite(r.value))
      return [r.key, r.value]
    }),
  ) as Record<string, number>
}

test('Endpoint states and reverse strokes agree across 256 independent gas setups', () => {
  const rand = sample(314159),
    R = 1.380649e-23 * 6.02214076e23
  for (let i = 0; i < 256; i++) {
    const amount = rand(0.02, 2),
      pressure = rand(80, 250),
      temperature = rand(250, 550)
    const volume = (amount * R * temperature) / pressure
    const state = { amount, pressure, temperature, volume }
    for (const [key, n] of Object.entries(state)) {
      const known = Object.fromEntries(Object.entries(state).filter(([k]) => k !== key))
      near(run('gas', key, known)[key], n)
    }
    const gamma = rand(1.05, 1.66),
      ratio = rand(0.6, 2.5)
    for (const id of ['isothermal', 'isobaric', 'isochoric', 'adiabatic']) {
      const rigid = id === 'isochoric'
      const stroke = { amount, ...(id === 'isothermal' ? {} : { gamma }) }
      const endV = rigid ? volume : volume * ratio
      const path = run('process', id, {
        ...stroke,
        startV: volume,
        startT: temperature,
        ...(rigid ? { endT: temperature * ratio } : { endV }),
      })
      near(path.p1, pressure)
      near(path.p2 * endV, amount * R * path.temperature)
      near(path.heat - path.work, path.energy)
      const back = run('process', id, {
        ...stroke,
        startV: endV,
        startT: path.temperature,
        ...(rigid ? { endT: temperature } : { endV: volume }),
      })
      near(back.temperature, temperature)
      near(back.p2, pressure)
      near(back.work, -path.work)
      near(back.heat, -path.heat)
    }
  }
})

test('Changing the wall leaves flow unchanged at fixed speed and cannot reduce loss when roughness increases', () => {
  const rand = sample(271828)
  const covered = new Set<string>()
  for (let i = 0; i < 256; i++) {
    const speed = 10 ** rand(-3, 0.8),
      bore = rand(5, 150)
    const length = rand(0.5, 12),
      density = rand(950, 1120),
      viscosity = rand(0.8, 20)
    const values = { speed, bore, length, density, viscosity }
    const smooth = run('pipe', 'custom', { ...values, roughness: 0 })
    const rough = run('pipe', 'custom', { ...values, roughness: bore * rand(0.00001, 0.04) })
    near(smooth.flow, rough.flow)
    near(smooth.re, rough.re)
    assert.ok(rough.drop >= smooth.drop)
    for (const z of [smooth, rough]) {
      near(z.drop * z.flow, z.power) // kPa × L/s = W
      near(z.head * density * 9.81, z.drop * 1000)
      near(z.re, (density * speed * bore) / viscosity)
      if (z.re <= 2300) {
        covered.add('laminar')
        near(rough.drop, smooth.drop)
      } else if (z.re >= 4000) {
        covered.add('turbulent')
        const x = 1 / Math.sqrt(z.factor)
        near(x, -2 * Math.log10(z.relative / 3.7 + (2.51 * x) / z.re))
      } else covered.add('transition')
    }
  }
  assert.equal(covered.size, 3)
})

test('Equal conductances, reversed enclosure exchange and two-stage cooling agree on 256 plates', () => {
  const rand = sample(161803)
  for (let i = 0; i < 256; i++) {
    const a = rand(0.02, 0.25),
      b = rand(0.03, 0.25),
      L = rand(0.001, 0.04)
    const surface = rand(0, 100),
      ambient = rand(0, 100)
    const area = a * b,
      k = rand(0.2, 240),
      emissivity = rand(0.01, 1)
    const wall = run('heat', 'conduction', { first: surface, second: ambient, area, thickness: L * 1000, k })
    const film = run('heat', 'convection', { surface, ambient, area, h: k / L })
    near(wall.rate, film.rate)
    near(wall.flux, film.flux)
    near(wall.resistance, film.resistance)
    const body = run('heat', 'radiation', { area, surface, walls: ambient, emissivity })
    const reversed = run('heat', 'radiation', { area, surface: ambient, walls: surface, emissivity })
    near(body.rate, -reversed.rate)
    near(body.emitted, reversed.absorbed)
    // Expose all six faces for a step in air temperature. Splitting the same
    // exposure at an intermediate time must preserve both heat and temperature.
    const solid = {
      area: 2 * (a * b + a * L + b * L),
      volume: a * b * L * 1e6,
      density: rand(1200, 8700),
      specific: rand(350, 1200),
      h: rand(1, 350),
      initial: surface,
      ambient,
      k,
    }
    const tau = (solid.density * a * b * L * solid.specific) / (solid.h * solid.area)
    const t1 = rand(0, 4) * tau,
      t2 = rand(0, 4) * tau
    const full = run('heat', 'cooling', { ...solid, time: t1 + t2 })
    const first = run('heat', 'cooling', { ...solid, time: t1 })
    const second = run('heat', 'cooling', { ...solid, initial: first.temperature, time: t2 })
    near(full.tau, tau)
    near(full.temperature, second.temperature)
    near(full.released, first.released + second.released)
    near(full.rate, second.rate)
  }
})
