import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { loadRig, type Rig, type Values } from '../../src/rigs'
import { InspectChange } from '../../src/inspection'
import {
  cases,
  contrastFor,
  inspectChange,
  tryCondition,
  type Inspection,
} from '../../src/inspection/inspect'
import { changes, displayPair, warnings } from '../../src/inspection/display'
import type { Bench } from '../../src/ui/rig'

const ids = Object.keys(cases)

function confirmReadings(r: Rig, x: Inspection) {
  assert.equal(x.id, r.id)
  assert.notEqual(x.from, x.to)
  assert.equal(x.before.values[x.control.key], x.from)
  assert.equal(x.after.values[x.control.key], x.to)
  assert.deepEqual(x.after.values, { ...x.before.values, [x.control.key]: x.to })
  assert.ok(x.basis && x.explanation && x.limit)
  for (const channel of [x.before, x.after]) {
    const raw = r.solve(channel.values, x.t)
    assert.deepEqual(
      channel.reading,
      raw.metrics.find((m) => m.key === x.metric),
    )
    assert.equal(channel.warning, raw.warning)
  }
  const a = x.before.reading,
    b = x.after.reading
  const display = displayPair(x)
  for (const text of [display.first, display.second, display.change ?? '', x.basis, x.limit]) {
    assert.doesNotMatch(text, /NaN|Infinity|undefined|null/, x.id)
  }
  // "Undefined" is a physical explanation for the Darcy factor at rest.
  assert.doesNotMatch(x.explanation, /NaN|Infinity|null/)
  if (!a || !b) {
    assert.equal(r.id, '10-03')
    assert.equal(x.outcome, 'unavailable')
    assert.equal(display.change, undefined)
  } else if (x.outcome === 'tie') {
    assert.equal(display.first, display.second)
    if (!x.identity) assert.ok((x.before.exact?.value ?? a.value) === (x.after.exact?.value ?? b.value))
  } else {
    assert.notEqual(display.first, display.second, x.id + ' must show enough digits to distinguish readings')
    assert.equal(x.outcome, a.value < b.value ? 'rise' : 'fall')
  }
}

function checkCondition(r: Rig, x: Inspection) {
  const { condition, next } = contrastFor(r, x)
  assert.equal(next.id, x.id)
  assert.equal(next.t, condition.t)
  assert.deepEqual(next.before.values, { ...x.before.values, ...condition.patch })
  assert.ok(changes(r, x, next).length > 0)
  assert.notEqual(x.outcome, next.outcome)
  if (x.outcome === 'tie' || x.outcome === 'unavailable') assert.ok(['rise', 'fall'].includes(next.outcome))
}

test('All controls, options, target settings and revised conditions are legal on their lab grids', async () => {
  let conditions = 0
  const onGrid = (r: Rig, key: string, value: number) => {
    const c = r.controls.find((q) => q.key === key)
    assert.ok(c, r.id + '.' + key)
    assert.ok(c.min <= value && value <= c.max)
    const tick = (value - c.min) / c.step
    assert.ok(Math.abs(tick - Math.round(tick)) < 1e-8, r.id + '.' + key)
  }
  for (const id of ids) {
    const r = await loadRig(id),
      spec = cases[id],
      original = inspectChange(r)
    assert.ok(r.sources.length)
    assert.ok(spec.targets[0] < spec.targets[1])
    for (const target of spec.targets) onGrid(r, spec.input, target)
    for (const c of spec.conditions) {
      conditions++
      assert.ok(0 <= c.t && c.t <= 1)
      for (const [k, v] of Object.entries(c.patch)) onGrid(r, k, v)
      confirmReadings(r, tryCondition(r, original, c))
    }
  }
  assert.equal(conditions, 96)
})

test('Every control endpoint and selector keeps the live base, changes exactly one input, and leaves a second experiment available', async () => {
  let controls = 0
  for (const id of ids) {
    const r = await loadRig(id)
    for (const c of r.controls) {
      controls++
      const points = c.options ? c.options.map((_, i) => i) : [c.min, c.max]
      for (const value of points)
        for (const t of [0, 0.387619, 1]) {
          const values = Object.freeze({ ...r.defaults, [c.key]: value })
          const x = inspectChange(r, values, t)
          assert.deepEqual(x.before.values, values)
          assert.equal(x.t, t)
          confirmReadings(r, x)
          checkCondition(r, x)
        }
    }
  }
  assert.equal(controls, 219)
})

