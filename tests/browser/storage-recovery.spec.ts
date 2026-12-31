import {test,expect,type Page} from '@playwright/test'
import {readFile} from 'node:fs/promises'
import {parseArchive,type Entry} from '../../src/core/records'

const item:Entry={key:'note:paper',at:10,rev:'draft',value:{id:'paper',title:'Working',text:'24 mm',route:'/lesson/06-03'}}
const button=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).first()
const mode=(p:Page,value:string)=>p.evaluate(v=>sessionStorage.setItem('test-storage',v),value)
async function merge(p:Page){
  await p.getByLabel('Progress export').setInputFiles({name:'study.json',mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({app:'mechanical-mastery',schema:2,entries:[item]}))})
  await button(p,'Merge work').press('Enter')
  await expect(p.getByRole('dialog')).toHaveCount(0)
}
async function download(p:Page,name:string){
  const downloading=p.waitForEvent('download')
  await button(p,name).press('Enter')
  return readFile(await (await downloading).path())
}
async function read(p:Page,name='Export my work'){
  return parseArchive((await download(p,name)).toString('utf8'))
}

test.beforeEach(async({page:p,baseURL})=>{
  test.skip(!baseURL||!/^http:\/\/(127\.0\.0\.1|localhost):/.test(baseURL),'Disposable local browser only.')
  await p.setViewportSize({width:320,height:740})
  // Abort just the selected fictional note. A real IndexedDB transaction
  // runs and the browser reports whether it has committed or aborted.
  await p.addInitScript(()=>{
    const write=Storage.prototype.setItem
    Storage.prototype.setItem=function(key,value){
      if(key.startsWith('mm2:journal:')&&key.endsWith('/note:paper')&&sessionStorage.getItem('test-storage')?.includes('full'))
        throw new DOMException('Temporary storage limit','QuotaExceededError')
      return write.call(this,key,value)
    }
    const put=IDBObjectStore.prototype.put
    IDBObjectStore.prototype.put=function(value,...args){
      const request=put.call(this,value,...args)
      if(value?.record?.key==='note:paper'&&sessionStorage.getItem('test-storage')?.includes('abort'))this.transaction.abort()
      return request
    }
  })
})

test('a failed import stays exportable and retrying its original revision repairs storage',async({page:p})=>{
  await p.goto('/settings#data')
  await mode(p,'full abort')
  const data=p.locator('#data')
  await merge(p)
  await expect(data.getByRole('alert')).toContainText('import could not finish')
  await expect(data.getByRole('status')).not.toContainText('updated')
  expect(await read(p)).toContainEqual(item)
  await mode(p,'full')
  await merge(p)
  await expect(data.getByRole('status')).toContainText('1 record updated.')
  await expect(p.getByText(/Autosave failed/)).toHaveCount(0)
  await p.reload()
  expect(await read(p)).toContainEqual(item)
  await merge(p)
  await expect(data.getByRole('status')).toContainText('No records changed.')
})

test('the journal survives an interrupted database write until replay commits',async({page:p})=>{
  await p.goto('/settings#data')
  await mode(p,'abort')
  await merge(p)
  await expect(p.locator('#data')).toContainText('1 record updated.')
  const pending=()=>p.evaluate(()=>localStorage.getItem('mm2:journal:guest/note:paper'))
  expect(await pending()).not.toBeNull()
  await mode(p,'')
  await p.reload()
  await expect(button(p,'Export my work')).toBeVisible()
  await expect.poll(pending).toBeNull()
  expect(await read(p)).toContainEqual(item)
  await p.reload()
  expect(await read(p)).toContainEqual(item)
})

test.describe('local storage during sync',()=>{
  test.use({serviceWorkers:'block'})
  test('a failed device copy cannot advance the account cursor or claim to be up to date',async({page:p})=>{
    const id='a'.repeat(32)
    const cursors:number[]=[]
    await p.addInitScript(id=>{
      localStorage.setItem('mm2:scope',id)
      sessionStorage.setItem('test-storage','full abort')
    },id)
    await p.route('**/api/workspace',route=>{
      const req=route.request()
      if(req.method()==='GET')return route.fulfill({json:{mode:'local',user:{id,handle:'paper_test',expires:Date.now()+100000}}})
      const {cursor}=req.postDataJSON()
      cursors.push(cursor)
      return route.fulfill({json:{account:id,cursor:1,changes:cursor?[]:[item],acknowledged:[],more:false}})
    })
    await p.goto('/settings#data')
    await expect(p.getByText('Check browser storage',{exact:true})).toBeVisible()
    await expect(p.locator('#account [role=alert]')).toContainText('could not keep a local copy')
    await expect(p.getByText('Up to date',{exact:true})).toHaveCount(0)
    await button(p,'Sign out').press('Enter')
    await expect(button(p,'Keep a local copy & leave')).toHaveCount(0)
    await expect(button(p,'Leave without syncing')).toBeDisabled()
    await p.getByLabel('I understand that leaving without syncing',{exact:false}).check()
    await expect(button(p,'Leave without syncing')).toBeEnabled()
    await button(p,'Cancel').press('Enter')
    await mode(p,'')
    await button(p,'Sync now').press('Enter')
    await expect(p.getByText('Up to date',{exact:true})).toBeVisible()
    expect(cursors.slice(0,2)).toEqual([0,0])
    expect(await read(p)).toContainEqual(item)
  })
})

