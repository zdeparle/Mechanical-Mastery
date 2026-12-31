import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { skills } from '../../src/course/catalog'
import { loadRig, type Values } from '../../src/rigs'
import { readManuscript } from '../../src/views/companionState'
import { compareReadings, variableSection } from '../../src/views/companionReadings'
import { questions, requestedRuns } from '../../src/views/companionQuestions'
import { evidenceFor, sceneReport } from '../../src/views/companionEvidence'

const scenes = (id: string) =>
  readManuscript(JSON.parse(readFileSync('public/films/' + id + '.read.json', 'utf8')), id).chapters
const close = (a: number, b: number, eps = 1e-9) => assert(Math.abs(a - b) < eps, a + ' versus ' + b)
async function experiment(code: string, settings: Values = {}, t = 1) {
  const [id, section] = code.split('#')
  const r = await loadRig(id)
  const scene = scenes(id)[+section - 1].decision!
  const snapshot = compareReadings(r, scene, { ...scene.preset, ...settings }, t)
  assert(snapshot)
  const run = snapshot.trial.result
  return {
    run,
    warning: sceneReport(id, run, +section).warning,
    ...evidenceFor(r, +section, snapshot),
    get: (key: string) => run.metrics.find((m) => m.key === key)!.value,
  }
}

test('Question givens and requested conditions agree with the lesson controls across all 105 checkpoints', async () => {
  const keys: string[] = []
  let applied = 0
  for (const { id } of skills) {
    const r = await loadRig(id)
    for (const [i, chapter] of scenes(id).entries()) {
      const scene = chapter.decision
      if (!scene) continue
      const code = id + '#' + (i + 1)
      keys.push(code)
      const card = questions[code]
      assert(card, code)
      assert(!card.given || card.given.length <= 215, code)
      assert(!card.given?.includes('undefined'), code)
      if (variableSection(id, scene.preset)) {
        assert.deepEqual(card.vary, ['height'])
        continue
      }
      card.vary.forEach((key) => assert(Object.hasOwn(r.defaults, key), code + ' ' + key))
      const base = r.normalize(scene.preset)
      for (const { label, set } of requestedRuns[code] ?? []) {
        const trial = r.normalize({ ...base, ...set })
        assert(label.length > 2)
        Object.keys(set).forEach((key) => assert(card.vary.includes(key), code + ' ' + key))
        assert(compareReadings(r, scene, trial, 1))
        applied++
      }
      const checked = (input: Values, t: number, reset = false) => {
        const comparison = compareReadings(r, scene, input, t)
        assert(comparison, code)
        const result = evidenceFor(r, i + 1, comparison)
        assert(
          !/undefined|NaN|Infinity/.test(result.text.replace('is undefined', '')),
          code + ' ' + result.text,
        )
        if (reset) assert.equal(result.heading, 'A different setup', code)
        assert(result.text.length > 10, code)
      }
      for (const t of [0, scene.fraction ?? 1, 1]) checked(base, t)
      for (const control of r.controls) {
        const x = base[control.key] === control.min ? control.max : control.min
        checked({ ...base, [control.key]: x }, 1, !card.vary.includes(control.key))
      }
    }
  }
  assert.equal(keys.length, 105)
  assert.deepEqual(Object.keys(questions).sort(), keys.sort())
  assert(Object.keys(requestedRuns).every((code) => keys.includes(code)))
  assert.equal(applied, 25)
})

test('Partial inputs do not stand in for matched loads, selected positions or final dimensions', async () => {
  const keys = [
    '02-02#1', '02-02#5', '03-01#1', '03-01#4', '04-02#1', '04-03#1',
    '05-01#1', '06-03#7', '07-01#1', '08-01#4', '08-02#1', '08-02#4',
    '09-01#1', '09-02#1', '09-03#1', '09-04#1', '10-01#1', '10-02#1',
    '10-02#4', '10-03#4', '10-04#1', '11-01#1', '11-02#1', '12-03#1',
    '12-03#3', '12-03#5',
  ]
  for (const key of keys) {
    for (const { set } of [{set: {}}, ...(requestedRuns[key] ?? [])]) {
      for (const t of [0, 0.5, 0.999]) {
        const trial = await experiment(key, set, t)
        assert.equal(trial.heading, 'At this instant', key)
        assert.match(trial.text, /Read at end/, key)
      }
      assert.doesNotMatch((await experiment(key, set)).text, /Read at end/, key)
    }
  }
  const shrinkage = await experiment('12-03#5', { bead: 0.45 }, 0)
  close(shrinkage.get('margin'), 0.01)
  assert.match(shrinkage.text, /shrinkage/)
  const marks = await experiment('05-02#4')
  assert.match(marks.text, /0\.125 mm.*fixed reference.*100\.125 mm/)
})