test('Manual off-tick entries survive odd sampling times and never mutate the bench or its baseline', async () => {
  let seed = 29741
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32
  for (const id of ids) {
    const r = await loadRig(id)
    for (let i = 0; i < 24; i++) {
      const values = Object.freeze(
        Object.fromEntries(
          r.controls.map((c) => [
            c.key,
            c.integer || c.options
              ? c.min + Math.floor(random() * (c.max - c.min + 1))
              : c.min + random() * (c.max - c.min),
          ]),
        ),
      )
      const t = random(),
        primary = inspectChange(r, values, t)
      assert.equal(primary.t, t)
      assert.deepEqual(primary.before.values, values)
      confirmReadings(r, primary)
      const [a, b] = cases[id].conditions.map((condition) => tryCondition(r, primary, condition))
      assert.notEqual(a.outcome, b.outcome, id + ' must offer two distinct cases')
      checkCondition(r, primary)
      assert.deepEqual(primary.before.values, values)
    }
  }
})

test('Out-of-range settings and invalid time never turn into another trial or an unavailable metric', async () => {
  for (const id of ids) {
    const r = await loadRig(id)
    const c = inspectChange(r).control
    for (const n of [
      c.min - c.step,
      c.max + c.step,
      Infinity,
      NaN,
      ...(c.options || c.integer ? [c.min + 0.1] : []),
    ]) {
      assert.throws(() => inspectChange(r, { ...r.defaults, [c.key]: n }), RangeError)
    }
    for (const t of [-0.001, 1.01, NaN, Infinity])
      assert.throws(() => inspectChange(r, r.defaults, t), RangeError)
  }
  const r = await loadRig('06-03')
  const trial = inspectChange(r)
  const different = await loadRig('02-03')
  assert.throws(() => tryCondition(different, trial, cases[r.id].conditions[0]), /current experiment/)
  assert.throws(() => inspectChange({ ...r, id: '91-99' }), /inspection case/)
  assert.throws(
    () => inspectChange({ ...r, solve: () => ({ ...r.solve(r.defaults), metrics: [] }) }),
    /missing/,
  )
  assert.throws(
    () =>
      inspectChange({
        ...r,
        solve: (v) => ({ ...r.solve(v), metrics: [{ ...trial.before.reading!, value: NaN }] }),
      }),
    /resolve/,
  )
  assert.throws(
    () =>
      inspectChange({
        ...r,
        solve: (v) => ({
          ...r.solve(v),
          metrics: [{ ...trial.before.reading!, unit: v.edge ? 'kPa' : 'MPa' }],
        }),
      }),
    /scales/,
  )
})

test('Both warnings stay attributable, including different warnings at either end of the comparison', async () => {
  const example = async (id: string, v: Values = {}) => warnings(inspectChange(await loadRig(id), v))
  const differing = await example('12-04')
  assert.deepEqual(
    differing.map((w) => w.label),
    ['Before', 'After'],
  )
  assert.match(differing[0].message, /disagrees/)
  assert.match(differing[1].message, /extrapolation/)
  const same = await example('01-01')
  assert.equal(same.length, 1)
  assert.equal(same[0].label, 'Both settings')
  assert.equal((await example('05-04'))[0].label, 'After')
  assert.equal((await example('05-04', { bore: 60 }))[0].label, 'Before')
  assert.deepEqual(await example('01-01', { sensor: 1 }), [])
})

function render(rig: Rig, values = rig.defaults, t = 1, playing = false) {
  const b = { rig, values, playback: { t, playing } } as Bench
  return renderToStaticMarkup(createElement(InspectChange, { b }))
}

test('The initial reading interface is ungraded, keyboard accessible and reveals neither solution nor comparison', async () => {
  for (const id of ids) {
    const r = await loadRig(id),
      html = render(r)
    assert.match(html, /Ungraded simulation/)
    assert.match(html, /What stays fixed/)
    assert.match(html, /fieldset aria-describedby/)
    assert.match(html, /legend>Predict the change/)
    assert.match(html, /type="submit" disabled="">Compare readings/)
    assert.equal(html.match(/type="radio"/g)?.length, id === '10-03' ? 4 : 3)
    assert.doesNotMatch(
      html,
      /data-inspection-result|Try this case|Your prediction was|<canvas|<img|<video|<audio/,
    )
    assert.equal(html.includes(inspectChange(r).explanation), false)
  }
})

test('Playback does no comparison work and rejected settings expose a text error', async () => {
  const r = await loadRig('11-04')
  let calls = 0
  const instrument = {
    ...r,
    solve: (v: Values, t?: number) => {
      calls++
      return r.solve(v, t)
    },
  }
  assert.match(render(instrument, r.defaults, 0.53, true), /Pause here/)
  assert.equal(calls, 0)
  assert.match(render(instrument, r.defaults, 0.53), /53% of the run/)
  assert.equal(calls, 2)
  assert.match(render(instrument, { ...r.defaults, h: -1 }), /role="alert"/)
  assert.equal(calls, 2)
})
