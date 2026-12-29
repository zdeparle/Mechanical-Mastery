import test from 'node:test'
import assert from 'node:assert/strict'
import {registerHooks} from 'node:module'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {getItem,type Item} from '../../src/bank'
import {parseArchive,transferable} from '../../src/core/records'
import {vault} from '../../src/core/vault'
import {casebook,causes,defaultFilters,filterEntries,filterSummary,filtersFrom,notebookLink,views,
  type Entry,type Filters} from '../../src/recovery'
import {answer,at,record} from './examples'

test('return links restore only known chapter, possible cause, evidence and resolution filters',()=>{
  assert.equal(notebookLink(defaultFilters),'/mistakes')
  assert.equal(filterSummary(defaultFilters),'')
  assert.match(filterSummary({chapter:'04',cause:'direction',view:'certain',includeResolved:true}),
    /^Chapter 04 .*Direction, coordinates and reference values.*Marked certain.*Including resolved entries$/)
  assert.deepEqual(filtersFrom(new URLSearchParams('chapter=99&view=<script>&step=constructor&resolved=true&back=/other')),defaultFilters)
  for(const [view] of views)for(const cause of causes)for(const includeResolved of [true,false]){
    const f:Filters={chapter:'06',view,cause:cause.id,includeResolved}
    const route=notebookLink(f)
    assert.match(route,/^\/mistakes\?chapter=06&step=[a-z]+(&view=[a-z]+)?(&resolved=1)?$/)
    assert.deepEqual(filtersFrom(new URLSearchParams(route.split('?')[1])),f)
  }
})

test('filters combine and a personal mark changes visibility separately from the evidence filter',async()=>{
  const a=answer(await getItem('04-01','apply'),0,{error:'projection',confidence:'sure'})
  const b=answer(await getItem('04-01','debug'),1,{error:'projection'})
  const c=answer(await getItem('04-01','apply',1),2)
  const d=answer(await getItem('11-03','debug'),3,{error:0,confidence:'guess'})
  const m=await getItem('03-01','exit')
  const e=answer(m,4,{answer:(m.key as string[]).slice(0,1),hints:1})
  const f=answer(await getItem('01-03','test1'),11,{error:0,confidence:'sure'})
  const entries=casebook(record([a,b,c,d,e,f]),new Set([a.id]))
  const ids=(f:Partial<Filters>)=>filterEntries(entries,{...defaultFilters,...f}).map(e=>e.a.id)
  assert.deepEqual(ids({}),[f.id,e.id,d.id,b.id])
  assert.deepEqual(ids({chapter:'04',cause:'balance',view:'checked'}),[b.id])
  assert.deepEqual(ids({chapter:'04',cause:'balance',view:'checked',includeResolved:true}),[b.id,a.id])
  assert.deepEqual(ids({view:'repeated',includeResolved:true}),[b.id,a.id])
  assert.deepEqual(ids({view:'open'}),[e.id,d.id])
  assert.deepEqual(ids({view:'certain'}),[])
  assert.deepEqual(ids({view:'certain',includeResolved:true}),[a.id])
  assert.deepEqual(ids({view:'future'}),[f.id])
  assert.deepEqual(ids({view:'partial',cause:'unknown'}),[e.id])
  assert.deepEqual(ids({view:'practice'}),[e.id])
  assert.deepEqual(ids({view:'guess'}),[d.id])
  assert.deepEqual(ids({chapter:'10',cause:'direction'}),[])
})

test('a notebook mark leaves the next-day review in place and the due filter follows the skill clock',async()=>{
  const row=answer(await getItem('04-01','apply'),0,{error:'projection'})
  const due:Filters={...defaultFilters,view:'due',includeResolved:true}
  const resolved=new Set([row.id])
  const today=casebook(record([row],0),resolved)
  assert.equal(today[0].dueDay,row.day+1)
  assert.equal(filterEntries(today,due).length,0)
  const next=casebook(record([row],1),resolved)
  assert.equal(filterEntries(next,due)[0].a.id,row.id)
  assert.equal(next[0].dueDay,today[0].dueDay)
  assert.equal(filterEntries(next,{...due,includeResolved:false}).length,0)
  const later=casebook(record([row],-1),resolved)
  assert.equal(later[0].dueDay,undefined)
  assert.equal(filterEntries(later,due).length,0)
})