test('Equal tightening torque isolates the nut factor only when stiffness and torque match', async () => {
  const baseline = await experiment('08-02#1')
  const slippery = await experiment('08-02#1', {factor: 0.16})
  const dry = await experiment('08-02#1', {factor: 0.24})
  close(slippery.get('extension') / baseline.get('extension'), 1.25)
  close(dry.get('extension') / baseline.get('extension'), 5 / 6)
  assert.match(slippery.text, /lower nut factor gives more/)
  assert.match(dry.text, /higher nut factor gives less/)
  const range = await experiment('08-02#1', {scatter: 20})
  close(range.get('highStretch'), slippery.get('extension'))
  close(range.get('lowStretch'), dry.get('extension'))
  assert.match(range.text, /possible stretches/)
})

test('A moving shutter reaches the selected instant only at the end of playback', async () => {
  for (const section of [1, 5]) {
    const code = '02-02#' + section
    const shutter = section === 1 ? 25 : 75
    for (const t of [0, 0.5, 0.999]) {
      const early = await experiment(code, { shutter }, t)
      close(early.get('time'), 0.4 + (0.04 * shutter - 0.4) * t)
      assert.equal(early.heading, 'At this instant')
      assert.match(early.text, /100%/)
    }
    const click = await experiment(code, { shutter })
    assert.equal(click.heading, 'Your run')
    close(click.get('time'), 0.04 * shutter)
    close(click.get('before'), section === 1 ? 0.72 : 0.44)
    close(click.get('local'), section === 1 ? 0.8 : 0.4)
    close(click.get('after'), section === 1 ? 0.8 : 0.36)
  }
})

test('A catch on the outbound leg does not settle the return question', async () => {
  const falling = Math.sqrt((2 * 0.30625) / 9.81)
  const outward = await experiment('01-04#6', { release: 2.75 - falling })
  const returning = await experiment('01-04#6', { release: 3.5 - falling })
  close(outward.get('miss'), 0)
  close(returning.get('miss'), 0)
  assert.match(outward.text, /outbound/)
  assert.match(returning.text, /Aligned on the return/)
  assert.match((await experiment('01-04#6', { height: 2.5 })).text, /0\.30625 m/)
})

test('Symmetry is a requirement in this scene even if the drive can follow an asymmetric path', async () => {
  const a = await experiment('02-04#4', { v1: 0.64, v3: 0.66 })
  const b = await experiment('02-04#4', { v1: 0.65, v3: 0.65 })
  close(a.get('stop'), 2)
  close(b.get('stop'), 2)
  assert.match(a.text, /unequal/)
  assert.match(b.text, /inside the drive limits/)
  const c = await experiment('02-04#4', { v1: 0.65, v3: 0.65, limit: 0.75 })
  assert.equal(c.heading, 'A different setup')
})

test('Stopping slope, velocity and energy correspond to the specified phase of the run', async () => {
  const brake = await experiment('03-02#4', { mass: 24 })
  close(brake.get('a'), 0)
  close(brake.get('stop'), (2 * 24) / 36)
  assert.match(brake.text, /−1.5 m\/s²/)
  const energy = await experiment('03-03#4', {}, 0.5)
  close(energy.get('kinetic'), 0.5 * 12 * 1 ** 2)
  assert.match(energy.text, /6 J/)
  assert.match((await experiment('03-03#4')).text, /halfway/)
  assert.match((await experiment('04-02#4', {}, 0.8)).text, /roller/)
  assert.match((await experiment('04-02#4')).text, /−150 N/)
})

test('A force below the peak limit can still miss a zero-endpoint requirement', async () => {
  const constant = await experiment('03-04#5', { profile: 0 })
  const triangle = await experiment('03-04#5', { profile: 1 })
  const half = await experiment('03-04#5', { profile: 2 })
  const ramp = await experiment('03-04#5', { profile: 3 })
  const mean = (12 * 2) / 0.4
  close(constant.get('peak'), mean)
  close(triangle.get('peak'), 2 * mean)
  close(half.get('peak'), (Math.PI * mean) / 2)
  close(half.get('stroke'), 0.4)
  close(ramp.get('stroke'), (0.4 * 2) / 3)
  assert.match(constant.text, /misses both/)
  assert.match(triangle.text, /must fall below/)
  assert.match(half.text, /stays below.*starts and ends at zero/)
  assert.match(ramp.text, /starts at peak/)
  assert.match((await experiment('03-04#5', { duration: 0.43 })).text, /0.4 s/)
})

