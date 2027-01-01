import {expect,test,type Page} from '@playwright/test'
import {begin,handInKey,paperKey,resume,sealedAt,type Script} from '../../src/degree/paper'
import {papers} from '../../src/degree/papers'
import updates from '../assessment/new-editions.json' with {type:'json'}
import changes from '../assessment/rotations.json' with {type:'json'}
import limits from '../assessment/limit-editions.json' with {type:'json'}

const button=(page:Page,name:string)=>page.getByRole('button',{name,exact:true})
const enter=(page:Page,name:string)=>button(page,name).press('Enter')
const old=(id:string)=>papers.find(p=>p.edition===changes.find(r=>r.id===id)!.before)!
async function restore(page:Page,...attempts:Script[]){
  const entries=attempts.map((s,i)=>({
    key:s.finished?handInKey(s.id):paperKey(s.id),at:s.observed,rev:'saved-edition-'+i,value:s
  }))
  await page.goto('/settings')
  await page.getByLabel('Progress export').setInputFiles({
    name:'earlier-papers.json',mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({app:'mechanical-mastery',schema:2,entries}))
  })
  await enter(page,'Merge work')
  await expect(page.locator('#data')).toContainText(attempts.length+' record')
}
const width=async(p:Page)=>expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
test('the saved midterm keeps its original stopping rule, while a new sitting uses the limited step',async({page:p})=>{
  const now=Date.now()
  const draft=begin(old('computing/mid-a'),'old-draft-001',false,now-9000)
  draft.index=3
  draft.rows[3]={entry:'5',notes:'Include the step that reaches equality.',flag:true,confidence:'sure'}
  const report=begin(old('statistics/mid-a'),'old-report-002',true,now-64000)
  report.rows[6]={entry:'8.762453925',notes:'No observed failures.',flag:false,confidence:'sure'}
  await p.setViewportSize({width:320,height:720})
  await restore(p,draft,sealedAt(report,now-5000))

  await p.goto('/courses/computing#exams')
  await expect(p.locator('#exams a[href*="old-draft"]')).toContainText('Earlier edition')
  await p.goto('/courses/computing/mid-a')
  await expect(p.locator('main')).toContainText('This sitting keeps the earlier questions')
  await p.getByRole('link',{name:'Resume Midterm A',exact:true}).press('Enter')
  await expect(p.locator('#question-stem')).toContainText('A balance loop begins')
  await expect(p.locator('main')).toContainText('Earlier edition')
  await expect(button(p,'Question 4, answered, flagged')).toHaveAttribute('aria-current','step')
  await expect(button(p,'Certain')).toHaveAttribute('aria-pressed','true')
  await expect(p.getByLabel('Completed updates')).toHaveValue('5')
  await p.locator('main summary').filter({hasText:'Working notes'}).press('Enter')
  await expect(p.locator('#exam-notes')).toHaveValue(draft.rows[3].notes)
  await expect(p.locator('main')).not.toContainText('Worked solution')
  await width(p)
  await enter(p,'Review paper')
  await enter(p,'Submit paper')
  await enter(p,'Submit now')
  await expect(p.locator('main .lead')).toHaveText('1 of 12 correct · 11 unanswered')
  await expect(p.locator('main')).toContainText('This score uses the questions')
  await p.getByRole('combobox',{name:'Show answers'}).selectOption('flag')
  await p.locator('#answers summary').filter({hasText:'Worked solution'}).press('Enter')
  await expect(p.locator('#answers')).toContainText('11.625 mm')
  await width(p)

  await p.goto('/courses/computing/mid-a')
  await expect(p.locator('main')).toContainText('You took an earlier edition')
  await expect(p.getByRole('link',{name:/Earlier edition/})).toHaveAttribute('href',resume(draft))
  await enter(p,'Start Midterm A')
  await enter(p,'Question 4, unanswered')
  await expect(p.locator('#question-stem')).toContainText('A positioning loop starts')
  await expect(p.locator('main')).not.toContainText('Earlier edition')
  await expect(p.getByLabel('Completed updates')).toHaveValue('')
  await p.getByLabel('Completed updates').fill('8')
  await enter(p,'Review paper')
  await enter(p,'Submit paper')
  await enter(p,'Submit now')
  await expect(p.locator('main .lead')).toHaveText('1 of 12 correct · 11 unanswered')
  await expect(p.locator('#answers')).not.toContainText('A balance loop begins')
  await p.goto('/courses/computing?view=record')
  await expect(p.locator('main a[href*="old-draft"]').first()).toContainText('Earlier edition')
  await p.goto(resume(draft))
  await expect(p.locator('#answers')).toContainText('A balance loop begins')
  await expect(p.locator('main .lead')).toHaveText('1 of 12 correct · 11 unanswered')

  await p.goto(resume(report))
  await expect(p.locator('#answers')).toContainText('A trial records no failures among 40')
  await expect(p.locator('main')).toContainText('59 seconds elapsed')
  await expect(p.locator('main .lead')).toHaveText('1 of 12 correct · 11 unanswered')
  await expect(p.locator('main')).toContainText('Earlier edition')
  await width(p)
})

