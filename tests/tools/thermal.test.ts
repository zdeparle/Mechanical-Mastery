import assert from 'node:assert/strict'
import test from 'node:test'
import katex from 'katex'
import { unitChoices, unitDetails } from '../../src/bank/units'
import { colebrook as lessonColebrook, pipeLeg } from '../../src/rigs/fluids'
import { colebrook, darcyFactor } from '../../src/rigs/physics'
import { advanceThermal, contactPad, heatLoss } from '../../src/rigs/heat'
import { gasProcess } from '../../src/rigs/thermo'
import { checked, evaluate, readout, starting } from '../../src/tools/engine'
import { validToolDraft } from '../../src/tools/schema'
import { thermal } from '../../src/tools/thermal'
import type { Case, Values } from '../../src/tools/types'

// The reference values below come from SI defining constants, integration
// and inverse problems. Workshop calls are a separate consistency check.
const kB = 1.380649e-23
const R = kB * 6.02214076e23
const sigma = (2 * Math.PI ** 5 * kB ** 4) / (15 * 6.62607015e-34 ** 3 * 299792458 ** 2)

function close(actual: number, expected: number, relative = 2e-12, absolute = 0) {
  assert.ok(Number.isFinite(actual) && Number.isFinite(expected))
  assert.ok(
    Math.abs(actual - expected) <= Math.max(absolute, relative * Math.abs(expected)),
    'Expected ' + expected + ', got ' + actual,
  )
}

function find(tool: string, id: string) {
  const c = thermal.find((t) => t.id === tool)?.cases.find((c) => c.id === id)
  assert.ok(c, tool + '/' + id)
  return c
}
function fixture(c: Case, edits: Values = {}) {
  return Object.freeze({ ...Object.fromEntries(c.inputs.map((f) => [f.key, f.initial])), ...edits })
}
function solve(tool: string, id: string, edits: Values = {}) {
  const c = find(tool, id),
    v = fixture(c, edits)
  const z = checked(c, v)
  const read = (key: string) => {
    const r = z.readings.find((r) => r.key === key)
    assert.ok(r, id + ' has no ' + key)
    return r
  }
  const n = (key: string) => {
    const x = read(key).value
    assert.notEqual(x, null, id + '/' + key)
    return x!
  }
  return { ...z, v, read, n }
}

test('Each thermal case supplies complete replayable presets, units, guidance and a typeset equation', () => {
  assert.deepEqual(
    thermal.map((t) => [t.id, t.cases.length]),
    [
      ['gas', 4],
      ['process', 4],
      ['pipe', 3],
      ['heat', 4],
    ],
  )
  const pattern = /^[a-z][a-z0-9-]*$/i
  for (const tool of thermal) {
    assert.ok(tool.sources.length > 0)
    for (const s of tool.sources) assert.equal(new URL(s.url).protocol, 'https:')
    assert.equal(new Set(tool.cases.map((c) => c.id)).size, tool.cases.length)
    const units = new Map<string, string>()
    const field = (f: { key: string; unit: string }) => {
      assert.match(f.key, pattern)
      assert.ok(unitDetails(f.unit), 'Unknown unit ' + f.unit)
      if (units.has(f.key)) assert.equal(units.get(f.key), f.unit)
      units.set(f.key, f.unit)
    }
    for (const c of tool.cases) {
      assert.match(c.id, pattern)
      assert.ok(c.examples.length >= 2)
      const keys = c.inputs.map((f) => f.key).sort()
      assert.equal(new Set(keys).size, keys.length)
      c.inputs.forEach(field)
      for (const e of c.examples) {
        assert.deepEqual(Object.keys(e.values).sort(), keys)
        assert.ok(e.label && e.question)
      }
      assert.ok(c.setup && c.limits && c.reasoning.length >= 2)
      katex.renderToString(c.equation, { strict: 'error', throwOnError: true, trust: false })
      const original = fixture(c)
      for (const index of [null, ...c.examples.keys()]) {
        const draft = starting(c, index)
        draft.baseline = original
        assert.ok(validToolDraft('tool:' + tool.id + ':' + c.id, draft))
        const { result, error, bad, values, prior } = evaluate(c, draft)
        assert.deepEqual(bad, [])
        assert.equal(error, undefined)
        assert.ok(prior && result?.interpretation)
        assert.deepEqual(values, index === null ? original : c.examples[index].values)
        assert.deepEqual(result, c.solve(Object.freeze(values)))
        assert.equal(new Set(result.readings.map((r) => r.key)).size, result.readings.length)
        for (const r of result.readings) {
          field(r)
          if (r.value === null) assert.ok(r.note)
          else assert.ok(Number.isFinite(r.value))
          for (const unit of unitChoices(r.unit)) {
            draft.display['o.' + r.key] = unit
            const display = readout(r, draft, prior)
            assert.equal(display.unit, unit)
            if (r.value !== null) assert.ok(Number.isFinite(Number(display.now.replace('−', '-'))))
          }
        }
      }
    }
  }
})

