import {test,expect,type Page} from '@playwright/test'
import {AxeBuilder} from '@axe-core/playwright'
import {reviews} from '../../src/degree/reviews'
import {books,pages} from '../../src/degree/books/editions'
import {readingAddress} from '../../src/degree/books/readingLink'

const subject='/courses/calc2'
const url=subject+'/review'
const button=(p:Page,name:string)=>p.getByRole('button',{name,exact:true})
const privateText='Count the endpoint contribution before subtracting the moment.'
async function fit(p:Page){
  expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
}
test('week notes and marked topics return privately without changing first attempts',async({page:p,browserName})=>{
  await p.setViewportSize({width:390,height:844})
  await p.goto(subject)
  await p.getByRole('link',{name:'Study sheet',exact:true}).press('Enter')
  await expect(p).toHaveURL(new RegExp(url+'$'))
  const items=p.locator('.review-question')
  await expect(items).toHaveCount(14)
  await expect(p.locator('.review-answer')).toHaveCount(0)
  const choice=p.getByRole('combobox',{name:'Choose weeks'})
  await choice.selectOption('midterm')
  await expect(items).toHaveCount(7)
  await expect(p.locator('#week-08')).toHaveCount(0)
  const first=p.locator('#week-01')
  await first.locator('summary').press('Enter')
  await first.getByRole('textbox').fill(privateText)
  await first.locator('.mark-again').press('Enter')
  await expect(first.locator('.mark-again')).toHaveAttribute('aria-pressed','true')
  await first.locator('.check-review').press('Enter')
  await expect(first.locator('.equation .katex')).toBeVisible()
  await expect(first.locator('.review-source a[href^="/courses/"]')).toHaveAttribute('href','/courses/calc2/01#textbook')
  await expect(first.locator('.review-source a[target=_blank]')).toHaveAttribute('href',/^https:\/\/openstax.org/)
  await fit(p)
  if(browserName==='chromium'){
    const a=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
    expect(a.violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([])
  }
  await choice.selectOption('second')
  await expect(items).toHaveCount(7)
  await expect(first).toHaveCount(0)
  await choice.selectOption('marked')
  await expect(items).toHaveCount(1)
  await p.reload()
  await expect(items).toHaveCount(1)
  await expect(first.locator('.review-answer')).toHaveCount(0)
  await first.locator('summary').press('Enter')
  await expect(first.getByRole('textbox')).toHaveValue(privateText)
  await first.locator('.mark-again').press('Enter')
  await expect(p.getByRole('heading',{name:'No questions marked'})).toBeVisible()
  await expect(choice).toBeFocused()
  await button(p,'Show all weeks').press('Enter')
  await expect(items).toHaveCount(14)
  await p.getByRole('link',{name:'Course record',exact:true}).press('Enter')
  await expect(p.locator('main')).not.toContainText(privateText)
  await expect(p.locator('dt').filter({hasText:'Weekly problems checked'}).locator('..').locator('dd')).toHaveText(/0\s+of 69/)
  await p.goto(subject+'/01')
  await p.setViewportSize({width:1440,height:960})
  await p.getByRole('link',{name:'Study sheet · Week 01'}).press('Enter')
  await expect(p).toHaveURL(/calc2\/review#week-01$/)
  await expect(first).toBeInViewport()
})

test('a former question returns with its own editable note and stays out of the current handout',async({page:p})=>{
  await p.setViewportSize({width:360,height:820})
  const past='Previously I used every third timestamp.'
  const now='Inspect the sign of each omitted segment.'
  const entries=[
    {key:'coursework:computing:02:sheet-note',value:past,at:4231,rev:'older-note'},
    {key:'coursework:computing:02:sheet-mark',value:true,at:4232,rev:'older-mark'}
  ]
  await p.goto('/settings')
  await p.getByLabel('Progress export').setInputFiles({
    name:'sheet.json',mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({app:'mechanical-mastery',schema:2,entries}))
  })
  await button(p,'Merge work').click()
  await expect(p.locator('#data')).toContainText('2 records updated.')
  await p.goto('/courses/computing/review?set=marked')
  const section=p.locator('#week-02')
  const earlier=section.getByRole('textbox',{name:'Earlier notes for week 02',exact:true})
  const current=section.getByRole('textbox',{name:'Notes for week 02',exact:true})
  await expect(p.locator('.review-question')).toHaveCount(1)
  await expect(section.locator('.review-lead')).toContainText('every other position')
  await section.locator('summary').filter({hasText:'Write out your reasoning'}).press('Enter')
  await expect(current).toHaveValue('')
  await current.fill(now)
  await section.locator('summary').filter({hasText:'Earlier question and notes'}).press('Enter')
  await expect(section.getByText(/The Python slice/)).toBeVisible()
  await expect(earlier).toHaveValue(past)
  await earlier.fill(past+' Check both ends.')
  await fit(p)
  await p.reload()
  await section.locator('summary').filter({hasText:'Earlier question and notes'}).click()
  await expect(earlier).toHaveValue(past+' Check both ends.')
  await section.locator('summary').filter({hasText:'Your notes for week 02'}).click()
  await expect(current).toHaveValue(now)
  await p.evaluate(()=>{window.print=()=>{}})
  await button(p,'Print questions only').click()
  await p.emulateMedia({media:'print'})
  const paper=p.locator('.review-paper')
  await expect(paper).toContainText('every other position')
  for(const text of ['The Python slice',past,now])await expect(paper).not.toContainText(text)
  await expect(paper.locator('textarea')).toHaveCount(0)
})

test('a twice-revised question identifies the right note for each version, most recent first',async({page:p})=>{
  await p.setViewportSize({width:320,height:740})
  const notes=['Find the intersection of the constraints.','Use the change in kinetic energy after crossover.']
  const entries=['sheet-note','sheet-note-ed5f29bad4f2'].map((key,i)=>({
    key:'coursework:dynamics:04:'+key,value:notes[i],at:4800+i,rev:'previous-'+i
  }))
  await p.goto('/settings')
  await p.getByLabel('Progress export').setInputFiles({
    name:'previous.json',mimeType:'application/json',
    buffer:Buffer.from(JSON.stringify({app:'mechanical-mastery',schema:2,entries}))
  })
  await button(p,'Merge work').click()
  await expect(p.locator('#data')).toContainText('2 records updated.')
  await p.goto('/courses/dynamics/review#week-04')
  const item=p.locator('#week-04')
  const labels=item.locator('summary').filter({hasText:'Earlier question'})
  await expect(labels).toHaveText(['Earlier question and notes · Edition 2','Earlier question and notes · Edition 1'])
  for(const index of [1,0]){
    await labels.nth(1-index).press('Enter')
    const text=p.getByRole('textbox',{name:'Earlier notes for week 04 · Edition '+(index+1),exact:true})
    await expect(text).toHaveValue(notes[index])
    await expect(item.locator('details').filter({has:text})).toContainText(index?'next doubling of speed':'mechanical power ceiling')
    await text.fill(notes[index]+' Rechecked.')
  }
  await item.locator('summary').filter({hasText:'Write out your reasoning'}).press('Enter')
  await expect(item.getByLabel('Notes for week 04',{exact:true})).toBeEmpty()
  await fit(p)
  await p.reload()
  for(const index of [1,0]){
    await labels.nth(1-index).press('Enter')
    await expect(item.getByRole('textbox',{name:'Earlier notes for week 04 · Edition '+(index+1),exact:true})).toHaveValue(notes[index]+' Rechecked.')
  }
})

test('printing a selected range omits notes, optionally omits all solutions and restores the reader',async({page:p})=>{
  await p.goto(url+'?set=midterm')
  await p.evaluate(()=>{window.print=()=>{}})
  const first=p.locator('#week-01')
  await first.locator('summary').click()
  await first.getByRole('textbox').fill(privateText)
  await first.locator('.check-review').click()
  for(const answers of [false,true]){
    await button(p,answers?'Print worked notes':'Print questions only').click()
    await p.emulateMedia({media:'print'})
    const paper=p.locator('.review-paper')
    await expect(paper.locator('section')).toHaveCount(7)
    await expect(paper.locator('.review-paper-page')).toHaveCount(answers?4:3)
    await expect(paper.locator('.review-paper-answer')).toHaveCount(answers?7:0)
    await expect(paper).not.toContainText(privateText)
    if(!answers)await expect(paper).not.toContainText('The endpoint product')
    else await expect(paper).toContainText('The endpoint product')
    await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
    await expect(paper).toHaveCount(0)
    await p.emulateMedia({media:'screen'})
    await expect(first.getByRole('textbox')).toHaveValue(privateText)
  }
})

test.describe('study without JavaScript',()=>{
  test.use({javaScriptEnabled:false})
  test('every study sheet contains 14 complete explanations and points to the assigned sources',async({page:p,browserName,request})=>{
    test.skip(browserName!=='chromium','The static HTML is the same for every engine.')
    test.setTimeout(90000)
    for(const row of reviews){
      const response=await request.get('/courses/'+row.course+'/review')
      expect(response.ok()).toBe(true)
      const html=await response.text()
      expect(html.match(/id="week-\d\d"/g)?.length).toBe(14)
      for(const n of await row.read()){
        expect(html).toContain(n.reference.url.replaceAll('&','&amp;'))
        expect(html).toContain('href="/courses/'+row.course+'/'+n.week+'"')
        const {passage}=n.reference
        const [title,,edition]=books[passage.book]
        const citation='<cite>'+title+'</cite> · '+edition+' edition · Section '+passage.section+' · '+pages(passage)
        expect(html).toContain('href="'+readingAddress(row.course,n.week)+'">'+citation+'</a>')
      }
    }
    await p.setViewportSize({width:320,height:760})
    await p.goto('/courses/physics1/review#week-01')
    const first=p.locator('#week-01')
    await first.locator('summary').press('Enter')
    await expect(first.getByRole('heading',{name:'When it applies'})).toBeVisible()
    await expect(first.locator('math')).toHaveCount(1)
    await fit(p)
  })
})
