// Test every optional activity on a compiled loopback server. No network services or account.
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
import {chromium,expect,type Page} from '@playwright/test'
import {fieldNotes} from '../src/degree/field'
import {fieldUrl} from '../src/degree/field/progress'
import {measure,runRule,verdict} from '../src/degree/field/record'
import {review} from '../src/degree/field/review'
import {references} from '../tests/field/references'

const port=Number(process.argv[2]??5275)
assert(Number.isInteger(port)&&port>0&&port<65536)
const rows=fieldNotes.filter(r=>process.argv.length<=3||process.argv.slice(3).includes(r.course))
assert(rows.length)
const folder='.cache/field-notes'
mkdirSync(folder,{recursive:true})
const issues:string[]=[]
let inputs=0,staticExamples=0,sheets=0,leaves=0,links=0
async function dimensions(page:Page,stage:string){
  const errors=await page.evaluate(async()=>{
    await document.fonts.ready
    const out=[]
    if(document.documentElement.scrollWidth>innerWidth+1)out.push('document overflows by '+(document.documentElement.scrollWidth-innerWidth))
    for(const r of document.querySelectorAll('.field-notes :is(h1,h2,h3,button,summary,th,td,p,a,input,textarea,caption,dt,dd)')){
      const bounds=r.getBoundingClientRect()
      if(!bounds.width||r.closest('thead')&&getComputedStyle(r.closest('thead')!).clipPath!=='none')continue
      if(bounds.left< -1||bounds.right>innerWidth+1)out.push(r.nodeName+' offscreen '+(r.textContent??'').slice(0,28))
      if(r.scrollWidth>r.clientWidth+2&&r.clientWidth&&r.matches('td,th,h1,h2,button'))out.push(r.nodeName+' internal overflow '+(r.textContent??'').slice(0,26))
      if(r.matches('input')&&bounds.width<78)out.push('narrow entry')
    }
    return out
  })
  issues.push(...errors.map(s=>stage+' · '+s))
}

const browser=await chromium.launch()
try{
 const baseURL='http://127.0.0.1:'+port
 const open=(javaScriptEnabled:boolean)=>browser.newPage({baseURL,javaScriptEnabled,serviceWorkers:'block',reducedMotion:'reduce',viewport:{width:320,height:840}})
 const p=await open(true),text=await open(false)
 for(const page of [p,text])page.on('pageerror',e=>issues.push(String(e)))
 await p.addInitScript(()=>{window.print=()=>{}})
 for(const row of rows){
  const {activity:a,example}=await row.read()
  const id=row.course,path=fieldUrl(id)
  const keep=['calc2','physics1','fluids','thermo','capstone2','robotics','diffeq'].includes(id)
  await Promise.all([p.goto(path),text.goto(path)])
  await expect(p.locator('#prediction textarea')).toBeEditable()
  await expect(text.locator('.field-notes')).toBeVisible()
  for(const page of [p,text]){
    const root=page.locator('article.field-notes')
    await expect(root.getByRole('heading',{level:1})).toHaveText(a.title)
    await expect(root).toContainText(a.decision)
    if(a.rig)await expect(root).toContainText(runRule)
    for(const url of ['/courses/'+id+'/'+a.week,'/courses/'+id+'/lab-'+a.companion,...(a.rig?[a.rig]:[])]){
      assert(await root.locator('a[href="'+url+'"]').count()>0,url)
      links++
    }
    await expect(root.locator('.fn-sample .fn-result')).not.toBeVisible()
  }
  await dimensions(p,path+' blank')
  await p.locator('#prediction textarea').fill('My private test')
  // Reference math can leave binary roundoff, e.g. 1.200000000000001.
  // Type the corresponding student decimal on the comparison grid.
  const values=references[id]().rows.map(line=>line.map(x=>Number(x.toFixed(9))))
  for(const [i,record] of values.entries())for(const [j,x] of record.entries()){
    if(a.columns[j].min===a.columns[j].max)continue
    const field=p.locator('#grid-a-'+i+'-'+j)
    await field.fill(String(x))
    inputs++
  }
  await p.getByRole('button',{name:'Compare set A',exact:true}).press('Enter')
  const output=p.locator('[data-grid=a] [role=region]')
  const result=review(a,values)
  await expect(output.locator('.fn-ruling')).toContainText(verdict(result))
  await expect(output.locator('.fn-ruling')).toContainText(measure(a,result.calculation))
  await expect(output.locator('.fn-values tbody tr')).toHaveCount(a.size)
  await p.locator('[data-grid=a] .fn-copy summary').press('Enter')
  await expect(p.locator('[data-grid=a] .fn-copy .fn-writing')).toHaveText('My private test')
  for(const page of [p,text]){
    await page.locator('.fn-sample summary').press('Enter')
    await expect(page.locator('.fn-sample')).toContainText(example.note)
    await expect(page.locator('.fn-sample .fn-ruling')).toContainText(measure(a,result.calculation))
    await dimensions(page,path+(page===p?' checked':' static'))
  }
  staticExamples++
  if(keep){
    await p.locator('#set-a').evaluate(el=>el.scrollIntoView({block:'start'}))
    await p.screenshot({path:folder+'/'+id+'-320.png'})
  }
  await p.setViewportSize({width:1400,height:1000})
  await dimensions(p,path+' desktop')
  if(keep){
    await p.evaluate(()=>scrollTo(0,0))
    await p.screenshot({path:folder+'/'+id+'-plan.png'})
    await p.locator('#set-a').evaluate(el=>el.scrollIntoView({block:'start'}))
    await p.screenshot({path:folder+'/'+id+'-table.png'})
  }
  for(const format of ['A4','Letter'] as const){
  await p.getByRole('button',{name:'Print blank field notes'}).click()
  await p.emulateMedia({media:'print'})
  const sheet=p.locator('body>.study-print')
  await expect(sheet).toBeVisible()
  const print=await sheet.textContent()
  assert(print&&print.includes(a.check)&&print.includes(a.repeat)&&!print.includes('My private test')&&!print.includes(example.note))
  assert.equal(await sheet.locator('.fn-table tbody tr').count(),2*a.size)
    const pdf=await p.pdf({format,path:keep?folder+'/'+id+'-'+format+'.pdf':undefined,margin:{top:'.4in',bottom:'.4in',left:'.38in',right:'.38in'}})
    const pages=pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length??0
    if(pages!==2)issues.push(id+' '+format+' '+pages+' pages')
    sheets++
    leaves+=pages
    if(await sheet.count())await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
    await p.emulateMedia({media:'screen'})
  }
  await p.setViewportSize({width:320,height:840})
  console.log(id,inputs,'typed cells',issues.length,'issues')
 }
 console.log({inputs,links,staticExamples,sheets,leaves})
 assert.deepEqual(issues,[])
}finally{
 await browser.close()
}
