/** Audit and export the written course without a browser, speech runtime or media cache. */
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync } from 'node:fs'
import { loadRig } from '../src/rigs/index'
import type { Rig,Values } from '../src/rigs/types'
import { result,checkClaims } from './art/general'
import { fractionAtCut,type Episode,type Shot } from './storyboard'
import type { CompanionFigure,Manuscript } from './types'
import { available,captions,contentHash,ids,json,mediaRoot,save,screenplay } from './production'

function checkShot(rig:Rig,shot:Shot){
  const v=shot.set??{}
  const cut=shot.cut
  if(cut.type==='sweep'){
    const knob=rig.controls.find(c=>c.key===cut.control)
    assert.ok(knob&&!knob.options,'Expected a continuous control '+cut.control)
    const begin=cut.start??knob.min,end=cut.end??knob.max
    for(let i=0;i<=12;i++){
      const value=i===12?end:begin+(end-begin)*i/12
      result(rig,{...v,[cut.control]:value},cut.metric)
    }
  }
  if(cut.type==='compare'){
    assert.ok(shot.alternate&&cut.a!==cut.b)
    for(const preset of [v,shot.alternate])for(const t of [0,.5,1])result(rig,preset,cut.metric,t)
  }
  if(cut.type==='trace'){
    const plot=rig.solve(v).plots[cut.plot]
    assert.ok(plot,rig.id+' has no plot '+cut.plot)
    const traces=cut.series?.map(i=>plot.series[i])??plot.series
    assert.ok(traces.length>=1&&traces.length<=4)
    for(const trace of traces){
      assert.ok(trace&&trace.points.length&&trace.points.flat().every(Number.isFinite),'Missing or invalid series')
    }
  }
  if(cut.type==='machine'||cut.type==='diagram'){
    for(const t of [cut.start??0,cut.end??1])rig.solve(v,t)
  }
}

function validatePreset(id:string,rig:Rig,values:Values){
  const normalized=rig.normalize(values)
  for(const k of Object.keys(normalized)){
    assert.equal(values[k],normalized[k],id+' decision needs a value for '+k)
  }
  for(const k of Object.keys(values)){
    const extension=id==='06-03'&&['width','height'].includes(k)
    assert.ok(Object.hasOwn(normalized,k)||extension,id+' has no control named '+k)
  }
  rig.solve(values)
}

/** A plot, comparison or parameter sweep can end a written chapter. Retain
 * the illustrated values instead of reopening an earlier machine shot. */
function closingFigure(lesson:Episode,rig:Rig,index:number):CompanionFigure{
  if(lesson.id==='06-03'){
    const camera=[1,3,7].includes(index)?'studio':'diagram'
    return {camera,preset:rig.normalize({edge:+[3,7,8].includes(index)}),fraction:1}
  }
  const shots=lesson.scenes[index].shots
  const shot=shots.at(-1)!
  const cut=shot.cut
  let preset=rig.normalize(shot.set??{})
  if(cut.type==='compare'){
    const other=rig.normalize(shot.alternate!)
    return {camera:cut.view??'machine',preset,fraction:1,
      comparison:{first:cut.a,second:cut.b,preset:other}}
  }
  if(cut.type==='sweep'){
    const field=rig.controls.find(c=>c.key===cut.control)!
    preset=rig.normalize({...preset,[cut.control]:cut.end??field.max})
  }
  if(cut.type==='detail'&&!Object.keys(shot.set??{}).length){
    const prior=shots.findLast(s=>s.set&&Object.keys(s.set).length)
    if(prior)preset=rig.normalize(prior.set!)
  }
  const fraction=cut.type==='machine'||cut.type==='diagram'?cut.end??1:1
  return {camera:cut.type==='machine'||cut.type==='sweep'?'machine':'diagram',preset,fraction}
}

