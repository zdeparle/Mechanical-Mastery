import { strict as assert } from 'node:assert'
import test from 'node:test'
import { loadRig, type Values } from '../../src/rigs'
import { fixed } from '../../src/rigs/format'
import { conditions } from '../../src/design/conditions'
import { priorities, type Reading } from '../../src/design/priorities'
import { early } from '../../src/design/proposals/early'
import { trial, type Trial } from '../../src/design/trial'

const examples: Record<string, [Values, Values]> = {
  '01-04': [{ release: 2.95 }, { release: 2.8 }],
  '02-04': [
    { v1: 0.66, v2: 0.68, v3: 0.66 },
    { v1: 0.72, v2: 0.78, v3: 0.72 },
  ],
  '03-04': [{ duration: 0.49 }, { duration: 0.53 }],
  '04-04': [{ position: 3.25 }, { position: 3.3 }],
  '05-04': [{ outer: 23.5 }, { outer: 31.5 }],
  '06-04': [{ height: 18.5 }, { height: 19.5 }],
}

// Every possible passing slider setting, plus unsuccessful settings. An
// inclusive stop band constrains the signed sum of the three camera markers.
// In hundredths of m/s, each marker contributes 10 mm or 9 mm to the stop.
function* settings(id: string, revised: boolean): Generator<Values> {
  switch (id) {
    case '01-04':
      for (let i = 0; i <= 80; i++) for (const sensor of [0, 1]) yield { release: i / 20, sensor }
      break
    case '02-04': {
      const h = revised ? 9 : 10,
        cap = revised ? 85 : 70
      const lo = Math.ceil(1990 / h),
        hi = Math.floor(2010 / h)
      for (let i = lo - 2 * cap - 2; i <= cap + 1; i++)
        for (let j = lo - 2 * cap - 2; j <= cap + 1; j++)
          for (let s = lo - 1; s <= hi + 1; s++) yield { v1: i / 100, v2: j / 100, v3: (s - i - j) / 100 }
      break
    }
    case '03-04':
      for (let i = 10; i <= 150; i++)
        for (let profile = 0; profile < 4; profile++) yield { duration: i / 100, profile }
      break
    case '04-04':
      for (let i = 0; i <= 80; i++)
        for (let prediction = 0; prediction < 4; prediction++) yield { position: i / 20, prediction }
      break
    case '05-04':
      for (let i = 28; i <= 64; i++) for (let bore = 0; bore <= 80; bore += 5) yield { outer: i / 2, bore }
      break
    case '06-04':
      for (let i = 20; i <= 80; i++) yield { height: i / 2 }
  }
}

const rounded = (q: Reading, t: Trial) => Number(fixed(q.at(t), q.places))
for (const [id, proposal] of Object.entries(examples)) {
  for (const revised of [false, true]) {
    test(id + (revised ? ' revised' : ' original') + ' • either alternative can win on merit', async () => {
      const r = await loadRig(id),
        c = r.challenge!,
        k = Number(revised)
      const base = revised ? c.alternate : c.answer
      assert.deepEqual(early(r, base, revised), { ...base, ...proposal[k] })
      const required = conditions(r, revised),
        p = priorities[id][k]
      const outcomes = new Set<string>()
      for (const inputs of settings(id, revised)) {
        const v = Object.freeze({ ...base, ...inputs })
        const w = early(r, v, revised)
        assert.notDeepEqual(w, v)
        assert.deepEqual(w, r.normalize(w))
        for (const field of Object.keys(required)) assert.equal(w[field], v[field])
        for (const field of r.controls) {
          const ticks = (w[field.key] - field.min) / field.step
          assert.ok(Math.abs(ticks - Math.round(ticks)) < 1e-10)
        }
        const a = trial(r, v, revised),
          b = trial(r, w, revised)
        if (id === '01-04') assert.equal(v.sensor, w.sensor)
        if (id === '02-04') assert.ok(Math.abs(a.read('stop') - b.read('stop')) < 1e-12)
        if (id === '03-04') assert.equal(a.read('impulse'), b.read('impulse'))
        if (id === '04-04') {
          // At the right foot the restoring moment loses 30 N·m per 50 mm.
          const slide = revised ? 440 : 320
          const tip = (2800 - 30 * Math.round(w.position * 20)) / (revised ? 2.5 : 2)
          assert.equal(w.prediction, slide === tip ? 3 : slide < tip ? 1 : 2)
        }
        if (!a.feasible && !b.feasible) outcomes.add('reject')
        if (!a.feasible || !b.feasible) continue
        const x = rounded(p.criterion, a),
          y = rounded(p.criterion, b)
        if (x === y) {
          assert.notEqual(rounded(p.other, a), rounded(p.other, b))
          outcomes.add('equal')
        } else outcomes.add(x > y === p.higher ? 'a' : 'b')
      }
      // A recommendation only counts here when BOTH designs meet the brief.
      for (const option of ['a', 'b', 'reject']) assert.ok(outcomes.has(option), option)
      if (id === '02-04' || (!revised && ['03-04', '05-04'].includes(id))) assert.ok(outcomes.has('equal'))
    })
  }
}

