import {test,expect,type Page} from '@playwright/test'
import {readFile} from 'node:fs/promises'
import {parseArchive,type Entry} from '../../src/core/records'
import {synchronize,validateBatch,type Journal} from '../../server/sync'
import type {Stored} from '../../src/core/vault'

const owner='b'.repeat(32)
const button=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).first()
function note(i:number):Entry{
  const id='n'+i
  return {key:'note:'+id,at:i+100,rev:'reading-'+i,value:{id,title:'Lens',text:'Observation '+i,route:'/study'}}
}
async function download(p:Page,name='Export my work'){
  const wait=p.waitForEvent('download')
  await button(p,name).press('Enter')
  return readFile(await (await wait).path(),'utf8')
}
async function read(p:Page){
  return new Map(parseArchive(await download(p)).map(e=>[e.key,e]))
}
async function merge(p:Page,entries:Entry[]){
  await p.getByLabel('Progress export').setInputFiles({name:'desk.json',mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({app:'mechanical-mastery',schema:2,entries}))})
  await button(p,'Merge work').press('Enter')
  await expect(p.getByRole('dialog')).toHaveCount(0)
}
test.use({serviceWorkers:'block',viewport:{width:320,height:740}})
test.beforeEach(async({baseURL})=>{
  test.skip(!baseURL||!/^http:\/\/(127\.0\.0\.1|localhost):/.test(baseURL),'Disposable local browser only.')
})

test('an exact refresh skips a full download, but a missing record or a later edit still comes back',async({page:p})=>{
  const entries=Array.from({length:700},(_,i)=>({revision:i+1,entry:note(i)}))
  entries[4].entry.value=null
  const db:Journal={id:owner,revision:entries.length,entries}
  let legacy=false
  let expected:Entry[]=[]
  const pulls:{compared:boolean,received:number}[]=[]
  await p.addInitScript(id=>{
    localStorage.setItem('mm2:scope',id)
    const old=IDBObjectStore.prototype.get
    const counts=new WeakMap<IDBTransaction,number>()
    let committed=0,peak=0
    sessionStorage.removeItem('test-batch')
    IDBObjectStore.prototype.get=function(key){
      const tx=this.transaction
      if(this.name==='entries'&&tx.mode==='readwrite'){
        const n=(counts.get(tx)??0)+1
        counts.set(tx,n)
        peak=Math.max(peak,n)
        if(n===1)tx.addEventListener('complete',()=>sessionStorage.setItem('test-batch',JSON.stringify([++committed,peak])))
      }
      return old.call(this,key)
    }
  },owner)
  await p.route('**/api/workspace',async route=>{
    const req=route.request()
    if(req.method()==='GET')return route.fulfill({json:{mode:'local',user:{id:owner,handle:'profile_fixture',expires:Date.now()+100000}}})
    const body=req.postDataJSON()
    const compared=typeof body.snapshot==='string'
    if(compared)expect(body.snapshot).toMatch(/^[a-f0-9]{64}$/)
    expect(body.changes).toEqual(expected)
    if(expected.length)expect(body.readAhead).toBeUndefined()
    expect(body.cursor).toBe(0)
    if(legacy)delete body.snapshot
    const {result}=synchronize(db,validateBatch(body))
    pulls.push({compared,received:result.changes.length})
    await route.fulfill({json:result})
  })
  async function refresh(compared:boolean,received:number){
    const before=pulls.length
    if(!before)await p.goto('/settings#data')
    else await p.reload()
    await expect(p.getByText('Up to date',{exact:true})).toBeVisible()
    expect(pulls.slice(before)).toEqual([{compared,received}])
  }
  await refresh(false,700)
  const [transactions,peak]=await p.evaluate(()=>JSON.parse(sessionStorage.getItem('test-batch')!))
  expect(transactions).toBeLessThan(10)
  expect(peak).toBeLessThanOrEqual(128)
  expect(peak).toBeGreaterThan(1)
  await refresh(true,0)
  expect(await p.evaluate(()=>sessionStorage.getItem('test-batch'))).toBeNull()
  await p.evaluate(id=>new Promise<void>((ok,fail)=>{
    const req=indexedDB.open('mechanical-mastery-v2',2)
    req.onerror=()=>fail(req.error)
    req.onsuccess=()=>{
      const tx=req.result.transaction('entries','readwrite')
      tx.oncomplete=()=>{req.result.close();ok()}
      tx.onabort=()=>fail(tx.error)
      tx.objectStore('entries').delete(id+'/note:n4')
    }
  }),owner)
  await refresh(true,700)
  expect((await read(p)).get('note:n4')?.value).toBeNull()
  const edit={...note(11),value:null,rev:'other-device',at:2000}
  synchronize(db,{account:owner,cursor:db.revision,changes:[edit]})
  await refresh(true,700)
  expect((await read(p)).get(edit.key)).toEqual(edit)
  await refresh(true,0)
  legacy=true
  await refresh(true,700)
  expect((await read(p)).size).toBe(700)
  legacy=false
  // A local edit survived a reload while this browser was offline.
  const pending={...note(30),value:null,rev:'offline',at:5600}
  await p.evaluate(row=>new Promise<void>((ok,fail)=>{
    const req=indexedDB.open('mechanical-mastery-v2',2)
    req.onerror=()=>fail(req.error)
    req.onsuccess=()=>{
      const tx=req.result.transaction('entries','readwrite')
      tx.oncomplete=()=>{req.result.close();ok()}
      tx.onabort=()=>fail(tx.error)
      tx.objectStore('entries').put(row)
    }
  }),{path:owner+'/'+pending.key,record:pending,pending:true})
  expected=[pending]
  await refresh(true,0)
  expect(db.entries.at(-1)?.entry).toEqual(pending)
  expected=[]
  await refresh(true,0)
  expect((await read(p)).get(pending.key)).toEqual(pending)
})

