import assert from 'node:assert/strict'
import { statSync, readFileSync } from 'node:fs'
import {loadImage} from '@napi-rs/canvas'
import type { Film, FilmInventory } from './types'
import { assertId, captions, mediaRoot, readJson, sha } from './production'
import {checkClaims} from './art/general'
import {screenplay} from './production'
import {loadRig} from '../src/rigs/index'

/** Validate a static publication without needing the local render cache or the speech model. */
export async function checkMetadata(entry:FilmInventory) {
  const {id,version}=entry
  assertId(id)
  const base=mediaRoot+'/'+id
  const film=readJson<Film>(base+'.json')
  assert.equal(film.id,id)
  assert.ok(film.title.length>3)
  assert.equal(film.version,version)
  assert.match(version,/^[a-f0-9]{16}$/)
  assert.equal(entry.sha256.slice(0,16),version)
  assert.equal(film.asset,id+'-'+version+'.mp4')
  assert.equal(film.asset,entry.asset)
  assert.equal(film.poster,'/films/'+id+'.webp')
  assert.equal(film.captions,'/films/'+id+'.vtt')
  assert.equal(entry.webVttSha256,sha(base+'.vtt'))
  assert.equal(entry.posterSha256,sha(base+'.webp'))
  assert.equal(entry.metadataSha256,sha(base+'.json'))
  assert.ok(statSync(base+'.webp').size>1500)
  const image=await loadImage(base+'.webp')
  assert.equal(image.width,960)
  assert.equal(image.height,540)
  assert.ok(film.credit.includes('Kokoro'))
  assert.equal(film.duration,entry.duration)
  assert.ok(film.duration>=120&&film.duration<=300)
  assert.equal(entry.width,1280)
  assert.equal(entry.height,720)
  assert.equal(entry.audioRate,48000)
  assert.equal(entry.frames,Math.round(entry.fps*film.duration))
  assert.ok(entry.bytes>film.duration*10000)
  assert.ok(entry.averageDb> -38&&entry.averageDb< -10)
  assert.ok(entry.peakDb> -13&&entry.peakDb< -.2)
  assert.ok(entry.keyframes>=Math.ceil(entry.duration/2)&&entry.maxKeyframeInterval<=2)
  assert.ok(film.cues.length>=20)
  assert.equal(film.cues.length,entry.cues)
  let t=0
  for (const cue of film.cues) {
    assert.ok(t<=cue.start&&cue.start<cue.end&&cue.end<=film.duration, JSON.stringify(cue))
    assert.ok(cue.start-t<5,'Unexpected narration gap near '+cue.start+' in '+id)
    assert.ok(cue.text.length>=2&&!/[<>]/.test(cue.text))
    assert.ok(cue.text.length/(cue.end-cue.start)<30,'Fast caption: '+cue.text)
    t=cue.end
  }
  assert.ok(film.duration-t<5)
  assert.equal(captions(film.cues),readFileSync(base+'.vtt','utf8'))
  assert.ok(film.chapters.length>=5)
  assert.equal(film.chapters.length,entry.chapters)
  assert.equal(film.chapters[0].time,0)
  for (const [i,chapter] of film.chapters.entries()) {
    const end=film.chapters[i+1]?.time??film.duration
    assert.ok(chapter.time<end&&chapter.title&&chapter.description.length>=35)
    assert.ok(film.cues.some(cue=>cue.start>=chapter.time&&cue.end<=end))
  }
  const rig=await loadRig(id)
  checkClaims(await screenplay(id),rig)
  assert.ok(film.decisions.length>=2)
  assert.equal(film.decisions.length,entry.decisions)
  assert.equal(new Set(film.decisions.map(d=>d.id)).size,entry.decisions)
  t=0
  for (const decision of film.decisions) {
    assert.ok(t<decision.time&&decision.time<=decision.resume&&decision.resume<film.duration,JSON.stringify(decision))
    assert.ok(decision.prompt.length>10&&decision.camera.length>0)
    assert.ok(!film.cues.some(c=>c.start<decision.time&&c.end>decision.time),'Decision interrupts speech in '+id)
    const normalized=rig.normalize(decision.preset)
    for(const key of Object.keys(normalized))assert.equal(normalized[key],decision.preset[key],id+' preset missing '+key)
    rig.solve(normalized)
    t=decision.resume
  }
  return film
}