test('Invalid, missing and dimensionally wrong inputs do not become plausible answers', () => {
  for (const tool of thermal)
    for (const c of tool.cases)
      for (const f of c.inputs) {
        const values = { ...fixture(c) }
        delete values[f.key]
        assert.throws(() => c.solve(values), RangeError, c.id + '/' + f.key)
        for (const bad of [NaN, Infinity, -Infinity])
          assert.throws(() => c.solve({ ...values, [f.key]: bad }), RangeError)
      }
  const c = find('pipe', 'custom'),
    d = starting(c)
  d.values.viscosity.text = '1 cSt'
  const attempt = evaluate(c, d)
  assert.equal(attempt.result, undefined)
  assert.deepEqual(
    attempt.bad.map((f) => f.key),
    ['viscosity'],
  )
  d.values.viscosity.text = '0 cP'
  assert.match(evaluate(c, d).error!, /viscosity/i)
})

test('Field suffixes resolve absolute temperatures, viscosity and heat capacity in the declared units', () => {
  const c = find('gas', 'volume'),
    d = starting(c)
  d.values.pressure = { text: '1 atm', unit: 'MPa' }
  d.values.temperature = { text: '32 °F', unit: '°C' }
  d.values.amount.text = '1000 mmol'
  const gas = evaluate(c, d)
  assert.ok(gas.result)
  close(gas.result.readings[0].value!, 22.41396954, 5e-10)
  const pipe = find('pipe', 'custom'),
    pd = starting(pipe)
  pd.values.viscosity = { text: '1 cP', unit: 'Pa·s' }
  pd.values.bore.text = '1 cm'
  pd.values.speed.text = '100 mm/s'
  const flow = evaluate(pipe, pd)
  assert.ok(flow.result)
  close(flow.result.readings.find((r) => r.key === 're')!.value!, 1000)
  const solid = find('heat', 'cooling'),
    sd = starting(solid)
  sd.values.specific.text = '0.90 kJ/(kg·K)'
  sd.values.time.text = '3 min'
  sd.values.area.text = '200 cm²'
  sd.values.volume.text = '50 mL'
  const block = evaluate(solid, sd)
  assert.ok(block.result)
  close(block.result.readings.find((r) => r.key === 'tau')!.value!, 243)
  const rigid = find('process', 'isochoric'),
    rd = starting(rigid)
  rd.values.startT.text = '32 °F'
  rd.values.endT.text = '212 °F'
  rd.display['o.change'] = 'Δ°F'
  const warmed = evaluate(rigid, rd).result!
  assert.equal(
    readout(
      warmed.readings.find((r) => r.key === 'change')!,
      rd,
    ).now,
    '180',
  )
})

test('All four ideal gas inversions close pV = nRT without confusing liters and cubic meters', () => {
  // NIST CODATA 2022 tabulation of ideal gas molar volumes at the two
  // conventional reference pressures. Entries are printed to eight decimals in L.
  for (const [pressure, volume] of [
    [100, 22.71095464],
    [101.325, 22.41396954],
  ]) {
    close(solve('gas', 'volume', { pressure, amount: 1, temperature: 273.15 }).n('volume'), volume, 5e-10)
  }
  for (const [amount, volume, temperature] of [
    [0.05, 1.2, 300],
    [3.2, 85.1, 345],
    [0.034, 2.01, 245],
    [10, 550, 1000],
  ]) {
    const pressure = (amount * R * temperature) / (volume * 1e-3) / 1000
    const state = { amount, volume, pressure, temperature }
    for (const [unknown, expected] of Object.entries(state)) {
      const z = solve(
        'gas',
        unknown,
        Object.fromEntries(Object.entries(state).filter(([key]) => key !== unknown)),
      )
      assert.ok(!(unknown in z.v))
      close(z.n(unknown), expected)
      close(z.n('product'), amount * R * temperature)
    }
  }
})

