/** Open an actual paper in an earlier build, then switch deployments
 * without changing the browser origin or clearing local state. Only the
 * two local production builds are used. The test writes no account data. */
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFileSync,existsSync} from 'node:fs'
import {extname,resolve} from 'node:path'
import {chromium,expect,type Page} from '@playwright/test'

// Pass --slide for the machine design change, or omit it to check the
// initial change of stopping rule in the computing midterm.
const slide=process.argv.includes('--slide')
const [then,now='dist']=process.argv.slice(2).filter(s=>s!=='--slide')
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
  const {home,start,question,label,note,before,earlier,after,revised,grade}=slide?{
    home:'/courses/machine/final-a',start:'Start Final A',question:'Question 6',
    label:'Half-tolerance for B',note:'Both blocks can be at the same limit.',
    before:'C = 25.60',earlier:'35 μm',after:'25.64 ± 0.03 mm',revised:'0.015 mm',
    grade:'1 of 20 correct · 19 unanswered'
  }:{
    home:'/courses/computing/mid-a',start:'Start Midterm A',question:'Question 4',
    label:'Completed updates',note:'At 11.625 mm the residual is exactly 3 N.',
    before:'A balance loop begins',earlier:'5',after:'A positioning loop starts',revised:'8',
    grade:'1 of 12 correct · 11 unanswered'
  }
  const a=await classroom.newPage()
  await a.goto(home)
  await press(a,start)
  await press(a,question+', unanswered')
  await expect(a.locator('#question-stem, .answer-body .prompt-title')).toContainText(before)
  await a.getByLabel(label).fill(earlier)
  await press(a,'Flag for review')
  await a.locator('main summary').filter({hasText:'Working notes'}).press('Enter')
  await a.locator('#exam-notes').fill(note)
  await ready(a)
  const link=a.url()
  const original=await a.locator('#question-stem, .answer-body .prompt-title').innerText()
  await classroom.setOffline(true)
  await a.reload({waitUntil:'domcontentloaded'})
  await expect(a.locator('#question-stem, .answer-body .prompt-title')).toHaveText(original)
  await expect(a.getByLabel(label)).toHaveValue(earlier)
  console.log('Earlier question, entry and flag saved. Reloaded the old sitting offline.')

  active=now
  await classroom.setOffline(false)
  const b=await classroom.newPage()
  await b.goto(link)
  await expect(b.locator('main')).toContainText('Earlier edition')
  await expect(b.locator('#question-stem, .answer-body .prompt-title')).toHaveText(original)
  await expect(b.getByLabel(label)).toHaveValue(earlier)
  await expect(b.getByRole('button',{name:question+', answered, flagged'})).toBeVisible()
  await b.locator('main summary').filter({hasText:'Working notes'}).press('Enter')
  await expect(b.locator('#exam-notes')).toHaveValue(note)
  await ready(b)
  await b.evaluate(()=>window.scrollTo(0,0))
  await snapshot(b,'continued')
  await expect(a.locator('#question-stem, .answer-body .prompt-title')).toHaveText(original)
  console.log('New release reopened the old draft at the right question, with notes and flag.')
  await classroom.setOffline(true)
  await b.reload({waitUntil:'domcontentloaded'})
  await expect(b.locator('main')).toContainText('Earlier edition')
  await expect(b.getByLabel(label)).toHaveValue(earlier)
  await press(b,'Review paper')
  await press(b,'Submit paper')
  await press(b,'Submit now')
  for(const p of [b,a]){
    await expect(p.locator('main .lead')).toHaveText(grade)
    await expect(p.locator('#answers')).toContainText(before)
  }
  await classroom.setOffline(false)
  await b.reload()
  await expect(b.locator('main .lead')).toHaveText(grade)
  await b.evaluate(()=>window.scrollTo(0,0))
  await snapshot(b,'marked')
  console.log('The earlier form survived a second disconnection. Both open tabs showed one correct answer.')
  await b.goto(home)
  await expect(b.getByRole('link',{name:/Earlier edition/})).toHaveCount(1)
  await press(b,start)
  await press(b,question+', unanswered')
  await expect(b.locator('#question-stem, .answer-body .prompt-title')).toContainText(after)
  await expect(b.getByLabel(label)).toHaveValue('')
  await b.getByLabel(label).fill(revised)
  if(slide){
    const diagram=b.locator('.answer-body .engineering-plate')
    await expect(diagram).toContainText('C = 25.64')
    await ready(b)
    await classroom.setOffline(true)
    await b.reload({waitUntil:'domcontentloaded'})
    await expect(b.getByLabel(label)).toHaveValue(revised)
    await expect(diagram).toContainText('C = 25.64')
    await diagram.locator('summary').press('Enter')
    await expect(diagram.locator('details')).toHaveAttribute('open','')
    await snapshot(b,'revised-offline')
    await classroom.setOffline(false)
    console.log('The revised drawing still opens offline and preserves the new response.')
  }
  await press(b,'Review paper')
  await press(b,'Submit paper')
  await press(b,'Submit now')
  await expect(b.locator('main .lead')).toHaveText(grade)
  if(slide){
    await b.getByRole('combobox',{name:'Show answers'}).selectOption('all')
    await expect(b.locator('#answers figure').filter({hasText:'C = 25.64'})).toHaveCount(1)
  }
  await b.goto(link)
  if(slide)await expect(b.locator('#answers figure')).toHaveCount(0)
  await expect(b.locator('#answers')).toContainText(before)
  await expect(b.locator('#answers')).not.toContainText(after)
  assert.deepEqual(errors,[])
  console.log('The new sitting used the revised rule. The earlier grade is still available.')
  await classroom.close()
}finally{
  server.closeAllConnections()
  server.close()
  await browser.close()
}
