import {test} from 'node:test'
import assert from 'node:assert/strict'
import {captions,ids,inputs,metadata,productionFiles,proofMetadata,readJson,screenplay} from '../../media/production'
import {checkNarration} from '../../media/checks'
import {createCanvas} from '@napi-rs/canvas'
import {header,type Pen} from '../../media/art/pen'
import {checkClaims} from '../../media/art/general'
import {ask,diagram,fractionAtCut,type Episode,type Timeline} from '../../media/storyboard'
import type {Film,Manuscript} from '../../media/types'
import {readEdition} from '../../src/views/companionState'
import {loadRig} from '../../src/rigs'

test('typesetting a measurement preserves the case of each SI symbol',()=>{
  const c=createCanvas(1280,720).getContext('2d') as unknown as Pen
  const ink:string[]=[]
  c.fillText=(s:string)=>{ink.push(s)}
  for(const text of ['On edge   /   10 × 40 mm','Same 25 N·m moment   /   Common scales','Time marks every 0.10 s']){
    header(c,text,'Compare the markings')
    assert.equal(ink.at(-2),text)
  }
})

test('Both hidden-solution rail predictions draw the experiment at the exact checkpoint settings',async()=>{
  const e=await screenplay('06-01')
  const rig=await loadRig(e.id)
  const ctx=createCanvas(1280,720).getContext('2d') as unknown as Pen
  const probes=e.scenes.filter(s=>s.decision)
  assert.equal(probes.length,2)
  for(const scene of probes){
    const prompt=scene.decision!
    const shot=scene.shots.at(-1)!
    assert.equal(shot.cut.type,'detail')
    const draw=e.illustrations![shot.cut.name]
    assert.equal(typeof draw,'function')
    for(const p of [0,.2,.5,.75,1]){
      let calls=0
      draw(ctx,p,{...rig,draw(c,w,h,v,t,options){
        calls++
        assert.equal(c,ctx)
        assert.deepEqual([w,h,options?.view],[1280,720,prompt.camera])
        assert.deepEqual(rig.normalize(v),rig.normalize(prompt.preset))
        if(p===1)assert.equal(t,1)
        rig.draw(c,w,h,v,t,options)
      }},shot.set!)
      assert.equal(calls,1)
    }
  }
})

/** Deliberately artificial in-memory clock. Never use it as a recording length. */
function fixture(){
  const e:Episode={id:'01-02',title:'Unit test',poster:[0,.5],
    sounds:[{at:50.5,duration:1.5,effect:'motor'}],
    scenes:Array.from({length:5},(_,i)=>({
      title:'Test chapter '+i,description:'A test description to check the metadata during the edit.',
      lines:Array.from({length:6},(_,j)=>'A short test line '+i+' '+j+'.'),
      shots:[diagram(0,{angle:30},0,.55)],
      decision:(i===0||i===3)?ask('predict','Identify the direction of motion.',{angle:30},'diagram'):undefined
    }))}
  const scenes=e.scenes.map((s,i)=>({
    title:s.title,description:s.description,time:i*24,end:i*24+24,
    cues:s.lines.map((line,j)=>({start:i*24+j*4+.25,end:i*24+j*4+2.25,text:String(line)}))
  }))
  const sound={start:50.5,end:52,text:'[Carriage motor slows to a stop.]'}
  const t:Timeline={duration:120,scenes,cues:[...scenes.flatMap(s=>s.cues),sound].sort((a,b)=>a.start-b.start)}
  const version='aebb33f4b8131abf'
  return {e,t,version,f:metadata(e,t,version)}
}

