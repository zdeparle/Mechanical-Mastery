import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { captions } from '../../media/production'
import type { Film, FilmManifest } from '../../media/types'
import { getItem } from '../../src/bank'
import { parseArchive } from '../../src/core/records'
import { answer } from '../recovery/examples'
import { archivedClip } from '../../src/views/filmHistory'
import {
  clipRequest, clipRoute, clipStamp, enterFilm, positionKey, responseKey, transcriptOf,
} from '../../src/views/companionState'

// Pin the published records independently of future additions to the archive.
// Each row is a chapter in f68b59a5, ordered from lesson 01 to 04.
const editions = `
50b2e4b143ce5136 2f52d9fa14f1feb4 a11d06dd2e0342ad 78265e72b1319419
eac30d9b10a61787 9aa966370aec7682 49a4cdfcdaae1ac9 fff960774b7eb65f
f6f0b7531460fbe9 4a1b483682152411 0b6c4e0dd2226ec3 43e8c96e75712aca
ad4a494f324eda47 8fe781560e7337eb 1e7ad4f75465831c 2c461856b61f6c06
f2505f1d39a24dbd cbf2144aca7c3ff8 370061e85eb069b1 aa1c1b426b1c02cc
cda0a8229aad40e3 21560ed6dc0cab7b 9b4e97c68dc7c1ef e205df27de69acea
7e9305a14de389bf 05dea26fa4ede572 c927b30e5a455757 20954b210937d5a2
f47c767eee7e72ae b4253eaf8d445751 de8eea30a0ec8945 26bc7a97c93e6e1c
83f3eb9376841d9f 0094a57dd20faa84 830ab3565670eb86 cf8f9fc848648e77
be447046e5870203 0636a23d99914fb8 d80dfc257894ac59 31d92f59990a45ea
60ef7dfc84dccee5 99ec1572e7be96a1 e7eab024a6f591f1 a36f052ba8dd8fb1
83ad3cf7727bfd1e 01bc3a4f70c77c3a fafa2b20693e143b 7528d4a5d3d27442
`.trim().split(/\s+/)
const params = (route: string) => new URLSearchParams(route.split('?')[1])
const original: Film = JSON.parse(readFileSync('src/course/recordings/06-03-9b4e97c68dc7c1ef.json', 'utf8'))

test('Each archived clip identifies the approved recording, exact caption bytes and original questions', async () => {
  const manifest: FilmManifest = JSON.parse(readFileSync('public/films/manifest.json', 'utf8'))
  const fingerprint = createHash('sha256')
  let stops = 0, cues = 0
  assert.equal(editions.length, 48)
  for (const [i, version] of editions.entries()) {
    const id = String(1 + Math.floor(i / 4)).padStart(2, '0') + '-0' + (1 + i % 4)
    const key = id + '-' + version
    const metadata = readFileSync('src/course/recordings/' + key + '.json', 'utf8')
    const vtt = readFileSync('public/recordings/' + key + '.vtt', 'utf8')
    fingerprint.update(key).update(metadata).update(vtt)
    const film: Film = JSON.parse(metadata)
    const start = 1.829, end = film.duration
    const route = clipRoute(film, start, end)
    const query = params(route)
    const archived = await archivedClip(id, clipRequest(query)!, '/__films/')
    assert(archived, key)
    assert.equal(archived.source, '/__films/' + key + '.mp4')
    assert.equal(archived.proof, false)
    assert.equal(archived.archive, route)
    assert.equal(archived.film.poster, '')
    assert.equal(archived.film.captions, '/recordings/' + key + '.vtt')
    assert.equal(captions(archived.film.cues), vtt)
    assert.deepEqual(archived.film.cues, film.cues)
    assert.deepEqual(archived.film.chapters, film.chapters)
    assert.deepEqual(transcriptOf(archived.film).chapters.flatMap(ch => ch.decision ?? []), film.decisions)
    assert.deepEqual(enterFilm(query, archived.film, {time: 50, chapter: 2}), {time: start, previous: false, clip: {start, end}})
    const live = manifest.films.find(entry => entry.id === id)
    if (live?.version === version) {
      // A second set of questions under the same asset key cannot be distinguished by an old link.
      assert.equal(live.metadataSha256, createHash('sha256').update(metadata).digest('hex'), key + ' needs a new version')
      assert.equal(live.webVttSha256, createHash('sha256').update(vtt).digest('hex'), key + ' needs a new version')
    }
    stops += film.decisions.length
    cues += film.cues.length
  }
  assert.deepEqual([stops, cues], [105, 1630])
  assert.equal(fingerprint.digest('hex'), 'a5d0fd882578b25c339ce159f9448ff661be490801cd72833c194eb8bf5fe67d')
})

