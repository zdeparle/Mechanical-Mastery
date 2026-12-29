import test from 'node:test'
import { strict as assert } from 'node:assert'
import { readingRun, savedRunPath, surfaceFor } from '../../src/core/surfaces'
import { validKey } from '../../src/core/records'

test('the saved reading keeps its playback fraction across the shelf, lab and explanation', () => {
  const from = (url: string) => new URL(url, 'https://example.test').searchParams
  for (const route of [
    '/watch/02-03?mode=read&chapter=4',
    '/today/session?plan=testcase',
    '/practice/fault?case=s02-03',
    '/mistakes',
    '/session/earlier',
  ]) {
    for (const id of ['old.2', 'a-run-with-a-longer-id', 'z'.repeat(153)]) {
      const view = { id, skill: '02-03', route, time: 1 }
      const href = savedRunPath(view)
      assert.equal(href, '/lab/02-03?run=' + id + '&at=reading')
      const lab = surfaceFor(view.skill, from(href), 'lab')
      assert.equal(lab.source, 'replay')
      assert.equal(lab.replay, id)
      assert(validKey(lab.key))
      const lesson = surfaceFor(view.skill, from(lab.guided('explain')), 'lesson')
      assert.equal(lesson.workshop, href)
      assert.equal(lab.key, lesson.key)
      assert.notEqual(lab.key, surfaceFor(view.skill, new URLSearchParams(), 'lab').key)
    }
  }
  for (const time of [0, 0.5, 0.999]) assert(readingRun({ time }))
  assert(!readingRun({ time: 1 }))
  assert(!readingRun({ time: 1, route: '/lesson/06-03', success: false }))
  assert(!readingRun({ time: 0.5, success: true }))
  assert(!readingRun({ route: '/lesson/06-03' }))
  for (const id of ['../other', 'one&next', 'a'.repeat(154), '', 'a/b']) {
    assert.equal(surfaceFor('03-01', new URLSearchParams({ run: id }), 'lab').replay, '')
  }
})
