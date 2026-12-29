import test from 'node:test'
import assert from 'node:assert/strict'
import {getItem} from '../../src/bank'
import {amend,assist,edit,gradePractice,openSheet,startSheet,unfinished} from '../../src/core/cards'
import {historyRows,record as save} from '../../src/core/shelf'
import {parseArchive} from '../../src/core/records'
import {evidenceFor} from '../../src/core/study'
import {vault} from '../../src/core/vault'
import {casebook,defaultFilters,direct,notebookLink,recheckPlan,recoverySummary} from '../../src/recovery'
import {answer,at} from './examples'

// Use the application’s sheet and grading functions against a process-local
// vault. No browser storage, account, network, fixtures or mock grades.
test('a saved set round-trips with distinct unaided, guided and guessed outcomes and preserves its return path',async t=>{
  const local=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  Object.defineProperty(globalThis,'localStorage',{value:undefined,configurable:true})
  t.after(()=>{
    if(local)Object.defineProperty(globalThis,'localStorage',local)
    else Reflect.deleteProperty(globalThis,'localStorage')
  })
  let now=at(7)
  t.mock.method(Date,'now',()=>++now)
  for(const [i,id] of ['04-01','06-03','11-03'].entries()) {
    save(answer(await getItem(id,'apply'),i,{error:0}))
  }
  const entries=casebook(evidenceFor(historyRows()))
  assert.equal(entries.length,3)
  const before=vault.evidenceSnapshot()
  const preview=await recheckPlan(entries,historyRows())
  assert.ok(preview)
  assert.equal(preview.picks.length,3)
  assert.ok(preview.picks.every(p=>direct(p.relation)))
  assert.equal(unfinished().length,0)
  const back=notebookLink({...defaultFilters,view:'open',includeResolved:true})
  const sheet=await startSheet({...preview.plan,returnTo:back})
  const read=()=>openSheet(sheet.id)!
  assert.equal(vault.evidenceSnapshot(),before)
  assert.equal(unfinished().filter(s=>s.origin===preview.plan.origin).length,1)
  assert.equal(read().deadline,0)
  assert.equal(read().returnTo,'/mistakes?view=open&resolved=1')
  assert.equal(read().questions.length,3)
  assert.ok(read().questions.every(q=>!q.first&&!q.graded&&!q.reveal&&!q.hints))
  assert.equal(historyRows().length,3)
  for(const [index,pick] of preview.picks.entries()){
    assert.equal(amend(sheet.id,{index}),true)
    const item=read().questions[index].item
    assert.equal(item.skill,pick.skill)
    if(index===1)assist(read(),false)
    assert.equal(edit(read(),{answer:item.key,confidence:index===2?'guess':'maybe'}),true)
    gradePractice(read())
    const result=read().questions[index]
    assert.ok(result.first?.grade.correct)
    assert.equal(result.first.id,result.graded?.id)
    assert.equal(result.first.activity,'repair')
    assert.equal(result.first.hints,index===1?1:0)
    assert.equal(result.first.confidence,index===2?'guess':'maybe')
    const version=vault.evidenceSnapshot()
    gradePractice(read())
    assert.equal(vault.evidenceSnapshot(),version)
  }
  assert.equal(amend(sheet.id,{finished:Date.now()}),true)
  assert.equal(unfinished().length,0)
  assert.equal(historyRows().length,7)
  const book=evidenceFor(historyRows())
  assert.equal(recoverySummary(book).checked,1)
  const results=casebook(book)
  for(const [i,pick] of preview.picks.entries()) {
    const entry=results.find(e=>e.a.id===pick.entry)!
    assert.equal(entry.status,i===0?'checked':'open')
    assert.equal(!!entry.success,i===0)
    if(i>0)assert.equal(entry.practice?.id,read().questions[i].first?.id)
  }
  const marked=preview.picks[0].entry
  const version=vault.evidenceSnapshot()
  assert.equal(vault.put('resolved:'+marked,true),true)
  assert.equal(vault.put('mistake-note:'+marked,'Check the assumptions and work it again.'),true)
  assert.equal(vault.evidenceSnapshot(),version)
  const saved=vault.export()
  assert.deepEqual(parseArchive(JSON.stringify(saved)),saved.entries)
  assert.equal(read().returnTo,back)
  const first=read().questions[0].first!
  assert.equal(casebook(book,new Set([marked])).find(e=>e.resolved)?.success?.id,first.id)
})
