import assert from 'node:assert/strict'
import { statSync, readFileSync } from 'node:fs'
import {loadImage} from '@napi-rs/canvas'
import type { Film, FilmInventory } from './types'
import { assertId, captions, FPS, mediaRoot, readJson, screenplay, sha } from './production'
import {checkClaims} from './art/general'
import {fractionAtCut,type Episode} from './storyboard'
import {readEdition} from '../src/views/companionState'
import {loadRig} from '../src/rigs/index'

/** Verify the edit against the spoken source before spending any time on frames.
 * Each scripted line must be present within its chapter. Effect captions are
 * independent of the spoken lines and are checked on their own clock. */
export function checkNarration(film:Film,episode:Episode){
  assert.equal(film.id,episode.id)
  assert.equal(film.title,episode.title)
  assert.ok(film.duration>=120&&film.duration<=300,'Review film length '+film.duration)
  assert.ok(Math.abs(film.duration*FPS-Math.round(film.duration*FPS))<.014)
  assert.equal(film.chapters.length,episode.scenes.length)
  assert.ok(film.chapters.length>=5&&film.chapters[0].time===0)
  assert.equal(film.decisions.length,episode.scenes.filter(s=>s.decision).length)
  assert.ok(film.decisions.length>=2)
  assert.ok(film.cues.length>=20)
  captions(film.cues)
  let previous=0
  for(const c of film.cues){
    assert.ok(c.end<=film.duration)
    assert.ok(c.start-previous<5,'Unexpected narration gap at '+c.start+' in '+film.id)
    assert.ok(c.text.length>=2&&c.text.length/(c.end-c.start)<30,'Fast or empty caption '+c.text)
    previous=c.end
  }
  assert.ok(film.duration-previous<5)
  const effects=film.cues.filter(c=>c.text.startsWith('['))
  assert.equal(effects.length,episode.sounds?.length??0)
  for(const sound of episode.sounds??[]){
    const c=effects.find(q=>q.start===sound.at)
    assert.ok(c&&Math.abs(c.end-c.start-sound.duration)<.001&&c.text.endsWith(']'))
  }
  for(const [i,scene] of episode.scenes.entries()){
    const chapter=film.chapters[i],start=chapter.time,end=film.chapters[i+1]?.time??film.duration
    assert.ok(start<end)
    assert.equal(chapter.title,scene.title)
    assert.equal(chapter.description,scene.description)
    if(scene.duration!==undefined)assert.ok(Math.abs(end-start-scene.duration)<.001)
    const cues=film.cues.filter(c=>c.start>=start&&c.start<end)
    assert.ok(cues.every(c=>c.end<=end),'Cue crosses chapter boundary at '+end)
    const words=cues.filter(c=>!c.text.startsWith('['))
    assert.deepEqual(words.map(c=>c.text),scene.lines.map(l=>typeof l==='string'?l:l.text),film.id+' '+chapter.title)
    for(const [j,line] of scene.lines.entries()){
      if(typeof line!=='string'&&line.at!==undefined)assert.ok(Math.abs(words[j].start-start-line.at)<.001)
    }
    const handoff=scene.decision,d=film.decisions.find(d=>d.time>=start&&d.time<end)
    if(!handoff){assert.ok(!d);continue}
    assert.ok(d&&d.time<=d.resume&&d.resume<=end&&d.resume<film.duration)
    assert.equal(d.id,episode.id+'-'+handoff.kind+'-'+(i+1))
    assert.equal(d.kind,handoff.kind)
    assert.equal(d.prompt,handoff.prompt)
    assert.equal(d.camera,handoff.camera)
    assert.deepEqual(d.preset,handoff.preset)
    assert.equal(d.fraction,fractionAtCut(scene))
    assert.ok(Math.abs(d.time-(handoff.at===undefined?end-.62:start+handoff.at))<.001)
    assert.ok(Math.abs(d.resume-(handoff.resume===undefined?end:start+handoff.resume))<.001)
    assert.ok(!cues.some(c=>c.start<d.resume&&c.end>d.time),'Question cuts through a caption at '+d.time)
  }
}

/** Validate a static publication without needing the local render cache or the speech model. */
export async function checkMetadata(entry:FilmInventory,directory=mediaRoot) {
  const {id,version}=entry
  assertId(id)
  const base=directory+'/'+id
  const film=readJson<Film>(base+'.json')
  readEdition(film,id,'/',entry)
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
  assert.equal(entry.fps,FPS)
  assert.equal(entry.frames,Math.round(entry.fps*film.duration))
  assert.ok(entry.bytes>film.duration*10000)
  assert.ok(entry.averageDb> -38&&entry.averageDb< -10)
  assert.ok(entry.peakDb> -13&&entry.peakDb< -.2)
  assert.ok(entry.keyframes>=Math.ceil(entry.duration/2)&&entry.maxKeyframeInterval<=2)
  assert.equal(film.cues.length,entry.cues)
  assert.equal(captions(film.cues),readFileSync(base+'.vtt','utf8'))
  assert.equal(film.chapters.length,entry.chapters)
  const rig=await loadRig(id)
  const script=await screenplay(id)
  checkNarration(film,script)
  checkClaims(script,rig)
  assert.equal(film.decisions.length,entry.decisions)
  for (const decision of film.decisions) {
    assert.ok(decision.prompt.length>10&&decision.camera.length>0)
    const normalized=rig.normalize(decision.preset)
    for(const key of Object.keys(normalized))assert.equal(normalized[key],decision.preset[key],id+' preset missing '+key)
    rig.solve(normalized,decision.fraction)
  }
  return film
}