test('the new slide drawing follows its edition through a sitting and a marked paper',async({page:p})=>{
  await p.setViewportSize({width:360,height:800})
  const edit=updates.find(r=>r.id==='machine/final-a')!
  const original=papers.find(pub=>pub.edition===edit.before)!
  const then=Date.now()-100000
  const past=begin(original,'earlier-slide-check',false,then)
  past.rows[5].entry='35 μm'
  past.rows[5].flag=true
  const pastResult=sealedAt(past,then+10000)
  await restore(p,pastResult)
  await p.goto(resume(pastResult))
  await expect(p.locator('main .lead')).toHaveText('1 of 20 correct · 19 unanswered')
  await p.getByRole('combobox',{name:'Show answers'}).selectOption('flag')
  await expect(p.locator('#answers')).toContainText('C = 25.60')
  await expect(p.locator('#answers')).not.toContainText('25.64')
  await expect(p.locator('#answers .exam-reading')).toHaveCount(0)
  await expect(p.locator('#answers .engineering-plate')).toHaveCount(0)

  await p.goto('/courses/machine/final-a')
  await expect(p.getByRole('link',{name:/Earlier edition/})).toHaveAttribute('href',resume(pastResult))
  await enter(p,'Start Final A')
  await enter(p,'Question 6, unanswered')
  const head=p.getByRole('heading',{name:/Mechanical design · Final A Question 6 of 20/})
  await expect(head).toBeFocused()
  await expect(head).toHaveAccessibleDescription(/25.64 ± 0.03 mm/)
  const plate=p.locator('.answer-body .engineering-plate')
  await expect(plate).toContainText('C = 25.64 ± 0.03')
  await expect(plate.locator('svg')).toHaveAccessibleName(/25.64/)
  await expect(plate).not.toContainText('15 μm')
  await expect(p.locator('main .exam-reading')).toHaveCount(0)
  await expect(p.locator('.answer-body .steps-reading')).toHaveCount(0)
  await plate.locator('summary').press('Enter')
  const view=plate.locator('.plate-paper')
  await expect(plate.locator('summary')).toContainText('Fit full diagram')
  const left=plate.getByRole('button',{name:'Left',exact:true})
  const right=plate.getByRole('button',{name:'Right',exact:true})
  await expect(left).toHaveAttribute('aria-disabled','true')
  await right.press('Enter')
  await expect(left).toHaveAttribute('aria-disabled','false')
  await expect.poll(()=>view.evaluate(n=>n.scrollLeft)).toBeGreaterThan(0)
  await left.press('Enter')
  await expect.poll(()=>view.evaluate(n=>n.scrollLeft)).toBe(0)
  await view.focus()
  await view.press('ArrowRight')
  const space=await view.evaluate(n=>{
    const caption=n.closest('figure')!.querySelector('figcaption')!.getBoundingClientRect()
    const below=n.closest('figure')!.querySelector('summary')!.getBoundingClientRect()
    const rect=n.getBoundingClientRect(),style=getComputedStyle(n)
    const outline=parseFloat(style.outlineWidth)+parseFloat(style.outlineOffset)
    return Math.min(rect.top-caption.bottom,below.top-rect.bottom)-outline
  })
  expect(space).toBeGreaterThanOrEqual(2)
  await expect.poll(()=>view.evaluate(n=>n.scrollLeft)).toBeGreaterThan(0)
  await view.press('End')
  await expect.poll(()=>view.evaluate(n=>n.scrollWidth-n.scrollLeft-n.clientWidth)).toBeLessThanOrEqual(1)
  await expect(right).toHaveAttribute('aria-disabled','true')
  await view.press('ArrowLeft')
  await expect.poll(()=>view.evaluate(n=>n.scrollWidth-n.scrollLeft-n.clientWidth)).toBeGreaterThan(1)
  await view.press('Home')
  await expect.poll(()=>view.evaluate(n=>n.scrollLeft)).toBe(0)
  await width(p)
  await p.getByLabel('Half-tolerance for B').fill('0.015 mm')
  await enter(p,'Flag for review')
  await enter(p,'Review paper')
  await enter(p,'Submit paper')
  await enter(p,'Submit now')
  await expect(p.locator('main .lead')).toHaveText('1 of 20 correct · 19 unanswered')
  await p.getByRole('combobox',{name:'Show answers'}).selectOption('flag')
  await expect(p.locator('#answers .engineering-plate')).toContainText('C = 25.64')
  await p.locator('#answers summary').filter({hasText:'Worked solution'}).press('Enter')
  await expect(p.locator('#answers')).toContainText('15 μm')
  await p.setViewportSize({width:320,height:800})
  await p.evaluate(()=>document.fonts.ready)
  const inequalities=p.locator('#answers .equation').nth(1)
  await expect(inequalities.locator('math')).toHaveCount(1)
  await expect(inequalities.locator('.katex-display')).toHaveCount(2)
  await expect.poll(()=>inequalities.evaluate(n=>n.scrollWidth-n.clientWidth)).toBeLessThanOrEqual(1)
  const rows=await inequalities.locator('.katex-display').evaluateAll(lines=>lines.map(n=>n.getBoundingClientRect().top))
  expect(rows[1]).toBeGreaterThan(rows[0])
  // At high magnification a single relation can still exceed the page width.
  await inequalities.evaluate(n=>n.style.fontSize='210%')
  await expect.poll(()=>inequalities.evaluate(n=>n.scrollWidth-n.clientWidth)).toBeGreaterThan(1)
  // The browser has measured the enlarged line. Now verify the reader
  // exposes it for keyboard use before sending a key to the page.
  await expect(inequalities).toHaveAttribute('tabindex','0')
  await expect(inequalities).toHaveAccessibleDescription(/Home and End/)
  await inequalities.focus()
  await expect(inequalities).toBeFocused()
  await p.keyboard.press('End')
  await expect.poll(()=>inequalities.evaluate(n=>n.scrollWidth-n.scrollLeft-n.clientWidth)).toBeLessThanOrEqual(1)
  await expect(inequalities).toBeFocused()
  await p.keyboard.press('Home')
  await expect.poll(()=>inequalities.evaluate(n=>n.scrollLeft)).toBe(0)
  await inequalities.evaluate(n=>n.style.removeProperty('font-size'))
  await expect.poll(()=>inequalities.evaluate(n=>n.tabIndex)).toBe(-1)
  const reading=p.locator('#answers .exam-reading')
  await expect(reading).toContainText('Shigley’s Mechanical Engineering Design · 11th edition · Section 1–14 · pp. 28–29')
  await expect(reading.locator('a')).toHaveAttribute('href','/courses/machine/12#textbook')
  await width(p)
  const report=p.url()
  await reading.locator('a').press('Enter')
  await expect(p.locator('#textbook')).toContainText('Two stops must be 36.00 ± 0.08 mm apart')
  await expect(p.locator('#textbook .book-answer')).not.toHaveAttribute('open','')
  await p.goto(report)
  await expect(p.locator('#answers .engineering-plate').filter({hasText:'C = 25.64'})).toHaveCount(1)
  await p.goto(resume(pastResult))
  await expect(p.locator('#answers .engineering-plate')).toHaveCount(0)
  await expect(p.locator('main .lead')).toHaveText('1 of 20 correct · 19 unanswered')
})

