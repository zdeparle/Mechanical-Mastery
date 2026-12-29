import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseArchive } from '../../src/core/records'
import { validPayload } from '../../src/core/payload'
import { checkPark, freshSurvey, survey } from '../../src/rail/stations'
import { forceFeedback, startingDraft, ruleFeedback } from '../../src/rail/standLesson'
import { gaugeLink, stopLink, readGauge, readStop, scanOrigin, stationText } from '../../src/rail/transfer'

const params = (path: string) => new URL(path, 'https://course.example').searchParams
test('a readable position keeps all the digits needed to place a stop at the original extremum', () => {
  const position = 0.2 * 0.35
  assert.equal(stationText(position * 1000), '70')
  for (const from of ['beam', 'lab', 'lesson'] as const)
    for (const edge of [false, true]) {
      const gauge = readGauge(params(gaugeLink(edge, position, from)))!
      assert.equal(gauge.from, from)
      assert.equal(gauge.carriage, position * 1000)
      const spot = survey(edge, gauge.carriage, gauge.carriage)
      const url = stopLink(edge, gauge.carriage, spot.place!, gauge)
      assert.equal(readStop(params(url))!.stopAt, spot.place!)
      assert.deepEqual(scanOrigin(params(url)), gauge)
      assert.equal(readStop(params(url))!.url, url)
      const outside = stopLink(edge, gauge.carriage, 0, gauge)
      assert.equal(readStop(params(outside)), undefined)
      assert.deepEqual(scanOrigin(params(outside)), gauge)
    }
})
test('a link cannot inject a return address, overwrite a reading or move an instrument outside its travel', () => {
  const bad = ['', 'NaN', 'Infinity', '10001', '-1', '1e999', '1e-999', '+14', 'a', '2.0mx', '0x05']
  for (const value of bad) {
    assert.equal(readGauge(new URLSearchParams({ from: 'beam', edge: '1', x: value })), undefined)
    assert.equal(readStop(new URLSearchParams({ edge: '1', x: '100', c: value })), undefined)
  }
  for (const value of ['0', '0.5', '12.52', '999.9999999', '1000', '3.1e-7']) {
    const args = new URLSearchParams({
      from: 'lesson',
      edge: '0',
      x: value,
      back: 'https://example.com',
      title: 'Mine',
    })
    assert.equal(readGauge(args)?.carriage, Number(value))
    assert.equal(readGauge(args)?.back, '/lesson/06-03')
    assert.ok(!readGauge(args)!.url.includes('example.com'))
  }
  assert.equal(readGauge(new URLSearchParams({ from: '//external', x: '3', edge: '0' })), undefined)
  assert.equal(readStop(new URLSearchParams({ x: '3', edge: 'false', c: '450' })), undefined)
  assert.throws(() => gaugeLink(true, NaN, 'lesson'))
})
test('a mark must be on the specified grid and the sensor, not just the lens, must agree', () => {
  for (const text of ['0.052 m', '52', '52 mm', '5.2 cm', '52000 μm']) assert.ok(checkPark(text).correct)
  for (const text of ['0', '51.9', '52.17442', '53', '112', '-52', '948', '95 Pa', '3 m', '1e307 m', ''])
    assert.equal(checkPark(text).correct, false)
  assert.match(checkPark('112').message, /scanner reads/)
  assert.match(checkPark('113').message, /Even the camera/)
  assert.match(checkPark('51').message, /closer to the center/)
})
test('center reaction feedback distinguishes load left on the seats, per-seat reading and omitted gap', () => {
  for (const n of ['84', '0.084 kN', '84000 mN', '83.95 N', '84.05 N'])
    assert.match(forceFeedback(n), /agrees with/)
  for (const n of ['-84', '8', '16', '33.33', '50', '0', '100', '101', '83.9499', '84.0501', '84 m', ''])
    assert.doesNotMatch(forceFeedback(n), /agrees with/)
  assert.match(forceFeedback('16 N'), /load left/)
  assert.match(forceFeedback('8 N'), /one end/)
  assert.match(forceFeedback('100 N'), /flush/)
  assert.match(ruleFeedback('balance'), /same information/)
})
test('snapshots preserve the measurement and checked working state while rejecting invalid or mixed records', () => {
  const a = {
    ...freshSurvey,
    opened: true,
    prediction: 'neither',
    mark: '5.2 cm',
    checked: true,
    baseline: { edge: true, probe: 1, carriage: 0 },
  }
  const b = {
    ...startingDraft,
    rule: 'balance',
    opened: true,
    estimate: '84 N',
    trial: { ...startingDraft.trial, stiffness: 32 },
  }
  const entries = [
    { key: 'rail-survey', at: 5, rev: 'entry1', value: a },
    { key: 'rail-stand', at: 6, rev: 'entry2', value: b },
  ]
  assert.deepEqual(parseArchive(JSON.stringify({ schema: 2, app: 'mechanical-mastery', entries })), entries)
  for (const value of [freshSurvey, a]) assert.ok(validPayload('rail-survey', value))
  for (const value of [startingDraft, b]) assert.ok(validPayload('rail-stand', value))
  for (const invalid of [
    { prediction: '' },
    { checked: 'yes' },
    { opened: false },
    { version: 2 },
    { baseline: { edge: 1, probe: 12, carriage: 32 } },
    { spot: { probe: 1234, edge: false, carriage: 20 } },
    { mark: 'x'.repeat(101) },
  ]) {
    assert.equal(validPayload('rail-survey', { ...a, ...invalid }), false)
  }
  for (const invalid of [
    { gap: 5 },
    { loadAt: 0 },
    { stopAt: 900.1 },
    { edge: 0 },
    { stiffness: 'soft' },
    { stiffness: 0.0001 },
    { stiffness: -1 },
    { loadAt: Infinity },
    { stiffness: null },
  ]) {
    assert.equal(validPayload('rail-stand', { ...b, trial: { ...b.trial, ...invalid } }), false)
  }
  assert.equal(validPayload('rail-stand:anything', b), false)
  assert.equal(validPayload('rail-stand', { ...b, rule: '' }), false)
})
