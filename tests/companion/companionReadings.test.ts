import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadRig } from '../../src/rigs'
import { skills } from '../../src/course/catalog'
import { type Figure, readManuscript } from '../../src/views/companionState'
import { compareReadings, depthReadings, variableSection } from '../../src/views/companionReadings'

function figures(id: string): Figure[] {
  const data = JSON.parse(readFileSync('public/films/' + id + '.read.json', 'utf8'))
  return readManuscript(data, id).chapters.map(ch => ch.decision ?? ch.figure!)
}

test('A calibration run preserves the actual instrument unit in each cell', async () => {
  const r = await loadRig('01-01')
  const scene = figures(r.id)[4]
  const snapshot = compareReadings(r, scene, { sensor: 0 }, 1)
  assert(snapshot)
  const row = (key: string) => snapshot.rows.find(m => m.key === key)!.cells
  assert.deepEqual(row('display'), ['1800 mm', '1.8 m', '1800 m'])
  assert.deepEqual(row('raw'), ['1800 mm', '1800 mm', '1800 mm'])
  assert.deepEqual(row('x'), ['1.8 m', '1.8 m', '1.8 m'])
  assert.deepEqual(snapshot.controls.map(c => c.key), ['sensor'])
  assert.equal(new Set(snapshot.controls[0].cells).size, 3)
})

test('At the roller, the reaction vanishes. At the overhang it reverses. Neither capture moves.', async () => {
  const r = await loadRig('04-02')
  const scene = figures(r.id)[3]
  const values = r.normalize({ position: 5 })
  const before = structuredClone({ scene, values })
  // Sum moments about A at x = 4 and 5 m, with 600 N downward on a 4 m support span.
  const result = compareReadings(r, scene, values, 1)
  assert(result?.mismatch)
  assert.deepEqual(result.rows.find(m => m.key === 'left')!.cells, ['0 N', '−150 N'])
  assert.deepEqual(result.rows.find(m => m.key === 'right')!.cells, ['600 N', '750 N'])
  assert.deepEqual(result.rows.find(m => m.key === 'position')!.cells, ['4 m', '5 m'])
  const aligned = compareReadings(r, scene, values, 1, true)
  assert.deepEqual(aligned?.rows.find(m => m.key === 'left')!.cells, ['−150 N', '−150 N'])
  assert.deepEqual({ scene, values }, before)
  assert.deepEqual(result.runs.map(c => c.t), [0.8, 1])
})

test('Reference fits appear only where defined and zero flow has no Darcy factor', async () => {
  for (const [id, key] of [['07-03', 'fit'], ['11-04', 'error']]) {
    const r = await loadRig(id)
    const snapshot = compareReadings(r, figures(id)[0], id === '11-04' ? { trace: 1, h: 24 } : { trace: 1 }, 1)
    const measured = snapshot?.rows.find(m => m.key === key)
    assert.equal(measured?.cells[0], 'Reference off')
    if (id === '11-04') assert.equal(measured?.cells[1], '0 K')
    else assert.match(measured!.cells[1], /^[\d.]+ mm$/)
  }
  const pipe = await loadRig('10-03')
  const rest = figures(pipe.id)[0]
  const moving = figures(pipe.id)[1]
  const result = compareReadings(pipe, rest, { flow: 0.5 }, 1)
  assert(result)
  // A laminar case, water nu = 10⁻⁶ m²/s, f = 64/Re.
  const re = 4 * (0.5 / 60000) / (Math.PI * 0.012 * 1e-6)
  const f = (64 / re).toFixed(6)
  assert.deepEqual(result.rows.find(m => m.key === 'f')?.cells, ['Undefined at rest', f])
  assert.equal(compareReadings(pipe, moving, {}, 0)?.rows.find(m => m.key === 'f')?.cells[1], 'Undefined at rest')
  assert.match(compareReadings(pipe, moving, { flow: 1.5 }, 1)?.trial.result.warning ?? '', /2,300/)
})

test('The restricted rail keeps constant area and rejects a depth outside the bracket', async () => {
  const r = await loadRig('06-03')
  const scene = figures(r.id)[9]
  const depth = depthReadings(scene, { height: 12 })
  assert(depth)
  const sag = 100 * 1000 ** 3 / (48 * 200000 * (400 * 12 ** 2 / 12))
  assert(Math.abs(depth.trial.model.sag - sag) < 1e-12)
  assert(Math.abs(depth.example.model.sag - sag / 4) < 1e-12)
  assert.equal(depth.trial.minH, 25)
  assert.equal(depthReadings(scene, { height: 25 }), undefined)
  assert.equal(compareReadings(r, scene, { height: 12 }, 1), undefined)
  assert.equal(compareReadings(r, figures(r.id)[0], { position: -0.1 }, 1), undefined)
  assert.equal(compareReadings(r, figures(r.id)[0], { height: 12 }, 1), undefined)
  assert.equal(compareReadings(r, figures(r.id)[0], {}, Infinity), undefined)
})

test('Every example, alternate, and learner stop retains all readings, labels and units', async () => {
  let total = 0, bracket = 0, pairs = 0
  for (const skill of skills) {
    const r = await loadRig(skill.id)
    for (const scene of figures(r.id)) {
      total++
      if (variableSection(r.id, scene.preset)) {
        bracket++
        assert(depthReadings(scene, scene.preset))
        continue
      }
      if (scene.comparison) pairs++
      for (const t of [0, 0.37, 1]) {
        const sample = compareReadings(r, scene, scene.preset, t)
        assert(sample, r.id)
        assert.equal(sample.runs.length, scene.comparison ? 3 : 2)
        assert.equal(sample.trial.t, t)
        assert.equal(sample.runs[0].t, scene.fraction ?? 1)
        const keys = new Set(sample.runs.flatMap(run => run.result.metrics.map(m => m.key)))
        assert.deepEqual(sample.rows.map(row => row.key), [...keys])
        for (const row of sample.rows) {
          assert.equal(row.cells.length, sample.runs.length)
          row.cells.forEach((cell, i) => {
            const metric = sample.runs[i].result.metrics.find(m => m.key === row.key)
            if (!metric) {
              assert.match(cell, /^(Reference off|Undefined at rest)$/)
              return
            }
            assert.equal(row.label, metric.label)
            if (metric.unit) assert(cell.endsWith(' ' + metric.unit), cell)
            const number = parseFloat(cell.replace('−', '-'))
            assert(Math.abs(number - metric.value) <= 0.500001 * 10 ** -metric.digits, r.id + ' ' + cell)
          })
        }
      }
    }
  }
  assert.deepEqual({ total, bracket, pairs }, { total: 298, bracket: 1, pairs: 39 })
})
