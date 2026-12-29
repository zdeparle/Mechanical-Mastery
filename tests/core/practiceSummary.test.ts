import test from 'node:test'
import assert from 'node:assert/strict'
import {registerHooks} from 'node:module'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {getItem} from '../../src/bank'
import {vault} from '../../src/core/vault'
import {type Attempt} from '../../src/core/study'
import {response,type Sheet} from '../../src/core/sheets'
import {followUps} from '../../src/core/practiceSummary'
import {answer,at,record} from '../recovery/examples'

function finished(...rows:Attempt[]):Sheet{
  return {
    id:'reviewing',version:2,title:'From the notebook',form:'A',kind:'repair',
    started:at(1),deadline:0,finished:at(1.1),index:rows.length-1,review:false,
    origin:'',returnTo:'/mistakes',
    questions:rows.map(a=>({...response(a.item),first:a,graded:a,answer:a.answer,
      confidence:a.confidence,hints:a.hints,reveal:a.reveal,tries:a.try}))
  }
}

test('a later skill can keep its interval even when the first skill has no review due',async()=>{
  const early=answer(await getItem('01-02','apply'),1,{activity:'repair',question:'reviewing-0'})
  const base=[answer(await getItem('04-01','apply'),0),answer(await getItem('04-01','concept'),0.1)]
  const problem=await getItem('04-01','mixed')
  for(const help of [{hints:1},{reveal:true},{confidence:'guess' as const}]){
    const assisted=answer(problem,1,{...help,activity:'repair',question:'reviewing-1'})
    const sheet=finished(early,assisted)
    const rows=[...base,early,assisted]
    const plan=followUps(sheet,record(rows,1.2))
    assert.deepEqual(plan,{multiple:true,postponed:[{skill:'04-01',day:assisted.day+1,due:false}],repairs:[]})
    assert.equal(followUps(sheet,record(rows,2)).postponed[0].due,true)
    const later=answer(await getItem('04-01','exit'),2)
    assert.deepEqual(followUps(sheet,record([...rows,later])).postponed,[])
    sheet.questions[1].revision=1
    assert.deepEqual(followUps(sheet,record(rows)).postponed,[])
  }
  const clean=answer(problem,1,{activity:'repair',question:'reviewing-1'})
  assert.deepEqual(followUps(finished(early,clean),record([...base,early,clean])).postponed,[])
})

test('show only unresolved misses on the current version of this sheet, once per skill',async()=>{
  const first=answer(await getItem('03-02','concept'),1,{activity:'repair',question:'reviewing-0',hints:1})
  const prior=answer(await getItem('03-02','apply'),0,{error:0})
  const a=answer(await getItem('04-01','apply'),1,{activity:'repair',question:'reviewing-1',error:0})
  const b=answer(await getItem('06-03','apply'),1.01,{activity:'repair',question:'reviewing-2',error:0})
  const c=answer(await getItem('04-01','debug'),1.02,{activity:'repair',question:'reviewing-3-v1',error:0})
  const history=[prior,first,a,b,c]
  const sheet=finished(first,a,b,c)
  assert.deepEqual(followUps(sheet,record(history)).repairs,['06-03'])
  sheet.questions[3].revision=1
  assert.deepEqual(followUps(sheet,record(history)).repairs,['06-03','04-01'])
  const solved=answer(await getItem('06-03','mixed'),2)
  assert.deepEqual(followUps(sheet,record([...history,solved])).repairs,['04-01'])
})

test('the saved summary links to the affected topic without recording a new attempt',async t=>{
  const hooks=registerHooks({load(url,context,next){
    if(url.endsWith('.css'))return {shortCircuit:true,format:'module',source:''}
    return next(url,context)
  }})
  const local=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  Object.defineProperty(globalThis,'localStorage',{value:undefined,configurable:true})
  t.after(()=>{
    hooks.deregister()
    if(local)Object.defineProperty(globalThis,'localStorage',local)
    else Reflect.deleteProperty(globalThis,'localStorage')
  })
  const {Session}=await import('../../src/views/Session')
  const first=answer(await getItem('03-02','mixed'),1,{activity:'repair',question:'reviewing-0'})
  const miss=answer(await getItem('04-01','apply'),1.01,{activity:'repair',question:'reviewing-1',error:0})
  const due=answer(await getItem('06-03','debug'),1.02,{activity:'repair',question:'reviewing-2',hints:1})
  const earlier=[answer(await getItem('06-03','concept'),0),answer(await getItem('06-03','apply'),0.1)]
  const s=finished(first,miss,due)
  for(const r of [...earlier,first,miss,due])assert(vault.put('answer:'+r.id,r))
  assert(vault.put('sheet:'+s.id,s))
  const before=vault.evidenceSnapshot()
  const page=renderToStaticMarkup(createElement(Session,{id:s.id}))
  assert.match(page,/href="\/repair\/04-01">Revisit Moments and couples/)
  assert.match(page,/Bending stress and deflection<\/strong>.*Your review stays at the same interval/)
  assert.match(page,/href="\/review\/06-03"/)
  assert.doesNotMatch(page,/href="\/repair\/03-02"/)
  assert.equal(vault.evidenceSnapshot(),before)
})
