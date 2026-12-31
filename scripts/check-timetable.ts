/** Rehearse every weekly timetable with synthetic private notes. Verify
 * interactions, table of subjects and blank printouts on the compiled site. */
import assert from 'node:assert/strict'
import {mkdirSync,readFileSync} from 'node:fs'
import {chromium,expect,type Page} from '@playwright/test'
import {href} from '../src/degree/catalog'
import {volumeFor} from '../src/degree/books/volumes'
import {assignmentFor} from '../src/degree/entry/assignment'
import {termUrl,blocks} from '../src/degree/term'
import {connections} from '../src/degree/connections'
import {noteId} from '../src/degree/timetable/notes'
import {drawings} from '../src/degree/timetable/drawings'
import {referrals} from '../src/degree/timetable/references'

const port=Number(process.argv[2]??5275),selected=process.argv.slice(3)
assert(Number.isInteger(port)&&port>0&&port<65536)
const folder='.cache/week-print',keep=process.env.MM_KEEP_PDFS==='1'
const all=Array.from({length:112},(_,i)=>[Math.floor(i/14)+1,i%14+1] as const)
const rows=all.filter(([t,w])=>!selected.length||selected.includes(noteId(t,w)))
assert(rows.length&&rows.length===(selected.length||112))
const browser=await chromium.launch()
const issues:string[]=[],pages:Record<number,number>={}
let sheets=0,plates=0,notes=0,readings=0,views=0
mkdirSync(folder,{recursive:true})
async function inspect(p:Page,selector:string,label:string){
  const result=await p.locator(selector).evaluate(async body=>{
    await document.fonts.ready
    const errors:string[]=[]
    for(const value of body.querySelectorAll('span.quantity')){
      if(value.getClientRects().length>1)errors.push('split measurement '+value.textContent)
    }
    if(document.documentElement.scrollWidth>innerWidth+1)errors.push('page wider than viewport')
    for(const el of body.querySelectorAll('h1,h2,h3,p,a,li,div.term-subject,button,label,textarea,figure,summary,select,small')){
      const {width,left,right}=el.getBoundingClientRect()
      if(!width||el.closest('details:not([open])')&&!el.matches('summary'))continue
      if(left< -1||right>innerWidth+1)errors.push(el.tagName+' '+el.textContent?.slice(0,28)+' outside page')
      if(!el.matches('textarea,select,a')&&el.scrollWidth>el.clientWidth+3)errors.push(el.tagName+' '+el.textContent?.slice(0,28)+' clipped')
    }
    return errors
  })
  for(const problem of result)issues.push(label+' '+problem)
  views++
}

