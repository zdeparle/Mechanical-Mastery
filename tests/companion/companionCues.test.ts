import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { skills } from '../../src/course/catalog'
import { validPayload } from '../../src/core/payload'
import { bookIndex, readingCue, readingIndex, readingRoute } from '../../src/views/companionState'

test('Every written section has a portable one-based cue and a compatible chapter fallback', () => {
  let count = 0
  for (const { id } of skills) {
    const { chapters } = JSON.parse(readFileSync('public/films/' + id + '.read.json', 'utf8'))
    for (const index of chapters.keys()) {
      const route = readingRoute(id, index)
      const { pathname, hash, searchParams } = new URL(route, 'https://example.invalid')
      assert.equal(pathname, '/watch/' + id)
      assert.equal(searchParams.get('mode'), 'read')
      assert.equal(bookIndex(searchParams, chapters.length), index)
      assert.equal(readingIndex(hash, chapters.length), index)
      const title = chapters[index].title
      assert(validPayload('bookmark:scene-' + id + '-' + index, { route, title }))
      assert(validPayload('journey', { id, route, name: title, minutes: 4, detail: title }))
      assert(validPayload('run:example-1', { id: 'example-1', skill: id, title, route, values: {}, time: 0.333 }))
      count++
    }
  }
  assert.equal(count, 298)
})

test('An in-page step preserves the entry query, supersedes an old cue and ignores invalid fragments', () => {
  const route = '/watch/04-02?chapter=2&mode=read'
  assert.equal(readingCue(route + '#scene-2', 3), route + '#scene-4')
  assert.equal(readingIndex('#scene-4', 6), 3)
  for (const hash of ['', '#scene-', '#scene-0', '#scene-07', '#scene--1', '#scene-7', '#scene-3#scene-4', '#other']) {
    assert.equal(readingIndex(hash, 6), undefined)
  }
})
