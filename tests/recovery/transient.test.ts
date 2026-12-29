import test from 'node:test'
import assert from 'node:assert/strict'
import {answerText,getItem,scenarioId,setupId,type Slot} from '../../src/bank'
import {assemble,canPreferRecheck,chapterPlan,examPlan,placementPlan,quizPlan,
  type Plan,type RecheckHint} from '../../src/core/sheets'
import {parseArchive,transferable} from '../../src/core/records'
import {type Attempt} from '../../src/core/study'
import {casebook,recheckPlan} from '../../src/recovery'
import {answer,at,record} from './examples'

const hint:RecheckHint={seed:2,form:'A'}
const plan=(slot:Slot='transfer',pref:RecheckHint=hint):Plan=>({
  kind:'repair',title:'Untimed recheck',minutes:3,timed:false,form:'A',
  items:[{skill:'01-01',slot,recheck:pref}]
})
const issue=(p:Plan,rows:Attempt[]=[])=>assemble(p,rows,'validation',at(9))
const ordinary=(p:Plan):Plan=>({...p,items:p.items.map(({recheck:_,...item})=>item)})

test('a direct recheck can revisit a camera calibration with new values and a different answer',async()=>{
  const miss=answer(await getItem('01-01','transfer'),0,{error:'inversion'})
  const rows=[miss]
  const check=await recheckPlan(casebook(record(rows)),rows)
  assert.ok(check)
  assert.equal(check.picks[0].relation,'task')
  assert.equal(check.picks[0].novelty,'variant')
  assert.deepEqual(check.plan.items[0],{skill:'01-01',slot:'transfer',recheck:hint})
  const fallback=(await issue(ordinary(check.plan),rows)).questions[0].item
  assert.notEqual(setupId(fallback),setupId(miss.item))
  const sheet=await issue(check.plan,rows)
  const item=sheet.questions[0].item
  assert.equal(setupId(item),setupId(miss.item))
  assert.notEqual(scenarioId(item),scenarioId(miss.item))
  assert.notEqual(item.key,miss.item.key)
  assert.equal(item.seed,2)
  assert.equal(item.form,'A')
  assert.equal(item.key,'18')
  assert.deepEqual(await issue(check.plan,rows),sheet)
  assert.equal(Object.hasOwn(sheet.questions[0],'recheck'),false)
  assert.doesNotMatch(JSON.stringify(sheet),/"recheck":/)
  const saved={key:'sheet:'+sheet.id,at:at(9),rev:'one',value:sheet}
  assert.ok(transferable(saved))
  assert.deepEqual(parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries:[saved]})),[saved])
  const correct=answer(item,2,{activity:'repair'})
  assert.equal(casebook(record([miss,correct]))[0].success?.id,correct.id)
})

test('a seed is only a preference and a stale solution, hint, prior attempt or device rollback takes precedence',async()=>{
  const original=await getItem('01-01','transfer')
  const target=await getItem('01-01','transfer',2)
  const miss=answer(original,0,{error:'inversion'})
  const request=plan()
  for(const addition of [
    answer(target,1),answer(target,1,{reveal:true}),answer(target,1,{hints:1,answer:''}),
    answer(original,1,{reveal:true}),answer(original,1,{hints:1,answer:''}),
    answer(target,20,{reveal:true}),answer(original,20,{reveal:true})
  ]){
    const rows=[miss,addition]
    assert.equal(canPreferRecheck(target,rows),false)
    const submitted=await issue(request,rows)
    assert.deepEqual(submitted,await issue(ordinary(request),rows))
    assert.notEqual(setupId(submitted.questions[0].item),setupId(target))
    const check=await recheckPlan(casebook(record(rows)),rows)
    assert.ok(check)
    if(addition.reveal||addition.hints)assert.equal(check.plan.items[0].recheck,undefined)
    const replacement=(await issue(check.plan,rows)).questions[0].item
    assert.notEqual(scenarioId(replacement),scenarioId(target))
    if(check.plan.items[0].recheck)assert.ok(canPreferRecheck(replacement,rows))
  }
  assert.equal(canPreferRecheck(target,[miss],[original]),false)
  const pair={...request,items:[request.items[0],request.items[0]]}
  await assert.rejects(issue(pair,[miss]),/family appears twice/)
})

