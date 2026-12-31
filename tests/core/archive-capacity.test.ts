import assert from 'node:assert/strict'
import test,{type TestContext} from 'node:test'
import {Vault} from '../../src/core/vault'
import {archiveParts,maxArchiveBytes,parseArchive,type Archive,type Entry} from '../../src/core/records'
import {assemble,chapterPlan,finish} from '../../src/core/sheets'
import {papers} from '../../src/degree/papers'
import {begin,sealedAt} from '../../src/degree/paper'
import {weeks} from '../../src/degree/editions'
import {problemKey} from '../../src/degree/mark'
import {firstKey} from '../../src/degree/first'

const start=Date.UTC(2026,0,5)
const wrap=(entries:Entry[]):Archive=>({app:'mechanical-mastery',schema:2,exported:start,entries})
const row=(key:string,value:unknown):Entry=>({key,value,rev:'first',at:start})
const filler=(n:number)=>Array.from({length:n},(_,i)=>row('note:old-'+i,null))
function journal(t:TestContext){
  const prior=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  const data=new Map<string,string>()
  const blocked=new Set<string>()
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    get length(){return data.size},
    key:(i:number)=>[...data.keys()][i],
    getItem:(k:string)=>data.get(k)??null,
    removeItem:(k:string)=>data.delete(k),
    setItem:(k:string,v:string)=>{
      if(blocked.has(k))throw Error('No space left')
      data.set(k,v)
    }
  }})
  t.after(()=>{if(prior)Object.defineProperty(globalThis,'localStorage',prior);else Reflect.deleteProperty(globalThis,'localStorage')})
  return blocked
}
async function timed(){
  const sheet=await assemble(chapterPlan('06','B',true),[],'old-chapter',start)
  sheet.questions[7].answer=['24 mm']
  const submitted=finish(sheet,'older-browser',start+20000)
  const exam=begin(papers.find(p=>p.current)!,'old-course',true,start)
  exam.rows[0].entry='5'
  const sent=sealedAt(exam,start+30000)
  return {drafts:[row('sheet:'+sheet.id,sheet),row('coursepaper:'+exam.id,exam)],
    reports:[row('submit:'+sheet.id,submitted),row('coursegrade:'+exam.id,sent)]}
}

test('separate files can arrive in either order without exposing an expired draft ahead of its hand-in',async t=>{
  journal(t)
  const {drafts,reports}=await timed()
  const key=problemKey(weeks[0],0)
  const first=row(firstKey(key),{submitted:'3 mm',first:'miss'})
  const revision=row(key,{entry:'4 mm',submitted:'4 mm',tries:2,help:true,reveal:false,first:'miss'})
  const copy=wrap([revision,...drafts,...filler(34998),...reports,first])
  assert.throws(()=>parseArchive(JSON.stringify(copy)),/35,000/)
  const parts=archiveParts(copy).map(p=>parseArchive(JSON.stringify(p)))
  assert.equal(parts.length,2)
  assert.ok(parts[0].some(r=>r.key===key)&&parts[1].some(r=>r.key===first.key))
  for(const [i,draft] of drafts.entries()){
    const part=parts.find(rows=>rows.some(r=>r.key===draft.key))!
    assert.ok(part.some(r=>r.key===reports[i].key))
  }
  const fresh=new Vault()
  let exposed=false
  fresh.subscribe(()=>{if(drafts.some((d,i)=>fresh.entry(d.key)&&!fresh.entry(reports[i].key)))exposed=true})
  for(const page of [parts[1],parts[0]]){
    assert.equal(await fresh.restore(page),page.length)
    assert.equal(await fresh.restore(page),0)
  }
  assert.ok(!exposed)
  assert.equal(fresh.export().entries.length,copy.entries.length)
  for(const e of [first,revision,...drafts,...reports])assert.deepEqual(fresh.entry(e.key),e)
})

test('the archive uses encoded bytes, including separators, for entries with multibyte characters',()=>{
  const text='計'.repeat(6000)
  const original=wrap(Array.from({length:1800},(_,i)=>row('note:n'+i,{id:'n'+i,route:'/study',title:'Weekly note',text})))
  const parts=archiveParts(original)
  assert.equal(parts.length,2)
  let offset=0
  for(const part of parts){
    const content=JSON.stringify(part)
    assert.ok(Buffer.byteLength(content)<=maxArchiveBytes)
    for(const entry of parseArchive(content)){
      assert.equal(entry.key,'note:n'+offset++)
      assert.equal((entry.value as {text:string}).text,text)
    }
  }
  assert.equal(offset,1800)
  assert.equal(archiveParts(wrap([])).length,1)
})

test('a lost receipt cannot leave a durable unsubmitted draft behind',async t=>{
  const blocked=journal(t)
  const {drafts,reports}=await timed()
  const entries=parseArchive(JSON.stringify(wrap([...drafts,...reports])))
  const before=new Vault()
  blocked.add('mm2:journal:guest/'+reports[0].key)
  await assert.rejects(before.restore(entries),/interrupted/)
  blocked.clear()
  const next=new Vault()
  await next.switchTo('guest')
  assert.ok(!next.entry(drafts[0].key))
  assert.ok(!next.entry(reports[0].key))
  assert.deepEqual(next.entry(reports[1].key),reports[1])
  await next.restore(entries)
  for(const entry of entries)assert.deepEqual(next.entry(entry.key),entry)
})

test('a partially restored earlier file can resume after a restart, without reissuing completed attempts',async t=>{
  const blocked=journal(t)
  const {drafts,reports}=await timed()
  const entries=parseArchive(JSON.stringify(wrap([...drafts,...filler(300),...reports])))
  const before=new Vault()
  let exposed=false
  before.subscribe(()=>{if(drafts.some((d,i)=>before.entry(d.key)&&!before.entry(reports[i].key)))exposed=true})
  blocked.add('mm2:journal:guest/note:old-130')
  await assert.rejects(before.restore(entries),/interrupted/)
  assert.ok(!exposed)
  assert.ok(before.needsStorage)
  assert.ok(before.entry('note:old-130'))
  assert.ok(!before.entry('note:old-299'))
  blocked.clear()
  const next=new Vault()
  await next.switchTo('guest')
  assert.ok(!next.entry('note:old-130'))
  assert.ok(next.entry('note:old-120'))
  assert.deepEqual(next.entry(reports[0].key),reports[0])
  await next.restore(entries)
  assert.equal(next.export().entries.length,entries.length)
  assert.equal(await next.restore(entries),0)
  for(const entry of entries)assert.deepEqual(next.entry(entry.key),entry)
})
