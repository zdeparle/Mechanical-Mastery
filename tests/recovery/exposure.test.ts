import test from 'node:test'
import assert from 'node:assert/strict'
import {answerText,getItem,grade,scenarioId,setupId,type Item,type Slot} from '../../src/bank'
import {familiarAnswer,assemble,canPreferRecheck,freshItem,recallPlan} from '../../src/core/sheets'
import {withPrior,type Attempt} from '../../src/core/study'
import {sameResponse} from '../../src/core/exposure'
import {casebook,recheckPlan,recheckSlots} from '../../src/recovery'
import {answer,at,record} from './examples'

// These 49 families used to reissue a known response as an independent
// check after the other setup had appeared. Keep the historical sample
// fixed even as new error rules and additional problems are authored.
const repeated=[
  ['debug','01-01 02-01 02-02 07-01 12-04'],
  ['mixed','01-02 02-01 02-02 02-03 02-04 03-01 03-03 04-03 04-04 05-01 05-02 05-03 06-01 06-02 06-03 06-04 07-01 07-02 07-03 07-04 08-02 09-01 09-02 10-04 11-01 11-02 11-03 11-04 12-03 12-04'],
  ['concept','01-04 02-02 03-02 08-01 09-01 09-04 10-01 10-03 10-04 11-01 12-03 12-04'],
  ['exit','02-01'],
  ['transfer','12-04']
] as const

async function sameKeyVersion(source:Item,slot:Slot){
  for(const form of ['A','B'] as const)for(let seed=1;seed<20;seed++){
    const next=await getItem(source.skill,slot,seed,form)
    if(scenarioId(next)===scenarioId(source)||setupId(next)!==setupId(source))continue
    if(answerText(source,source.key)===answerText(next,next.key))return next
  }
  throw Error('Review the saved response fixture for '+source.id)
}

test('all 49 known-answer variants stay out of the notebook queue after the alternate setup appears',async t=>{
  let count=0
  for(const [slot,keys] of repeated)for(const skill of keys.split(' ')){
    const source=await getItem(skill,slot),other=await getItem(skill,slot,0,'B')
    const variant=await sameKeyVersion(source,slot)
    assert.notEqual(setupId(other),setupId(source))
    assert.ok(sameResponse(source,variant),source.id)
    assert.ok(!sameResponse(source,other),source.id)
    for(const prior of ['solved','revealed','both revealed']){
      const a=answer(source,1,{error:0})
      const rows=[answer(other,0,{reveal:prior!=='solved'}),a]
      if(prior==='both revealed')rows.push(answer(source,1.1,{reveal:true,question:a.question,tries:2}))
      assert.equal(canPreferRecheck(variant,rows),false)
      const queue=casebook(record(rows)).filter(e=>e.a.id===a.id)
      const check=await recheckPlan(queue,rows)
      assert.ok(check)
      const issued=(await assemble(check.plan,rows,'actual',at(2))).questions[0].item
      assert.ok(recheckSlots.some(s=>s===issued.slot))
      assert.equal(familiarAnswer(issued,rows),false,source.id)
      assert.equal(check.picks[0].exposure,undefined)
      for(const activity of ['repair','review','lesson','mix','transfer'] as const){
        const later=answer(variant,2,{activity})
        assert.equal(withPrior(later,rows).prior,'question')
        // An older snapshot may have no prior flag or only know the setup.
        const saved=record([...rows,{...later,prior:activity==='lesson'?'setup':undefined}])
        assert.ok(!saved[skill].eligible.some(r=>r.id===later.id))
        assert.ok(!saved[skill].firsts.some(r=>r.id===later.id))
        assert.notEqual(casebook(saved).find(e=>e.a.id===a.id)?.status,'checked',source.id)
        assert.equal(saved[skill].independent,undefined)
      }
      count++
    }
  }
  assert.equal(count,147)
  t.diagnostic('49 families × 3 exposure histories × 5 routes to a later answer')
})

test('a calculation with a new result remains useful after a hint, even on a familiar setup',async()=>{
  const original=await getItem('01-01','transfer',2)
  const equal=await getItem('01-01','transfer',3,'B')
  const other=await getItem('01-01','transfer',0,'B')
  const missed=answer(original,0,{error:'inversion'})
  const history=[missed,answer(original,.1,{hints:1,answer:''}),answer(other,1,{reveal:true})]
  assert.ok(sameResponse(original,equal))
  const candidate=await freshItem({skill:'01-01',slot:'transfer',form:'B'},history,3)
  assert.equal(setupId(candidate),setupId(original))
  assert.notEqual(candidate.key,original.key)
  const success=withPrior(answer(candidate,2),history)
  assert.equal(success.prior,'setup')
  const e=record([...history,success])
  assert.equal(e['01-01'].eligible[0]?.id,success.id)
  assert.equal(casebook(e)[0].status,'checked')
  assert.equal(e['01-01'].newApplications.some(r=>r.id===success.id),false)
  assert.equal(canPreferRecheck(candidate,history),false,'never target a hidden result with a special preference')
})