test('Gas and piston solutions require a positive absolute state and heat capacity', () => {
  for (const tool of thermal.filter((t) => t.id === 'gas' || t.id === 'process'))
    for (const c of tool.cases) {
      for (const input of c.inputs)
        for (const bad of [0, -1]) {
          assert.throws(() => solve(tool.id, c.id, { [input.key]: bad }), RangeError)
        }
      if (c.inputs.some((f) => f.key === 'gamma')) {
        assert.throws(() => solve(tool.id, c.id, { gamma: 1 }), /greater than one/)
      }
    }
  assert.throws(() => solve('gas', 'pressure', { volume: Number.MIN_VALUE }), RangeError)
  assert.throws(() => solve('gas', 'temperature', { pressure: 1e300, volume: 1e200 }), RangeError)
  assert.throws(() => solve('process', 'adiabatic', { gamma: 1e100 }), RangeError)
})

// Numerically integrate the pressure acting on a quasistatic moving piston.
// Each integral is in kPa·L, so no SI scale factor belongs in this check.
function workIntegral(v1: number, v2: number, p: (volume: number) => number) {
  const panels = 2048,
    d = (v2 - v1) / panels
  let total = p(v1) + p(v2)
  for (let i = 1; i < panels; i++) total += (i % 2 === 0 ? 2 : 4) * p(v1 + i * d)
  return (total * d) / 3
}

test('Boundary work agrees with pressure integration and all four paths close the first law', () => {
  for (const [n, T1, V1, V2, gamma] of [
    [0.65, 294.2, 16, 6, 1.39],
    [2, 450, 20, 64, 5 / 3],
    [1, 280, 9, 8.5, 1.3],
  ]) {
    const p1 = (n * R * T1) / V1
    for (const id of ['isothermal', 'isobaric', 'isochoric', 'adiabatic']) {
      const rigid = id === 'isochoric'
      const endV = rigid ? V1 : V2
      const endT = (T1 * V2) / V1
      const edits = {
        amount: n,
        startT: T1,
        startV: V1,
        ...(id === 'isothermal' ? {} : { gamma }),
        ...(rigid ? { endT } : { endV }),
      }
      const z = solve('process', id, edits),
        read = z.n
      const exponent = id === 'adiabatic' ? gamma : id === 'isothermal' ? 1 : 0
      const p = (v: number) => p1 * (V1 / v) ** exponent
      const p2 = rigid ? (p1 * endT) / T1 : p(endV)
      const W = workIntegral(V1, endV, p)
      const U = id === 'isothermal' ? 0 : (p2 * endV - p1 * V1) / (gamma - 1)
      close(read('p1'), p1)
      close(read('p2'), p2)
      close(read('temperature'), (p2 * endV) / (n * R))
      close(read('change'), (p2 * endV) / (n * R) - T1, 2e-12, 1e-11)
      close(read('work'), W, 2e-11)
      close(read('energy'), U)
      close(read('heat'), W + U, 2e-11, 2e-8)
      close(read('heat') - read('work'), read('energy'))
      if (id === 'adiabatic') assert.equal(read('heat'), 0)
      if (rigid) assert.equal(read('work'), 0)
      const reversed = solve('process', id, {
        ...edits,
        startT: read('temperature'),
        startV: endV,
        ...(rigid ? { endT: T1 } : { endV: V1 }),
      })
      close(reversed.n('temperature'), T1)
      for (const key of ['work', 'heat', 'energy']) close(reversed.n(key), -read(key))
    }
  }
})

