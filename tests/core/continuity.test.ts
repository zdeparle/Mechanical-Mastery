import {test} from 'node:test'
import assert from 'node:assert/strict'
import {skills,chapters} from '../../src/course/catalog'
import {slots,getItem,scenarioId} from '../../src/bank'
import {assemble,chapterPlan,examPlan,finish,questionId,quizPlan,response} from '../../src/core/sheets'
import {assist,edit,gradePractice,openSheet,repairTarget,startSheet,variant} from '../../src/core/cards'
import {historyRows} from '../../src/core/shelf'
import {progress} from '../../src/core/study'
import {vault} from '../../src/core/vault'
import {parseArchive,transferable} from '../../src/core/records'

test('a repair replaces one problem, preserves other work and records a distinct first attempt',async()=>{
  const sheet=await startSheet(quizPlan('06-03'))
  const latest=()=>openSheet(sheet.id)!
  const current=()=>latest().questions[0]
  const original=questionId(sheet)
  const initial=scenarioId(current().item)
  const target=repairTarget(sheet)
  assist(latest(),true)
  assert.equal(historyRows().filter(a=>a.question===original).length,1)
  assert.equal(await variant(sheet.id,0,0),true)
  assert.notEqual(scenarioId(current().item),initial)
  assert.notEqual(questionId(latest()),original)
  assert.notEqual(repairTarget(latest()),target)
  assert.deepEqual(latest().questions.slice(1),sheet.questions.slice(1))
  assert.equal(await variant(sheet.id,0,0),false)
  assert.equal(edit(sheet,{hints:2}),undefined,'a stale editor must not change the new question')
  edit(latest(),{answer:current().item.key})
  gradePractice(latest())
  const a=current().graded!
  assert.equal(a.try,1)
  assert.equal(a.hints,0)
  assert.equal(a.question,questionId(latest()))
  assert.equal(progress('06-03',historyRows()).eligible.length,1)
  assert.ok(await variant(sheet.id,0,1))
  edit(latest(),{answer:current().item.key})
  gradePractice(latest())
  const entries=historyRows().filter(a=>a.question.startsWith(sheet.id))
  assert.equal(entries.length,3)
  assert.equal(new Set(entries.map(e=>e.id)).size,3)
  assert.equal(progress('06-03',entries).state,'In progress','all three attempts belong to one family')
  assert.ok(parseArchive(JSON.stringify(vault.export())).length>=4)
})

test('the account and import boundaries accept each authored family, complete form and correction',async()=>{
  const keep=(key:string,data:unknown)=>{
    const e=JSON.parse(JSON.stringify({key,rev:'one',at:100,value:data}))
    assert.ok(transferable(e),key+' '+JSON.stringify(data).slice(0,160))
  }
  const shape=await assemble(quizPlan('01-01'),[],'test-suite')
  for(const skill of skills)for(const slot of slots)for(const form of ['A','B'] as const){
    const item=await getItem(skill.id,slot,0,form)
    const q={...response(item),answer:item.key,flag:true}
    const sheet={...shape,questions:[q]}
    keep('sheet:test-suite',sheet)
    const attempt=finish(sheet,'test-session',shape.started+5000).rows[0]
    keep('answer:'+attempt.id,attempt)
    keep('sheet:test-suite',{...sheet,questions:[{...q,first:attempt,graded:attempt,tries:1}]})
  }
  for(const f of ['A','B'] as const)for(const plan of [examPlan(f),...chapters.map(c=>chapterPlan(c.id,f))]){
    const sheet=await assemble(plan,[],'full-test')
    for(const q of sheet.questions){q.answer=q.item.key;q.notes='Working notes'}
    keep('sheet:full-test',sheet)
    keep('submit:full-test',finish(sheet,'first-browser',sheet.started+60000))
  }
})
