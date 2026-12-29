import assert from 'node:assert/strict'
import {test} from 'node:test'
import {getItem,slots} from '../../src/bank'
import {skills} from '../../src/course/catalog'
import {guideFor} from '../../src/course/book'
import {loadRig} from '../../src/rigs'
import {loadMath,mathTitles} from '../../src/refresh/catalog'
import type {MathExercise} from '../../src/refresh/catalog'

const ids=skills.map(s=>s.id)
const all=async()=>Promise.all(ids.map(loadMath))

test('Forty-eight searchable titles point to matching independent exercises in twelve chapter imports',async()=>{
  assert.equal(ids.length,48)
  assert.deepEqual(Object.keys(mathTitles),ids)
  const records=await all()
  for(const key of ['title','connection','example','prompt','scale','hint','solution','verify'] as const){
    assert.equal(new Set(records.map(m=>m[key])).size,ids.length,key)
  }
  for(const m of records){
    assert.equal(m.title,mathTitles[m.id])
    assert.ok(m.title.length<=55)
    assert.ok(m.steps.length>=2)
    assert.ok(m.mistakes.length>=2)
    assert.ok(new Set(m.mistakes.map(([n])=>n)).size===m.mistakes.length)
    const text=[m.title,m.connection,m.example,...m.steps,m.prompt,m.scale,m.hint,
      ...m.mistakes.map(([,clue])=>clue),m.solution,m.verify]
    for(const line of text){
      assert.ok(line.trim().length>=20 && line.length<=260,m.id+' '+line)
      assert.doesNotMatch(line,/TODO|TBD|undefined|NaN|<script|^Correct!|Great job|you (forgot|confused|misread|assumed|mistook)|[:;]/i,m.id)
    }
    assert.ok(m.tolerance>=0 && m.tolerance<Math.abs(m.answer)/20)
    assert.ok(m.range[0]<m.answer && m.range[1]>m.answer)
    const numbers=[m.prompt,m.hint,m.scale].join(' ').replaceAll('−','-').match(/[+-]?\d+(?:\.\d+)?/g)
    assert.ok(numbers)
    assert.ok(!numbers.some(v=>Math.abs(Number(v)-m.answer)<=m.tolerance),'Answer in prompt or hint for '+m.id)
    const rig=await loadRig(m.id)
    const {label,url}=m.reference
    assert.equal(new URL(url).protocol,'https:')
    assert.ok(rig.sources.some(r=>r.label===label && r.url===url),m.id+' context must be a current lesson reference')
  }
})

test('The camera math move leaves the engineering fix undisclosed',async()=>{
  const m=await loadMath('06-03')
  assert.doesNotMatch(JSON.stringify(m),/turn the|rotat|stand (it|on)|narrow face|on edge|90°|16 times|16×|16-fold/i)
})

test('Unknown, path-like and prototype-looking keys never load a chapter',async()=>{
  for (const id of ['','00-01','06-00','06-05','13-02','06-03\n','06-03/01','../01','06-03:trial','constructor','__proto__','toString']){
    await assert.rejects(loadMath(id),RangeError)
  }
})

function phrases(text:string){
  const words=text.toLowerCase().match(/[a-z]+/g)??[]
  const fragments:string[]=[]
  for(let i=0;i+10<=words.length;i++) fragments.push(words.slice(i,i+10).join(' '))
  return fragments
}
function lines(m:MathExercise){
  return [m.example,...m.steps,m.connection,m.prompt,m.scale,m.hint,m.solution,m.verify,...m.mistakes.map(([,line])=>line)]
}
test('The new examples and practice avoid copied guide or assessment passages',async t=>{
  const examples=new Set((await all()).flatMap(m=>lines(m).flatMap(phrases)))
  const check=(line:string,id:string)=>{
    for(const phrase of phrases(line)) assert.ok(!examples.has(phrase),id+' repeats '+phrase)
  }
  let count=0
  for (const id of ids){
    const guide=await guideFor(id)
    assert.ok(guide)
    for (const line of [guide.finish.prompt,guide.example.brief,guide.setup.prompt]) check(line,id)
    for(const slot of slots){
      for(const form of ['A','B'] as const){
        for(const seed of [0,3,7]){
          const item=await getItem(id,slot,seed,form)
          check(item.stem,item.id)
          check(item.solution,item.id)
          count++
        }
      }
    }
  }
  t.diagnostic(count+' sampled forms and seeds checked for reused 10-word passages')
})
