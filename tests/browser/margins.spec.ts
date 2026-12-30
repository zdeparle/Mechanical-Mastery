import {test,expect,type Page} from '@playwright/test'
import {AxeBuilder} from '@axe-core/playwright'
import {readFile} from 'node:fs/promises'

const original='I used the final voltage for every increment of charge.'
const change='Integrate V dQ. The earlier charge enters at a lower voltage.'
const start=(p:Page)=>p.getByLabel('My first approach',{exact:true})
const correction=(p:Page)=>p.getByLabel('After comparing my reasoning',{exact:true})
async function fits(p:Page){
  expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
}
async function audit(p:Page,selector:string){
  const data=await new AxeBuilder({page:p}).include(selector).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
  expect(data.violations.map(v=>v.id+' '+v.nodes.map(n=>n.target).join(' '))).toEqual([])
}

test('original work and revision are separate, ungraded and readable from the course list',async({page:p,browserName})=>{
  await p.setViewportSize({width:320,height:780})
  await p.goto('/courses/calc2/01#textbook')
  const panel=p.locator('article.reader #textbook')
  await expect(panel).toBeFocused()
  const answer=panel.locator('.book-answer p')
  await expect(answer).toBeHidden()
  await panel.getByRole('button',{name:'Write in the margin'}).press('Enter')
  await start(p).fill(original)
  await expect(answer).toBeHidden()
  await panel.locator('.book-answer summary').press('Enter')
  await expect(answer).toBeVisible()
  const explanation=await answer.innerText()
  await correction(p).fill(change)
  await expect(start(p)).toHaveValue(original)
  await fits(p)
  if(browserName==='chromium')await audit(p,'#textbook')
  await panel.getByRole('link',{name:'Read my course notes'}).press('Enter')
  const notes=p.locator('.course-margins')
  await expect(notes.locator('summary')).toBeFocused()
  await expect(notes).toHaveAttribute('open','')
  await expect(notes).toContainText(original)
  await expect(notes).toContainText(change)
  await expect(notes).toContainText('Section 7.1')
  await expect(notes).not.toContainText(explanation)
  if(browserName==='chromium')await audit(p,'#books')
  await fits(p)
  await notes.getByRole('link',{name:'Edit week 01 note'}).press('Enter')
  await expect(p.locator('#margin-note')).toBeFocused()
  await expect(answer).toBeHidden()
  await expect(start(p)).toHaveValue(original)
  await correction(p).fill('')
  await p.reload()
  await expect(start(p)).toHaveValue(original)
  await expect(correction(p)).toHaveValue('')
  await start(p).fill('')
  await p.goto('/courses/calc2#books')
  await expect(p.locator('#books .book-entry')).toHaveCount(14)
  await expect(p.locator('.course-margins')).toHaveCount(0)
})

test('reading notes recover from a backup without PDF data or progress credit, including design weeks',async({page:p,browser,baseURL,browserName})=>{
  await p.setViewportSize({width:390,height:844})
  await p.goto('/settings')
  await p.getByRole('button',{name:'Dark',exact:true}).click()
  await p.goto('/courses/capstone1/04#margin-note')
  const draft='Mark the number of screw starts on the drawing.'
  await p.getByLabel('My first design choice',{exact:true}).fill(draft)
  await expect(p.locator('article.reader .design-case')).toContainText('Section 8–1')
  await expect(p.locator('.design-comparison p').first()).toBeHidden()
  await p.locator('.design-comparison summary').press('Enter')
  await expect(p.locator('.design-comparison p').first()).toContainText('motor shaft')
  await expect(p.getByLabel('My first design choice',{exact:true})).toHaveValue(draft)
  await p.getByLabel('After checking the design',{exact:true}).fill('Use the lead when finding travel.')
  await fits(p)
  if(browserName==='chromium')await audit(p,'.design-case')
  await p.goto('/courses/calc2/01#margin-note')
  await start(p).fill(original)
  const testFile='only-in-this-tab.pdf'
  await p.locator('article.reader .own-copy summary').press('Enter')
  await p.locator('article.reader input[type=file]').setInputFiles({name:testFile,mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.7\nprivate-page-material\n%%EOF')})
  await p.getByRole('button',{name:'Forget this PDF'}).waitFor()
  await p.goto('/settings')
  const waiting=p.waitForEvent('download')
  await p.getByRole('button',{name:'Export my work'}).click()
  const raw=await readFile(await (await waiting).path(),'utf8')
  expect(raw).not.toMatch(/only-in-this-tab|private-page-material|blob:|%PDF/)
  const entries=JSON.parse(raw).entries as {key:string,rev:string,value:{text:string}}[]
  const work=entries.filter(e=>e.key.startsWith('coursework:'))
  expect(work.map(r=>r.value.text).sort()).toEqual([original,draft,'Use the lead when finding travel.'].sort())
  expect(work.every(r=>r.key.includes(':margin-'))).toBe(true)
  const early=work.find(e=>e.value.text===original)!
  const source={...early,key:early.key.replace(/margin-[0-9a-f]{12}/,'margin-0123456789ab'),rev:'earlier-edition',
    value:{reference:'Earlier passage',question:'Old question',text:'Keep the first attempt with the old question.'}}
  const bundle={...JSON.parse(raw),entries:[...entries,source]}
  const ctx=await browser.newContext({baseURL})
  try{
    const b=await ctx.newPage()
    await b.goto('/settings')
    await b.locator('input[type=file]').setInputFiles({name:'reading-work.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(bundle))})
    await b.getByRole('button',{name:'Merge work'}).click()
    await b.goto('/courses/capstone1/04#margin-note')
    await expect(b.getByLabel('My first design choice',{exact:true})).toHaveValue(draft)
    await b.goto('/courses/calc2#margin-notes')
    await expect(b.locator('.course-margins section')).toHaveCount(2)
    await expect(b.locator('.course-margins section').first()).toContainText(original)
    await expect(b.locator('.course-margins section').last()).toContainText('Old question')
    await expect(b.locator('.course-margins section').last()).not.toContainText(original)
    await b.goto('/courses/calc2/01#margin-note')
    await expect(start(b)).toHaveValue(original)
    await expect(b.getByRole('button',{name:'Forget this PDF'})).toHaveCount(0)
  }finally{await ctx.close()}
})
