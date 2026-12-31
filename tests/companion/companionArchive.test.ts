import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { corrections, earlierReadings } from '../../src/course/readingHistory'
import { readManuscript, futureHeadings, indexTitle } from '../../src/views/companionState'
import { loadRig } from '../../src/rigs'
import { validInputs, usableScene } from '../../src/views/companionReadings'

const source = (id: string) =>
  readManuscript(JSON.parse(readFileSync('public/films/' + id + '.read.json', 'utf8')), id)

// Prompt, control and comparison fingerprints recorded before the text edits.
// A substantive handoff change requires a new rule for that section.
const basis: Record<string, [string, string]> = {
  '01-04': ['read-0c57f529aefbb802', 'bc68e3bfb07befed'],
  '02-03': ['read-1eb135efc07bff94', 'f22e89d828d65310'],
  '02-04': ['read-cb1a1a19f98c2366', 'f74253f9f134b74b'],
  '03-03': ['read-aafccc68aa49c479', '03c3e8ab8e7c1067'],
  '03-04': ['read-adf6dcf103d443a6', 'a1cbeba1d2948b34'],
  '04-01': ['read-1fa47013afe834b7', '22881392d96fe820'],
  '04-02': ['read-8fc2c23eda329bdb', '754f2af32cdae528'],
  '05-02': ['read-e9925734b1b49ab8', '25cb66fd735e1d4d'],
  '06-03': ['read-89c5869235787514', '880b2cc24f818630'],
  '08-01': ['read-f75c3ae5011a3646', '865c6af3dd10d2d7'],
  '08-02': ['read-6fa14d139f13cae5', '124b1eb6d7cd155c'],
  '08-04': ['read-94d91bb331738899', 'a54a01434fc1f3c1'],
  '12-04': ['read-522debea4523010b', '3f602f6c4ee8f523'],
  '09-04': ['read-e98831ad9cbbfdb9', '42736c26ff98ca6a'],
  '10-02': ['read-1d594a7351599d65', '8d886eb31fd5f5f1'],
  '10-03': ['read-630196b8591c8c46', '0531013c4d5cf04e'],
  '11-02': ['read-26cd2e34aa53d935', '40341dc8cd73fcee'],
  '11-04': ['read-68bd65322a0db521', 'b97edfca0f368f03'],
  '12-02': ['read-fa88b4e3d78eeafb', '584ed8f9c7537fd8'],
  '12-03': ['read-6cd564d6db70bf3c', 'ecf3914d41963c0a'],
}

test('Prior manuscripts have identical decisions and experiments in identical order', () => {
  let count = 0,
    decisions = 0
  for (const [id, [before, checksum]] of Object.entries(basis)) {
    const current = source(id)
    const keys = earlierReadings(id, 'read-' + current.version)
    assert.equal(keys[0].previous, before, id)
    const fields = current.chapters.map((c) => [c.decision ?? null, c.figure ?? null])
    // The two velocity profiles still have exactly the same settings.
    // Check the clarified label before comparing with the archived caption.
    if (id === '02-04') {
      const comparison = current.chapters[4].figure!.comparison!
      assert.equal(comparison.second, 'Exact 2 m stop')
      assert.equal(comparison.preset.v1 + comparison.preset.v2 + comparison.preset.v3, 2)
      comparison.second = 'Lowest peak'
    }
    const hash = createHash('sha256').update(JSON.stringify(fields)).digest('hex').slice(0, 16)
    assert.equal(hash, checksum, id + ' changed its order, prompt or settings')
    count += current.chapters.length
    decisions += current.chapters.filter((c) => c.decision).length
  }
  assert.equal(count, 127)
  assert.equal(decisions, 47)
})

test('Only explicit previous editions supply reading positions and answers', () => {
  const names = new Set<string>()
  for (const [id, rule] of Object.entries(corrections)) {
    const prior = earlierReadings(id, rule.current)
    assert(prior.length > 0)
    for (const p of prior) {
      assert.match(p.previous, /^read-[a-f0-9]{16}$/)
      assert.notEqual(p.previous, rule.current)
      assert(!names.has(p.previous))
      names.add(p.previous)
    }
    assert.deepEqual(earlierReadings(id, rule.previous), [])
    assert.deepEqual(earlierReadings(id, rule.current.slice(5)), [])
  }
  assert.equal(earlierReadings('08-01', corrections['08-01'].current)[1].previous, 'read-724bd471d41e497e')
  const older = earlierReadings('11-03', corrections['11-03'].current)[0]
  assert.match(older.prompts?.[5] ?? '', /wall temperature/)
  assert(!older.prompts?.[1])
  assert.deepEqual(earlierReadings('08-01', corrections['11-03'].current), [])
})

test('The index can be scanned before a prediction without exposing the result headings', () => {
  for (const [code, [full, preview]] of Object.entries(futureHeadings)) {
    const [id, section] = code.split('#')
    const i = +section - 1
    const text = source(id)
    assert.equal(text.chapters[i].title, full, code)
    assert.notEqual(preview, full)
    assert.equal(indexTitle(id, full, i, i - 1), preview)
    assert.equal(indexTitle(id, full, i, i), full)
    assert.equal(indexTitle(id, 'Older recording', i, i - 1), 'Older recording')
  }
  assert(!source('01-04').chapters[0].title.includes('late'))
  assert(!source('04-02').chapters[3].description.includes('hold the left end down'))
  assert(!source('08-01').title.includes('disappears'))
  assert(!source('12-02').title.includes('disagree'))
})

test('A camera state, bracket depth and general lab draft cannot impersonate one another', async () => {
  const r = await loadRig('06-03')
  const camera = source(r.id).chapters[0].decision!
  const bracket = source(r.id).chapters[9].decision!
  const bench = {
    values: r.defaults,
    baseline: null,
    baselineTitle: '',
    view: 'machine',
    t: 0.29,
    explode: 0,
    azimuth: 24,
  }
  assert(usableScene(r, camera, r.defaults))
  assert(usableScene(r, bracket, 18))
  assert(!usableScene(r, bracket, 25))
  assert(!usableScene(r, camera, 18))
  assert(!usableScene(r, bracket, r.defaults))
  assert(!usableScene(r, camera, bench))
  assert(!usableScene(r, camera, { ...r.defaults, position: 2 }))
  assert(!validInputs(r, { position: NaN }))
  assert(!validInputs(r, { angle: 30 }))
  const standard = await loadRig('04-02')
  const shot = source(standard.id).chapters[3].decision!
  assert(usableScene(standard, shot, { ...bench, values: standard.defaults }))
  assert(!usableScene(standard, shot, { ...bench, values: { position: 500 } }))
  assert(!usableScene(standard, shot, { ...bench, values: standard.defaults, baseline: { load: -1 } }))
  assert(!usableScene(standard, shot, 18))
})