test('the aperture result uses its own marking rule and names the right side of the limit',async({page:p})=>{
  await p.setViewportSize({width:320,height:760})
  const {before,after}=limits.find(row=>row.id==='physics2/final-b')!
  const set=[
    [before,'3.17 mm',1,'Under the small-angle Rayleigh criterion'],
    [after,'3.17 mm',0,'A smaller positive aperture broadens'],
    [after,'3173 μm',0,'A larger aperture gives a narrower spot'],
    [after,'0.003172 m',1,'first-minimum coefficient of 1.22']
  ] as const
  const submitted=set.map(([edition,value],i)=>{
    const when=Date.now()-(6-i)*30000
    const form=papers.find(pub=>pub.edition===edition)!
    const paper=begin(form,'aperture-review-'+i,false,when)
    paper.rows[19].entry=value
    paper.rows[19].flag=true
    return sealedAt(paper,when+10000)
  })
  await restore(p,...submitted)
  for(const [i,paper] of submitted.entries()){
    const [edition,,points,feedback]=set[i]
    await p.goto(resume(paper))
    await expect(p.locator('main .lead')).toHaveText(points+' of 20 correct · 19 unanswered')
    await p.getByRole('combobox',{name:'Show answers'}).selectOption('flag')
    const report=p.locator('#answers')
    await expect(report).toContainText(feedback)
    await expect(report.locator('.engineering-plate')).toContainText('Two sources and a circular aperture')
    await report.locator('summary').filter({hasText:'Worked solution'}).press('Enter')
    await expect(report.locator('.exam-reading')).toHaveCount(edition===after?1:0)
    await width(p)
  }
})

