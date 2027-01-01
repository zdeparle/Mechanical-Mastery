import {test} from 'node:test'
import assert from 'node:assert/strict'
import {transferable,type Entry} from '../../src/core/records'
import {weeks} from '../../src/degree/editions'
import {investigations} from '../../src/degree/investigations'
import {labKey} from '../../src/degree/labs/record'
import {readiness} from '../../src/degree/readiness'
import {outcome,recordResponse} from '../../src/degree/entry/record'
import priorChecks from '../../src/degree/entry/archive/earlier.json'
import {recallSets} from '../../src/degree/returns'
import priorRecall from '../../src/degree/recall/archive/earlier.json'
import {pairedProblems} from '../../src/degree/connections/pairs'
import {publishedPair} from '../../src/degree/connections/record'
import {extended,earlierCases} from '../../src/degree/extended'
import {firstKey,practiceWork} from '../../src/degree/first'
import earlier from '../../src/degree/earlier.json'
import {previous,type EarlierPrompt} from '../../src/degree/previous'
import {evaluate,fresh,problemKey,record} from '../../src/degree/mark'
import {syntax} from '../../src/degree/paper'
import type {Exercise} from '../../src/degree/types'
import changes from './unit-word-editions.json'
import revised from '../recall/return-editions.json'
import editedCases from '../cases/edited.json'

type Change={before:string,after:string,unitInPrompt:string}
const stubs:Record<string,EarlierPrompt>=earlier

/** Reopen a real earlier storage slot, including a first check whose later
 * working copy has not synced yet. A new unit synonym cannot fill that slot. */
function originalSlot(key:string,slot:string,former:string[]|undefined,before:string,task:Exercise){
  assert(former?.includes(before),key)
  const old=slot.replace(/[0-9a-f]{12}(?=-q\d+$|$)/,before)
  assert(!stubs[slot]&&stubs[old]&&old!==slot,key)
  assert.equal(stubs[old].reason,'unitWords')
  assert.equal(stubs[old].prompt,task.prompt,key)
  assert.equal(stubs[old].math,task.math,key)
  assert(task.kind==='number')
  assert.equal(stubs[old].unit,task.unit,key)
  const supplied=task.value+' '+task.unit
  const receipt={key:firstKey(old),at:1,rev:'earlier',value:{submitted:supplied,first:'met'}}
  assert(transferable(receipt))
  const db={entry<T>(name:string){return name===receipt.key?receipt as Entry<T>:undefined}}
  assert.equal(practiceWork(db,slot),undefined)
  const archived=previous(db,slot,former)
  assert.equal(archived.length,1)
  assert.equal(archived[0].key,old)
  assert.equal(archived[0].value?.submitted,supplied)
  assert.equal(archived[0].value?.first,'met')
}