test('the original snapshots and saved annotations survive import without generating a replacement item',async()=>{
  const m:Partial<Item>=await getItem('04-01','apply')
  delete m.difficulty;delete m.purpose;delete m.setup
  m.stem='Saved wrench wording from the earlier edition.'
  const a=answer(m as Item,0,{answer:'30000 N mm'})
  const data=[
    {key:'answer:'+a.id,rev:'a',at:at(0),value:a},
    {key:'resolved:'+a.id,rev:'b',at:at(1),value:true},
    {key:'mistake-note:'+a.id,rev:'c',at:at(2),value:'I treated all of the pull as transverse.'}
  ]
  assert(data.every(transferable))
  for(const schema of [1,2]){
    const received=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries:data}))
    assert.deepEqual(received,data)
    const [entry]=casebook(record([received[0].value as typeof a]),new Set([a.id]))
    assert.equal(entry.a.item.stem,m.stem)
    assert.equal(entry.a.answer,'30000 N mm')
    assert.ok(entry.resolved)
    assert.equal(entry.status,'open')
  }
})

/** No browser, external service or media renderer is used. CSS is the
 * only import shim. The actual React components produce the markup. */
test('native labels, disclosure boundaries, original answers and empty states render without writing progress',async()=>{
  const hooks=registerHooks({load(url,context,next){
    if(url.endsWith('.css'))return {shortCircuit:true,format:'module',source:''}
    return next(url,context)
  }})
  const local=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  Object.defineProperty(globalThis,'localStorage',{value:undefined,configurable:true})
  try {
    const {Mistakes,RecordDetail}=await import('../../src/recovery/Mistakes')
    const page=()=>renderToStaticMarkup(createElement(Mistakes))
    const detail=(entry:Entry)=>renderToStaticMarkup(createElement(RecordDetail,{entry,back:'/mistakes',toggle:()=>{}}))
    assert.match(page(),/No mistakes recorded yet/)
    const m=await getItem('04-01','apply')
    const a=answer(m,0,{answer:'30 Nm',confidence:'sure'})
    const b=answer(m,1,{answer:'−15 N·m',tries:2,question:a.question})
    const c=answer(await getItem('11-03','apply'),2,{error:0})
    const rows=[a,b,c]
    for(const row of rows)vault.put('answer:'+row.id,row)
    const [,,first]=casebook(record(rows)),before=JSON.stringify(vault.export().entries)
    const markup=page()
    for(const name of ['Chapter','Possible cause','Evidence'])assert.ok(markup.includes('<label class="field">'+name+'<select'))
    assert.match(markup,/type="checkbox"\/>Include resolved entries/)
    assert.match(markup,/role="status" aria-atomic="true"/)
    assert.match(markup,/3 entries found out of 3/)
    assert.equal(markup.match(/<details/g)?.length,3)
    assert.equal(markup.match(/<summary>/g)?.length,3)
    assert.doesNotMatch(markup,/30 Nm|Worked answer|the whole pull were perpendicular/)
    assert.equal(first.a.id,a.id)
    const html=detail(casebook(record(rows))[1])
    assert.match(html,/First answer<\/strong> · 30 Nm/)
    assert.match(html,/Your answer<\/strong> · −15 N·m/)
    assert.match(html,/What would you check next time\?<textarea/)
    assert.match(html,/href="\/lesson\/04-01\?step=explain">Show the governing idea/)
    assert.match(html,/href="\/lab\/04-01">Try the lab/)
    assert.match(html,/I’ve resolved this/)
    assert.match(html,/Worked correction/)
    assert.match(html,/solid construction line/)
    assert.equal(JSON.stringify(vault.export().entries),before)
    for(const row of rows)vault.put('resolved:'+row.id,true)
    const hidden=page()
    assert.match(hidden,/All your mistakes are marked resolved/)
    assert.doesNotMatch(hidden,/<details/)
    assert.match(detail({...first,resolved:true}),/>Reopen<\/button>/)
    assert.equal(vault.list('answer:').length,3)
    for(let i=0;i<37;i++){
      const other=answer(m,3+i/100,{error:0})
      vault.put('answer:'+other.id,other)
    }
    const long=page()
    assert.match(long,/37 entries found out of 40.*first 24 are listed below/)
    assert.equal(long.match(/<summary>/g)?.length,24)
    assert.match(long,/>Show 13 more<\/button>/)
    assert.equal(vault.list('answer:').length,40)
  }finally{
    hooks.deregister()
    if(local)Object.defineProperty(globalThis,'localStorage',local)
    else Reflect.deleteProperty(globalThis,'localStorage')
  }
})
