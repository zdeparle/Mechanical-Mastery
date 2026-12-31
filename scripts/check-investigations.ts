/** Check the disclosure sequence on the compiled site. Use a clean browser
 * and synthetic notes. Keep blank PDFs only when MM_KEEP_PDFS=1. */
import assert from 'node:assert/strict'
import {mkdirSync,readFileSync} from 'node:fs'
import {chromium,expect,type Page,type Locator} from '@playwright/test'
import {investigations} from '../src/degree/investigations'
import {csv,labUrl,type VisibleTable} from '../src/degree/labs/record'
import {viewAt} from '../src/degree/labs/sequence'
import {assignmentFor} from '../src/degree/entry/assignment'
import {href} from '../src/degree/catalog'
import {volumeFor} from '../src/degree/books/volumes'
import type {Drawing} from '../src/degree/figures/Ink'

const port=Number(process.argv[2]??5275),courses=process.argv.slice(3)
assert(Number.isInteger(port)&&port>=1&&port<65536)
const rows=investigations.filter(r=>!courses.length||courses.includes(r.course))
assert(rows.length&&courses.every(c=>rows.some(r=>r.course===c)))
const keep=process.env.MM_KEEP_PDFS==='1'
const out='.cache/observations'
mkdirSync(out,{recursive:true})
const browser=await chromium.launch()
const issues:string[]=[]
const note='Private note for the release check.'
let prints=0,pages=0,reports=0,figures=0,stages=0
const histogram:Record<number,number>={}
const expected=(r:VisibleTable)=>r.rows.flatMap(v=>v.map(n=>n===null?'…':String(n).replaceAll('-','−')))
async function cells(w:Locator,r:VisibleTable,id:string){
  const contents=await w.locator('tbody td').allTextContents()
  assert.deepEqual(contents,expected(r),id+' table')
}
async function check(p:Page,root:string,id:string){
  const found=await p.locator(root).evaluate(async root=>{
    await document.fonts.ready
    const fails:string[]=[]
    if(document.documentElement.scrollWidth>innerWidth+1)fails.push('horizontal scroll')
    for(const el of root.querySelectorAll('p,h1,h2,h3,button,label,input,textarea,select,.katex-error,figure,figcaption,table,.equation')){
      const {left,right,width}=el.getBoundingClientRect()
      if(!width||el.closest('.scroll,.analysis-table,.table-box')&&!root.matches('.lab-paper'))continue
      if(el.matches('table')&&!root.matches('.lab-paper'))continue
      if(left< -1||right>innerWidth+1||el.matches('.katex-error'))fails.push(el.tagName+' '+Math.round(left)+'…'+Math.round(right))
      if(root.matches('.lab-paper')&&(el.matches('.equation,table')&&el.scrollWidth>el.clientWidth+1))fails.push('print width '+el.scrollWidth+' > '+el.clientWidth)
    }
    return fails
  })
  for(const reason of found)issues.push(id+' '+reason)
}
async function art(w:Locator,item?:Drawing){
  const figure=w.locator('figure.engineering-plate')
  await expect(figure).toHaveCount(item?1:0)
  if(item){
    await expect(figure.locator('figcaption strong')).toHaveText(item.name)
    await expect(figure.locator('svg')).toHaveAccessibleName(item.description)
  }
}
async function download(p:Page,control:Locator){
  const pending=p.waitForEvent('download')
  await control.press('Enter')
  const d=await pending
  const data=readFileSync(await d.path(),'utf8').replace(/^\uFEFF/,'')
  await d.delete()
  return data
}
try{
  const base={baseURL:'http://127.0.0.1:'+port,serviceWorkers:'block' as const,reducedMotion:'reduce' as const}
  const p=await browser.newPage(base)
  const plain=await browser.newPage({...base,javaScriptEnabled:false,viewport:{width:353,height:780}})
  const button=(name:string)=>p.getByRole('button',{name,exact:true})
  for(const tab of [p,plain])tab.on('pageerror',e=>issues.push(e.message.slice(0,80)))
  await p.addInitScript(()=>{window.print=()=>{}})
  for(const row of rows){
    const lab=await row.read(),id=row.course+'-'+row.week,url=labUrl(row)
    const book=assignmentFor(href(row.course,row.week))!
    const sample=['dynamics','heat','capstone2','statics','physics2'].includes(row.course)
    await p.setViewportSize({width:320,height:810})
    await p.goto(url)
    await expect(p.locator('.lab-reader h1')).toHaveText(lab.title)
    await expect(p.locator('main')).toHaveAttribute('data-volume',volumeFor(row.course)!)
    await expect(p.locator('#model,#record,#report,#readings,.lab-table')).toHaveCount(0)
    await art(p.locator('#prediction'),lab.drawing)
    if(lab.drawing)figures++
    await check(p,'.lab-reader',id+' prediction')
    if(lab.drawing&&sample)await p.locator('#prediction .engineering-plate').screenshot({path:out+'/'+id+'.png'})
    await plain.goto(url)
    await art(plain.locator('#prediction'),lab.drawing)
    await plain.locator('summary').filter({hasText:'Open the model and observations'}).press('Enter')
    await cells(plain.locator('#record .lab-table'),viewAt(row,lab,0).table,id+' static')
    await check(plain,'.static-course',id+' plain')
    await p.getByLabel('Initial prediction').fill(note)
    await button('Open the record').press('Enter')
    for(let i=0;i<=row.trials;i++){
      const v=viewAt(row,lab,i),state=id+'-'+i
      await expect(p.locator('#record .lab-table')).toBeVisible()
      await cells(p.locator('#record .lab-table').first(),v.table,state)
      await check(p,'.lab-reader',state+' phone')
      const data=await download(p,p.getByRole('link',{name:'Download CSV'}))
      assert.equal(data,csv(v.table),state)
      assert(!data.includes(note),state)
      await expect(p.locator('#readings .entry-source a')).toHaveCount(v.reportReady?1:0)
      const save=button('Download my report')
      await expect(save).toHaveCount(v.reportReady?1:0)
      if(v.reportReady){
        const source=p.locator('#readings .entry-source a')
        await expect(source).toHaveAttribute('href',book.href)
        await expect(source).toHaveText(book.text)
        await p.getByRole('textbox',{name:'Your report',exact:true}).fill('My conclusion. '+note)
        const text=await download(p,save)
        for(const s of [data.trim().replaceAll('\r\n','\n'),lab.question,book.text,book.pdf,book.href,'My conclusion. '+note])assert(text.includes(s),state)
        if(lab.drawing)assert(text.includes(lab.drawing.description),state)
        reports++
      }
      await p.setViewportSize({width:1280,height:940})
      await check(p,'.lab-reader',state+' desktop')
      for(const format of ['Letter','A4'] as const){
        await button('Print blank worksheet').press('Enter')
        await p.emulateMedia({media:'print'})
        const paper=p.locator('body>.lab-paper')
        await paper.waitFor()
        await art(paper,lab.drawing)
        await expect(paper.locator('button,input,textarea,.magnify-plate')).toHaveCount(0)
        await cells(paper.locator('.lab-table'),v.table,state+' print')
        const body=await paper.innerText()
        assert(!body.includes(note),state+' private notes')
        for(const {task,n} of v.problems)assert.equal(body.includes('Problem '+n+'\n'),!!task,state+' task '+n)
        if(!v.reportReady)assert(!body.includes(lab.report.brief),state+' report')
        await check(p,'.lab-paper',state+' print')
        const path=keep?out+'/'+state+'-'+format+'.pdf':undefined
        const pdf=await p.pdf({format,path,margin:{top:'.4in',bottom:'.4in',left:'.38in',right:'.38in'}})
        const count=pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length??0
        histogram[count]=(histogram[count]??0)+1
        if(count<2||count>6)issues.push(state+' '+format+' '+count+' pages')
        prints++
        pages+=count
        if(await paper.count())await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
        await p.emulateMedia({media:'screen'})
      }
      await p.setViewportSize({width:320,height:810})
      if(v.pending.length){
        await p.getByLabel('Your forecast').fill(note+' '+i)
        await button('Save forecast and reveal').press('Enter')
        await expect(p.locator('#compared-'+(i+1))).toContainText(note)
      }
      stages++
    }
    if(reports%4===0)console.log({course:row.course,reports,stages,figures,issues:issues.length})
  }
}finally{await browser.close()}
console.log({investigations:rows.length,figures,reports,stages,prints,pages,histogram,issues:issues.length})
if(issues.length){console.log(issues.slice(0,20));process.exitCode=1}