test('a failed transaction isolates the blocked row, protects a damaged original and respects a newer local edit',async({page:p})=>{
  const errors:string[]=[]
  p.on('pageerror',e=>errors.push(e.name))
  await p.route('**/api/workspace',r=>r.fulfill({json:{mode:'unavailable',user:null}}))
  await p.addInitScript(()=>{
    const store=Storage.prototype.setItem,write=IDBObjectStore.prototype.put
    Storage.prototype.setItem=function(k,v){
      if(k==='mm2:journal:guest/note:n42'&&sessionStorage.getItem('fail-write'))throw new DOMException('No storage','QuotaExceededError')
      return store.call(this,k,v)
    }
    IDBObjectStore.prototype.put=function(value,...args){
      const r=write.call(this,value,...args)
      if(value.path==='guest/note:n42'&&sessionStorage.getItem('fail-write'))this.transaction.abort()
      return r
    }
  })
  await p.goto('/settings#data')
  await expect(button(p,'Export my work')).toBeVisible()
  const other={...note(7),rev:'newer-local',at:5000}
  // Another writer has committed between this tab's initial read and import.
  await p.evaluate(entry=>new Promise<void>((ok,fail)=>{
    const req=indexedDB.open('mechanical-mastery-v2',2)
    req.onerror=()=>fail(req.error)
    req.onsuccess=()=>{
      const tx=req.result.transaction('entries','readwrite')
      tx.oncomplete=()=>{req.result.close();sessionStorage.setItem('fail-write','yes');ok()}
      tx.onabort=()=>fail(tx.error)
      const rows=tx.objectStore('entries')
      rows.put({path:'guest/note:n11',prior:'Keep this original.'})
      rows.put({path:'guest/'+entry.key,record:entry,pending:false})
    }
  }),other)
  const rows=Array.from({length:257},(_,i)=>note(i))
  await merge(p,rows)
  await expect(p.locator('#data [role=alert]')).toContainText('could not finish')
  const physical=await p.evaluate(()=>new Promise<Stored[]>((ok,fail)=>{
    const req=indexedDB.open('mechanical-mastery-v2',2)
    req.onerror=()=>fail(req.error)
    req.onsuccess=()=>{
      const get=req.result.transaction('entries','readonly').objectStore('entries').getAll()
      get.onsuccess=()=>{req.result.close();ok(get.result)}
      get.onerror=()=>fail(get.error)
    }
  }))
  expect(physical.filter(r=>r.path.startsWith('guest/!held-'))).toHaveLength(1)
  expect(physical.filter(r=>r.path.startsWith('guest/note:'))).toHaveLength(127)
  expect(physical.some(r=>r.path.endsWith('note:n42'))).toBe(false)
  expect(physical.find(r=>r.path==='guest/note:n7')?.record).toEqual(other)
  expect(physical.find(r=>r.path==='guest/note:n11')?.record).toEqual(rows[11])
  expect((await read(p)).get('note:n42')).toEqual(rows[42])
  await p.evaluate(()=>sessionStorage.removeItem('fail-write'))
  // Both versions of n150 are new to the browser in this second batch.
  const last={...note(150),at:4500,rev:'revised'}
  await merge(p,[...rows.slice(0,154),last,...rows.slice(154)])
  await expect(p.locator('#data [role=alert]')).toHaveCount(0)
  await p.reload()
  await expect(button(p,'Export my work')).toBeVisible()
  const restored=await read(p)
  expect(restored.size).toBe(rows.length)
  for(const row of rows)expect(restored.get(row.key)).toEqual(row.key===last.key?last:row.key===other.key?other:row)
  const rescue=JSON.parse(await download(p,'Download recovery file'))
  expect(rescue.entries).toHaveLength(1)
  expect(rescue.entries[0].data).toContain('Keep this original.')
  expect(errors).toEqual([])
})