test('a new number in the stem cannot force the same correct sentence or a reusable angular answer',async()=>{
  const area=await getItem('01-01','debug')
  const other=await getItem('01-01','debug',2)
  assert.notEqual(scenarioId(area),scenarioId(other))
  assert.equal(answerText(area,area.key),answerText(other,other.key))
  const rows=[answer(area,0,{error:'area-scale'})]
  assert.equal(canPreferRecheck(other,rows),false)
  const request=plan('debug')
  assert.deepEqual(await issue(request,rows),await issue(ordinary(request),rows))
  const check=await recheckPlan(casebook(record(rows)),rows)
  assert.ok(check)
  assert.deepEqual(check.plan.items[0].recheck,{form:'A',seed:10})
  assert.equal(check.picks[0].relation,'task')
  assert.equal(check.picks[0].novelty,'variant')
  const target=(await issue(check.plan,rows)).questions[0].item
  assert.notEqual(answerText(area,area.key),answerText(target,target.key))
  const seen=[...rows,answer(target,1,{reveal:true})]
  const stale=await recheckPlan(casebook(record(seen)).filter(entry=>entry.a.id===rows[0].id),seen)
  assert.ok(stale)
  assert.equal(stale.plan.items[0].recheck,undefined)
  assert.equal(stale.picks[0].relation,'related')
  assert.equal(stale.picks[0].novelty,'setup')
  const angle=await getItem('04-01','debug')
  const similar=await getItem('04-01','debug',3)
  assert.notEqual(scenarioId(angle),scenarioId(similar))
  assert.equal(canPreferRecheck(similar,[answer(angle,0,{error:0})]),false)
})

test('invalid seed and form hints have no effect and an item cannot be smuggled in through the hint',async()=>{
  const miss=answer(await getItem('01-01','transfer'),0,{error:'inversion'})
  const defaults=await issue(ordinary(plan()),[miss])
  for(const pref of [
    null,{},0,'A',...[-1,1.25,20,Infinity,NaN,Number.MAX_SAFE_INTEGER,'2',null].map(seed=>({seed,form:'A'})),
    ...['',0,'a','B ','C',null,undefined].map(form=>({seed:2,form}))
  ])assert.deepEqual(await issue(plan('transfer',pref as RecheckHint),[miss]),defaults)
  const trap={seed:2,form:'A',slot:'exam',skill:'04-01',key:'secret',item:await getItem('04-01','exam')}
  const sheet=await issue(plan('transfer',trap as RecheckHint),[miss])
  assert.deepEqual(sheet,await issue(plan(),[miss]))
  assert.doesNotMatch(JSON.stringify(sheet),/secret|04-01-exam/)
  const b=await issue(plan('apply',{seed:3,form:'B'}))
  const expected=await getItem('01-01','apply',3,'B')
  assert.equal(b.questions[0].item.form,'B')
  assert.equal(scenarioId(b.questions[0].item),scenarioId(expected))
})

test('placement and exam plans ignore the preference, while a repair refuses all four reserved pools',async()=>{
  for(const source of [placementPlan(),quizPlan('04-01'),chapterPlan('04','B'),examPlan('A'),
    ...(['review','mix','transfer'] as const).map(kind=>({...plan('apply'),kind}))]){
    const plain=ordinary(source)
    const modified={...plain,items:plain.items.map(item=>({...item,recheck:hint}))}
    assert.deepEqual(await issue(modified),await issue(plain))
  }
  for(const slot of ['diagnostic','test1','test2','exam'] as const){
    const malformed=plan(slot)
    assert.equal(canPreferRecheck(await getItem('01-01',slot),[]),false)
    await assert.rejects(issue(malformed),/practice or application/)
    await assert.rejects(issue(ordinary(malformed)),/practice or application/)
  }
})
