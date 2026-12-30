/** Verify the public prerequisite pages in isolated local profiles.
 * Give a port, then course ids to restrict the run. No account is needed. */
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
import {chromium,expect,type Page,type Locator} from '@playwright/test'
import {readiness} from '../src/degree/readiness'
import {entryLink,entryPath} from '../src/degree/entry/record'
import {assignmentFor} from '../src/degree/entry/assignment'
import {displayed} from '../src/degree/choices'
import {printedResult} from '../src/degree/mark'
import type {Drawing} from '../src/degree/figures/Ink'
const port=Number(process.argv[2]??5275),wanted=process.argv.slice(3)
assert(Number.isInteger(port)&&port>0&&port<65536)
const sets=readiness.filter(set=>!wanted.length||wanted.includes(set.course))
assert(sets.length&&wanted.every(name=>sets.some(set=>set.course===name)))
const directory='.cache/prerequisites'
mkdirSync(directory,{recursive:true})
const browser=await chromium.launch()
const issues:string[]=[]
let questions=0,figures=0,readings=0,printed=0,jobs=0
async function audit(page:Page,root:string,where:string){
  const bad=await page.locator(root).evaluate(async parent=>{
    await document.fonts.ready
    const errors=[]
    if(document.documentElement.scrollWidth>innerWidth+1)errors.push('wide page')
    for(const el of parent.querySelectorAll('label,button,textarea,a,summary,h1,h2,h3,figure,.katex-error,p,.equation')){
      const rect=el.getBoundingClientRect()
      if(!rect.width)continue
      if(rect.left< -1||rect.right>innerWidth+1||el.classList.contains('katex-error'))errors.push(el.tagName+' position')
      if(parent.classList.contains('study-print')&&el.matches('.equation')&&el.scrollWidth>el.clientWidth+1)errors.push('print equation')
    }
    return errors
  })
  for(const message of bad)issues.push(where+' '+message)
}
async function plate(root:Locator,figure?:Drawing){
  const svg=root.locator('.engineering-plate svg')
  await expect(svg).toHaveCount(figure?1:0)
  if(figure)await expect(svg).toHaveAccessibleName(figure.description)
}
try{
  const conf={baseURL:'http://127.0.0.1:'+port,serviceWorkers:'block' as const,reducedMotion:'reduce' as const}
  const p=await browser.newPage(conf)
  const reader=await browser.newPage({...conf,javaScriptEnabled:false,viewport:{width:360,height:800}})
  for(const page of [p,reader]){
    page.setDefaultTimeout(12000)
    page.on('pageerror',e=>issues.push(e.message.slice(0,125)))
  }
  await p.addInitScript(()=>{window.print=()=>{}})
  for(const set of sets){
    const course=set.course,rows=await set.read()
    const save=['calc2','machine','capstone1','circuits','mechanisms','aero'].includes(course)
    const screen=p.locator('#check')
    await p.setViewportSize({width:320,height:780})
    await reader.goto(entryPath(course))
    await audit(reader,'.static-course',course+' plain')
    for(const more of await reader.locator('#check details>summary').filter({hasText:'Try the follow-up'}).all()){
      await more.press('Enter')
    }
    await audit(reader,'.static-course',course+' no scripts, follow-ups open')
    await p.bringToFront()
    await p.goto(entryLink(course,0))
    for(const [i,row] of rows.entries()){
      const name=course+' E'+(i+1)
      const started=Date.now()
      const link=assignmentFor(row.repair.url)
      const source=reader.locator('#skill-'+(i+1))
      if(link){
        await expect(source.locator('a[href="'+link.href+'"]')).toHaveText(link.text)
        readings++
      }
      if(i)await p.goto(entryLink(course,i))
      await screen.locator('.entry-prompt').waitFor()
      if(Date.now()-started>2000)console.warn(name,'waited',Date.now()-started,'ms')
      for(const [j,q] of row.checks.entries()){
        const label=name+(j?'b':'a'),figure=row.drawings?.[j?'b':'a']
        if(j){
          await screen.getByRole('link',{name:'Try the follow-up'}).press('Enter')
          await screen.locator('.entry-prompt').waitFor()
        }
        await expect(screen.locator('.entry-prompt')).toHaveText(q.prompt)
        await expect(screen.locator('#response,.entry-source,.steps-reading')).toHaveCount(0)
        await plate(screen,figure)
        await plate(source.locator(':scope>div.stack, :scope>details>div.stack').nth(j),figure)
        if(figure)figures++
        await audit(p,'.readiness',label)
        if(save&&figure)await screen.locator('figure').screenshot({path:directory+'/'+course+'-'+i+'-'+j+'.png'})
        if(q.kind==='number')await screen.getByRole('textbox').fill(printedResult(q))
        else{
          await expect(screen.locator('fieldset label>span')).toHaveText(displayed(q).map(r=>r.option.text))
          await screen.locator('input[value="'+q.correct+'"]').check()
        }
        await screen.getByRole('button',{name:'Check answer'}).press('Enter')
        await expect(screen.locator('#response')).toContainText('Correct without a hint')
        if(link){
          await expect(screen.locator('.entry-source a')).toHaveAttribute('href',link.href)
          await expect(screen.locator('.entry-source a')).toHaveText(link.text)
          await expect(screen.locator('.entry-source')).toContainText(link.pdf)
        }else await expect(screen.locator('.entry-source')).toHaveCount(0)
        await screen.locator('summary').filter({hasText:'Worked solution'}).press('Enter')
        await audit(p,'.readiness',label+' solution')
        questions++
      }
    }
    await p.setViewportSize({width:1440,height:960})
    await audit(p,'.readiness',course+' report')
    await p.setViewportSize({width:760,height:960})
    for(const format of ['A4','Letter'] as const){
      await p.getByRole('button',{name:'Print blank worksheet'}).click()
      await p.emulateMedia({media:'print'})
      const paper=p.locator('.readiness-print')
      await paper.waitFor()
      await expect(paper.locator('details,button,textarea,input,.entry-source,.steps-reading')).toHaveCount(0)
      await expect(paper.locator('section')).toHaveCount(6)
      for(const [index,row] of rows.entries())for(const [j,q] of row.checks.entries()){
        const block=paper.locator('section').nth(index+j*3)
        await plate(block,row.drawings?.[j?'b':'a'])
        await expect(block.locator('p').first()).toHaveText(q.prompt)
        if(q.kind==='choice')await expect(block.locator('li')).toHaveText(displayed(q).map(r=>r.option.text))
      }
      await audit(p,'.readiness-print',course+' paper')
      const path=save||process.env.MM_KEEP_PDFS==='1'?directory+'/'+course+'-'+format+'.pdf':undefined
      const data=await p.pdf({format,path,margin:{top:'.4in',bottom:'.4in',left:'.38in',right:'.38in'}})
      const pages=data.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length??0
      assert.equal(pages,2,course+' '+format+' '+pages)
      printed+=pages
      jobs++
      if(await paper.count())await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
      await p.emulateMedia({media:'screen'})
    }
    console.log(course,{questions,figures,readings,printed,jobs,issues:issues.length})
  }
}finally{await browser.close()}
if(issues.length){console.log(issues.slice(0,10));process.exitCode=1}