test('a long senior design question separates the rules from the signed observations',async({page:p})=>{
  await p.setViewportSize({width:320,height:760})
  await p.goto('/courses/capstone2/mid-b')
  await enter(p,'Start Midterm B')
  await enter(p,'Question 11, unanswered')
  await expect(p.getByRole('heading',{name:/Question 11 of 12/})).toBeFocused()
  const text=p.locator('#question-stem p')
  await expect(text).toHaveCount(3)
  await expect(text.nth(1)).toContainText('The absolute value of this difference')
  await expect(text.nth(2)).toContainText('+0.02°, +0.05° and −0.01°')
  await expect(p.locator('.answer-body .engineering-plate')).toContainText('Reference readings and trial order')
  await expect(p.locator('.answer-body')).not.toContainText('−0.06°')
  await width(p)
  await enter(p,'Flag for review')
  await enter(p,'Review paper')
  await enter(p,'Submit paper')
  await enter(p,'Submit now')
  await p.getByRole('combobox',{name:'Show answers'}).selectOption('flag')
  await expect(p.locator('#answers .exam-stem p')).toHaveCount(3)
  await p.locator('#answers summary').filter({hasText:'Worked solution'}).press('Enter')
  await expect(p.locator('#answers .exam-reading')).toContainText('Shigley')
  const link=p.getByRole('link',{name:'Follow the design case'})
  await expect(link).toHaveAttribute('href',/^\/courses\/capstone2\/\d\d#idea-\d+$/)
  await link.press('Enter')
  await expect(p.locator('section[id^=idea-]:focus')).toContainText('Shigley')
  await width(p)
})

test.describe('drawing delivery',()=>{
  // Intercept just the module request before it reaches the network cache.
  test.use({serviceWorkers:'block'})
  for(const load of ['slow','offline'] as const)test((load==='offline'?'An offline':'A slow')+' drawing leaves a timed paper usable',async({page:p})=>{
    const paper=papers.find(r=>r.current&&r.course==='machine'&&r.id==='final-a')!
    const attempt=begin(paper,'timed-slide-004',true,Date.now()-58000)
    attempt.index=5
    await restore(p,attempt)
    let release!:()=>void
    const wait=new Promise<void>(resolve=>{release=resolve})
    await p.route(url=>url.pathname.includes('final-a-'+paper.edition),async route=>{
      if(load==='offline')return route.abort('internetdisconnected')
      await wait
      return route.continue()
    })
    try{
      await p.goto(resume(attempt),{waitUntil:'domcontentloaded'})
      await expect(p.getByRole('timer')).toContainText('left')
      await expect(p.locator('#question-stem')).toContainText('25.64')
      await expect(p.locator('.answer-body [role="status"]')).toContainText(load==='slow'?'Loading the diagram':'The diagram is unavailable')
      const answer=p.getByLabel('Half-tolerance for B')
      await answer.fill('0.015 mm')
      await expect(answer).toBeFocused()
      release()
      if(load==='slow'){
        await expect(p.locator('.answer-body .engineering-plate')).toContainText('C = 25.64')
        await expect(answer).toBeFocused()
      }
      await expect(answer).toHaveValue('0.015 mm')
      await enter(p,'Review paper')
      await expect(p.locator('main')).toContainText('1 of 20 answered')
      await enter(p,'Submit paper')
      await enter(p,'Submit now')
      await expect(p.locator('main .lead')).toHaveText('1 of 20 correct · 19 unanswered')
    }finally{release()}
  })
})

test('a missing publication and a link under the wrong course never substitute another exam',async({page:p})=>{
  const attempt=begin(old('computing/mid-a'),'missing-edition-01',false,Date.now()-9000)
  attempt.edition='fedcba0987654321'
  attempt.rows[3].notes='An unpublished draft cannot be marked.'
  await restore(p,attempt)
  await p.goto('/courses/computing/mid-a')
  await expect(p.locator('main')).toContainText('Your saved answers are intact')
  await expect(button(p,'Start Midterm A')).toHaveCount(0)
  for(const link of [resume(attempt),resume({...attempt,course:'statistics'}),'/courses/computing/mid-a?paper=']){
    await p.goto(link)
    await expect(p.locator('main h1')).toHaveText('Paper unavailable')
    await expect(p.locator('main')).not.toContainText(attempt.rows[3].notes)
    await expect(p.locator('.answer-body')).toHaveCount(0)
    await expect(button(p,'Start Midterm A')).toHaveCount(0)
  }
})
