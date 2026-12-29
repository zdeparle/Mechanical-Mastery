import {readFile} from 'node:fs/promises'
import {test,expect,type Page} from '@playwright/test'
import {parseArchive} from '../../src/core/records'

const button=(p:Page,name:string)=>p.getByRole('button',{name,exact:true})
async function download(p:Page,name:string){
  const wait=p.waitForEvent('download')
  await button(p,name).click()
  return readFile(await (await wait).path(),'utf8')
}

test('old calculator bookmarks and optional previous scores reopen without importing evidence',async({page:p})=>{
  await p.goto('/#/tools')
  await expect(p).toHaveURL(/\/reference$/)
  await expect(p.getByRole('heading',{name:'Equations & calculators'})).toBeVisible()
  const saved='{"statics":9,"heat":0,"all":6,"unrelated":8}'
  await p.evaluate(scores=>{
    localStorage.setItem('mm-theme','dark')
    localStorage.setItem('mm-best-scores',scores)
    localStorage.setItem('unrelated','unchanged')
    location.assign('/#/learn/statics')
  },saved)
  await expect(p).toHaveURL(/\/learn#chapter-04$/)
  await expect(p.locator('#chapter-04')).toBeVisible()
  await p.goto('/settings')
  await p.locator('summary').filter({hasText:'Earlier workshop on this browser'}).press('Enter')
  const prior=p.getByRole('table',{name:'Previous best scores'})
  await expect(prior).toContainText('9 / 10')
  await expect(prior).toContainText('0 / 10')
  await expect(prior.locator('tbody tr')).toHaveCount(3)
  await button(p,'Use this theme for guest work').click()
  await expect(p.locator('html')).toHaveAttribute('data-theme','dark')
  const active=parseArchive(await download(p,'Export my work'))
  expect(active.some(row=>row.key==='preferences')).toBeTruthy()
  expect(active.filter(row=>/^(answer|submit|score|seen):/.test(row.key))).toHaveLength(0)
  expect(JSON.stringify(active)).not.toContain('mm-best-scores')
  await p.goto('/progress')
  await expect(p.getByRole('heading',{name:'Your first check awaits'})).toBeVisible()
  const original=await p.evaluate(()=>[localStorage.getItem('mm-best-scores'),localStorage.getItem('unrelated')])
  expect(original).toEqual([saved,'unchanged'])
})

test('damaged local records remain recoverable after editing, exporting and reopening this browser',async({page:p})=>{
  await p.goto('/settings')
  await expect(button(p,'Export my work')).toBeVisible()
  await p.evaluate(()=>new Promise<void>((resolve,reject)=>{
    const start=indexedDB.open('mechanical-mastery-v2',2)
    start.onerror=()=>reject(start.error)
    start.onsuccess=()=>{
      const db=start.result
      const tx=db.transaction('entries','readwrite')
      const st=tx.objectStore('entries')
      const put=(key:string,value:unknown,scope='guest')=>st.put({path:scope+'/'+key,record:{key,rev:'r1',at:1,value},pending:false})
      put('answer:unknown',{text:'Damaged answer'})
      put('goal','unknown-mode')
      put('note:me',{id:'me',title:'First reading',route:'/lesson/06-03',text:'Use the roller reaction.'})
      put('sheet:another',{text:'private alternate desk'},'00000000000000000000000000000001')
      tx.oncomplete=()=>{
        db.close()
        localStorage.setItem('mm2:journal:guest/minutes','{"record":')
        resolve()
      }
      tx.onerror=()=>reject(tx.error)
    }
  }))
  await p.reload()
  await expect(p.locator('main')).toContainText('Saved entries that couldn’t open · 3')
  await p.goto('/learn')
  await button(p,'Refresh').click()
  await expect(button(p,'Refresh')).toHaveAttribute('aria-pressed','true')
  await p.goto('/today')
  await button(p,'5 minutes').click()
  await p.goto('/settings')
  await expect(p.locator('main')).toContainText('Saved entries that couldn’t open · 3')
  const rescue=await download(p,'Download recovery file')
  expect(JSON.parse(rescue).entries).toHaveLength(3)
  expect(rescue).toContain('Damaged answer')
  expect(rescue).toContain('unknown-mode')
  expect(rescue).not.toContain('private alternate desk')
  expect(()=>parseArchive(rescue)).toThrow()
  const normal=await download(p,'Export my work')
  const rows=parseArchive(normal)
  expect(rows.find(x=>x.key==='goal')?.value).toBe('refresh')
  expect(rows.find(x=>x.key==='minutes')?.value).toBe(5)
  expect(normal).toContain('Use the roller reaction.')
  expect(normal).not.toContain('Damaged answer')
  expect(normal).not.toContain('unknown-mode')
  expect(normal).not.toContain('private alternate desk')
  await p.reload()
  await expect(p.locator('main')).toContainText('Saved entries that couldn’t open · 3')
  await p.goto('/progress')
  await expect(p.locator('main h1')).toContainText('Your first check awaits')
})
