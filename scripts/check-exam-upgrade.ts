/** Open an actual paper in an earlier build, then switch deployments
 * without changing the browser origin or clearing local state. Only the
 * two local production builds are used. The test writes no account data. */
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFileSync,existsSync} from 'node:fs'
import {extname,resolve} from 'node:path'
import {chromium,expect,type Page} from '@playwright/test'

const then=process.argv[2],now=process.argv[3]??'dist'
assert(then&&[then,now].every(d=>existsSync(resolve(d,'sw.js'))),'Pass the previous dist folder, then the new one.')
assert(!readFileSync(resolve(then,'sw.js')).equals(readFileSync(resolve(now,'sw.js'))),'Use two different builds.')
const media:Record<string,string>={
  '.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css',
  '.svg':'image/svg+xml','.woff2':'font/woff2','.json':'application/json'
}
let active=then
// Stand in for a deployment switch on a loopback-only public files server.
// No directory listings, redirects, API writes, file queries or proxying.
const server=createServer((req,res)=>{
  const path=(req.url??'').split('?')[0]
  if(req.method!=='GET'||!(path==='/sw.js'||path==='/mark.svg'||path==='/'
    ||/^\/courses(?:\/[a-z0-9-]+)*$/.test(path)||/^\/assets\/[a-zA-Z0-9_][\w.-]*$/.test(path)
    ||/^\/readings\/[a-f0-9]{16}\/(?:films\/)?[a-z0-9.-]+\.json$/.test(path))){
    res.writeHead(404).end()
    return
  }
  const file=extname(path)?path:'/index.html'
  const type=media[extname(file)]
  const target=resolve(active,'.'+file)
  if(!type||!existsSync(target)){res.writeHead(404).end();return}
  res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'})
  res.end(readFileSync(target))
})
const browser=await chromium.launch()
try{
  await new Promise<void>((ok,fail)=>{server.on('error',fail);server.listen(0,'127.0.0.1',ok)})
  const key=server.address()
  assert(key&&typeof key!=='string')
  const origin='http://127.0.0.1:'+key.port
  const classroom=await browser.newContext({baseURL:origin,viewport:{width:390,height:846},reducedMotion:'reduce'})
  const errors:string[]=[]
  classroom.on('page',p=>p.on('pageerror',e=>errors.push(e.message.slice(0,90))))
  const snapshot=async(p:Page,name:string)=>{
    if(process.env.MM_SHOTS)await p.screenshot({path:resolve(process.env.MM_SHOTS,name+'.png')})
  }
  const press=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).press('Enter')
  const ready=async(p:Page)=>{
    await p.waitForFunction(()=>document.documentElement.dataset.offline==='ready'&&!!navigator.serviceWorker.controller)
    await p.evaluate(()=>document.fonts.ready.then(()=>true))
  }
  const home='/courses/computing/mid-a'
  const a=await classroom.newPage()
  await a.goto(home)
  await press(a,'Start Midterm A')
  await press(a,'Question 4, unanswered')
  await expect(a.locator('h1')).toContainText('A balance loop begins')
  await a.getByLabel('Completed updates').fill('5')
  await press(a,'Flag for review')
  await a.locator('main summary').filter({hasText:'Working notes'}).press('Enter')
  const note='At 11.625 mm the residual is exactly 3 N.'
  await a.locator('#exam-notes').fill(note)
  await ready(a)
  const link=a.url()
  const original=await a.locator('h1').innerText()
  await classroom.setOffline(true)
  await a.reload({waitUntil:'domcontentloaded'})
  await expect(a.locator('h1')).toHaveText(original)
  await expect(a.getByLabel('Completed updates')).toHaveValue('5')
  console.log('Earlier question, entry and flag saved. Reloaded the old sitting offline.')

  active=now
  await classroom.setOffline(false)
  const b=await classroom.newPage()
  await b.goto(link)
  await expect(b.locator('main')).toContainText('Earlier edition')
  await expect(b.locator('h1')).toHaveText(original)
  await expect(b.getByLabel('Completed updates')).toHaveValue('5')
  await expect(b.getByRole('button',{name:'Question 4, answered, flagged'})).toBeVisible()
  await b.locator('main summary').filter({hasText:'Working notes'}).press('Enter')
  await expect(b.locator('#exam-notes')).toHaveValue(note)
  await ready(b)
  await b.evaluate(()=>window.scrollTo(0,0))
  await snapshot(b,'continued')
  await expect(a.locator('h1')).toHaveText(original)
  console.log('New release reopened the old draft at the right question, with notes and flag.')
  await classroom.setOffline(true)
  await b.reload({waitUntil:'domcontentloaded'})
  await expect(b.locator('main')).toContainText('Earlier edition')
  await expect(b.getByLabel('Completed updates')).toHaveValue('5')
  await press(b,'Review paper')
  await press(b,'Submit paper')
  await press(b,'Submit now')
  for(const p of [b,a]){
    await expect(p.locator('main .lead')).toHaveText('1 of 12 correct · 11 unanswered')
    await expect(p.locator('#answers')).toContainText('A balance loop begins')
  }
  await classroom.setOffline(false)
  await b.reload()
  await expect(b.locator('main .lead')).toHaveText('1 of 12 correct · 11 unanswered')
  await b.evaluate(()=>window.scrollTo(0,0))
  await snapshot(b,'marked')
  console.log('The earlier form survived a second disconnection. Both open tabs showed one correct answer.')
  await b.goto(home)
  await expect(b.getByRole('link',{name:/Earlier edition/})).toHaveCount(1)
  await press(b,'Start Midterm A')
  await press(b,'Question 4, unanswered')
  await expect(b.locator('h1')).toContainText('A positioning loop starts')
  await expect(b.getByLabel('Completed updates')).toHaveValue('')
  await b.getByLabel('Completed updates').fill('8')
  await press(b,'Review paper')
  await press(b,'Submit paper')
  await press(b,'Submit now')
  await expect(b.locator('main .lead')).toHaveText('1 of 12 correct · 11 unanswered')
  await b.goto(link)
  await expect(b.locator('#answers')).toContainText('A balance loop begins')
  await expect(b.locator('#answers')).not.toContainText('A positioning loop starts')
  assert.deepEqual(errors,[])
  console.log('A new sitting used the new stopping rule. The earlier grade is still available.')
  await classroom.close()
}finally{
  server.closeAllConnections()
  server.close()
  await browser.close()
}
