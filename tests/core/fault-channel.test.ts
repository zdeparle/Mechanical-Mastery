import assert from 'node:assert/strict'
import test from 'node:test'
import { cases } from '../../src/course/faults'
import { displaySetting, investigation, singleChannel } from '../../src/core/fault'
import { loadRig } from '../../src/rigs'

test('Either channel may fail. Check every proposed follow-up from just the surviving text', async () => {
  const count = { sufficient: 0, recoverable: 0, independent: 0, choices: 0 }
  for (const id of Object.keys(cases)) {
    const r = await loadRig(id)
    for (const issue of [0, 1, 2]) {
      const model = investigation(r, issue)
      const setup = r.controls.filter((c) => cases[id][3].some(([key]) => key === c.key))
      for (const keep of [0, 1] as const) {
        const lost = 1 - keep
        const context = id + ' trial ' + issue + ' channel ' + keep
        const recorded = model.target.output[keep].text
        const predictions = model.options.filter((p) => p.output[keep].text === recorded)
        // Strip the identity, the previous two-channel conclusion and the
        // missing measurement. Keep all three independent trial predictions.
        const output = [...model.target.output]
        Object.defineProperty(output, lost, {
          get() {
            throw Error(context + ' used the lost reading')
          },
        })
        const study = singleChannel(
          { ...model, target: { ...model.target, i: -1, output }, possible: [] },
          keep,
        )
        assert.equal(study.reading.text, recorded, context)
        assert.deepEqual(
          study.matches.map((p) => p.i),
          predictions.map((p) => p.i),
          context,
        )
        assert.ok([1, 2].includes(predictions.length), context)
        assert.equal(study.explain(''), undefined)
        const required = new Map<string, string[]>()
        required.set('none', [])
        required.set(
          'recover',
          predictions.map((p) => p.output[lost].text),
        )
        for (const c of setup) {
          // Recover the printed trial setting, falling back to the reference
          // card whenever the proposed edit runs on a different control.
          const values = predictions.map((p) =>
            p.c.key === c.key ? p.name.slice(c.label.length + 3) : displaySetting(c, r.defaults),
          )
          required.set('inspect-' + c.key, values)
        }
        assert.equal(study.choices.length, required.size, context)
        assert.equal(new Set(study.choices.map((c) => c.key)).size, required.size, context)
        assert.ok(
          study.choices.some((c) => c.valid),
          context,
        )
        const one = predictions.length === 1
        if (one) count.sufficient++
        else if (required.get('recover')![0] !== required.get('recover')![1]) count.recoverable++
        else count.independent++
        for (const c of study.choices) {
          count.choices++
          const values = required.get(c.key)!
          assert.deepEqual(c.values, values, context)
          const accepted = c.key === 'none' ? one : !one && values[0] !== values[1]
          assert.equal(c.valid, accepted, context + ' ' + c.key)
          const reason = study.explain(c.key)!
          assert.ok(reason.detail.includes(recorded), context)
          if (one) {
            for (const p of model.options) assert.ok(reason.detail.includes(p.output[keep].text), context)
          } else for (const value of values) assert.ok(reason.detail.includes(value), context)
        }
      }
    }
  }
  assert.deepEqual(count, { sufficient: 208, recoverable: 44, independent: 36, choices: 1428 })
})

test('The rail pin can resolve a mirror position. Restoring a second pulley channel cannot resolve inertia', async () => {
  const camera = investigation(await loadRig('06-03'), 0)
  const sag = singleChannel(camera, 0)
  assert.deepEqual(
    sag.choices.filter((c) => c.valid).map((c) => c.key),
    ['recover', 'inspect-position'],
  )
  assert.match(sag.explain('recover')!.detail, /75.00 N in A and 25.00 N in B/)
  const pin = singleChannel(camera, 1)
  assert.deepEqual(
    pin.choices.filter((c) => c.valid).map((c) => c.key),
    ['none'],
  )
  const pulley = investigation(await loadRig('07-02'), 1)
  for (const channel of [0, 1] as const) {
    const study = singleChannel(pulley, channel)
    assert.deepEqual(
      study.choices.filter((c) => c.valid).map((c) => c.key),
      ['inspect-mass', 'inspect-rotor'],
    )
    assert.match(study.explain('recover')!.detail, /Inspect a setup value directly/)
  }
})