test('a prior answer cannot close an entry through rollback, a missing legacy flag, or simultaneous help',async()=>{
  const old={...await getItem('01-01','debug')}
  delete old.setup
  const miss=answer(old,0,{error:0})
  const next=await getItem('01-01','debug',2)
  const history=[miss,answer(old,1,{reveal:true})]
  const success=answer(next,2)
  const legacy=record([success,...history])
  const entry=casebook(legacy)[0]
  assert.equal(entry.status,'open')
  assert.equal(entry.practice?.id,success.id)
  assert.equal(legacy['01-01'].repair?.id,miss.id)
  assert.equal(legacy['01-01'].dueDay,miss.day+1)
  const opened=answer(old,8,{reveal:true})
  const early=withPrior(success,[opened])
  assert.equal(early.prior,'question')
  for(const d of [3,9])assert.equal(record([opened,early],d)['01-01'].eligible.length,0)
  assert.equal(record([opened,success],9)['01-01'].eligible.length,1,'a later opening cannot undo an earlier independent answer')
  for(const id of ['a','zz']){
    const simultaneous={...opened,id,at:success.at,day:success.day}
    assert.equal(record([success,simultaneous])['01-01'].firsts.length,0)
  }
})

test('a recalled answer cannot supply the second passing family or move a scheduled review',async()=>{
  const first=await getItem('01-01','debug'),second=await getItem('01-01','debug',2)
  const a=answer(await getItem('01-01','apply'),0)
  const b=answer(first,1,{error:0})
  const reuse=answer(second,2,{activity:'repair'})
  const before=record([a,b])['01-01'],after=record([a,b,reuse])['01-01']
  assert.equal(after.independent,undefined)
  assert.deepEqual(after.families,before.families)
  assert.equal(after.reviewIndex,before.reviewIndex)
  assert.equal(after.dueDay,before.dueDay)
  const rows=[a,b]
  // Exhaust both the cube-volume calculations and the new area scale.
  // A fresh answer on either would remain useful in a review.
  for(let seed=0;seed<20;seed++){
    const v=await getItem('01-01','debug',seed,seed%2?'A':'B')
    rows.push(answer(v,1.1,{reveal:true}))
  }
  const area=await getItem('01-01','debug',10)
  assert.ok(!sameResponse(first,area))
  const freshPlan=recallPlan('01-01',record(rows))
  freshPlan.items[0].slot='debug'
  const fresh=(await assemble(freshPlan,rows,'fresh',at(2))).questions[0].item
  assert.equal(scenarioId(fresh),scenarioId(area))
  rows.push(answer(area,1.2,{reveal:true}))
  const plan=recallPlan('01-01',record(rows))
  plan.items[0].slot='debug'
  const issued=(await assemble(plan,rows,'review',at(2))).questions[0].item
  assert.notEqual(issued.slot,'debug')
  assert.ok(recheckSlots.some(s=>s===issued.slot))
})

test('compare answers by meaning inside a single setup and never by the grade tolerance alone',async()=>{
  const angle=await getItem('04-01','debug')
  const again=await getItem('04-01','debug',3)
  assert.ok(grade(angle,'150').correct)
  assert.ok(sameResponse(angle,again))
  const a=answer(angle,0,{answer:'150'})
  assert.equal(withPrior(answer(again,1),[a]).prior,'question')
  const first=await getItem('04-01','apply',3),near=await getItem('04-01','apply',6)
  assert.notEqual(first.key,near.key)
  assert.ok(grade(near,first.key).correct)
  assert.equal(sameResponse(first,near),false)
  assert.equal(record([answer(first,0),answer(near,1)])['04-01'].eligible.length,2)
  const m=await getItem('08-01','concept')
  assert.ok(m.kind==='multi'&&Array.isArray(m.key))
  assert.equal(sameResponse(m,{...m,key:m.key.toReversed()}),true)
  assert.equal(sameResponse(m,{...m,setup:'alternate'}),false)
  const o=await getItem('02-03','mixed')
  assert.ok(o.kind==='order'&&Array.isArray(o.key))
  assert.equal(sameResponse(o,{...o,key:o.key.toReversed()}),false)
  const w=await getItem('03-01','apply')
  assert.ok(w.kind==='fbd'&&Array.isArray(w.key))
  assert.ok(sameResponse(w,{...w,key:w.key.toReversed()}))
  const n=await getItem('02-02','apply')
  assert.ok(n.kind==='number')
  assert.equal(sameResponse(n,{...n,field:{...n.field,unit:'m'}}),false)
  assert.equal(sameResponse(n,{...n,id:'08-02-apply',skill:'08-02'}),false)
})

test('a depleted skill identifies a familiar answer before offering it as practice',async()=>{
  const skill='01-01',m=await getItem(skill,'debug'),variant=await getItem(skill,'debug',2)
  const first=answer(m,0,{error:0})
  const rows:Attempt[]=[first]
  const visited=new Set([scenarioId(m),scenarioId(variant)])
  for(const slot of recheckSlots)for(const form of ['A','B'] as const)for(let seed=0;seed<20;seed++){
    const item=await getItem(skill,slot,seed,form),q=scenarioId(item)
    if(visited.has(q))continue
    rows.push(answer(item,1,{reveal:true}))
    visited.add(q)
  }
  const plan=await recheckPlan(casebook(record(rows)),rows)
  assert.ok(plan)
  const item=(await assemble(plan.plan,rows,'exhausted',at(2))).questions[0].item
  assert.equal(scenarioId(item),scenarioId(variant))
  assert.equal(plan.picks[0].novelty,'variant')
  assert.equal(plan.picks[0].exposure,'answer')
  assert.match(plan.picks[0].why,/same answer.*practice.*cannot add first-try evidence/)
  const correct=answer(item,2,{activity:'repair'})
  assert.equal(casebook(record([...rows,correct]))[0].status,'open')
})