test('an export over the cap can be restored offline in a separate guest browser, including linked records',async({page:p,browser,baseURL})=>{
  test.setTimeout(180000)
  const run:Entry={key:'run:trial',at:3,rev:'reading',value:{id:'trial',skill:'06-03',title:'Rail',values:{depth:24},note:'Seat width'}}
  const design:Entry={key:'design:check',at:4,rev:'review',value:{id:'check',skill:'06-03',title:'Rail',run:'trial',
    decision:'Hold',evidence:'Surface',assumption:'Quiet load',test:'Check width',twist:false,passed:true}}
  await p.goto('/settings#data')
  await expect(button(p,'Export my work')).toBeVisible()
  await p.evaluate(related=>new Promise<void>((resolve,reject)=>{
    const db=indexedDB.open('mechanical-mastery-v2',2)
    db.onerror=()=>reject(db.error)
    db.onsuccess=()=>{
      const tx=db.result.transaction('entries','readwrite')
      tx.oncomplete=()=>{db.result.close();resolve()}
      tx.onabort=()=>reject(tx.error)
      const store=tx.objectStore('entries')
      for(const record of related)store.put({path:'guest/'+record.key,pending:false,record})
      for(let i=0;i<35001;i++){
        const key='note:draft-'+i
        store.put({path:'guest/'+key,pending:false,record:{key,at:i,rev:'removed-'+i,value:null}})
      }
    }
  }),[run,design])
  await p.reload()
  await button(p,'Export my work').press('Enter')
  await expect(p.getByRole('dialog')).toContainText('2 files')
  const files=[await download(p,'Save part 1 of 2'),await download(p,'Save part 2 of 2')]
  const [first,second]=files.map(buffer=>parseArchive(buffer.toString('utf8')))
  expect(first.length).toBe(35000)
  const keys=new Set([...first,...second].filter(e=>e.key.startsWith('note:draft-')).map(e=>e.key))
  expect(keys.size).toBe(35001)
  expect(first.find(e=>e.key===design.key)).toEqual(design)
  expect(second.find(e=>e.key===run.key)).toEqual(run)
  await expect.poll(()=>p.evaluate(()=>document.querySelector('dialog')!.scrollWidth-document.querySelector('dialog')!.clientWidth)).toBeLessThanOrEqual(1)
  await p.keyboard.press('Escape')
  await expect(p.getByRole('dialog')).toHaveCount(0)
  const fresh=await browser.newContext({baseURL,viewport:{width:390,height:800}})
  try{
    const other=await fresh.newPage()
    await other.route('**/api/workspace',route=>route.fulfill({json:{mode:'unavailable',user:null}}))
    await other.goto('/settings#data')
    await expect(button(other,'Import a copy')).toBeVisible()
    await fresh.setOffline(true)
    const put=async(buffer:Buffer,repeated=false)=>{
      const entries=parseArchive(buffer.toString('utf8'))
      await other.getByLabel('Progress export').setInputFiles({name:'progress.json',mimeType:'application/json',buffer})
      await expect(other.getByRole('dialog')).toContainText('your guest workspace')
      await button(other,'Merge work').press('Enter')
      await expect(other.getByRole('dialog')).toHaveCount(0,{timeout:120000})
      await expect(other.locator('#data [role=status]')).toContainText(repeated?'No records changed.':entries.length+' records updated.')
    }
    await put(files[1])
    await put(files[1],true)
    await put(files[0])
    await fresh.setOffline(false)
    await other.reload()
    await button(other,'Export my work').press('Enter')
    const restored=[...await read(other,'Save part 1 of 2'),...await read(other,'Save part 2 of 2')]
    expect(restored.find(e=>e.key===design.key)).toEqual(design)
    expect(restored.find(e=>e.key===run.key)).toEqual(run)
    expect(new Set(restored.filter(e=>e.key.startsWith('note:draft-')).map(e=>e.key)).size).toBe(35001)
    const byKey=new Map(restored.map(e=>[e.key,e]))
    expect([...first,...second].every(e=>JSON.stringify(e)===JSON.stringify(byKey.get(e.key)))).toBe(true)
  }finally{await fresh.close()}
})
