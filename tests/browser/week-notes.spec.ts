import {test,expect} from '@playwright/test'
import {readFile} from 'node:fs/promises'
import {AxeBuilder} from '@axe-core/playwright'

const url='/courses?term=1&week=1#week-question'
const idea='A constant acceleration gives a triangular area.'
const later='Compare the two systems of units before marking the drawing.'

test('a weekly comparison survives leaving the timetable, and the reading follows the same cart',async({page:p,browserName})=>{
  await p.setViewportSize({width:320,height:820})
  await p.goto(url)
  const section=p.locator('#week-question')
  const prompt=section.locator('summary').filter({hasText:'your reasoning'})
  await prompt.filter({hasText:'Write'}).press('Enter')
  const first=section.getByRole('textbox',{name:'Your reasoning',exact:true})
  const second=section.getByRole('textbox',{name:'After comparing',exact:true})
  await first.fill(idea)
  await expect(section).toContainText('ungraded')
  await prompt.filter({hasText:'Compare'}).press('Enter')
  await second.fill(later)
  await expect(section.locator('.entry-source')).toHaveCount(2)
  if(browserName==='chromium'){
    const results=await new AxeBuilder({page:p}).include('#week-question').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze()
    expect(results.violations).toEqual([])
  }
  const direct=section.getByRole('link',{name:'Reconstruct a run from rates'})
  await expect(direct).toHaveAttribute('href','/courses/physics1/01#idea-2')
  await direct.press('Enter')
  await expect(p).toHaveURL('/courses/physics1/01#idea-2')
  await expect(p.locator('#idea-2')).toContainText('Reconstruct a run from rates')
  await p.goBack()
  await expect(p).toHaveURL(url)
  await expect(second).toBeHidden()
  await prompt.filter({hasText:'Edit'}).press('Enter')
  await expect(first).toHaveValue(idea)
  await prompt.filter({hasText:'Compare'}).press('Enter')
  await expect(second).toHaveValue(later)
  await p.getByRole('combobox',{name:'Week',exact:true}).selectOption('2')
  await expect(section.locator('h3')).toHaveText('Count the intervals')
  await expect(first).toBeHidden()
  await expect(second).toBeHidden()
  await prompt.filter({hasText:'Write'}).press('Enter')
  await expect(first).toBeEmpty()
  await first.fill('There are ten intervals between eleven exposures.')
  const save=p.waitForEvent('download')
  await section.getByRole('button',{name:'Download term 1 notes'}).click()
  const file=await save
  expect(file.suggestedFilename()).toBe('term-1-reasoning.txt')
  const notes=await readFile(await file.path(),'utf8')
  await file.delete()
  expect(notes).toContain(idea)
  expect(notes).toContain(later)
  expect(notes).toContain('There are ten intervals between eleven exposures.')
  expect(notes).not.toContain('The triangular area under speed')
  expect(notes.indexOf('Week 01')).toBeLessThan(notes.indexOf('Week 02'))
  await p.getByRole('combobox',{name:'Term',exact:true}).selectOption('2')
  await expect(section.getByRole('button',{name:/Download term/})).toHaveCount(0)
  await expect(section.getByText(idea)).toHaveCount(0)
})

test('a cached timetable accepts private work offline without manufacturing course progress',async({page:p,context, browserName})=>{
  test.skip(browserName!=='chromium','Use Chromium for service-worker isolation.')
  await p.goto(url)
  await p.waitForFunction(()=>document.documentElement.dataset.offline==='ready'&&!!navigator.serviceWorker.controller)
  const section=p.locator('#week-question')
  const first=section.getByRole('textbox',{name:'Your reasoning',exact:true})
  await context.setOffline(true)
  try{
    await section.locator('summary').filter({hasText:'Write your reasoning'}).press('Enter')
    await first.fill(idea)
    await p.reload({waitUntil:'domcontentloaded'})
    await section.locator('summary').filter({hasText:'Edit your reasoning'}).press('Enter')
    await expect(first).toHaveValue(idea)
    await expect(p.getByRole('region',{name:/Physics I/})).toContainText('0 of 4 tried')
    await first.fill('')
    await p.reload({waitUntil:'domcontentloaded'})
    await expect(section.locator('summary').filter({hasText:'Write your reasoning'})).toBeVisible()
    await expect(section.getByRole('button',{name:/Download term/})).toHaveCount(0)
  }finally{await context.setOffline(false)}
})