test('The crossing is an onset only once the horizontal push reaches it', async () => {
  const position = 4 - (2 * 320 - 200 * 2) / 600
  const early = await experiment('04-04#6', { position, push: 400 }, 0.5)
  const onset = await experiment('04-04#6', { position, push: 400 }, 0.8)
  close(early.get('slide'), 0.4 * 800)
  close(early.get('tip'), early.get('slide'))
  assert.match(early.text, /only 200 N/)
  close(onset.get('left'), 0)
  assert.match(onset.text, /zero just as/)
  assert.match((await experiment('04-04#6', { position: 4 })).text, /lift first/)
})

test('A shaft comparison must preserve material and a drive pulse must reach the requested instant', async () => {
  const bore = Math.sqrt(25 ** 2 - 20 ** 2)
  const shaft = await experiment('05-04#4', { bore: (100 * bore) / 25 })
  close(shaft.get('inner'), bore)
  assert.match(shaft.text, /area matches/)
  assert.match((await experiment('07-02#1', { radius: 10 }, 0)).text, /end of equal pulses/)
  for (const radius of [5, 10, 20]) {
    const pulse = await experiment('07-02#1', { radius })
    const R = radius / 1000
    close(pulse.get('speed'), ((0.08 - 0.02) * 0.02 * R) / (20e-6 + 0.2 * R ** 2))
  }
})

test('A quiet corner and a small harmonic response are separate checks', async () => {
  const omega = Math.sqrt(80000 / 0.24)
  const d = 0.02
  const damped = omega * Math.sqrt(1 - d ** 2)
  const delay = Math.round((Math.PI * 1e5) / damped) / 100
  const good = await experiment('07-04#6', { delay })
  const old = await experiment('07-04#6', { delay: 6.08 })
  const a = Math.exp((-d * omega * delay) / 1000)
  // Equal decayed vectors, separated by phase, give a cosine half-angle.
  const residual =
    (((0.4 * a) / (1 + a)) * 2 * Math.abs(Math.cos((damped * delay) / 2000))) / Math.sqrt(1 - d ** 2)
  close(good.get('residual'), residual)
  const w = 2 * Math.PI * 82
  const forceFactor = Math.sqrt(1 + a * a + 2 * a * Math.cos((w * delay) / 1000)) / (1 + a)
  close(good.get('steady'), (2000 * forceFactor) / Math.hypot(80000 - 0.24 * w * w, 2 * d * omega * 0.24 * w))
  assert.match(good.text, /is below.*stays below/)
  assert.match(old.text, /must fall below.*stays below/)
  assert.equal((await experiment('07-04#6', { delay, frequency: 95 })).heading, 'A different setup')
})

test('The written joint uses its own clamp and index limits, including equality, while the free lab stays intact', async () => {
  const sample = await experiment('08-04#5', { torque: 22 })
  close(sample.get('clamp'), 22 / (0.24 * 0.01) / 1000 - 0.8 * 11)
  const stressAmplitude = (((0.2 * 10) / 2) * 1000) / 58
  const stressMean = ((22 / 1.6 + 0.2 * 6) * 1000) / 58
  close(sample.get('index'), stressAmplitude / 100 + stressMean / 800)
  assert.match(sample.text, /at least 0.30 kN.*stays below/)
  assert.equal(sample.warning, undefined)
  assert.match(sample.run.warning ?? '', /0.50 kN/)
  assert.match((await experiment('08-04#5', { torque: 20 })).warning ?? '', /zero clamp/)
  const min = (0.3 + 8.8) * 2.4
  assert.match((await experiment('08-04#5', { torque: min })).text, /at least/)
  const below = await experiment('08-04#5', { torque: min - 1e-5 })
  assert.match(below.text, /less than.*rounds to the limit/)
  const limit = ((0.5 - stressAmplitude / 100) * 800 * 0.058 - 1.2) * 1.6
  const threshold = await experiment('08-04#5', { torque: limit })
  close(threshold.get('index'), 0.5)
  assert.match(threshold.text, /must fall below/)
})

