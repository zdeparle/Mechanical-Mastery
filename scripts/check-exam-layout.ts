/** Check real course papers on a compiled loopback build. Nothing is
 * submitted to an account. Optional subject IDs follow the port. */
import assert from 'node:assert/strict'
import {chromium,expect,type Page} from '@playwright/test'
import {papers} from '../src/degree/papers'
import {courses} from '../src/degree/catalog'
import {bookPlan} from '../src/degree/books/library'
import {volumeFor} from '../src/degree/books/volumes'
import {readingLink} from '../src/degree/books/readingLink'
import {examLink} from '../src/degree/paper'
import {paragraphs} from '../src/degree/paragraphs'

const port=Number(process.argv[2]??5275)
assert(Number.isInteger(port)&&port>0&&port<65536)
const subjects=process.argv.slice(3)
const wanted=courses.filter(c=>!subjects.length||subjects.includes(c.id))
if(subjects.length)assert.equal(wanted.length,new Set(subjects).size,'Unknown subject')
const widths=[320,360,390,768,1440]
const baseURL='http://127.0.0.1:'+port
const browser=await chromium.launch()
const issues:string[]=[]
let forms=0,questions=0,diagrams=0,changes=0,equations=0
const click=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).press('Enter')

async function inspect(p:Page,id:string,view:number){
  const errors=await p.locator('#answers').evaluate((answers)=>{
    const notes:string[]=[]
    const bounds=answers.getBoundingClientRect()
    if(document.documentElement.scrollWidth>innerWidth+1||bounds.left<-.5||bounds.right>innerWidth+.5)notes.push('page overflows')
    for(const [i,section] of [...answers.querySelectorAll(':scope>section')].entries()){
      const prefix=(i+1)+' '
      for(const node of section.querySelectorAll<HTMLElement>('.exam-stem,.quantity,.exam-reading,.engineering-plate')){
        const b=node.getBoundingClientRect()
        if(b.left<bounds.left-1||b.right>bounds.right+1)notes.push(prefix+'outside column '+node.className)
        if(node.matches('.quantity')&&node.getClientRects().length>1)notes.push(prefix+'split measurement')
      }
      for(const fig of section.querySelectorAll('svg[role=img]')){
        const page=fig.getBoundingClientRect()
        if(!page.width||!page.height||page.width>bounds.width+1)notes.push(prefix+'drawing width')
        const groups=[...fig.querySelectorAll('text')].map(t=>t.getBoundingClientRect())
        for(const [j,a] of groups.entries()){
          if(a.top<page.top-2||a.left<page.left-2||a.right>page.right+2||a.bottom>page.bottom+2)notes.push(prefix+'text outside view '+j)
          for(const [k,b] of groups.slice(j+1).entries()){
            const overlapX=Math.min(a.right,b.right)-Math.max(a.left,b.left)
            const overlapY=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)
            if(overlapX>1&&overlapY>1)notes.push(prefix+'overlapping labels '+j+' '+(j+1+k))
          }
        }
      }
      for(const equation of section.querySelectorAll<HTMLElement>('.equation')){
        if(equation.querySelector('.katex-error')||equation.querySelectorAll('math').length!==1)notes.push(prefix+'math source')
        if(equation.scrollWidth>equation.clientWidth+1){
          if(equation.tabIndex!==0)notes.push(prefix+'inaccessible equation')
          equation.scrollLeft=equation.scrollWidth
          if(equation.scrollWidth-equation.clientWidth-equation.scrollLeft>1)notes.push(prefix+'inaccessible right edge')
          equation.scrollLeft=0
        }
      }
    }
    return notes
  })
  for(const error of errors)issues.push(id+' '+view+'px '+error)
}

