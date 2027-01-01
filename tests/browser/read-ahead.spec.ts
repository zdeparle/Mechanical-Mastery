import {test,expect,type Page} from '@playwright/test'
import {readFile} from 'node:fs/promises'
import {parseArchive} from '../../src/core/records'
import {synchronize,validateBatch,type Journal} from '../../server/sync'

const id='b'.repeat(32)
const button=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).first()
const saved=(p:Page)=>expect(p.getByText('Up to date',{exact:true})).toBeVisible({timeout:25000})
async function copy(p:Page){
  const wait=p.waitForEvent('download')
  await button(p,'Export my work').press('Enter')
  return parseArchive(await readFile(await (await wait).path(),'utf8'))
}
type Controls={legacy?:boolean,fail?:'link'|'owner',holdSecond?:Promise<void>}
async function open(p:Page,count:number,controls:Controls={}){
  const entries=Array.from({length:count},(_,i)=>{
    const key='n'+i
    return {revision:i+1,entry:{key:'note:'+key,at:i,rev:'value-'+i,value:{id:key,title:'Reading',route:'/study',text:'Observation '+i}}}
  })
  const db:Journal={entries,id,revision:count}
  const reads:{cursor:number,requested:boolean,changes:string[]}[]=[]
  await p.route('**/api/workspace',async route=>{
    const req=route.request()
    if(req.method()==='GET')return route.fulfill({json:{mode:'local',user:{id,handle:'study_fixture',expires:Date.now()+100000}}})
    const payload=req.postDataJSON()
    const input=validateBatch(controls.legacy?{...payload,readAhead:undefined}:payload)
    reads.push({cursor:input.cursor,requested:payload.readAhead===true,changes:input.changes.map(e=>e.key)})
    if(reads.length===1&&controls.fail==='link')return route.abort('failed')
    if(reads.length===2&&controls.holdSecond)await controls.holdSecond
    const {result}=synchronize(db,input)
    if(reads.length===1&&controls.fail==='owner')result.account='a'.repeat(32)
    await route.fulfill({json:result})
  })
  await p.goto('/settings#data')
  return {db,reads}
}
test.use({serviceWorkers:'block',viewport:{width:320,height:740}})
test.beforeEach(async({baseURL,page:p})=>{
  test.skip(!baseURL||!/^http:\/\/(127\.0\.0\.1|localhost):/.test(baseURL),'Fictional local accounts only.')
  await p.addInitScript(owner=>localStorage.setItem('mm2:scope',owner),id)
})

test('a cold pull keeps browser transactions bounded and preserves a local edit in flight',async({page:p})=>{
  await p.addInitScript(()=>{
    const transaction=IDBDatabase.prototype.transaction
    let active=0,peak=0
    IDBDatabase.prototype.transaction=function(...args){
      const tx=transaction.apply(this,args)
      if(args[0]==='entries'&&args[1]==='readwrite'){
        active++
        if(active>peak)sessionStorage.setItem('test-peak',String(peak=active))
        tx.addEventListener('complete',()=>active--)
        tx.addEventListener('abort',()=>active--)
      }
      return tx
    }
  })
  let resume!:()=>void
  const holdSecond=new Promise<void>(resolve=>{resume=resolve})
  const {db,reads}=await open(p,4503,{holdSecond})
  try{
    await expect.poll(()=>reads.length,{timeout:20000}).toBe(2)
    await button(p,'Dark').press('Enter')
    await expect(p.locator('html')).toHaveAttribute('data-theme','dark')
  }finally{resume()}
  await expect(p.getByText('1 local change',{exact:true})).toBeVisible()
  await button(p,'Sync now').press('Enter')
  await saved(p)
  expect(reads).toEqual([{cursor:0,requested:true,changes:[]},{cursor:4096,requested:true,changes:[]},
    {cursor:4503,requested:false,changes:['preferences']}])
  const peak=await p.evaluate(()=>Number(sessionStorage.getItem('test-peak')))
  expect(peak).toBeGreaterThan(0)
  expect(peak).toBeLessThanOrEqual(280)
  const restored=new Map((await copy(p)).map(e=>[e.key,e]))
  expect(restored.size).toBe(4504)
  expect(db.entries.every(r=>restored.get(r.entry.key)?.rev===r.entry.rev)).toBe(true)
  expect(restored.get('preferences')?.value).toMatchObject({theme:'dark'})
})

test('a local failure after the first batch resumes the whole unconfirmed page in smaller steps',async({page:p})=>{
  await p.addInitScript(()=>{
    sessionStorage.setItem('test-block','yes')
    const set=Storage.prototype.setItem,put=IDBObjectStore.prototype.put
    Storage.prototype.setItem=function(key,value){
      if(key.startsWith('mm2:journal:')&&key.endsWith('/note:n340')&&sessionStorage.getItem('test-block'))
        throw new DOMException('No space left','QuotaExceededError')
      return set.call(this,key,value)
    }
    IDBObjectStore.prototype.put=function(value,...args){
      const request=put.call(this,value,...args)
      if(value?.record?.key==='note:n340'&&sessionStorage.getItem('test-block'))this.transaction.abort()
      return request
    }
  })
  const {reads}=await open(p,850)
  await expect(p.getByText('Check browser storage',{exact:true})).toBeVisible()
  await expect(p.locator('#account [role=alert]')).toContainText('could not keep a local copy')
  expect((await copy(p)).length).toBe(560)
  await p.evaluate(()=>sessionStorage.removeItem('test-block'))
  await button(p,'Sync now').press('Enter')
  await saved(p)
  expect(reads.map(r=>[r.cursor,r.requested])).toEqual([[0,true],[0,false],[280,false],[560,false],[840,false]])
  const after=await copy(p)
  expect(new Set(after.map(e=>e.key)).size).toBe(850)
  expect(after.find(e=>e.key==='note:n340')?.rev).toBe('value-340')
})

for(const fail of ['link','owner'] as const){
  test('a failed read keeps the original cursor and excludes unverified data · '+fail,async({page:p})=>{
    const {reads}=await open(p,590,{fail})
    await expect(p.getByText('Sync incomplete',{exact:true})).toBeVisible()
    expect(await copy(p)).toHaveLength(0)
    await button(p,'Sync now').press('Enter')
    await saved(p)
    expect(reads.map(r=>[r.cursor,r.requested])).toEqual([[0,true],[0,false],[280,false],[560,false]])
    expect(await copy(p)).toHaveLength(590)
  })
}
test('a previous server can ignore the request and keep sending ordinary pages',async({page:p})=>{
  const {reads}=await open(p,590,{legacy:true})
  await saved(p)
  expect(reads.map(r=>[r.cursor,r.requested])).toEqual([[0,true],[280,true],[560,true]])
  expect(await copy(p)).toHaveLength(590)
})
