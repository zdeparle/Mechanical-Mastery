/**
 * Use an empty local Chromium profile against the compiled course site.
 * Inspect the screen and both printed versions. Optional subjects after port.
 */
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
import {chromium,type Page} from '@playwright/test'
import {reviews} from '../src/degree/reviews'
import {books,pages} from '../src/degree/books/editions'
import {citations} from '../src/degree/books/citations'
import {readingAddress} from '../src/degree/books/readingLink'
import {sheetPath} from '../src/degree/review/plan'

const port=Number(process.argv[2]??5275)
assert(Number.isInteger(port)&&port>0&&port<65536)
const selected=process.argv.slice(3)
const wanted=reviews.filter(r=>!selected.length||selected.includes(r.course))
const directory='.cache/review-paper'
assert(wanted.length&&selected.every(c=>wanted.some(r=>r.course===c)))
mkdirSync(directory,{recursive:true})
const browser=await chromium.launch()
const problems:string[]=[]
let total=0,printed=0,runs=0
async function measure(p:Page,course:string,scope:string,width:number){
  const issues=await p.evaluate(async selector=>{
    await document.fonts.ready
    const findings=[]
    if(document.documentElement.scrollWidth>innerWidth+1)findings.push('page width '+document.documentElement.scrollWidth)
    const root=document.querySelector(selector)!
    for(const el of root.querySelectorAll('h1,h2,h3,button,summary,label,input,select,textarea,.equation,p,.katex-error,.quantity,a')){
      const rect=el.getBoundingClientRect()
      if(!rect.width)continue
      if(rect.left< -1||rect.right>innerWidth+1||el.classList.contains('katex-error'))
        findings.push(el.tagName+' '+el.textContent?.slice(0,32)+' left '+rect.left+' right '+rect.right)
      if(selector==='.review-paper'&&el.matches('.equation')&&el.scrollWidth>el.clientWidth+1)
        findings.push('wide print equation '+el.scrollWidth+'/'+el.clientWidth)
    }
    return findings
  },scope)
  for(const s of issues)problems.push(course+' '+width+' '+s)
}
try{
  const p=await browser.newPage({baseURL:'http://127.0.0.1:'+port,
    reducedMotion:'reduce',serviceWorkers:'block',viewport:{width:1440,height:960}})
  p.setDefaultTimeout(10000)
  p.on('pageerror',err=>problems.push(err.message.slice(0,140)))
  await p.addInitScript(()=>{window.print=()=>{}})
  for(const {course,size} of wanted){
    await p.goto(sheetPath(course))
    await p.locator('.review-question').last().waitFor()
    const rows=p.locator('.review-question')
    assert.equal(await rows.count(),size)
    assert.equal(await p.locator('.review-answer').count(),0)
    await p.locator('.check-review').evaluateAll(nodes=>nodes.forEach(n=>(n as HTMLElement).click()))
    await p.locator('.review-answer').nth(size-1).waitFor()
    assert.equal(await p.locator('.review-answer a[href^="https://"]').count(),size)
    const texts=citations.filter(row=>row[0]===course).map(([,week,id,section,page,end])=>{
      const [title,,edition]=books[id]
      return {href:readingAddress(course,week),text:title+' · '+edition+' edition · Section '+section+' · '+pages({page,end})}
    })
    assert.equal(texts.length,size)
    const refs=p.locator('.review-source a[href^="/courses/"]')
    assert.deepEqual(await refs.evaluateAll(nodes=>nodes.map(n=>({href:n.getAttribute('href'),text:n.textContent}))),texts)
    await measure(p,course,'.subject-review',1440)
    if(['calc2','physics1','capstone2'].includes(course))await p.screenshot({path:directory+'/'+course+'.png'})
    await p.setViewportSize({width:320,height:760})
    await p.locator('.review-note summary').evaluateAll(nodes=>nodes.forEach(n=>(n as HTMLElement).click()))
    await measure(p,course,'.subject-review',320)
    if(course==='physics1'||course==='capstone2')await p.locator(course==='physics1'?'#week-01':'#week-08').screenshot({path:directory+'/'+course+'-phone.png'})
    await p.setViewportSize({width:746,height:990})
    await p.locator('.review-note textarea').first().fill('private scratch text')
    for(const answers of [false,true])for(const format of ['Letter','A4'] as const){
      const label=answers?'Print worked notes':'Print questions only'
      await p.getByRole('button',{name:label}).click()
      await p.emulateMedia({media:'print'})
      const paper=p.locator('.review-paper')
      await paper.waitFor()
      assert.equal(await paper.locator('section').count(),size)
      assert.equal(await paper.locator('.review-paper-answer').count(),answers?size:0)
      const printedSources=await paper.locator('.study-print-return:has(cite)').allTextContents()
      assert.deepEqual(printedSources,answers?texts.map(({text},i)=>'Week '+String(i+1).padStart(2,'0')+' text · '+text):[])
      assert(!(await paper.innerText()).includes('private scratch text'))
      await measure(p,course,'.review-paper',746)
      {
        const keep=['calc2','physics1','capstone2'].includes(course)&&format==='Letter'
        const path=keep?directory+'/'+course+(answers?'-answers':'-prompts')+'.pdf':undefined
        const bytes=await p.pdf({format,path,margin:{top:'0.4in',bottom:'0.4in',left:'0.38in',right:'0.38in'}})
        const pages=bytes.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
        const expected=Math.ceil(size/(answers?2:3))
        if(pages!==expected)problems.push(course+' '+format+' '+label+' '+pages+' pages, expected '+expected)
        printed+=pages??0
        runs++
      }
      // Chromium closes the mounted document on afterprint. Remount for
      // every size so the next job cannot fall through to the screen view.
      if(await paper.count())await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
      await paper.waitFor({state:'detached'})
      await p.emulateMedia({media:'screen'})
    }
    await p.setViewportSize({width:1440,height:960})
    total+=size
    console.log(course,total,'questions checked',problems.length,'issues')
  }
}finally{await browser.close()}
console.log({total,runs,printed,issues:problems.length})
if(problems.length){console.log(problems.join('\n'));process.exitCode=1}