try{
  for(const [order,subject] of wanted.entries()){
    const course=subject.id
    const plan=await bookPlan(course)
    const ctx=await browser.newContext({baseURL,viewport:{width:320,height:800},reducedMotion:'reduce',serviceWorkers:'block'})
    try{
      const p=await ctx.newPage()
      p.setDefaultTimeout(35000)
      p.setDefaultNavigationTimeout(45000)
      p.on('pageerror',e=>issues.push(course+' browser '+e.message.slice(0,120)))
      await p.goto('/settings')
      await p.getByRole('group',{name:'Appearance'}).getByRole('button',{name:'Device',exact:true}).click()
      for(const [index,pub] of papers.filter(x=>x.current&&x.course===course).entries()){
        const id=course+'/'+pub.id
        const [kind,letter]=pub.id.split('-')
        const title=(kind==='mid'?'Midterm':'Final')+' '+letter.toUpperCase()
        const source=await pub.read()
        const viewport=widths[(order+index)%widths.length]
        await p.emulateMedia({colorScheme:index%2?'dark':'light'})
        await p.setViewportSize({width:viewport,height:900})
        await p.goto(examLink(course,pub.id))
        await click(p,'Start '+title)
        await expect(p.locator('main')).toHaveAttribute('data-volume',volumeFor(course)!)
        const marks=p.locator('nav[aria-label="Paper questions"] button')
        await expect(marks).toHaveCount(pub.length)
        const slots=new Set(pub.drawings?.slots)
        for(const [i,{task}] of source.questions.entries()){
          const key=id+' #'+(i+1)
          if(i)await marks.nth(i).press('Enter')
          await expect(marks.nth(i)).toHaveAttribute('aria-current','step')
          if(slots.has(i+1))await p.locator('.answer-body .engineering-plate').waitFor()
          const view=await p.locator('.answer-body').evaluate(n=>({
            parts:Array.from(n.querySelectorAll('#question-stem p'),p=>p.textContent),
            fig:n.querySelector('.engineering-plate figcaption .mini')?.textContent??'',
            data:!!n.querySelector('.exam-reading,.steps-reading,.katex-error'),
            overflow:document.documentElement.scrollWidth-innerWidth,
            focus:n.querySelector('h1')===document.activeElement,
            volume:document.documentElement.dataset.theme
          }))
          assert.deepEqual(view.parts,paragraphs(pub.edition,i+1,task.prompt),key)
          assert.equal(view.fig,slots.has(i+1)?'Fig. '+(i+1):'',key)
          if(view.data||view.overflow>1||!view.focus)issues.push(key+' question '+JSON.stringify({overflow:view.overflow,focus:view.focus,data:view.data}))
          if(view.volume!==(index%2?'dark':'paper'))issues.push(key+' color scheme '+view.volume)
          questions++
        }
        await click(p,'Review paper')
        await click(p,'Submit paper')
        await click(p,'Submit now')
        await expect(p.locator('main .lead')).toHaveText('0 of '+pub.length+' correct · '+pub.length+' unanswered')
        const review=p.locator('#answers')
        await expect(review.locator('.exam-reading a')).toHaveCount(pub.length)
        await expect(review.locator('figure.engineering-plate')).toHaveCount(slots.size)
        const urls=await review.locator('.exam-reading a').evaluateAll(list=>list.map(a=>a.getAttribute('href')))
        assert.deepEqual(urls,source.questions.map(q=>readingLink(course,plan.find(r=>r.week===q.week)!)),id)
        await review.locator('details.fold').evaluateAll(list=>list.forEach(d=>d.setAttribute('open','')))
        await p.evaluate(()=>document.fonts.ready)
        equations+=await review.locator('.equation').count()
        diagrams+=slots.size
        for(const width of widths){
          await p.setViewportSize({width,height:900})
          await inspect(p,id,width)
          changes++
        }
        forms++
      }
      console.log(course,{forms,questions,diagrams,changes,equations,issues:issues.length})
    }finally{await ctx.close()}
  }
  if(issues.length){
    for(const item of issues.slice(0,200))console.error(item)
    throw Error(issues.length+' layout or content issues')
  }
  assert.equal(forms,4*wanted.length)
  assert.equal(questions,64*wanted.length)
}finally{await browser.close()}
