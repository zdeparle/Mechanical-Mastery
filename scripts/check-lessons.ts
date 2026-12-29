/**
 * Run against the compiled preview on localhost. Each subject starts with
 * empty storage. Every answer goes through a visible keyboard control.
 * Run all lessons or pass a list of subjects after the port number.
 */
import assert from 'node:assert/strict'
import {chromium,type Page} from '@playwright/test'
import type {Fork} from '../src/degree/tutorial/schema'
import {tutorials} from '../src/degree/tutorials'
import {writing} from '../src/degree/assignments'
import {weeks} from '../src/degree/editions'
import {href} from '../src/degree/catalog'
import {exampleId} from '../src/degree/tutorial/record'

const port=Number(process.argv[2]??5275)
assert(Number.isInteger(port)&&port>0&&port<65536)
const subjects=process.argv.slice(3)
const selected=writing.filter(r=>!subjects.length||subjects.includes(r.course))
assert(selected.length&&subjects.every(c=>selected.some(r=>r.course===c)))
const problems:string[]=[]
let checked=0,choices=0,points=0,views=0
async function inspect(page:Page,id:string){
  const report=await page.locator('main').evaluate(async root=>{
    await document.fonts.ready
    const width=document.documentElement.scrollWidth-innerWidth
    if(width>1)return 'document overflow '+width
    if(root.querySelector('.katex-error'))return 'invalid equation'
    for(const e of root.querySelectorAll('label,input,textarea,button,select,summary')){
      const r=e.getBoundingClientRect()
      if(r.width>0&&(r.left< -1||r.right>innerWidth+1))return e.tagName+' outside viewport'
    }
  })
  if(report)problems.push(id+' '+report)
  views++
}
const browser=await chromium.launch()
try{
  for(const group of selected){
    const course=group.course
    const examples=await tutorials.find(g=>g.course===course)?.read()
    const reviews=await group.read()
    const p=await browser.newPage({baseURL:'http://127.0.0.1:'+port,viewport:{width:320,height:740},
      serviceWorkers:'block',reducedMotion:'reduce'})
    p.on('pageerror',e=>problems.push(course+': '+e.message.slice(0,140)))
    p.setDefaultTimeout(12000)
    await p.goto(href(course))
    await p.locator('main h1').first().waitFor()
    for(const [i,review] of reviews.entries()){
      const id=course+'/'+review.week
      const lesson=weeks.find(w=>w.course===course&&w.id===review.week)!
      const pair=examples?.[i]
      const path=href(course,review.week)+(pair?'#'+exampleId(pair.example):'#assignment')
      try{
        await p.evaluate(path=>{
          history.pushState({},'',path)
          window.dispatchEvent(new PopStateEvent('popstate'))
        },path)
        await p.getByRole('heading',{level:1,name:lesson.title,exact:true}).waitFor()
        if(pair){
          assert.equal(pair.week,review.week)
          const box=p.locator('#'+exampleId(pair.example))
          const steps=box.locator('.steps-reading')
          const result=box.locator('.example-response')
          const form=box.locator('.example-decision > form')
          const button=box.getByRole('button',{name:'Check my reasoning',exact:true})
          await form.waitFor()
          await inspect(p,id+' start')
          assert.equal(await steps.count(),0)
          assert.equal(await result.count(),0)
          assert(!(await box.innerText()).includes(pair.pause.prompt))
          const worked=(await lesson.read()).worked[pair.example-1]
          for(const [j,key] of (['start','pause'] as const).entries()){
            const q:Fork=pair[key]
            assert.equal((await box.locator('.example-decision > p').nth(j).textContent())?.trim(),q.prompt.trim())
            assert.equal(await form.getByRole('radio').count(),3)
            assert(await button.isDisabled())
            const wrong=(i+j)%3===1
            const chosen=(q.correct+(wrong?1:0))%3
            await form.locator('input[value="'+chosen+'"]').press('Space')
            await button.press('Enter')
            const output=result.nth(j)
            await output.waitFor()
            assert(await output.evaluate(e=>e===document.activeElement))
            const feedback=await output.innerText()
            assert(feedback.includes(wrong?'Check this step.':'That works.'))
            assert(feedback.includes(q.options[chosen].feedback),id+' selected')
            assert(feedback.includes(q.options[q.correct].feedback),id+' key')
            await output.locator('summary').press('Enter')
            for(const o of q.options)assert((await output.innerText()).includes(o.feedback),id+' comparison')
            assert.equal(await steps.count(),j+1)
            assert.equal(await steps.nth(j).locator(':scope > div').count(),j===0?pair.after:worked.steps.length-pair.after)
            await inspect(p,id+' '+key+' answer')
            choices++
          }
          assert.equal(await form.count(),0)
          assert.equal((await box.locator('.example-walk > .inkline').textContent())?.trim(),worked.check.trim())
        }
        const area=p.locator('#assignment')
        assert.equal(await area.locator('.assignment-notes').count(),0)
        await area.getByRole('button',{name:'Review the assignment',exact:true}).press('Enter')
        const reviewBox=area.locator('.assignment-notes')
        await reviewBox.waitFor()
        assert.equal(await reviewBox.locator('blockquote').textContent(),review.excerpt)
        assert.equal(await reviewBox.locator('h4').count(),0)
        await reviewBox.getByRole('button',{name:'Compare your diagnosis'}).press('Enter')
        await reviewBox.locator('summary').filter({hasText:'Review each point'}).press('Enter')
        const visible=await reviewBox.innerText()
        assert(visible.includes(review.diagnosis)&&visible.includes(review.revision),id+' review')
        assert.equal(await reviewBox.getByRole('combobox').count(),review.criteria.length)
        for(const line of review.criteria)assert(visible.includes(line),id+' criterion')
        points+=review.criteria.length
        await reviewBox.getByRole('combobox').first().selectOption('revise')
        assert((await reviewBox.getByRole('status').innerText()).includes('1 to revisit'))
        await inspect(p,id+' writing')
        checked++
      }catch(error){throw Error('Failed at '+id,{cause:error})}
    }
    console.log(course,reviews.length,'weeks',examples?.length??0,'guided examples')
    await p.close()
  }
  console.log({checked,choices,points,views,width:320,issues:problems.length})
  assert.deepEqual(problems,[])
}finally{await browser.close()}
