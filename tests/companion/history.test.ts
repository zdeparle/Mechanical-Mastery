import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { corrections, earlierReading } from '../../src/course/readingHistory'
import type { Manuscript } from '../../media/types'

test('reader transfers are explicit pairs of non-assessed text revisions', () => {
  assert.equal(earlierReading('__proto__', 'read-invalid'), undefined)
  for (const [id, rule] of Object.entries(corrections)) {
    const current = JSON.parse(readFileSync('public/films/' + id + '.read.json', 'utf8')) as Manuscript
    assert.equal(
      rule.current,
      'read-' + current.version,
      id + ' needs an editorial check before carrying responses',
    )
    assert.notEqual(rule.current, rule.previous)
    assert.deepEqual(earlierReading(id, rule.current), rule)
    assert.equal(earlierReading(id, rule.previous), undefined)
    assert(current.version)
    assert.equal(earlierReading(id, current.version), undefined)
    for (const [index, label] of Object.entries(rule.prompts ?? {})) {
      const ch = current.chapters[Number(index) - 1]
      assert(ch.decision && ch.decision.prompt !== label)
    }
  }
})
