/**
 * Exercise each return question at phone width on an isolated guest profile.
 * The fixture records exposure only. All answers go through the actual form.
 * Build first, then run npm run preview -- --port 5275 in another terminal.
 */
import assert from 'node:assert/strict'
import {chromium} from '@playwright/test'
import {recallSets} from '../src/degree/returns'
import {assignmentFor} from '../src/degree/entry/assignment'
import {volumeFor} from '../src/degree/books/volumes'
import {href} from '../src/degree/catalog'
import {topics} from '../src/degree/recall/queue'
import {anchorKey,roundId,slot,recallPath} from '../src/degree/recall/record'
import {fresh} from '../src/degree/mark'
import {dayAt,DAY} from '../src/core/study'
import {transferable,type Entry} from '../src/core/records'

const port=Number(process.argv[2]??5275)
assert(Number.isInteger(port)&&port>0&&port<=65535)
const subjects=process.argv.slice(3)
const selected=topics.filter(t=>!subjects.length||subjects.includes(t.set.course))
assert(selected.length>0&&subjects.every(id=>recallSets.some(s=>s.course===id)))
const browser=await chromium.launch()
const problems:string[]=[]
let count=0,checkpoints=0
try{
  const p=await browser.newPage({baseURL:'http://127.0.0.1:'+port,viewport:{width:320,height:760},serviceWorkers:'block',reducedMotion:'reduce'})
  p.setDefaultTimeout(12000)
  p.on('pageerror',err=>problems.push(err.message.slice(0,100)))
  await p.goto(recallPath)
  await p.locator('main .recall-counts').first().waitFor()
  const seed:Entry[]=[]
  const at=Date.now()-2*DAY
  for(const topic of selected){
    seed.push({key:anchorKey(topic),at,rev:'seed',value:{...fresh,reveal:true}})
    for(const variant of ['a','b'] as const)seed.push({
      key:slot({topic,variant},'opened'),at:at+DAY,rev:'screen',
      value:{from:at,offset:new Date(at+DAY).getTimezoneOffset(),due:dayAt(at)+1}
    })
  }
  for(const row of seed)assert(transferable(row),row.key)
  await p.evaluate(entries=>new Promise<void>((resolve,reject)=>{
    const open=indexedDB.open('mechanical-mastery-v2',2)
    open.onerror=()=>reject(open.error)
    open.onsuccess=()=>{
      const db=open.result,tx=db.transaction('entries','readwrite')
      const store=tx.objectStore('entries')
      for(const record of entries)store.add({path:'guest/'+record.key,record,pending:false})
      tx.oncomplete=()=>{db.close();resolve()}
      tx.onerror=()=>reject(tx.error)
    }
  }),seed)
  await p.reload()
  await p.locator('.recall-line').first().waitFor()
  async function audit(id:string){
    const issue=await p.locator('main').evaluate(async root=>{
      await document.fonts.ready
      const width=document.documentElement.scrollWidth-innerWidth
      if(width>1)return 'wide by '+width
      if(root.querySelector('.katex-error'))return 'invalid equation'
      for(const element of root.querySelectorAll('input,select,button,label')){
        const {left,right,width}=element.getBoundingClientRect()
        if(width>0&&(left< -1||right>innerWidth+1))return 'control outside viewport'
      }
    })
    if(issue)problems.push(id+' '+issue)
    checkpoints++
  }
  for(const course of recallSets.filter(c=>!subjects.length||subjects.includes(c.course))){
    const rows=await course.read()
    for(const topic of selected.filter(t=>t.set.course===course.course)){
      const pair=rows.find(r=>r.week===topic.week)!
      for(const variant of ['a','b'] as const){
        const q=pair.checks[variant==='a'?0:1],id=course.course+'/'+topic.week+' '+variant
        await p.evaluate(path=>{
          history.pushState({},'',path)
          window.dispatchEvent(new PopStateEvent('popstate'))
        },recallPath+'?round='+roundId({topic,variant}))
        await p.locator('.recall .entry-prompt').filter({hasText:q.prompt.slice(0,34)}).waitFor()
        try{
          assert.equal((await p.locator('.entry-prompt').textContent())?.trim(),q.prompt.trim())
          assert.equal(await p.locator('main #response,main .steps-reading,main .entry-source,main details:not(.engineering-plate details)').count(),0)
          const figure=pair.drawings?.[variant]
          const svg=p.locator('main .engineering-plate svg')
          assert.equal(await svg.count(),figure?1:0)
          if(figure)assert.equal(await svg.getAttribute('aria-label'),figure.description,id)
          assert(!(await p.locator('main').innerText()).includes(pair.objective))
          assert.equal(await p.locator('main[data-volume],main [data-volume]').count(),0,id+' early subject cue')
          await audit(id)
          const form=p.locator('.recall form')
          if(q.kind==='number')await form.getByRole('textbox').fill(String(q.value)+(q.unit?' '+q.unit:''))
          else await form.locator('input[value="'+q.correct+'"]').check()
          await form.getByRole('button',{name:'Check answer',exact:true}).press('Enter')
          await p.locator('#response').filter({hasText:'Correct without a hint'}).waitFor()
          await p.locator('main summary').filter({hasText:'Worked solution'}).press('Enter')
          await p.locator('main .steps-reading').waitFor()
          const source=assignmentFor(href(course.course,topic.week))!
          const referral=p.locator('main .entry-source a')
          assert.equal(await referral.getAttribute('href'),source.href,id)
          assert.equal(await referral.textContent(),source.text,id)
          assert.equal(await p.locator('article.recall').getAttribute('data-volume'),volumeFor(course.course),id+' book')
          assert.equal(await svg.count(),figure?1:0,id+' after response')
          if(figure)assert.equal(await svg.getAttribute('aria-label'),figure.description,id+' after response')
          await audit(id+' solution')
        }catch(error){
          throw new Error('Failed at '+id,{cause:error})
        }
        count++
      }
    }
    console.log(course.course,rows.length,'weeks checked')
  }
  await p.reload()
  await p.locator('#response').waitFor()
  assert.equal(count,selected.length*2)
  console.log({questions:count,width:320,views:checkpoints,issues:problems.length})
  assert.deepEqual(problems,[])
}finally{await browser.close()}
