import {test,expect} from '@playwright/test'
import {readFile} from 'node:fs/promises'
import {parseArchive} from '../../src/core/records'
import {workbookKey} from '../../src/degree/mark'

test('an unavailable updated page exposes only the saved writing for that week and returns to the current editor',async({page,context,baseURL})=>{
  test.skip(!baseURL||!/^http:\/\/(127\.0\.0\.1|localhost):/.test(baseURL)||baseURL.endsWith(':5274'),'Isolated production worker only.')
  await page.setViewportSize({width:320,height:720})
  const note='Compare the gauge readings.\nThe difference is 6 μm.  '
  const record={key:workbookKey('capstone2','14','notes'),at:700,rev:'earlier-copy',value:note}
  const link='/courses/capstone2/14#assignment'
  // Mimic arriving from a previous edition. The browser has the exact
  // assignment and this release's shell but has never opened this reader.
  await page.goto('/settings#data')
  await page.getByLabel('Progress export').setInputFiles({name:'desk.json',mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({app:'mechanical-mastery',schema:2,exported:800,entries:[record]}))})
  await page.getByRole('button',{name:'Merge work'}).press('Enter')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  const ready=()=>page.waitForFunction(()=>document.documentElement.dataset.offline==='ready'&&!!navigator.serviceWorker?.controller)
  await ready()
  // Some engines can still fetch through a worker when Playwright marks
  // the document offline. Block new script loads in this document only,
  // then follow the same history transitions as the app's internal links.
  await page.evaluate(()=>{
    const limit=document.createElement('meta')
    limit.httpEquiv='Content-Security-Policy'
    limit.content="script-src 'none'"
    document.head.appendChild(limit)
  })
  const open=(path:string)=>page.evaluate(url=>{
    history.pushState({},'',url)
    window.dispatchEvent(new PopStateEvent('popstate'))
  },path)
  await context.setOffline(true)
  try{
    await open(link)
    await page.getByText('Read my saved assignment',{exact:true}).press('Enter')
    const copy=page.getByRole('textbox',{name:/Senior design II.*Week 14/})
    await expect(copy).toHaveValue(note)
    await expect(copy).not.toBeEditable()
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
    for(const other of ['/courses/capstone1/14#assignment','/courses/capstone2/13#assignment','/courses/capstone2/mid-a']){
      await open(other)
      await expect(page.getByRole('heading',{name:'That page didn’t open.'})).toBeVisible()
      await expect(page.getByText('Read my saved assignment',{exact:true})).toHaveCount(0)
      await expect(page.locator('main textarea')).toHaveCount(0)
    }
    await page.getByRole('link',{name:'Export my work'}).press('Enter')
    const wait=page.waitForEvent('download')
    await page.getByRole('button',{name:'Export my work'}).press('Enter')
    const saved=parseArchive(await readFile(await (await wait).path(),'utf8'))
    expect(saved.find(row=>row.key===record.key)).toEqual(record)
    await open(link)
    await expect(page.getByText('Read my saved assignment',{exact:true})).toBeVisible()
  }finally{await context.setOffline(false)}
  await page.getByRole('button',{name:'Reload',exact:true}).press('Enter')
  const live=page.locator('#assignment-work')
  await expect(live).toBeEditable()
  await expect(live).toHaveValue(note)
  await ready()
  await context.setOffline(true)
  try{
    await page.reload()
    await expect(live).toBeEditable()
    await expect(live).toHaveValue(note)
  }finally{await context.setOffline(false)}
})