async function lookup(key:string,{before,after}:Change):Promise<Exercise>{
  const [kind,course,place,num]=key.split('/')
  const i=Number(num)-1
  assert.notEqual(before,after)
  if(kind==='weekly'){
    const row=weeks.find(w=>w.course===course&&w.id===place)!
    const task=(await row.read()).practice[i]
    const slot=problemKey(row,i),history=row.former?.[i+1]
    if(key==='weekly/diffeq/14/3'){
      // The later string has a new span and wave speed. The three editions
      // ask for the same frequency, but only the last two accept written units.
      assert.equal(row.problems[i],'99e36eca8c29')
      assert(history?.includes(after)&&history.includes(before))
      const second=stubs[slot.replace(row.problems[i],after)]
      assert.equal(second.reason,'prompt')
      assert.equal(task.kind,'number')
      if(task.kind!=='number')throw Error(key)
      assert.equal(task.value,3*40/(2*.8))
      assert.equal(task.value,3*45/(2*.9))
      assert.notEqual(second.prompt,task.prompt)
      originalSlot(key,slot,history,before,{...task,prompt:second.prompt})
    }else{
      assert.equal(row.problems[i],after)
      originalSlot(key,slot,history,before,task)
    }
    return task
  }
  if(kind==='data'){
    const row=investigations.find(w=>w.course===course&&w.week===place)!
    const task=(await row.read()).tasks[i]
    assert.equal(row.taskEditions?.[i+1],after)
    originalSlot(key,labKey(row,`q${i+1}`),row.former?.[i+1],before,task)
    assert.equal(labKey(row,'report'),'coursework:'+course+':'+place+':lab-'+row.edition+'-report')
    return task
  }
  if(kind==='readiness'){
    const index=Number(place.slice(6))-1
    const row=readiness.find(w=>w.course===course)!
    const old=priorChecks.find(w=>w.course===course&&w.index===index&&w.edition===before)!
    assert.equal(row.skills[index].edition,after)
    const task=(await row.read())[index].checks[i]
    assert.equal(old.checks[i].prompt,task.prompt,key)
    return task
  }
  if(kind==='recall'){
    const row=recallSets.find(w=>w.course===course)!
    const topic=row.items.find(t=>t.week===place)!
    const old=priorRecall.find(t=>t.course===course&&t.week===place&&t.edition===before)!
    const amendment=(revised as Record<string,{old:string,next:string}>)[course+'/'+place]
    if(amendment){
      assert.equal(amendment.old,after,key)
      assert.equal(amendment.next,topic.edition,key)
      assert(topic.prior?.includes(after),key)
    }else assert.equal(topic.edition,after)
    assert.equal(topic.anchor,old.anchor)
    assert(topic.prior?.includes(before),key)
    const task=(await row.read()).find(t=>t.week===place)!.checks[i]
    const prior=old.checks[i]
    // A second change to this pair can update the premise. Compare the
    // original and first written-unit editions before testing today's reader.
    const target=amendment?
      priorRecall.find(t=>t.course===course&&t.week===place&&t.edition===after)!.checks[i]:task
    assert.equal(target.prompt,prior.prompt,key)
    assert.equal('math' in target?target.math:undefined,'math' in prior?prior.math:undefined,key)
    assert('unit' in target&&target.unit&&task.kind==='number',key)
    assert.equal(target.unit.normalize('NFKC'),task.unit.normalize('NFKC'),key)
    return task
  }
  if(kind==='paired'){
    const row=pairedProblems.find(r=>r.to===course&&'from-'+r.from===place)!
    const old=publishedPair(row,before)!
    const field=i?'apply':'recall'
    const earlier=await old.read(),introduced=publishedPair(row,after)!
    const now={...await introduced.read()}
    delete now.drawings
    assert.deepEqual(now,{...earlier,[field]:{...earlier[field],unitWords:'v1'}})
    const active=(await row.read())[field]
    assert(active.kind==='number'&&active.unitWords==='v1',key)
    return active
  }
  assert.equal(kind,'extended')
  const [week,part]=place.split('-')
  assert(part==='main'||part==='transfer')
  const row=extended.find(r=>r.course===course&&r.week===week)!
  const old=earlierCases.find(r=>r.course===course&&r.week===week&&r.edition===before)!
  const earlier=await old.read(),now=await row.read()
  const revision=(editedCases.scores as Record<string,{before:string,after:string}>)[course+'/'+week]
  // The first written-unit edition may itself have become an archive.
  // Check the complete change that introduced the spelling, then check
  // the same question on the current sheet, including its feedback.
  let written=now
  if(row.edition!==after){
    assert.equal(revision.before,after,key)
    assert.equal(revision.after,row.edition,key)
    const stored=earlierCases.find(r=>r.course===course&&r.week===week&&r.edition===after)
    assert(stored,key)
    written=await stored.read()
  }
  const expected=structuredClone(earlier)
  Object.assign(expected[part].tasks[i],{unitWords:'v1'})
  assert.deepEqual(written,expected,key)
  assert.deepEqual(now[part].tasks[i],written[part].tasks[i],key)
  return now[part].tasks[i]
}

test('a written unit changes the scoring contract only on the new study edition',async()=>{
  assert.equal(Object.keys(changes).length,45)
  for(const [key,change] of Object.entries(changes)){
    const q=await lookup(key,change)
    assert(q.kind==='number'&&q.unitWords,key)
    assert(q.prompt.includes(change.unitInPrompt),key)
    const raw=q.value+' '+change.unitInPrompt
    const symbol=q.value+' '+q.unit
    const prior={...q}
    delete prior.unitWords
    assert.equal(evaluate(prior,raw).state,'invalid',key)
    assert(syntax(prior,raw),key)
    assert.equal(syntax(q,raw),'',key)
    assert.deepEqual(evaluate(q,raw),evaluate(prior,symbol),key)
    assert.equal(evaluate(q,raw).state,'correct',key)
    const draft={...fresh,entry:raw}
    assert.equal(record(draft,evaluate(prior,raw)),draft)
    assert.equal(record(draft,evaluate(q,raw)).submitted,raw)
    const reply={entry:raw,confidence:'sure' as const}
    assert.equal(recordResponse(prior,reply,false),undefined)
    assert.equal(outcome(q,recordResponse(q,reply,false)),'correct')
    assert.equal(outcome(q,recordResponse(q,reply,true)),'guided')
    assert.equal(outcome(q,recordResponse(q,reply,false,true)),'skip')
    for(const slip of q.slips??[]){
      const response=slip.value+' '+change.unitInPrompt
      const previousGrade=evaluate(prior,slip.value+' '+q.unit)
      assert.equal(previousGrade.state,'miss')
      assert.deepEqual(evaluate(q,response),previousGrade,key)
    }
  }
})