test('The general piston agrees with lesson 09.02 at its charge, capacities and starting state', () => {
  for (const [process, id] of ['isothermal', 'isobaric', 'adiabatic'].entries())
    for (const ratio of [0.6, 0.94, 1, 1.5, 2, 2.5]) {
      const ref = gasProcess({ process, ratio })
      const z = solve('process', id, { amount: 0.05, startT: 300, startV: 1.2, endV: 1.2 * ratio })
      close(z.n('temperature'), ref.T)
      close(z.n('p2'), ref.p / 1000)
      close(z.n('work'), ref.W)
      close(z.n('heat'), ref.Q)
      close(z.n('energy'), ref.U)
    }
})

test('No stroke, tiny strokes and the γ → 1 limit preserve the sign of the piston work', () => {
  for (const id of ['isothermal', 'isobaric', 'adiabatic']) {
    const still = solve('process', id, { endV: 10 })
    for (const key of ['work', 'energy', 'heat', 'change']) assert.equal(still.n(key), 0)
    for (const direction of [-1, 1]) {
      const endV = 10 + direction * Number.EPSILON * 8
      const z = solve('process', id, { endV })
      // W ≈ p₁ΔV to first order. Here the second-order correction is negligible.
      close(z.n('work'), ((300 * R) / 10) * (endV - 10), 2e-14)
    }
  }
  const nearlyOne = solve('process', 'adiabatic', { gamma: 1 + Number.EPSILON })
  close(nearlyOne.n('work'), R * 300 * Math.LN2, 1e-14)
  assert.ok(nearlyOne.n('change') < 0)
  close(solve('process', 'isothermal', { endV: 1e-80 }).n('work'), -81 * Math.LN10 * R * 300)
  // A numerical stress check only. Both endpoint pressures are representable
  // even when the volume ratio itself loses digits or exceeds Number.MAX_VALUE.
  for (const span of [315, 320, 323, 330]) {
    const a = 1e200,
      b = 10 ** (200 - span)
    const work = span * Math.LN10 * R * 300
    close(solve('process', 'isothermal', { startV: a, endV: b }).n('work'), -work)
    close(solve('process', 'isothermal', { startV: b, endV: a }).n('work'), work)
  }
  const unchanged = solve('process', 'isochoric', { endT: 300 })
  assert.equal(unchanged.n('heat'), 0)
})

test('The water and air presets reproduce the same calculations as their editable fluid properties', () => {
  const custom = { speed: 2.5, bore: 28, length: 11, roughness: 0.025 }
  for (const [id, density, viscosity] of [
    ['water', 998, 1.002],
    ['air', 1.204, 0.01825],
  ] as const) {
    const real = solve('pipe', id, custom)
    const editable = solve('pipe', 'custom', { ...custom, density, viscosity })
    for (const key of ['rho', 'mu', 'flow', 're', 'factor', 'drop', 'head', 'power'])
      close(real.n(key), editable.n(key))
  }
})

test('Laminar pressure loss matches the circular Poiseuille solution, including the slow-flow limit', () => {
  const bore = 0.01,
    length = 10,
    mu = 0.001,
    rho = 1000
  for (const speed of [1e-104, 1e-20, 0.01, 0.1, 0.2, 0.23]) {
    const z = solve('pipe', 'custom', { speed })
    const Q = speed * Math.PI * (bore / 2) ** 2
    const dp = (128 * mu * length * Q) / (Math.PI * bore ** 4)
    close(z.n('re'), (rho * speed * bore) / mu)
    close(z.n('flow'), Q * 1000)
    close(z.n('drop'), dp / 1000)
    close(z.n('head'), dp / (rho * 9.81))
    close(z.n('power'), dp * Q)
    close(z.n('factor'), (64 * mu) / (rho * speed * bore))
    assert.equal(z.caution, undefined)
  }
})

test('Darcy friction is undefined at rest, and a zero length has no loss even with flow', () => {
  for (const id of ['water', 'air', 'custom']) {
    const stationary = solve('pipe', id, { speed: 0 })
    assert.equal(stationary.read('factor').value, null)
    assert.match(stationary.read('factor').note!, /at rest/i)
    for (const key of ['re', 'flow', 'head', 'drop', 'power']) assert.equal(stationary.n(key), 0)
    const point = solve('pipe', id, { length: 0 })
    assert.ok(point.n('flow') > 0 && point.n('factor') > 0)
    for (const key of ['head', 'drop', 'power']) assert.equal(point.n(key), 0)
  }
})

