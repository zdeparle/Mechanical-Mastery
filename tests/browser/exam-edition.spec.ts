import {expect,test,type Page} from '@playwright/test'
import {begin,handInKey,paperKey,resume,sealedAt,type Script} from '../../src/degree/paper'
import {papers} from '../../src/degree/papers'
import changes from '../assessment/rotations.json' with {type:'json'}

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
  await expect(p.locator('.answer-body h1')).toContainText('A balance loop begins')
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
  await expect(p.locator('.answer-body h1')).toContainText('A positioning loop starts')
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
