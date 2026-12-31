/** Check both editions of every review with fresh student work. Staged
 * solutions and printed sheets must never include an unissued condition. */
import {chromium,expect,type Page} from '@playwright/test'
import {mkdirSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {termReviews} from '../src/degree/termReview'
import {reviewUrl} from '../src/degree/termReview/record'
import {volumeFor} from '../src/degree/books/volumes'
import {assignmentFor} from '../src/degree/entry/assignment'
import {href} from '../src/degree/catalog'

const port=Number(process.argv[2]??5275),folder='.cache/term-papers'
assert(Number.isInteger(port)&&port>0&&port<65536)
const keep=process.env.MM_KEEP_PDFS==='1'
if(keep)mkdirSync(folder,{recursive:true})
const browser=await chromium.launch()
const baseURL='http://127.0.0.1:'+port
const errors:string[]=[]
const totals={reviews:0,plates:0,readings:0,sheets:0,views:0,reports:0}
const pages:Record<number,number>={}
const name=(term:number,s:string)=>folder+'/review-'+term+'-'+s
const button=(p:Page,label:string)=>p.getByRole('button',{name:label,exact:true})
async function inspect(p:Page,tag:string){
  const issues=await p.evaluate(async()=>{
    await document.fonts.ready
    const issues=[]
    if(document.documentElement.scrollWidth>innerWidth+1)issues.push('overwide document')
    if(document.querySelector('.katex-error'))issues.push('math')
    for(const el of document.querySelectorAll('main p,main a,main h1,main h2,main button,main summary,.case-plan label,.case-item label,main .quantity')){
      if(!el.getBoundingClientRect().width)continue
      if(el.matches('.quantity')&&el.getClientRects().length>1)issues.push('split '+el.textContent)
      if(el.clientWidth&&el.scrollWidth>el.clientWidth+2)issues.push('wide '+el.textContent?.slice(0,45))
    }
    return issues
  })
  totals.views++
  errors.push(...issues.map(s=>tag+' · '+s))
}
try{
  const paper=await browser.newPage({baseURL,javaScriptEnabled:false,serviceWorkers:'block',viewport:{width:320,height:812}})
  for(const live of termReviews)for(const row of [live,...live.previous??[]]){
    const x=await row.read(),current=live===row
    const tag=x.term+'-'+row.edition,url=reviewUrl(row.term)+'?edition='+row.edition
    const p=await browser.newPage({baseURL,viewport:{width:320,height:780},serviceWorkers:'block',colorScheme:'dark',reducedMotion:'reduce'})
    p.setDefaultTimeout(34000)
    p.on('pageerror',e=>errors.push(e.message.slice(0,110)))
    await p.addInitScript(()=>{window.print=()=>{}})
    await p.goto(url)
    await expect(p.locator('main h1')).toHaveText(x.title)
    await expect(p.locator('#transfer,#review-books')).toHaveCount(0)
    await expect(p.locator('main')).not.toContainText(x.revision.brief)
    await inspect(p,tag+' question')
    await p.locator('#plan textarea').fill('PRIVATE '+tag)
    totals.reviews++
    if(current){
      await paper.goto(reviewUrl(row.term))
      await expect(paper.locator('#main figure.engineering-plate')).toBeVisible()
      await expect(paper.locator('#transfer')).toBeHidden()
      await paper.locator('summary').filter({hasText:'Read part B'}).press('Enter')
      await expect(paper.locator('#transfer figure.engineering-plate')).toBeVisible()
      await expect(paper.locator('#review-books')).toBeHidden()
      await paper.locator('summary').filter({hasText:'Review both recommendations'}).press('Enter')
      await expect(paper.locator('#review-books a')).toHaveCount(x.subjects.length)
      await inspect(paper,tag+' no scripts')
    }
    for(const letter of ['A','B'] as const){
      const plate=x.drawings?.[letter==='A'?'a':'b']
      const selector=letter==='A'?'#main':'#transfer'
      const figure=p.locator(selector+' figure.engineering-plate')
      await expect(figure).toHaveCount(plate?1:0)
      if(plate){
        await expect(figure.locator('svg')).toHaveAccessibleName(plate.description)
        if(keep)await figure.screenshot({path:name(x.term,letter+'.png')})
        totals.plates++
      }
      for(const format of ['A4','Letter'] as const){
        await button(p,'Print blank part '+letter).press('Enter')
        await p.emulateMedia({media:'print'})
        const sheet=p.locator('body>.term-paper')
        await sheet.waitFor()
        await expect(sheet).toContainText(url)
        await expect(sheet).not.toContainText('PRIVATE')
        await expect(sheet.locator('.engineering-plate')).toHaveCount(plate?1:0)
        await expect(sheet.locator('input,textarea,button,summary,.case-result,.case-solution')).toHaveCount(0)
        await expect(sheet.locator('section').last().locator('.study-print-lines i')).toHaveCount(6)
        if(letter==='A')await expect(sheet).not.toContainText(x.revision.brief)
        const pdf=await p.pdf({format,path:keep?name(x.term,row.edition+'-'+letter+'-'+format+'.pdf'):undefined,margin:{top:'.4in',bottom:'.4in',left:'.38in',right:'.38in'}})
        const count=pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length??0
        pages[count]=(pages[count]??0)+1
        totals.sheets++
        if(count!==2)errors.push(tag+' '+letter+' '+format+' pages '+count)
        if(await sheet.count())await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
        await sheet.waitFor({state:'detached'})
        await p.emulateMedia({media:'screen'})
      }
      const [file]=await Promise.all([p.waitForEvent('download'),button(p,'Download my work').press('Enter')])
      const report=readFileSync(await file.path(),'utf8')
      await file.delete()
      assert(report.includes(url)&&report.includes('PRIVATE '+tag),tag)
      if(plate)assert(report.includes(plate.description),tag)
      assert.equal(report.includes(x.revision.brief),letter==='B',tag)
      if(letter==='A'&&x.drawings?.b)assert(!report.includes(x.drawings.b.name),tag)
      assert(!report.includes(x.extension),tag)
      totals.reports++
      if(letter==='A')await expect(p.locator('#review-books')).toHaveCount(0)
      await button(p,'Show part '+letter+' solution').press('Enter')
      await p.locator(selector+'-solution').waitFor()
      await inspect(p,tag+' '+letter)
    }
    for(const {course,week} of x.subjects){
      const book=assignmentFor(href(course,week))!
      const entry=p.locator('#review-books>div').filter({has:p.locator('a[href="'+book.href+'"]')})
      await expect(entry).toHaveAttribute('data-volume',volumeFor(course)!)
      await expect(entry.locator('a')).toHaveText(book.text)
      await expect(entry).toContainText(book.pdf)
      totals.readings++
    }
    for(const width of [841,1440]){
      await p.setViewportSize({width,height:920})
      await inspect(p,tag+' '+width)
    }
    await p.close()
    console.log('Review',tag,errors.length,'issues')
  }
}finally{await browser.close()}
console.log({...totals,pages,issues:errors.length})
if(errors.length){console.log(errors.slice(0,28));process.exitCode=1}