test('Two inverse Colebrook solutions distinguish a Darcy factor from Fanning and explicit approximations', () => {
  // x = 1/sqrt(f). Solve for ε/D or Re before submitting the input.
  const x = 7,
    Re = 1e5,
    e = 3.7 * (10 ** (-x / 2) - (2.51 * x) / Re)
  const rough = solve('pipe', 'custom', { bore: 100, roughness: e * 100, speed: 1 })
  close(rough.n('factor'), 1 / 49)
  close(rough.n('re'), Re)
  close(rough.n('drop'), (100 * 0.5) / 49)
  const smooth = solve('pipe', 'custom', { bore: 100, roughness: 0, speed: 2.008 })
  close(smooth.n('re'), 2.51 * 8 * 1e4)
  close(smooth.n('factor'), 1 / 64)
  for (const speed of [0.4, 1, 10, 50])
    for (const roughness of [0, 0.013, 0.1, 0.5]) {
      const z = solve('pipe', 'custom', { speed, roughness })
      const inv = 1 / Math.sqrt(z.n('factor'))
      close(inv, -2 * Math.log10(roughness / 10 / 3.7 + (2.51 * inv) / (speed * 1e4)))
    }
})

test('The transition interval shows a caution only between its two stated endpoint models', () => {
  const a = solve('pipe', 'custom', { speed: 0.23 }),
    b = solve('pipe', 'custom', { speed: 0.4 })
  assert.equal(a.n('re'), 2300)
  assert.equal(b.n('re'), 4000)
  assert.equal(a.caution, undefined)
  assert.equal(b.caution, undefined)
  for (const s of [0.00001, 0.25, 0.5, 0.75, 0.99999]) {
    const z = solve('pipe', 'custom', { speed: 0.23 + 0.17 * s })
    close(z.n('factor'), a.n('factor') * (1 - s) + b.n('factor') * s)
    assert.match(z.caution!, /transition/i)
    assert.match(z.caution!, /sizing/i)
  }
  assert.match(solve('pipe', 'custom', { speed: 200, bore: 1000 }).caution!, /Moody/i)
})

test('The pipe model matches the straight segment in lesson 10.03 with the same fluid and roughness', () => {
  for (const flow of [0, 0.5, 1.5, 6, 12, 24]) {
    const ref = pipeLeg({ flow, bore: 12, length: 6, roughness: 15, fittings: 0, lift: 0 })
    const z = solve('pipe', 'custom', { speed: ref.V, bore: 12, length: 6, roughness: 0.015 })
    close(z.n('re'), ref.reynolds)
    close(z.n('flow'), flow / 60)
    close(z.n('head'), ref.major)
    close(z.n('power'), ref.power)
    assert.equal(Boolean(z.caution), ref.transitional)
  }
})

test('Pipe geometry and fluid properties are checked, and the fixed-density air model flags large losses or speeds', () => {
  const invalid: Values[] = [
    { length: -1 },
    { roughness: -1 },
    { roughness: 0.500001 },
    { speed: -1 },
    { bore: 0 },
    { viscosity: 0 },
    { density: -5 },
  ]
  for (const edits of invalid) {
    assert.throws(() => solve('pipe', 'custom', edits), RangeError)
  }
  // These decimals lie exactly on the intended 5% endpoint.
  assert.equal(solve('pipe', 'custom', { bore: 0.7, roughness: 0.035 }).n('relative'), 0.05)
  const largeLoss = solve('pipe', 'air', { length: 500 })
  assert.ok(largeLoss.n('drop') > 5.06625)
  assert.match(largeLoss.caution!, /density/i)
  assert.match(solve('pipe', 'air', { speed: 100, length: 0 }).caution!, /compressible/i)
  assert.throws(() => solve('pipe', 'air', { length: 10000 }), /inlet pressure/i)
})

