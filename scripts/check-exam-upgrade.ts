/** Open an actual paper in an earlier build, then switch deployments
 * without changing the browser origin or clearing local state. Only the
 * two local production builds are used. The test writes no account data. */
import {expect} from '@playwright/test'
import {rehearsal} from './study-rehearsal'

// Compare the machine drawing (--slide), the optics specification
// (--aperture) or the original computing midterm (neither flag).
const slide=process.argv.includes('--slide')
const aperture=process.argv.includes('--aperture')
const [then,now='dist']=process.argv.slice(2).filter(s=>s!=='--slide'&&s!=='--aperture')
await rehearsal(then,now,async({classroom,ready,snapshot,press,deploy})=>{
  const {home,start,question,label,note,before,earlier,after,revised,grade}=aperture?{
    home:'/courses/physics2/final-b',start:'Start Final B',question:'Question 20',
    label:'Minimum diameter',note:'A smaller aperture spreads the image of each point.',
    before:'Under the small-angle Rayleigh criterion',earlier:'3.17 mm',
    after:'first-minimum coefficient of 1.22',revised:'3.17 mm',
    grade:'1 of 20 correct · 19 unanswered'
  }:slide?{
    home:'/courses/machine/final-a',start:'Start Final A',question:'Question 6',
    label:'Half-tolerance for B',note:'Both blocks can be at the same limit.',
    before:'C = 25.60',earlier:'35 μm',after:'25.64 ± 0.03 mm',revised:'0.015 mm',
    grade:'1 of 20 correct · 19 unanswered'
  }:{
    home:'/courses/computing/mid-a',start:'Start Midterm A',question:'Question 4',
    label:'Completed updates',note:'At 11.625 mm the residual is exactly 3 N.',
    before:'A balance loop begins',earlier:'5',after:'A positioning loop starts',revised:'8',
    grade:'1 of 12 correct · 11 unanswered'
  }
  const diagramName=aperture?'Two sources and a circular aperture':'C = 25.64'
  const a=await classroom.newPage()
  await a.goto(home)
  await press(a,start)
  await press(a,question+', unanswered')
  await expect(a.locator('#question-stem, .answer-body .prompt-title')).toContainText(before)
  await a.getByLabel(label).fill(earlier)
  await press(a,'Flag for review')
  await a.locator('main summary').filter({hasText:'Working notes'}).press('Enter')
  await a.locator('#exam-notes').fill(note)
  await ready(a)
  const link=a.url()
  const original=await a.locator('#question-stem, .answer-body .prompt-title').innerText()
  await classroom.setOffline(true)
  await a.reload({waitUntil:'domcontentloaded'})
  await expect(a.locator('#question-stem, .answer-body .prompt-title')).toHaveText(original)
  await expect(a.getByLabel(label)).toHaveValue(earlier)
  console.log('Earlier question, entry and flag saved. Reloaded the old sitting offline.')

  deploy()
  await classroom.setOffline(false)
  const b=await classroom.newPage()
  await b.goto(link)
  await expect(b.locator('main')).toContainText('Earlier edition')
  await expect(b.locator('#question-stem, .answer-body .prompt-title')).toHaveText(original)
  await expect(b.getByLabel(label)).toHaveValue(earlier)
  await expect(b.getByRole('button',{name:question+', answered, flagged'})).toBeVisible()
  await b.locator('main summary').filter({hasText:'Working notes'}).press('Enter')
  await expect(b.locator('#exam-notes')).toHaveValue(note)
  await ready(b)
  await b.evaluate(()=>window.scrollTo(0,0))
  if(aperture)await expect(b.locator('.answer-body .engineering-plate')).toContainText(diagramName)
  await snapshot(b,aperture?'continued-optics':'continued')
  await expect(a.locator('#question-stem, .answer-body .prompt-title')).toHaveText(original)
  console.log('New release reopened the old draft at the right question, with notes and flag.')
  await classroom.setOffline(true)
  await b.reload({waitUntil:'domcontentloaded'})
  await expect(b.locator('main')).toContainText('Earlier edition')
  await expect(b.getByLabel(label)).toHaveValue(earlier)
  await press(b,'Review paper')
  await press(b,'Submit paper')
  await press(b,'Submit now')
  for(const p of [b,a]){
    await expect(p.locator('main .lead')).toHaveText(grade)
    await expect(p.locator('#answers')).toContainText(before)
  }
  await classroom.setOffline(false)
  await b.reload()
  await expect(b.locator('main .lead')).toHaveText(grade)
  await b.evaluate(()=>window.scrollTo(0,0))
  await snapshot(b,aperture?'marked-optics':'marked')
  console.log('The earlier form survived a second disconnection. Both open tabs showed one correct answer.')
  await b.goto(home)
  await expect(b.getByRole('link',{name:/Earlier edition/})).toHaveCount(1)
  await press(b,start)
  await press(b,question+', unanswered')
  await expect(b.locator('#question-stem, .answer-body .prompt-title')).toContainText(after)
  await expect(b.getByLabel(label)).toHaveValue('')
  await b.getByLabel(label).fill(revised)
  if(slide||aperture){
    const diagram=b.locator('.answer-body .engineering-plate')
    await expect(diagram).toContainText(diagramName)
    await ready(b)
    await classroom.setOffline(true)
    await b.reload({waitUntil:'domcontentloaded'})
    await expect(b.getByLabel(label)).toHaveValue(revised)
    await expect(diagram).toContainText(diagramName)
    await diagram.locator('summary').press('Enter')
    await expect(diagram.locator('details')).toHaveAttribute('open','')
    await snapshot(b,aperture?'optics-offline':'revised-offline')
    await classroom.setOffline(false)
    console.log('The revised drawing still opens offline and preserves the new response.')
  }
  await press(b,'Review paper')
  await press(b,'Submit paper')
  await press(b,'Submit now')
  await expect(b.locator('main .lead')).toHaveText(aperture?'0 of 20 correct · 19 unanswered':grade)
  if(slide||aperture){
    await b.getByRole('combobox',{name:'Show answers'}).selectOption('all')
    await expect(b.locator('#answers figure').filter({hasText:diagramName})).toHaveCount(1)
  }
  if(aperture){
    const miss=b.getByText(/A smaller positive aperture broadens/)
    await expect(miss).toHaveCount(1)
    await miss.scrollIntoViewIfNeeded()
    await snapshot(b,'optics-too-small')
    await b.goto(home)
    await press(b,start)
    await press(b,question+', unanswered')
    await b.getByLabel(label).fill('0.003172 m')
    await press(b,'Review paper')
    await press(b,'Submit paper')
    await press(b,'Submit now')
    await expect(b.locator('main .lead')).toHaveText(grade)
    console.log('3.17 mm retained its original mark, missed the new limit, and 0.003172 m met the new requirement.')
  }
  await b.goto(link)
  await expect(b.locator('main .lead')).toHaveText(grade)
  if(slide)await expect(b.locator('#answers figure')).toHaveCount(0)
  if(aperture)await expect(b.locator('#answers figure').filter({hasText:diagramName})).toHaveCount(1)
  await expect(b.locator('#answers')).toContainText(before)
  await expect(b.locator('#answers')).not.toContainText(after)
  console.log('The new sitting used the revised rule. The earlier grade is still available.')
})