test('An edit preserves cue text, chapter order, effect times and the model transport coordinate',()=>{
  const {e,t,version,f}=fixture()
  checkNarration(f,e)
  assert.equal(f.decisions[0].time,23.38)
  assert.equal(f.decisions[0].resume,24)
  assert.equal(f.decisions[0].fraction,.55)
  assert.equal(readEdition(f,f.id,'/films/',f).source,'/films/01-02-'+version+'.mp4')
  const local=proofMetadata(e,t,version)
  checkNarration(local,e)
  assert.equal(readEdition(local,f.id,'/__proofs/').source,'/__proofs/01-02.mp4')
  assert.throws(()=>readEdition(local,f.id,'/films/',f))
  const invalid=(change:(copy:Film)=>void)=>{
    const copy=structuredClone(f)
    change(copy)
    assert.throws(()=>checkNarration(copy,e))
  }
  invalid(x=>{x.cues[3].text='A different line.'})
  invalid(x=>{x.cues[5].end=24.1})
  invalid(x=>{x.cues=x.cues.filter(c=>!c.text.startsWith('['))})
  invalid(x=>{x.chapters.reverse()})
  invalid(x=>{x.decisions[0].preset.angle=90})
  invalid(x=>{x.decisions[0].time=22})
  invalid(x=>{x.decisions[1].fraction=0})
  invalid(x=>{x.duration=119.99})
})

test('WebVTT preserves milliseconds, wraps long lines and rejects unreadable intervals',()=>{
  const text='Read the smaller value on the left and compare both numbers in the upper row.'
  const vtt=captions([{start:.125,end:3.2,text},{start:59.9995,end:61.457,text:'A & B'}])
  assert.match(vtt,/00:00:00\.125 --> 00:00:03\.200/)
  assert.match(vtt,/00:01:00\.000 --> 00:01:01\.457/)
  assert.ok(vtt.includes('A &amp; B'))
  assert.equal(vtt.split('\n').slice(3,5).join(' '),text)
  assert.ok(vtt.split('\n').every(line=>line.length<=46))
  assert.throws(()=>captions([{start:0,end:1,text:'A'.repeat(60)}]))
  assert.throws(()=>captions([{start:2,end:2.0001,text}]))
  assert.throws(()=>captions([{start:0,end:2,text},{start:1,end:3,text}]))
  assert.throws(()=>captions([{start:0,end:2,text:'An embedded\n\ncue'}]))
})

test('Every decision preserves model time and every closing comparison carries both parameter sets',async()=>{
  const sources=new Set<string>()
  let questions=0,pairs=0
  for(const id of ids){
    const e=await screenplay(id),r=await loadRig(id)
    checkClaims(e,r)
    const m=readJson<Manuscript>('public/films/'+id+'.read.json')
    assert.equal(m.chapters.length,e.scenes.length)
    for(const [i,s] of e.scenes.entries()){
      const c=m.chapters[i]
      assert.deepEqual(c.lines,s.lines.map(l=>typeof l==='string'?l:l.text))
      const last=s.shots.at(-1)!
      if(s.decision){
        ++questions
        assert.equal(c.decision?.fraction,fractionAtCut(s))
        assert.equal(c.decision?.prompt,s.decision.prompt)
        assert.deepEqual(c.decision?.preset,s.decision.preset)
      }else if(last.cut.type==='compare'){
        ++pairs
        assert.deepEqual(c.figure?.preset,r.normalize(last.set??{}))
        assert.deepEqual(c.figure?.comparison?.preset,r.normalize(last.alternate!))
        assert.equal(c.figure?.comparison?.first,last.cut.a)
        assert.equal(c.figure?.comparison?.second,last.cut.b)
      }else if(last.cut.type==='trace'){
        assert.deepEqual(c.figure?.preset,r.normalize(last.set??{}))
      }else if(last.cut.type==='sweep'){
        const control=last.cut.control
        assert.equal(c.figure?.preset[control],last.cut.end??r.controls.find(k=>k.key===control)?.max)
      }
    }
    const files=productionFiles(id)
    assert.deepEqual(files.filter(p=>p.startsWith('media/episodes/')),['media/episodes/'+id+'.ts'])
    assert.ok(files.includes('media/render.ts')&&files.includes('media/voice.py'))
    assert.equal(files.includes('src/studio/dusk.ts'),id==='06-03')
    sources.add(inputs(id))
  }
  assert.equal(sources.size,48)
  assert.ok(questions>=2*ids.length&&pairs>0)
})

test('Numerical checks reject a nonfinite solver result even when the reference number is finite',async()=>{
  const script=await screenplay('01-01'),rig=await loadRig('01-01')
  assert.throws(()=>checkClaims(script,{...rig,solve(v,t){
    const result=rig.solve(v,t)
    return {...result,metrics:result.metrics.map(m=>({...m,value:NaN}))}
  }}),/NaN/)
})