test('Plane-wall temperature reversal changes heat direction and leaves resistance positive', () => {
  const pad = { area: 0.01, first: 40, second: 35, k: 0.8, thickness: 2 }
  const normal = solve('heat', 'conduction', pad)
  const reversed = solve('heat', 'conduction', { ...pad, first: 35, second: 40 })
  close(normal.n('rate'), 20)
  close(normal.n('flux'), 2000)
  close(normal.n('resistance'), 0.25)
  close(reversed.n('rate'), -20)
  close(reversed.n('resistance'), 0.25)
  close(solve('heat', 'conduction', { ...pad, thickness: 4 }).n('rate'), 10)
  close(solve('heat', 'conduction', { ...pad, first: 35 }).n('rate'), 0)
})

test('Convection distinguishes equal temperatures from a blocked path', () => {
  const moving = solve('heat', 'convection', { h: 20, area: 0.06, surface: 10, ambient: 25 })
  close(moving.n('rate'), -18)
  close(moving.n('flux'), -300)
  close(moving.n('resistance'), 5 / 6)
  const steady = solve('heat', 'convection', { surface: 25 })
  assert.equal(steady.n('rate'), 0)
  assert.ok(steady.n('resistance') > 0)
  const off = solve('heat', 'convection', { h: 0 })
  assert.equal(off.n('rate'), 0)
  assert.equal(off.read('resistance').value, null)
  assert.match(off.read('resistance').note!, /finite/)
})

test('Two absolute fourth powers give the correct absorbed, emitted and net radiation', () => {
  const black = solve('heat', 'radiation', { surface: 26.85, walls: -273.15, emissivity: 1 })
  close(black.n('rate'), sigma * 300 ** 4, 5e-11)
  assert.equal(black.n('absorbed'), 0)
  const warm = solve('heat', 'radiation', { surface: 40, walls: 95, area: 0.02, emissivity: 0.65 })
  close(warm.n('emitted'), 0.65 * 0.02 * sigma * 313.15 ** 4, 5e-11)
  close(warm.n('absorbed'), 0.65 * 0.02 * sigma * 368.15 ** 4, 5e-11)
  close(warm.n('rate'), warm.n('emitted') - warm.n('absorbed'))
  assert.ok(warm.n('rate') < 0 && warm.n('emitted') > 0)
  const same = solve('heat', 'radiation', { surface: 42, walls: 42 })
  assert.equal(same.n('rate'), 0)
  assert.equal(same.n('emitted'), same.n('absorbed'))
  const mirror = solve('heat', 'radiation', { emissivity: 0 })
  for (const key of ['rate', 'flux', 'emitted', 'absorbed']) assert.equal(mirror.n(key), 0)
})

test('Radiation retains the sign of a temperature interval smaller than one kelvin-scale rounding step', () => {
  for (const direction of [-1, 1]) {
    const dT = direction * Number.EPSILON * 16
    const z = solve('heat', 'radiation', { surface: 20 + dT, walls: 20, emissivity: 1 })
    close(z.n('rate'), 4 * sigma * 293.15 ** 3 * dT, 5e-11)
  }
})

test('Thermal constants, areas, temperatures and film coefficients have explicit domains', () => {
  for (const c of thermal.find((t) => t.id === 'heat')!.cases)
    for (const f of c.inputs) {
      const value = f.unit === '°C' ? -273.151 : ['h', 'emissivity', 'time'].includes(f.key) ? -0.01 : 0
      assert.throws(() => solve('heat', c.id, { [f.key]: value }), RangeError, c.id + '/' + f.key)
    }
  assert.throws(() => solve('heat', 'radiation', { emissivity: 1.001 }), /emissivity/i)
  assert.throws(() => solve('heat', 'radiation', { surface: 1e100 }), RangeError)
  assert.throws(() => solve('heat', 'conduction', { thickness: Number.MIN_VALUE }), RangeError)
})