test('An unknown pair, ambiguous query or invalid interval never supplies a historical source', async () => {
  const {id, version} = original
  const request = {version, start: 1.234, end: 2.345}
  for (const bad of ['06-02', '12-04', '00-00', 'constructor', '__proto__', '../06-03', 'https://invalid/06-03']) {
    assert.equal(await archivedClip(bad, request, '/known/'), null)
  }
  assert.equal(await archivedClip(id, {...request, version: '0000000000000000'}, '/known/'), null)
  assert.equal(await archivedClip(id, {...request, end: original.duration + 0.001}, '/known/'), null)
  for (const bad of ['t=1','end=2','t=&end=3','t=0&end=0','t=2&end=1','t=-1&end=3',
    't=1&end=4.9999','t=1e-3&end=2','t=0&end=NaN','t=3&end=Infinity',
    't=0&t=1&end=2','t=1&end=3&end=4','t=0&end=1&v='+version]) {
    assert.equal(clipRequest(new URLSearchParams(bad + '&v=' + version)), undefined, bad)
  }
  for (const bad of ['unknown', 'https://invalid/movie.mp4', '../' + version, version + '.mp4']) {
    assert.equal(clipRequest(new URLSearchParams({t:'1', end:'2', v:bad})), undefined)
  }
  for (const v of ['unknown', '0000000000000000', version + '&v=old']) {
    const query = new URLSearchParams('t=110&end=115&v=' + v)
    assert.deepEqual(enterFilm(query, original, {time:4, chapter:0}), {time:4, previous:true})
  }
})

test('Even a one-millisecond interval survives a minute boundary and keeps its own film clock', async () => {
  const route = clipRoute(original, 59.999, 60)
  const query = params(route)
  const restored = await archivedClip(original.id, clipRequest(query)!, '/known/')
  assert.equal(restored?.archive, route)
  assert.deepEqual(enterFilm(query, restored!.film).clip, {start:59.999, end:60})
  assert.deepEqual([clipStamp(59.999), clipStamp(60)], ['0:59.999', '1:00.000'])
  assert.equal(clipRequest(params(clipRoute(original, 0, .001)))?.start, 0)
})

test('An exported clip, both film responses, a notebook note and a graded attempt stay independent', async () => {
  const {id, version} = original
  const updated = 'deadbeef01234567'
  const route = clipRoute(original, 3.757, 5.819)
  const attempt = answer(await getItem(id, 'transfer'), 1)
  const content = {
    ['answer:' + attempt.id]: attempt,
    'clip:review': {id:'review', skill:id, start:3.757, end:5.819, version, route, title:'Check the roof'},
    'note:watch-06-03': {id:'watch-06-03', text:'A fixed roof rises.', route, title:'My note'},
    [positionKey(id, version)]: {time:5.819, chapter:1},
    [positionKey(id, updated)]: {time:21.012, chapter:2},
    [responseKey(id, version, 0)]: {answer:'At midspan.', original:'In the middle.', responded:true},
    [responseKey(id, updated, 0)]: {answer:'On the support.', responded:false},
  }
  const entries = Object.entries(content).map(([key,value],i) => ({key,value,at:i+1,rev:'v'+i}))
  assert.equal(entries.length, 7)
  assert.deepEqual(parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries})), entries)
})
