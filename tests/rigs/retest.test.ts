import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MassRetest } from '../../src/rigs/retest'
import assert from 'node:assert/strict'
import {
  candidates,
  estimate,
  retest,
  retestFrame,
  sampledEstimate,
  type Crest,
} from '../../src/rigs/retest/model'
import vibration, { releaseTrace, ringing } from '../../src/rigs/vibration'
import type { Values } from '../../src/rigs/types'

const light = { mass: 0.2, stiffness: 80, damping: 0.02, amplitude: 0.4 }
const heavy = { ...light, mass: 0.25, stiffness: 100 }
function near(x: number, y: number, tolerance = 1e-10) {
  assert.ok(Math.abs(x - y) <= tolerance, 'Expected ' + y + ', received ' + x)
}

// Independent solution. Integrate M x″ = −c x′ − kx in SI with a fixed damper,
// 48 RK4 substeps per 0.25 ms sample. No frequency or release helper is used.
function integrate(v: Values, add: number) {
  const m = v.mass + add,
    k = 1000 * v.stiffness,
    c = 2 * v.damping * Math.sqrt(k * v.mass)
  const a = (x: number, u: number) => (-k * x - c * u) / m
  const step = 0.00025 / 48
  let x = v.amplitude / 1000,
    u = 0
  const mm = [x * 1000]
  for (let j = 1; j <= 480; j++) {
    for (let i = 0; i < 48; i++) {
      const dx1 = step * u,
        dv1 = step * a(x, u)
      const dx2 = step * (u + dv1 / 2),
        dv2 = step * a(x + dx1 / 2, u + dv1 / 2)
      const dx3 = step * (u + dv2 / 2),
        dv3 = step * a(x + dx2 / 2, u + dv2 / 2)
      const dx4 = step * (u + dv3),
        dv4 = step * a(x + dx3, u + dv3)
      x += (dx1 + 2 * dx2 + 2 * dx3 + dx4) / 6
      u += (dv1 + 2 * dv2 + 2 * dv3 + dv4) / 6
    }
    mm.push(1000 * x)
  }
  return mm
}

test('07-03 · a perfect bare fit can still miss the independent mass and repeat', () => {
  const preset = ringing.presets.find((p) => p.name === 'Same ratio')!.values
  assert.deepEqual(preset, { ...heavy, trace: 1 })
  const a = retest(light),
    b = retest(preset)
  assert.deepEqual(a.bare.points, b.bare.points)
  near(a.bare.rms, 0)
  near(a.loaded.rms, 0)
  near(b.bare.rms, 0)
  near(b.loaded.rms, 0.093083756316045)
  near(candidates.bareHz, 100.638290510561)
  near(candidates.lightHz, 90.017225402063)
  near(candidates.heavyHz, 91.872833268989)
  near(candidates.heavyError, b.loaded.rms)
  near(a.bare.c, 5.059644256269)
  near(b.bare.c, 6.324555320337)
  near(b.bare.c / a.bare.c, 1.25)
  assert.match(ringing.solve(preset).feedback, /0\.20 kg/)
  assert.match(ringing.solve({ trace: 1, amplitude: 0.40001 }).feedback, /first sample/)
  assert.deepEqual(retest({ ...preset, trace: 0 }), b)
})

test('07-03 · the revised corner brief holds ζ fixed, while the rigid mass keeps c fixed', () => {
  const revised = vibration.find((r) => r.id === '07-04')!.challenge!.alternate
  const { mass, stiffness, damping } = revised
  assert.deepEqual({ mass, stiffness, damping }, { mass: 0.25, stiffness: 80, damping: 0.02 })
  const slider = retest({ mass, stiffness, damping })
  near(slider.bare.fd, 90.013623488395)
  near(candidates.sliderHz, slider.bare.fd)
  near(candidates.sliderC, 5.656854249492)
  near(candidates.lightC, 5.059644256269)
  near(candidates.loadedRatio, 0.01788854382)
  assert.ok(candidates.sliderHz < candidates.lightHz)
  assert.ok(candidates.sliderC > candidates.lightC)
})