test('The lumped solid closes its energy balance through cooling and warming', () => {
  // The sample has mass 0.135 kg, specific heat 900 J/(kg·K),
  // conductance 0.5 W/K and characteristic length 2.5 mm.
  const C = 121.5
  for (const [initial, ambient] of [
    [80, 25],
    [25, 80],
    [25, 25],
  ])
    for (const time of [0, 1, 180, 243, 1200, 1e6]) {
      const z = solve('heat', 'cooling', { initial, ambient, time })
      const dT = (initial - ambient) * Math.exp(-time / 243)
      close(z.n('capacity'), C)
      close(z.n('tau'), 243)
      close(z.n('length'), 2.5)
      close(z.n('biot'), (25 * 0.0025) / 170)
      close(z.n('temperature'), ambient + dT)
      close(z.n('rate'), dT / 2)
      close(z.n('released'), (initial - ambient - dT) * C)
      close(z.n('temperature') + z.n('released') / C, initial)
      assert.equal(z.caution, undefined)
    }
  const off = solve('heat', 'cooling', { h: 0, time: 1e6 })
  assert.equal(off.n('temperature'), 80)
  assert.equal(off.n('released'), 0)
  assert.equal(off.n('rate'), 0)
  assert.equal(off.n('biot'), 0)
  assert.equal(off.read('tau').value, null)
  assert.match(off.read('tau').note!, /finite/)
})

test('Small-time heat release and late residual heat rate avoid subtracting nearly equal temperatures', () => {
  const early = solve('heat', 'cooling', { time: 1e-15 })
  assert.equal(early.n('temperature'), 80)
  close(early.n('released'), 27.5e-15)
  const late = solve('heat', 'cooling', { time: 243 * 50 })
  assert.equal(late.n('temperature'), 25)
  close(late.n('rate'), 27.5 * Math.exp(-50))
})

test('Biot is a screening criterion, including its exact boundary, independent of the lumped time constant', () => {
  const at = solve('heat', 'cooling', { k: 0.625 })
  close(at.n('biot'), 0.1)
  assert.match(at.caution!, /Biot/)
  assert.ok(at.read('temperature').note)
  const below = solve('heat', 'cooling', { k: 0.62500001 })
  assert.equal(below.caution, undefined)
  close(below.n('tau'), at.n('tau'))
  const c = find('heat', 'cooling')
  assert.match(solve('heat', 'cooling', c.examples[2].values).caution!, /Biot/)
})

test('The live reading responds to the active case and each heat case links to its own experiment', () => {
  const path = solve('process', 'isochoric')
  assert.equal(path.readings[0].key, 'heat')
  for (const id of ['water', 'air', 'custom']) assert.equal(solve('pipe', id).readings[0].key, 'drop')
  for (const [i, id] of ['conduction', 'convection', 'radiation', 'cooling'].entries()) {
    assert.equal(find('heat', id).lesson, '11-0' + (i + 1))
  }
})

test('Heat examples reproduce the isolated paths of chapter 11 and the 60 s camera benchmark', () => {
  const fromExample = (id: string, index = 0) => solve('heat', id, find('heat', id).examples[index].values)
  const pad = fromExample('conduction')
  close(pad.n('resistance'), contactPad({ area: 100, contact: 0, thickness: 2, k: 0.8 }).total)
  const coolingPlate = fromExample('convection')
  const losses = { fins: 500, h: 20, ambient: 25, emissivity: 0.9, power: 0 }
  close(coolingPlate.n('rate'), heatLoss(losses, 60).air)
  const radiating = fromExample('radiation')
  close(radiating.n('rate'), heatLoss(losses, 80).rays)
  const camera = fromExample('cooling', 3)
  close(camera.n('tau'), 60)
  close(camera.n('capacity'), 60)
  close(camera.n('temperature'), 20 + 60 / Math.E)
  close(camera.n('temperature'), advanceThermal({ ...losses, fins: 375, ambient: 20, emissivity: 0 }, 80, 60))
  assert.equal(camera.n('temperature').toFixed(2), '42.07')
})

test('A classical monatomic gas sits at the upper heat capacity ratio used for molecular gases', () => {
  for (const id of ['isobaric', 'isochoric', 'adiabatic']) {
    const mono = solve('process', id, { gamma: 5 / 3 })
    assert.equal(mono.caution, undefined)
    close(mono.n('energy'), 1.5 * R * mono.n('change'))
    const high = solve('process', id, { gamma: 1.8 })
    assert.match(high.caution!, /5\/3/)
  }
})

