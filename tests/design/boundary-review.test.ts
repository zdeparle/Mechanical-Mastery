import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig } from '../../src/rigs'
import { evaluate } from '../../src/design/evaluate'
import { conditions, margins } from '../../src/design/conditions'

test('A fixed control retains its specified value even when the display rounds to it', async () => {
  for (const id of ['01-04', '02-04', '03-04', '04-04', '05-04', '06-04']) {
    const r = await loadRig(id), c = r.challenge!
    for (const revised of [false, true]) {
      const v = revised ? c.alternate : c.answer
      assert.ok(c.check(v, revised).pass)
      const fixed = conditions(r, revised)
      for (const k of r.controls) {
        if (!(k.key in fixed) || k.options || k.integer) continue
        const delta = v[k.key] === k.max ? -1e-10 : 1e-10
        assert.ok(!c.check({ ...v, [k.key]: v[k.key] + delta }, revised).pass, id + ' ' + k.key)
      }
    }
  }
})

test('01-04 • the two edges on return and a miss on the outbound leg', async () => {
  const r = await loadRig('01-04')
  for (const revised of [false, true]) {
    const a = revised ? r.challenge!.alternate : r.challenge!.answer
    const flight = Math.sqrt(2 * a.height / 9.81)
    for (const sign of [-1, 1]) for (const delta of [-1e-10, 0, 1e-10]) {
      // Centers at 2.85 and 2.65 m occur at 3.3 and 3.7 s.
      const release = 3.5 + sign * (0.2 + delta) - flight
      const e = evaluate(r, { ...a, release }, revised)
      assert.equal(e.a.feasible, delta <= 0)
      const mm = margins(r.id, e.a, revised)[1].remaining
      assert.ok(Math.abs(mm + 500 * delta) < 1e-12)
    }
    const early = evaluate(r, { ...a, release: 1 }, revised)
    assert.match(early.moment.detail, /outward/)
    assert.doesNotMatch(early.quantity.prompt, /at contact/i)
    const turn = evaluate(r, { ...a, release: 3 - flight }, revised)
    assert.match(turn.moment.detail, /exactly at the turn/)
    assert.equal(margins(r.id, turn.a, revised)[0].remaining, 0)
  }
})

test('02-04 • compare the actual marker, ramp and endpoint independently of display precision', async () => {
  const r = await loadRig('02-04')
  const a = r.challenge!.answer, b = r.challenge!.alternate
  for (const d of [-1e-11, 0, 1e-11]) {
    const stop = evaluate(r, { ...a, v1: 0.64 - d }) // Each marker contributes its velocity times 1 s.
    const speed = evaluate(r, { ...a, v2: 0.70 + d })
    // A 0.765 m/s velocity change in 0.9 s reaches exactly 0.85 m/s².
    const ramp = evaluate(r, { ...b, v1: 0.765 + d, v2: 0.745, v3: 0.71 }, true)
    for (const [i, e] of [stop, speed, ramp].entries()) {
      const margin = margins(r.id, e.a, e.twist)[i].remaining
      assert.equal(e.a.feasible, d <= 0)
      assert.equal(Math.sign(margin), d === 0 ? 0 : Math.sign(-d))
    }
    if (d > 0) {
      assert.equal(speed.moment.at, 0.5)
      assert.equal(ramp.moment.at, 0.125)
    }
  }
})

test('03-04 • half-sine braking is feasible on the closed interval between peak and stroke limits', async () => {
  const r = await loadRig('03-04')
  for (const revised of [false, true]) {
    const a = revised ? r.challenge!.alternate : r.challenge!.answer
    const min = Math.PI * a.mass / (revised ? 90 : 78), max = revised ? 0.55 : 0.52
    for (const d of [-1e-12, 0, 1e-12]) for (const [i, duration] of [min - d, max + d].entries()) {
      const e = evaluate(r, { ...a, profile: 2, duration }, revised)
      assert.equal(e.a.feasible, d <= 0)
      assert.equal(Math.sign(margins(r.id, e.a, revised)[i].remaining), d === 0 ? 0 : Math.sign(-d))
      assert.equal(e.moment.at, i && d > 0 ? 1 : 0.5)
    }
  }
})
