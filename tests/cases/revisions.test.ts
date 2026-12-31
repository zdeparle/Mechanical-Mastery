import {test} from 'node:test'
import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'
import {earlierCases,extended} from '../../src/degree/extended'
import {answerGuide,evaluate,printedResult} from '../../src/degree/mark'
import {caseKey} from '../../src/degree/cases/record'
import type {Part} from '../../src/degree/cases/types'
import edits from './edited.json' with {type:'json'}
import thresholds from './thresholds.json' with {type:'json'}

test('revised two-part problems keep all prior response keys and only the reviewed fields change',async()=>{
  const names=new Set<string>()
  for(const [id,{before,after,drawings,edits:fields}] of Object.entries(edits.scores)){
    const row=extended.find(r=>r.course+'/'+r.week===id)!
    assert.equal(row.edition,after,id)
    const now=await row.read()
    assert.deepEqual(Object.keys(now.drawings??{}).sort(),[...drawings].sort(),id)
    for(const plate of Object.values(now.drawings??{})){
      assert(plate?.name.trim()&&plate.description.length>=32,id)
      assert(!names.has(plate.name),id+' '+plate.name)
      names.add(plate.name)
    }
    if(before===after)continue
    const old=earlierCases.find(r=>r.course+'/'+r.week===id&&r.edition===before)!
    assert(old,id)
    const past=await old.read()
    for(const slot of ['main','transfer','plan','rubric'] as const)assert.notEqual(caseKey(row,slot),caseKey(old,slot))
    const actual:Record<string,string[]>={}
    for(const part of ['main','transfer'] as const){
      assert.equal(now[part].tasks.length,past[part].tasks.length,id)
      for(const [i,task] of now[part].tasks.entries()){
        const from=past[part].tasks[i]
        const tag=part+'/'+(i+1)
        const fields=(t:object):Record<string,unknown>=>t as Record<string,unknown>
        const keys=[...new Set([...Object.keys(from),...Object.keys(task)])]
        const changed=keys.filter(k=>!isDeepStrictEqual(fields(task)[k],fields(from)[k])).sort()
        if(changed.length)actual[tag]=changed
        assert.equal(from.kind,task.kind,id+' '+tag)
        if(task.kind==='choice'&&from.kind==='choice'){
          assert.equal(task.correct,from.correct,id)
          assert.equal(task.options.length,from.options.length,id)
        }
        if(task.kind==='number'&&from.kind==='number'){
          const code=(part==='main'?'A':'B')+(i+1)
          const guarded=thresholds.find(r=>r.id===id&&r.tag===code)
          if(!guarded){
            const key=(q:typeof task)=>[q.unit,q.abs,q.rel,q.value,q.discrete,q.context,q.unitWords]
            assert.deepEqual(key(task),key(from),id+' '+tag)
          }
          for(const q of [task,from]){
            assert.equal(evaluate(q,printedResult(q)).state,'correct',id+' '+tag)
          }
        }
      }
    }
    assert.deepEqual(actual,fields,id)
  }
})

test('a limiting setting is distinct from a nearby estimate in each compatible unit',async t=>{
  const notes=new Set<string>()
  let equal=0,different=0,dimension=0
  for(const probe of thresholds){
    const {id,tag,value,unit}=probe
    const changes=edits.scores[id as keyof typeof edits.scores]
    const current=extended.find(r=>r.course+'/'+r.week===id)!
    const old=earlierCases.find(r=>r.course+'/'+r.week===id&&r.edition===changes.before)!
    const part:Part=tag[0]==='A'?'main':'transfer'
    const i=Number(tag.slice(1))-1
    const q=(await current.read())[part].tasks[i],was=(await old.read())[part].tasks[i]
    assert(q.kind==='number'&&was.kind==='number')
    assert.equal(q.value,value,id)
    assert.equal(q.unit,unit,id)
    assert.equal(q.abs,0,id)
    assert.equal(q.rel??0,0,id)
    assert.match(answerGuide(q),/exact/)
    const label=id+' '+tag
    for(const text of probe.accepted){
      assert.deepEqual(evaluate(q,text),{state:'correct',note:q.check},label+' '+text)
      const previous=label==='robotics/07 B1'&&text.endsWith('μm/s')?'invalid':'correct'
      assert.equal(evaluate(was,text).state,previous,label+' · previous '+text)
      equal++
    }
    for(const [index,text] of probe.oldPassNewMiss.entries()){
      assert.equal(evaluate(was,text).state,'correct',label+' · issued '+text)
      const response=evaluate(q,text)
      assert.equal(response.state,'miss',label+' '+text)
      if(q.limitFeedback&&index<2){
        const note:string=index?q.limitFeedback.above:q.limitFeedback.below
        assert.equal(response.note,note,label)
        assert(!notes.has(note),label)
        notes.add(note)
      }
      if(q.limitFeedback&&index===2)assert.match(response.note,/last digit/,label)
      different++
    }
    for(const text of probe.dimensionErrors){
      assert.equal(evaluate(q,text).state,'invalid',label+' '+text)
      dimension++
    }
    for(const s of q.slips??[])assert.deepEqual(evaluate(q,String(s.value)),{state:'miss',note:s.feedback},label)
  }
  t.diagnostic(equal+' valid inputs, '+different+' changed decisions, '+dimension+' wrong dimensions')
})