try{
  const p=await browser.newPage({baseURL:'http://127.0.0.1:'+port,serviceWorkers:'block',reducedMotion:'reduce'})
  p.setDefaultTimeout(7500)
  p.on('pageerror',e=>issues.push('Exception '+e.message.slice(0,88)))
  await p.addInitScript(()=>{window.print=()=>{}})
  for(const [term,week] of rows){
    const id=noteId(term,week),url=termUrl(term,week)
    const [title,question,solution]=connections[term][week-1]
    const figure=drawings[id],tasks=blocks(term,week),list=referrals[id]??[]
    const instance=id+' personal reasoning',response=id+' private revision'
    const photo=keep&&['01-03','02-04','03-12','04-02','06-11','07-03','08-01','08-12'].includes(id)
    await p.setViewportSize({width:320,height:840})
    await p.goto(url)
    const row=p.locator('#week-question')
    await expect(row.locator('h3')).toHaveText(title)
    await expect(row.locator('p').first()).toHaveText(question)
    await expect(row.locator('.week-comparison,.week-source').first()).toBeHidden()
    await expect(row.locator('figure.engineering-plate svg')).toHaveCount(figure?1:0)
    if(figure){
      await expect(row.locator('figure.engineering-plate svg')).toHaveAccessibleName(figure.description)
      plates++
    }
    await expect(p.locator('#week-lessons section')).toHaveCount(tasks.length)
    await inspect(p,'.timetable',id+' phone')
    if(photo)await row.screenshot({path:folder+'/'+id+'-problem.png'})
    await row.locator('summary').filter({hasText:'Write your reasoning'}).press('Enter')
    const draft=row.getByLabel('Your reasoning',{exact:true})
    await draft.fill(instance)
    await row.locator('summary').filter({hasText:'Compare your reasoning'}).press('Enter')
    await expect(row.locator('.week-comparison>p')).toHaveText(solution)
    await row.getByLabel('After comparing',{exact:true}).fill(response)
    await expect(row.locator('.week-source')).toHaveCount(list.length)
    for(const {course,week:lesson,focus,label,anchor,later} of list){
      const link=assignmentFor(href(course,lesson))!
      const source=row.locator('.week-source').filter({hasText:focus})
      await expect(source).toHaveAttribute('data-volume',volumeFor(course)!)
      await expect(source.locator('.entry-source a')).toHaveAttribute('href',link.href)
      await expect(source.locator('.entry-source a')).toHaveText(link.text)
      await expect(source).toContainText(link.pdf)
      await expect(source.locator('.week-passage')).toHaveCount(label?1:0)
      if(label){
        await expect(source.locator('.week-passage')).toHaveText(label)
        await expect(source.locator('.week-passage')).toHaveAttribute('href',href(course,lesson)+'#'+anchor)
      }
      await expect(source.getByText('Looking ahead',{exact:true})).toHaveCount(later?1:0)
      readings++
    }
    await inspect(p,'.timetable',id+' comparison')
    await p.setViewportSize({width:841,height:760})
    await inspect(p,'.timetable',id+' narrow desktop')
    await p.setViewportSize({width:1440,height:1030})
    await inspect(p,'.timetable',id+' large desktop')
    const [save]=await Promise.all([p.waitForEvent('download'),row.getByRole('button',{name:'Download term '+term+' notes'}).click()])
    const file=readFileSync(await save.path(),'utf8')
    await save.delete()
    for(const included of [instance,response,question])assert(file.includes(included),id+' '+included)
    assert(!file.includes(solution),id+' solution in notes')
    for(const other of [term-1,term+1])assert(!file.includes(noteId(other,week)+' personal reasoning'),id+' other term')
    notes++
    if(photo)await row.locator('.week-comparison').screenshot({path:folder+'/'+id+'-review.png'})
    for(const format of ['Letter','A4'] as const){
      await p.getByRole('button',{name:'Print this week'}).press('Enter')
      await p.emulateMedia({media:'print'})
      const paper=p.locator('body>.term-page')
      await paper.waitFor()
      await inspect(p,'body>.term-page',id+' '+format)
      await expect(paper.locator('button,input,textarea,summary')).toHaveCount(0)
      await expect(paper.locator('figure.engineering-plate')).toHaveCount(figure?1:0)
      await expect(paper.locator('.term-subject')).toHaveCount(tasks.length)
      const printed=await paper.innerText()
      assert(!printed.includes(instance)&&!printed.includes(response)&&!printed.includes(solution),id+' blank copy')
      for(const {course,unit} of tasks){
        const lesson=paper.locator('.term-subject').filter({has:paper.page().getByText(course.title,{exact:true})})
        await expect(lesson).toHaveAttribute('data-binding',volumeFor(course.id)!)
        await expect(lesson).toContainText(unit!.title)
      }
      const path=keep?folder+'/'+id+'-'+format+'.pdf':undefined
      const pdf=await p.pdf({format,path,margin:{top:'.4in',bottom:'.4in',left:'.38in',right:'.38in'}})
      const count=pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length??0
      pages[count]=(pages[count]??0)+1
      if(count!==1)issues.push(id+' '+format+' '+count+' pages')
      sheets++
      if(await paper.count())await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
      await p.emulateMedia({media:'screen'})
    }
    if(week===14)console.log({term,sheets,plates,notes,readings,issues:issues.length})
  }
}finally{await browser.close()}
console.log({questions:rows.length,sheets,pages,views,plates,notes,readings,issues:issues.length})
if(issues.length){console.log(issues.slice(0,26));process.exitCode=1}