function textOnly(lesson:Episode,rig:Rig){
  const {id,title,scenes,poster}=lesson
  const pairs=scenes.filter(s=>s.decision)
  assert.ok(title&&scenes.length>=5)
  assert.ok(pairs.length>=2&&pairs[0].decision?.kind==='predict','Start with a prediction. Include a second decision.')
  assert.ok(scenes[poster[0]]&&poster[1]>=0&&poster[1]<=1)
  assert.equal(new Set(scenes.map(s=>s.title)).size,scenes.length)
  assert.ok(lesson.checks?.length&&lesson.checks.length>=2,'Check at least two numerical states')
  checkClaims(lesson,rig)
  for(const check of lesson.checks){
    assert.ok(Object.keys(check.expect).length>0)
    assert.ok(Object.values(check.expect).every(Number.isFinite))
    for(const k in check.set)assert.ok(Object.hasOwn(rig.defaults,k),'Unknown value in numerical check '+k)
  }
  let count=0,words=0,shots=0
  const chapters=scenes.map((scene,i)=>{
    assert.ok(scene.title.trim()&&scene.description.trim().length>=35)
    shots+=scene.shots.length
    scene.shots.forEach(s=>checkShot(rig,s))
    const lines=scene.lines.map((raw,j)=>{
      const line=typeof raw==='string'?{text:raw}:raw
      const text=line.text
      const spoken=line.spoken??text
      const prefix=id+' chapter '+(i+1)+' line '+(j+1)
      assert.ok(text.length&&text===text.trim()&&!/[<>]/.test(text),prefix+' invalid caption')
      assert.ok(!/[0-9%=°²³µ·×÷]/.test(spoken),prefix+' write out the pronunciation '+spoken)
      assert.ok(!/\s{2,}/.test(spoken),prefix+' double space')
      const speed=line.speed??scene.speed??.88
      assert.ok(speed>=.7&&speed<=1.22&&Number.isFinite(speed))
      assert.ok(line.pause===undefined||line.pause>=0&&line.pause<4)
      assert.ok(line.at===undefined||line.at>=0)
      captions([{start:0,end:1,text}]) // validate wrapping only, these times never leave this call
      words+=spoken.split(/\s+/).length
      count++
      return text
    })
    if(!scene.decision){
      const figure=closingFigure(lesson,rig,i)
      validatePreset(id,rig,figure.preset)
      rig.solve(figure.preset,figure.fraction)
      if(figure.comparison)validatePreset(id,rig,figure.comparison.preset)
      return {title:scene.title,description:scene.description,lines,figure}
    }
    assert.ok(i<scenes.length-1||scene.decision.resume!==undefined,id+' needs a response after the final decision')
    const {kind,prompt,preset,camera}=scene.decision
    validatePreset(id,rig,preset)
    assert.ok(prompt.trim().length>10&&camera.length)
    const fraction=fractionAtCut(scene)
    assert.ok(fraction>=0&&fraction<=1)
    return {title:scene.title,description:scene.description,lines,decision:{kind,prompt,preset,camera,fraction}}
  })
  assert.ok(count>=20,'Short lesson '+id)
  assert.ok(words>=225&&words<810,'Review the word count of '+id+' ('+words+')')
  assert.ok(rig.sources.length>0&&rig.sources.every(s=>s.label&&/^https:\/\//.test(s.url)),id+' needs source links')
  const manuscript:Manuscript={id,version:contentHash(json({id,title,chapters})).slice(0,16),title,chapters,
    credit:'Mechanical Mastery. Original explanation and examples. Numerical readings are model predictions.',
    sources:rig.sources.map(({label,url})=>({label,url}))}
  return {manuscript,words,shots,count,decisions:pairs.length,checks:lesson.checks.length}
}

const args=process.argv.slice(2)
const write=args.includes('--write')
const checkSaved=args.includes('--check')
const selection=args.filter(s=>!s.startsWith('--'))
const lessons=selection.length?selection:available()
for(const flag of args.filter(a=>a.startsWith('--')))assert.ok(['--write','--check','--all'].includes(flag),'Unknown option '+flag)
assert.ok(lessons.length&&! (write&&checkSaved))
if(args.includes('--all'))assert.deepEqual(lessons,ids)
if(write)mkdirSync(mediaRoot,{recursive:true})
const seen=new Map<string,string>()
let narration=0,questions=0,cases=0
for(const id of lessons){
  const lesson=await screenplay(id),rig=await loadRig(id)
  const {manuscript,words,shots,count,decisions,checks}=textOnly(lesson,rig)
  for(const ch of manuscript.chapters){
    for(const s of [ch.description,...ch.lines]){
      if(s.length<55)continue
      if(seen.has(s))throw Error('Repeated wording in '+id+' and '+seen.get(s)+' — '+s)
      seen.set(s,id)
    }
  }
  const dest=mediaRoot+'/'+id+'.read.json'
  if(write)save(dest,json(manuscript))
  if(checkSaved)assert.equal(readFileSync(dest,'utf8'),json(manuscript),id+' written companion changed')
  console.log(id+'  '+words+' words, '+count+' cues, '+shots+' shots, '+decisions+' decisions, '+checks+' numerical cases')
  narration+=words
  questions+=decisions
  cases+=checks
}
console.log(JSON.stringify({manuscripts:lessons.length,spokenWords:narration,decisionPoints:questions,numericalCases:cases}))