test('07-03 · distinguish proportional supports, damping changes and tiny real discrepancies before rounding', () => {
  assert.equal(retest(light).diagnosis, 'match')
  const rounded = { mass: 0.3 - 0.1, amplitude: 0.1 + 0.3, damping: 0.025 - 0.005, trace: 1 }
  assert.equal(retest(rounded).diagnosis, 'match')
  assert.equal(ringing.solve(rounded).feedback, ringing.solve({ trace: 1 }).feedback)
  assert.equal(retest({ ...light, amplitude: 0.400001 }).diagnosis, 'offset')
  assert.equal(retest({ ...light, damping: 0.020001 }).diagnosis, 'decay')
  for (let i = 100; i <= 300; i++) {
    const mass = i / 1000,
      stiffness = (4 * i) / 10
    const pair = retest({ mass, stiffness })
    assert.equal(pair.diagnosis, i === 200 ? 'match' : 'scaled')
    near(pair.bare.rms, 0, 1e-14)
    if (i !== 200) assert.ok(pair.loaded.rms > 0)
    assert.equal(retest({ mass, stiffness: stiffness - 1e-9 }).diagnosis, 'frequency')
  }
})

test('07-03 · both records agree with force balance at every sample, including all control corners', () => {
  const target = { bare: integrate(light, 0), loaded: integrate(light, 0.05) }
  const cases: Values[] = [
    light,
    ...ringing.presets.map((p) => p.values),
    { mass: 0.3117, stiffness: 72.411, damping: 0.1058, amplitude: 0.451 },
  ]
  for (const mass of [0.1, 0.5])
    for (const stiffness of [20, 120])
      for (const damping of [0, 0.25])
        for (const amplitude of [0.1, 0.8]) cases.push({ mass, stiffness, damping, amplitude })
  for (const v of cases) {
    const pair = retest(Object.freeze({ ...v }))
    const original = releaseTrace(v)
    assert.deepEqual(pair.bare.points, original.points)
    near(pair.bare.rms, original.error, 1e-14)
    near(pair.bare.c, pair.loaded.c)
    if (v.damping) assert.ok(pair.loaded.head.damping < pair.bare.head.damping)
    for (const key of ['bare', 'loaded'] as const) {
      const add = key === 'bare' ? 0 : 0.05
      const run = pair[key],
        mm = integrate(v, add)
      near(run.head.mass, v.mass + add)
      near(run.head.stiffness, v.stiffness)
      near(run.c, 2 * v.damping * Math.sqrt(v.stiffness * 1000 * v.mass))
      assert.equal(run.points.length, 481)
      let sum = 0
      for (let i = 0; i < mm.length; i++) {
        const [time, x] = run.points[i]
        assert.equal(time, i / 4)
        near(x, mm[i], 2e-9)
        sum += (mm[i] - target[key][i]) ** 2
      }
      near(run.rms, Math.sqrt(sum / mm.length), 2e-9)
    }
  }
  assert.equal(retest({ mass: 0.5 }).loaded.head.mass, 0.55)
})

test('07-03 · zero-velocity release and between-sample scrub agree with the original offset and phase', () => {
  const pair = retest({ ...heavy, amplitude: 0.8, damping: 0.25 })
  for (const position of [0, 1 / 480, 0.011, 0.3749, 0.593, 0.999, 1]) {
    const f = retestFrame(pair, position)
    near(f.ms, 120 * position)
    near(f.bareMm, ringing.solve(pair.bare.head, position).metrics.find((m) => m.key === 'offset')!.value)
    // Express the loaded motion as a single cosine with a phase determined by x′(0)=0.
    const t = 0.12 * position,
      alpha = (0.25 * Math.sqrt(100000 * 0.25)) / 0.3
    const wd = Math.sqrt(100000 / 0.3 - alpha ** 2),
      phase = Math.atan(alpha / wd)
    near(f.loadedMm, (0.8 * Math.exp(-alpha * t) * Math.cos(wd * t - phase)) / Math.cos(phase))
  }
  for (const t of [-1e-8, 1.00001, NaN]) assert.throws(() => retestFrame(pair, t), RangeError)
  const outside: Values[] = [
    { mass: 0.50001 },
    { stiffness: 19 },
    { damping: 0.26 },
    { amplitude: 0 },
    { trace: 1.1 },
  ]
  for (const v of outside) assert.throws(() => retest(v), RangeError)
})

