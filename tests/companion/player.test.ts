import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import type {Film} from '../../media/types'
import {
 acknowledge,bookIndex,chapterIndex,clipRoute,crossed,cueIndex,enterFilm,none,
 readEdition,readManuscript,replayAt,responseKey
} from '../../src/views/companionState'
import {loadRig} from '../../src/rigs'
import {skills} from '../../src/course/catalog'

const film:Film={
 id:'06-03',version:'abcdef1234567890',asset:'06-03-abcdef1234567890.mp4',title:'Timing test',
 poster:'/films/06-03.webp',captions:'/films/06-03.vtt',duration:30,credit:'Test',
 chapters:[0,10,20].map(time=>({time,title:'Section '+time,description:'A lab.'})),
 decisions:[4,13,28].map(time=>({time,resume:time+1,id:'decision-'+time,camera:'diagram',kind:'predict',preset:{edge:0},prompt:'Predict how the carriage moves.'})),
 cues:[0,5,10,14,20,29].map(start=>({start,end:start+1,text:'A cue.'})),
}
test('Every written chapter carries an accessible description and a usable numeric lab preset',async()=>{
 for(const skill of skills){
  const id=skill.id
  const m=readManuscript(JSON.parse(readFileSync('public/films/'+id+'.read.json','utf8')),id)
  const r=await loadRig(id)
  for(const scene of m.chapters){
   const frame=scene.decision??scene.figure
   assert.ok(frame,id+' '+scene.title)
   assert.ok(scene.description.length>5&&scene.lines.length)
   assert.ok(['studio','machine','diagram'].includes(frame.camera))
   const q=r.solve(frame.preset,frame.fraction??1)
   assert.ok(q.metrics.length&&q.metrics.every(m=>Number.isFinite(m.value)))
  }
 }
})
test('Playback crosses each unanswered stop once, with no backward or zero-length crossings',()=>{
 const [one,two,three]=film.decisions
 assert.deepEqual(crossed(film,0,4),[one])
 assert.deepEqual(crossed(film,4,4.99),[])
 assert.deepEqual(crossed(film,28,0),[])
 assert.deepEqual(crossed(film,0,30,d=>d.id===two.id),[one,three])
 assert.deepEqual(crossed(film,one.resume,12.99),[])
 assert.deepEqual(crossed(film,one.resume,13.01),[two])
})
test('Revising an observation keeps its first wording and preserves a lab capture on a second visit',()=>{
 const first=acknowledge({...none,answer:'  center  '})
 const applied=acknowledge(first,{edge:1,position:.5},.7)
 const revised=acknowledge({...applied,answer:'center for the fixed span'})
 assert.equal(revised.original,'center');assert.equal(revised.answer,'center for the fixed span')
 assert.equal(revised.fraction,.7);assert.deepEqual(revised.values,{edge:1,position:.5})
 assert.equal(acknowledge(revised).original,'center')
 assert.notEqual(responseKey(film.id,film.version,1),responseKey(film.id,'new',1))
})
test('Navigation treats chapter boundaries and caption intervals independently',()=>{
 assert.equal(chapterIndex(film.chapters,9.999),0);assert.equal(chapterIndex(film.chapters,10),1)
 assert.equal(cueIndex(film,0),0);assert.equal(cueIndex(film,1),-1)
 assert.equal(cueIndex(film,29.9),5);assert.equal(cueIndex(film,30),-1)
 assert.equal(replayAt(film,20.6),10);assert.equal(replayAt(film,24.9),20)
})
test('The newest explicit deep link overrides a saved time and never runs beyond the edition',()=>{
 const place={time:8,chapter:0}
 const lookup=(arg:string)=>enterFilm(new URLSearchParams(arg),film,place)
 assert.equal(lookup('').time,8);assert.equal(lookup('chapter=2').time,10)
 assert.equal(lookup('t=15.4&chapter=2').time,15.4)
 assert.equal(lookup('t=-10').time,0);assert.equal(lookup('t=200').time,30)
 assert.equal(lookup('t=Infinity').time,0)
 assert.equal(bookIndex(new URLSearchParams('chapter=888'),5),4)
})
test('Clip links preserve millisecond range and reject stale editions or invalid times',()=>{
 const route=clipRoute(film,2.29149,23.898)
 const entry=enterFilm(new URL(route,'https://example.org').searchParams,film)
 assert.deepEqual(entry.clip,{start:2.291,end:23.898})
 assert.throws(()=>clipRoute(film,5,4));assert.throws(()=>clipRoute(film,0,Infinity))
 const stale=enterFilm(new URLSearchParams('t=5&end=9&v=old'),film)
 assert.equal(stale.previous,true);assert.equal(stale.clip,undefined)
})
test('A released edition must match the catalog identity, asset and caption boundaries',()=>{
 const base='/films/'
 const parse=(f:Film)=>readEdition(f,film.id,base,film)
 assert.equal(parse(film).source,base+film.asset)
 assert.throws(()=>parse({...film,version:'new'}));assert.throws(()=>parse({...film,captions:'https://example.org/vtt'}))
 assert.throws(()=>parse({...film,asset:'../unexpected.mp4'}))
 assert.throws(()=>parse({...film,cues:[{start:1,end:.99,text:'Invalid'}]}))
 assert.throws(()=>parse({...film,decisions:[{...film.decisions[0],resume:30}]}))
 assert.throws(()=>readManuscript({id:'00-00'},'01-01'))
})
