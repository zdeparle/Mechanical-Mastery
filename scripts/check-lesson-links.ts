/**
 * Run against a compiled local server. Exercise published deep links in
 * both versions of the weekly reader. Optional course IDs follow the port.
 */
import assert from 'node:assert/strict'
import {chromium,type Page} from '@playwright/test'
import {readFileSync} from 'node:fs'
import {topics} from '../src/degree/topics'
import {readingId} from '../src/degree/reading-id'
import {href} from '../src/degree/catalog'
import {bookPlan} from '../src/degree/books/library'
import {volumeFor} from '../src/degree/books/volumes'
import {books,pages} from '../src/degree/books/editions'

const port=Number(process.argv[2]??5275)
assert(Number.isInteger(port)&&port>0&&port<65536)
const selection=process.argv.slice(3)
const wanted=topics.filter(([id])=>!selection.length||selection.includes(id))
assert(wanted.length&&selection.every(c=>wanted.some(([id])=>id===c)))
const addresses:Record<string,string[]>=JSON.parse(readFileSync('scripts/reading-addresses.json','utf8'))
const browser=await chromium.launch()
const issues:string[]=[]
let count=0,links=0,shifted=0,paperChecks=0,examples=0
try{
  const open=(javaScriptEnabled:boolean)=>browser.newPage({
    baseURL:'http://127.0.0.1:'+port,viewport:{width:320,height:740},serviceWorkers:'block',
    reducedMotion:'reduce',javaScriptEnabled
  })
  // Give each subject its own desk and bound the math layout cache.
  let interactive:Page|undefined,staticPage:Page|undefined
  for(const [course,week,,,titles,worked,,onPaper] of wanted){
    if(!interactive||!staticPage||week==='01'){
      await interactive?.close()
      await staticPage?.close()
      interactive=await open(true)
      staticPage=await open(false)
      for(const p of [interactive,staticPage]){
        p.setDefaultTimeout(20000)
        p.setDefaultNavigationTimeout(30000)
        p.on('pageerror',e=>issues.push('page error '+e.message.slice(0,100)))
      }
    }
    const base=href(course,week)
    const reading=(await bookPlan(course))[Number(week)-1]
    assert.equal(reading.week,week,base)
    const locator=['#'+('ask' in reading?'textbook':readingId(course,week,0)),books[reading.book][0]+' · '+pages(reading)]
    const key=course+'/'+week
    const positions=titles.map((t,i)=>[readingId(course,week,i),t] as const)
    const moved=positions.findIndex(([id],i)=>id!=='idea-'+(i+1))
    if(moved>=0)shifted++
    const target=positions[moved>=0?moved:titles.length-1][0]
    const url=base+'#'+target
    async function check(p:Page){
      await p.goto(url,{waitUntil:'domcontentloaded'})
      const live=p===interactive
      // The static page also has this navigation. Wait for the live reader
      // before sending a keystroke or the server-rendered disclosure can be replaced.
      if(live)await p.locator('article.reader nav[aria-label="In this week"]').waitFor({state:'attached'})
      await p.locator('section#'+target+' h2').waitFor()
      await p.evaluate(()=>document.fonts.ready.then(()=>true))
      if(live)await p.locator('nav[aria-label="In this week"] a[href$="#'+target+'"]').waitFor({state:'attached'})
      await p.locator('section#'+target+' h2').waitFor()
      if(onPaper){
        const prompt=p.locator('#on-paper')
        assert.equal(await prompt.count(),1,url)
        assert.equal(await prompt.locator('h3').textContent(),onPaper,url)
        assert(!await prompt.locator('.paper-verify').isVisible(),url)
        const marker=prompt.locator('summary')
        await marker.press('Enter')
        await prompt.locator('.paper-verify').waitFor()
        await p.evaluate(()=>document.fonts.ready.then(()=>true))
        assert(await prompt.locator('.equation math').count()>0,url)
        if(live)paperChecks++
      }
      // The title index, the two readers and the disclosure contents must agree.
      // Open native disclosures in place so all displayed math participates in layout.
      const exampleDetails=p.locator('#examples section[id^="example-"] > details')
      const sample=await exampleDetails.evaluateAll(groups=>groups.map(node=>{
        const s=node.parentElement!
        const fold=node as HTMLDetailsElement
        const closed=!fold.open
        fold.open=true
        return [s.id,s.querySelector('h3')?.textContent,closed,
          !!fold.querySelector('p')&&fold.querySelector('summary')?.textContent==='Work through the steps']
      }))
      assert.deepEqual(sample,worked.map((t,i)=>['example-'+(i+1),t,true,true]),url+' examples')
      await p.evaluate(()=>document.fonts.ready.then(()=>true))
      const data=await p.evaluate(()=>{
        const entries=Array.from(document.querySelectorAll('section[id^="idea-"]'))
        const readings=entries.map(s=>[s.id,s.querySelector('h2')?.textContent])
        const menu=Array.from(document.querySelectorAll('nav[aria-label="In this week"] a'))
          .filter(a=>(a as HTMLAnchorElement).hash.startsWith('#idea-'))
          .map(a=>[(a as HTMLAnchorElement).hash.slice(1),a.textContent])
        const findings=[]
        if(document.documentElement.scrollWidth>innerWidth+1)findings.push('page '+document.documentElement.scrollWidth)
        const samples=Array.from(document.querySelectorAll('#examples section[id^="example-"]'))
        for(const s of [...entries,...samples]){
          if(s.querySelector('.katex-error'))findings.push(s.id+' invalid expression')
          for(const node of s.querySelectorAll('p,h2,h3,summary,.equation,pre')){
            const rect=node.getBoundingClientRect()
            if(!rect.width)continue
            if(rect.left< -1||rect.right>innerWidth+1)findings.push(s.id+' '+node.tagName+' width '+rect.width)
            if(node.matches('.equation')&&node.scrollWidth>node.clientWidth+1&&!node.matches('.scroll[tabindex="0"]'))
              findings.push(s.id+' inaccessible equation')
          }
        }
        const running=document.querySelector('.chapter-running a')
        const source=[running?.getAttribute('href'),running?.textContent]
        const volume=document.querySelector('main[data-volume]')?.getAttribute('data-volume')
        const sections=entries.map(s=>s.querySelector('h2')?.getAttribute('data-section'))
        const labels=samples.map(s=>s.querySelector('.worked-label')?.textContent)
        for(const f of document.querySelectorAll('.engineering-plate')){
          if(!f.querySelector('[role="img"][aria-label]')||!f.querySelector('.plate-paper[tabindex="0"]')||!f.querySelector('summary'))
            findings.push('diagram '+f.querySelector('strong')?.textContent)
        }
        return {readings,menu,findings,volume,sections,source,labels}
      })
      await exampleDetails.evaluateAll(nodes=>nodes.forEach(n=>{(n as HTMLDetailsElement).open=false}))
      assert.equal(data.volume,volumeFor(course),url+' companion text')
      assert.deepEqual(data.source,locator,url+' assigned pages')
      assert.deepEqual(data.sections,titles.map((_,i)=>Number(week)+'.'+(i+1)),url+' section order')
      assert.deepEqual(data.labels,worked.map((_,i)=>'Example '+(i+1)),url+' example order')
      if(!data.readings.length)console.log(url,'page stopped',issues.slice(-3),(await p.locator('body').innerText()).slice(0,120))
      assert.deepEqual(data.readings,positions,url+' '+(live?'interactive':'static'))
      if(live){
        assert.deepEqual(data.menu,positions,url)
        // Opening an answer can move the anchor. Return explicitly before checking the reading position.
        if(onPaper)await p.locator('#'+target).evaluate(el=>el.scrollIntoView({block:'start'}))
        const menu=p.locator('nav[aria-label="In this week"]')
        await menu.locator('a[href="#'+target+'"][aria-current="location"]').waitFor({state:'attached'})
        assert.equal(await menu.locator('[aria-current]').count(),1,url)
      }
      for(const s of data.findings)issues.push(url+' '+(live?'interactive':'static')+' '+s)
    }
    try{
      await check(interactive)
      await check(staticPage)
    }catch(cause){
      const content=await interactive.locator('body').innerText({timeout:2000}).catch(()=>'')
      console.log('Reader stopped at',interactive.url(),content.slice(0,240),issues.slice(-3))
      throw new Error('Reader check failed for '+url,{cause})
    }
    for(const [id,title] of positions)assert.equal(addresses[key][Number(id.slice(5))-1],title,key)
    if(moved>=0){
      const original='idea-'+(moved+1)
      const nav=interactive.locator('nav[aria-label="In this week"]')
      if(!await nav.isVisible())await interactive.locator('aside summary').filter({hasText:'Contents'}).first().press('Enter')
      await nav.locator('a[href$="#'+original+'"]').press('Enter')
      await interactive.waitForURL('**/'+key+'#'+original)
      await nav.locator('a[href="#'+original+'"][aria-current="location"]').waitFor({state:'attached'})
      assert.equal(await interactive.locator('#'+original+' h2').textContent(),addresses[key][moved])
    }
    count++
    examples+=worked.length
    links+=positions.length
    if(week==='14')console.log(course,count,'weeks',links,'links',shifted,'reordered',issues.length,'issues')
  }
}finally{await browser.close()}
console.log({count,links,shifted,paperChecks,examples,issues:issues.length})
if(issues.length){console.log(issues.join('\n'));process.exitCode=1}
