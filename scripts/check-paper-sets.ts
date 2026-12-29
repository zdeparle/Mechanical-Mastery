// Compiled site check. Generate the problem sets from the selected weeks
// and verify that worked notes and selected personal work never leak onto them.
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
import {chromium,expect} from '@playwright/test'
import {courses,href} from '../src/degree/catalog'
import {weeks} from '../src/degree/editions'

const port=Number(process.argv[2]??5275)
assert(Number.isInteger(port)&&port>0&&port<65536)
const selected=process.argv.slice(3)
const rows=courses.filter(c=>!selected.length||selected.includes(c.id))
assert(rows.length&&selected.every(id=>rows.some(c=>c.id===id)))
const folder='.cache/by-hand'
mkdirSync(folder,{recursive:true})
const browser=await chromium.launch()
const issues:string[]=[]
let count=0,sets=0,displays=0,pages=0
try{
  const p=await browser.newPage({baseURL:'http://127.0.0.1:'+port,serviceWorkers:'block',reducedMotion:'reduce'})
  p.on('pageerror',e=>issues.push(String(e)))
  await p.addInitScript(()=>{window.print=()=>{}})
  for(const c of rows){
    await p.setViewportSize({width:320,height:778})
    const lessons=weeks.filter(row=>row.course===c.id&&row.onPaper)
    const checks=await Promise.all(lessons.map(async r=>(await r.read()).onPaper!))
    await p.goto(href(c.id)+'#paper-checks')
    const section=p.locator('#paper-checks')
    await expect(section.locator('a')).toHaveCount(4)
    for(const [i,r]of lessons.entries()){
      await expect(section.locator('a').nth(i)).toHaveAttribute('href',href(c.id,r.id)+'#on-paper')
      await expect(section.locator('a').nth(i)).toContainText(checks[i].title)
    }
    await section.getByRole('button',{name:'Prepare printouts'}).press('Enter')
    await expect(section.getByRole('button',{name:'Print four problems'})).toBeFocused()
    if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))issues.push(c.id+' at 320 px')
    await p.setViewportSize({width:1220,height:920})
    if(['calc2','physics1','robotics'].includes(c.id)){
      await section.scrollIntoViewIfNeeded()
      await section.screenshot({path:folder+'/'+c.id+'.png'})
    }
    for(const answer of [false,true])for(const format of ['Letter','A4'] as const){
      const name=c.id+'-'+format+'-'+(answer?'worked':'blank')
      await section.getByRole('button',{name:answer?'Print worked notes':'Print four problems'}).click()
      await p.emulateMedia({media:'print'})
      const sheet=p.locator('body>.study-print')
      await expect(sheet).toBeVisible()
      await p.evaluate(()=>document.fonts.ready.then(()=>true))
      const html=await sheet.innerText()
      assert.equal(await sheet.locator('input,textarea,button,.katex-error').count(),0)
      for(const q of checks){
        assert(html.includes(q.ask),q.title)
        assert.equal(html.includes(q.verify),answer,q.title)
        for(const s of q.steps)assert.equal(html.includes(s.text),answer,q.title)
      }
      const formulae=await sheet.locator('.equation math').count()
      assert.equal(formulae,answer?checks.flatMap(q=>q.steps).filter(s=>s.math).length:0)
      displays+=formulae
      const failures=await sheet.evaluate((root,width)=>{
        const result:string[]=[]
        const printable=width-2*.38*96-10*96/25.4
        for(const row of root.querySelectorAll('.katex-display .katex-html')){
          const range=document.createRange()
          range.selectNodeContents(row)
          const rect=range.getBoundingClientRect()
          if(rect.width>printable)result.push(row.textContent!.slice(0,70)+' '+rect.width.toFixed(1))
        }
        return result
      },format==='Letter'?816:794)
      for(const message of failures)issues.push(name+' '+message)
      const keep=['calc2','physics1','controls','energy'].includes(c.id)
      const pdf=await p.pdf({path:keep?folder+'/'+name+'.pdf':undefined,format,
        margin:{top:'0.4in',bottom:'0.4in',left:'0.38in',right:'0.38in'}})
      const n=pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length??0
      if(n!==(answer?4:2))issues.push(name+' '+n+' pages')
      pages+=n
      if(await sheet.count())await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
      await sheet.waitFor({state:'detached'})
      await p.emulateMedia({media:'screen'})
      sets++
    }
    count++
    if(count%5===0)console.log(count,'subjects',issues.length,'findings')
  }
  console.log({count,sets,displays,pages})
  assert.deepEqual(issues,[])
}finally{await browser.close()}