test('07-03 · exact crest times and amplitudes recover m, k and both c values across the domain', () => {
  let seed = 703
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32
  for (let i = 0; i < 1024; i++) {
    const m = 0.1 + random() * 0.4,
      k = 20000 + random() * 100000
    const z = i === 0 ? 0 : i === 1 ? 0.25 : random() / 4
    const c = 2 * z * Math.sqrt(k * m)
    const pick = (total: number, cycles: number): Crest => {
      const seconds = (2 * Math.PI * cycles) / Math.sqrt(k / total - (c / (2 * total)) ** 2)
      const initialMm = 0.1 + random() * 0.7
      return { cycles, ms: 1000 * seconds, initialMm, peakMm: initialMm * Math.exp((-c * seconds) / (2 * total)) }
    }
    const fit = estimate(pick(m, 1 + (i % 3)), pick(m + 0.05, 1 + ((i + 1) % 3)))
    near(fit.mass, m)
    near(fit.stiffness, k / 1000)
    near(fit.bare.c, c)
    near(fit.loaded.c, c)
  }
})

test('07-03 · positive sampled crests retain timing errors and expose the repeatability limit', () => {
  const bare = integrate(light, 0),
    loaded = integrate(light, 0.05)
  for (const [n, i, j, m, k] of [
    [1, 40, 44, 0.23799343133, 93.9941208744],
    [4, 159, 178, 0.19733803258, 78.9205315859],
    [8, 318, 355, 0.20297160736, 81.1735427273],
  ]) {
    const fit = sampledEstimate(n)
    assert.equal(fit.gapSteps, j - i)
    near(fit.stepMs, 0.25)
    // A reader copying the displayed peak heights should recover both labels.
    const shown = (p: Crest) => ({ ...p, peakMm: Number(p.peakMm.toFixed(6)) })
    const copied = estimate(shown(fit.bare), shown(fit.loaded))
    assert.equal(copied.mass.toFixed(4), fit.mass.toFixed(4))
    assert.equal(copied.stiffness.toFixed(2), fit.stiffness.toFixed(2))
    for (const [data, index, pick] of [
      [bare, i, fit.bare],
      [loaded, j, fit.loaded],
    ] as const) {
      assert.ok(data[index] > data[index - 1] && data[index] > data[index + 1] && data[index] > 0)
      assert.equal(pick.ms, index / 4)
      near(pick.peakMm, data[index], 2e-9)
    }
    near(fit.mass, m)
    near(fit.stiffness, k)
    assert.notEqual(fit.bare.c, fit.loaded.c)
  }
  const error = (n: number) => Math.abs(sampledEstimate(n).mass - light.mass)
  assert.ok(error(1) > error(8) && error(8) > error(4))
  for (const n of [0, -1, 1.5, 11, NaN]) assert.throws(() => sampledEstimate(n), RangeError)
})

test('07-03 · identical or reversed rates and invalid crest picks have no positive solution', () => {
  const pick = { cycles: 1, initialMm: 0.4, peakMm: 0.4, ms: 10 }
  const loaded = { ...pick, ms: 11 }
  assert.throws(() => estimate(pick, pick), RangeError)
  assert.throws(() => estimate(loaded, pick), RangeError)
  for (const invalid of [{ ms: 0 }, { peakMm: 0 }, { peakMm: 0.41 }, { initialMm: NaN }, { cycles: 1.5 }])
    assert.throws(() => estimate({ ...pick, ...invalid }, loaded), RangeError)
})

test('07-03 · the initial question withholds both repeated measurements and worked estimates', () => {
  for (const values of [light, heavy, ...ringing.presets.map((p) => p.values)]) {
    const html = renderToStaticMarkup(createElement(MassRetest, { values, position: 1 }))
    assert.equal(html.match(/type="radio"/g)?.length, 3)
    assert.match(html, /100\.6383 Hz/)
    assert.match(html, /from rest/)
    assert.match(html, /0\.40 mm/)
    assert.match(html, /adds no damping/)
    assert.match(html, /<button[^>]*disabled/)
    assert.doesNotMatch(html, /90\.017|91\.872|0\.238|0\.09308|0\.1973|<table|<details/)
  }
})