test('Early controls stay reproducible and preserve manual values outside the proposed change', async () => {
  for (const id of Object.keys(examples)) {
    const r = await loadRig(id)
    for (const revised of [false, true]) {
      for (let mask = 0; mask < 1 << r.controls.length; mask++) {
        const v: Values = Object.freeze(
          Object.fromEntries(
            r.controls.map((c, i) => {
              const edge = (mask >> i) & 1 ? c.max : c.min
              const offset = c.options || c.integer ? 0 : (edge === c.min ? 1 : -1) * 1e-9
              return [c.key, edge + offset]
            }),
          ),
        )
        const b = early(r, v, revised)
        assert.notDeepEqual(b, v)
        assert.deepEqual(b, r.normalize(b))
        assert.deepEqual(early(r, JSON.parse(JSON.stringify(v)), revised), b)
        for (const fixed of Object.keys(conditions(r, revised))) assert.equal(v[fixed], b[fixed])
      }
    }
  }
})

test('A rectangular brake and a longer falling ramp can have equal peaks and different strokes', async () => {
  const r = await loadRig('03-04')
  const a = { ...r.challenge!.answer, profile: 0, duration: 0.35 }
  const b = early(r, a, false)
  assert.deepEqual(b, { ...a, profile: 3, duration: 0.7 })
  const s = trial(r, a, false),
    t = trial(r, b, false)
  assert.ok(s.feasible && t.feasible)
  assert.equal(s.read('peak'), t.read('peak'))
  assert.equal(s.read('impulse'), -24)
  assert.equal(t.read('impulse'), -24)
  // Uniform impulse has its centroid halfway through the stop. The
  // falling ramp has it at T/3, despite the matching peak and impulse.
  assert.equal(s.read('stroke'), 0.35)
  assert.ok(Math.abs(t.read('stroke') - 1.4 / 3) < 1e-14)
})

test('Stock diameters can tie at a gram while their coupling lag differs by over 0.2°', async () => {
  const r = await loadRig('05-04')
  const a = { ...r.challenge!.answer, outer: 24.5, bore: 30 }
  const b = early(r, a, false)
  assert.deepEqual(b, { ...a, outer: 25.5, bore: 40 })
  const s = trial(r, a, false),
    t = trial(r, b, false)
  assert.ok(s.feasible && t.feasible)
  assert.notEqual(s.read('mass'), t.read('mass'))
  for (const m of [s, t]) assert.equal(Math.round(1000 * m.read('mass')), 2677)
  assert.ok(s.read('twist') - t.read('twist') > 0.2)
})

test('A complete swap of principal axes ties the two mast thresholds off the slider grid', async () => {
  const r = await loadRig('06-04')
  // h(h+0.5) = 400 mm². A half-millimeter step swaps width and height.
  const a = { ...r.challenge!.alternate, height: (Math.sqrt(1600.25) - 0.5) / 2 }
  const b = early(r, a, true)
  const s = trial(r, a, true),
    t = trial(r, b, true)
  assert.ok(s.feasible && t.feasible)
  assert.ok(Math.abs(a.height * b.height - 400) < 2e-12)
  assert.ok(Math.abs(s.read('critical') - t.read('critical')) < 2e-14)
  assert.ok(Math.abs(b.height - a.height - 0.5) < 1e-12)
})

test('A one-tick exchange distinguishes cap roundoff from a genuine overspeed', async () => {
  const r = await loadRig('02-04')
  // The first three results are within a couple of floating-point steps
  // of the cap. The last overshoot is real even though it formats as 0.7.
  for (const [v1, pass] of [[0.6899999999999998, true], [0.69, true], [0.6900000000000001, true], [0.6900000001, false]] as const) {
    const a = { ...r.challenge!.answer, v1, v2: 0.65, v3: 0.66 }
    const b = early(r, a, false)
    assert.equal(b.v1, v1 + 0.01)
    assert.equal(r.challenge!.check(b).pass, pass)
  }
})