test('Cooling and fit questions use the prescribed interval, temperatures and area', async () => {
  const sink = await experiment('11-02#5', { h: 30 })
  close(sink.get('conductance'), (30 * (200 + 250 * 0.8)) / 10000)
  assert.match(sink.text, /now gives 1.20/)
  for (const emissivity of [0.3, 0.9]) {
    const warm = await experiment('11-03#5', { surroundings: 100, emissivity })
    close(warm.get('net'), 5.670374419e-8 * emissivity * 0.02 * (353.15 ** 4 - 373.15 ** 4))
    assert.match(warm.text, /case gains/)
  }
  const cool = await experiment('11-04#1', { duration: 120 })
  close(cool.get('T'), 20 + 60 * Math.exp(-2))
  assert.match(cool.text, /2275.6 J.*837.2 J/)
  const fit = await experiment('11-04#5', { h: 23.5 })
  const e = Array.from(
    { length: 61 },
    (_, t) => 60 * (Math.exp((-23.5 * 0.05 * t) / 60) - Math.exp((-24 * 0.05 * t) / 60)),
  )
  close(fit.get('error'), Math.sqrt(e.reduce((sum, x) => sum + x * x, 0) / 61))
  assert.match(fit.text, /Other coefficients/)
  assert.match((await experiment('11-04#5', { trace: 0 })).text, /reference/)
  assert.equal((await experiment('11-04#5', { start: 20 })).heading, 'A different setup')
})

test('The slider accepts a continuous input but the shop stocks discrete pitches. The fixture residual is signed.', async () => {
  const wall = (39.6205 - 36.2) / 2
  const fit = await experiment('12-03#5', { bead: 0.42 })
  close(fit.get('margin'), wall - 0.42 * 4)
  assert.match(fit.text, /One wider step/)
  assert.match((await experiment('12-03#5', { bead: 0.427 })).text, /0.01 mm increments/)
  assert.match((await experiment('12-03#5', { bead: 0.41 })).text, /one step wider/)
  assert.match((await experiment('12-03#5', { bead: 0.43 })).text, /need more/)
  const measured = await experiment('12-04#3')
  close(measured.get('error'), (40 - 39.74) * 23e-6 * 40 - -0.091)
  assert.match(measured.text, /\+0.091239 mm/)
})

test('A return catch can be within tolerance and still miss the exact center', async () => {
  const centered = await experiment('01-04#4', { release: 3 })
  close(centered.get('arrival'), 3 + Math.sqrt((2 * 1.22625) / 9.81))
  close(centered.get('miss'), 0)
  assert.match(centered.text, /tray center reaches/)
  const edge = await experiment('01-04#4', { release: 3.2 })
  close(edge.get('miss'), -0.1)
  assert.match(edge.text, /off center.*earlier/)
  assert.match((await experiment('01-04#4', { release: 2.9 })).text, /off center.*later/)
  assert.match((await experiment('01-04#4', { release: 2.25 })).text, /outbound/)
})

test('Equal mass, rotation and an unexcited temperature trace change what a trial can establish', async () => {
  const solid = await experiment('05-04#1', { outer: 25, bore: 0 })
  const tube = await experiment('05-04#1', { outer: 25, bore: 60 })
  const mast = await experiment('06-04#1', { height: 40 })
  assert.match(solid.text, /amount of metal/)
  close(tube.get('J'), (Math.PI * (25 ** 4 - 15 ** 4)) / 32)
  assert.match(tube.text, /area is unchanged/)
  close(mast.get('critical'), (Math.PI ** 2 * 200000 * ((40 * 10 ** 3) / 12)) / (1000 * 2000 ** 2))
  assert.match((await experiment('06-04#1', { height: 20 })).text, /changes the shape/)
  const flat = await experiment('11-04#5', { start: 20 })
  close(flat.get('error'), 0)
  assert.match(flat.text, /every h.*reset/)
  assert.doesNotMatch(flat.text, /agree within/)
})

test('Force and heat readings are interpreted at the actual run position', async () => {
  const zero = await experiment('04-01#1', {}, 0)
  const half = await experiment('04-01#1', {}, 0.5)
  assert.match(zero.text, /undefined at zero force/)
  close(half.get('pull'), 0.3 * 50 * Math.sin(Math.PI / 6))
  assert.match(half.text, /0.5 times/)
  const unloaded = await experiment('08-03#1', { load: 12 }, 0.5)
  close(unloaded.get('load'), 6)
  assert.match(unloaded.text, /full 12 kN/)
  const heated = await experiment('12-01#1', { temperature: 60 }, 0.5)
  close(heated.get('slot') - 40, 40 * 23e-6 * 20)
  close(heated.get('width') - 39.95, 39.95 * 80e-6 * 20)
  assert.match(heated.text, /18.4 μm.*63.92 μm/)
  assert.match((await experiment('10-03#1')).text, /factor is undefined/)
})