test('The solved Darcy factors match three published chart readings within their graphical precision', () => {
  // Purdue ME 309 Pipe Flows / Losses, page 6, linked from the calculator.
  // Loose chart-reading tolerances belong only to this graphical cross-check.
  const factor = (re: number, e: number) =>
    solve('pipe', 'custom', { bore: 100, roughness: 100 * e, speed: re / 1e5 }).n('factor')
  close(factor(1e3, 0), 0.064)
  close(factor(1e5, 0.001), 0.0225, 0.02)
  close(factor(1e6, 0), 0.012, 0.04)
})

test('A learner can reproduce the signed piston comparison in the handbook', () => {
  const samples = [
    ['isothermal', 300, 1728.94, 1728.94, 0],
    ['isobaric', 600, 2494.34, 8730.19, 6235.85],
    ['isochoric', 400, 0, 2078.62, 2078.62],
    ['adiabatic', 227.36, 1509.96, 0, -1509.96],
  ] as const
  for (const [id, T, W, Q, U] of samples) {
    const c = find('process', id)
    const z = solve('process', id, c.examples[0].values)
    for (const [key, expected] of [
      ['temperature', T],
      ['work', W],
      ['heat', Q],
      ['energy', U],
    ] as const)
      close(z.n(key), expected, 0, 0.005)
  }
})

test('Switching the selected input units preserves absolute zero and equal-temperature heat balances', () => {
  const radiation = find('heat', 'radiation')
  const d = starting(radiation)
  d.values.surface = { text: '−459.67', unit: '°F' }
  d.values.walls = { text: '0', unit: 'K' }
  const black = evaluate(radiation, d)
  assert.ok(black.result)
  assert.ok(black.result.readings.every((r) => r.value === 0))
  for (const id of ['conduction', 'convection', 'radiation', 'cooling']) {
    const c = find('heat', id),
      t = starting(c)
    const [a, b] = c.inputs.filter((f) => f.unit === '°C')
    t.values[a.key] = { text: '32', unit: '°F' }
    t.values[b.key] = { text: '273.15', unit: 'K' }
    const z = evaluate(c, t)
    assert.equal(z.result!.readings.find((r) => r.key === 'rate')!.value, 0)
  }
})

test('The shared Darcy model preserves the lesson export, validates both inputs and respects endpoint precision', () => {
  assert.equal(lessonColebrook, colebrook)
  assert.deepEqual(darcyFactor(0, 0.05), { reynolds: 0, f: null, transitional: false })
  for (const [re, e] of [
    [-1, 0],
    [Infinity, 0.01],
    [NaN, 0],
    [0, -0.01],
    [0, 0.050000001],
    [1000, NaN],
    [3000, Infinity],
    [4000, 0.06],
    [Number.MIN_VALUE, 0],
  ]) {
    assert.throws(() => darcyFactor(re, e), RangeError)
  }
  for (const scale of [1 - Number.EPSILON, 1, 1 + Number.EPSILON]) {
    const low = darcyFactor(2300 * scale, 0.003),
      high = darcyFactor(4000 * scale, 0.003)
    assert.deepEqual(low, { reynolds: 2300, f: 64 / 2300, transitional: false })
    assert.deepEqual(high, { reynolds: 4000, f: colebrook(4000, 0.003), transitional: false })
  }
  for (const re of [2300 + 1e-8, 3150, 4000 - 1e-8]) assert.equal(darcyFactor(re, 0).transitional, true)
})

test('Both pipe callers use exactly the same factor at their unrounded Reynolds number and roughness', () => {
  for (const flow of [0, 0.05, 0.95, 1.41, 1.55, 1.87, 2.35, 12, 23.7]) {
    const v = { flow, bore: 12, length: 5.5, roughness: 15, fittings: 3, lift: 2 }
    const leg = pipeLeg(v)
    const expected = darcyFactor(leg.reynolds, 15e-6 / 0.012)
    close(leg.f ?? 0, expected.f ?? 0)
    assert.equal(leg.transitional, expected.transitional)
    const custom = solve('pipe', 'custom', { speed: leg.V, bore: v.bore, length: v.length, roughness: 0.015 })
    const actual = darcyFactor(custom.n('re'), custom.n('relative'))
    assert.equal(custom.read('factor').value, actual.f)
    assert.equal(Boolean(custom.caution), actual.transitional)
    close(custom.n('head'), leg.major)
  }
})
