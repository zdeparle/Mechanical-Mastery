import {test,expect} from '@playwright/test'
import {AxeBuilder} from '@axe-core/playwright'
import {volumeFor} from '../../src/degree/books/volumes'

test('a mixed reading list keeps its course typography and takes the reader to the assigned passage',async({page:p})=>{
  await p.setViewportSize({width:360,height:800})
  await p.goto('/courses/statics')
  const content=p.locator('main#content')
  await expect(content).toHaveAttribute('data-volume','hibbeler')
  await expect(content.locator('.volume-credit cite')).toHaveText('Mechanics of Materials')
  await expect(content.locator('.volume-plate svg')).toHaveAttribute('aria-hidden','true')
  const binding=()=>content.evaluate(el=>getComputedStyle(el).getPropertyValue('--print').trim())
  const before=await binding()
  expect(before).toBe('#005c96')
  await content.getByRole('link',{name:'Start week 1'}).press('Enter')
  await expect(content.locator('.chapter-running cite')).toHaveText('Physics: Principles with Applications')
  expect(await binding()).toBe(before)
  await content.locator('.chapter-running a').press('Enter')
  await expect(p.locator('#textbook')).toBeFocused()
  await expect(p.locator('#textbook .book-answer p')).toBeHidden()
  await p.locator('.book-exercise a.caption').press('Enter')
  await expect(p.locator('#books')).toBeFocused()
  await content.getByRole('link',{name:'All courses',exact:true}).click()
  await expect(content.locator('#sequence')).toBeVisible()
  await expect(content).not.toHaveAttribute('data-volume')
  await content.getByRole('link',{name:'Calculus II syllabus'}).click()
  await expect(content).toHaveAttribute('data-volume','stewart')
  await expect(content.locator('.volume-credit cite')).toContainText('Early Transcendentals')
  expect(await binding()).not.toBe(before)
})

test('the course treatment reaches study tools and follows a return to the syllabus',async({page:p})=>{
  await p.goto('/courses/capstone1')
  const main=p.locator('main#content')
  await main.getByRole('link',{name:'Course record',exact:true}).first().press('Enter')
  await expect(main).toHaveAttribute('data-volume','shigley')
  await expect(p).toHaveURL(/view=record/)
  await p.goBack()
  await main.locator('#books .book-entry').nth(5).click()
  await expect(main.locator('.chapter-running a')).toHaveAttribute('href','#idea-5')
  await main.locator('.chapter-running a').press('Enter')
  await expect(main.locator('#idea-5')).toBeFocused()
  await expect(main.locator('#idea-5 h2').first()).toHaveAttribute('data-section','6.1')
  await expect(main.locator('#examples .worked-label').first()).toHaveText('Example 1')
  await p.goto('/courses/senior-design')
  await expect(main).toHaveAttribute('data-volume','shigley')
  await expect(main.locator('h1')).toBeVisible()
  await p.goto('/tools')
  await expect(main).not.toHaveAttribute('data-volume')
})

for(const dark of [false,true])test('chapter openings, reading links and examples · '+(dark?'dark':'paper'),async({page:p,browserName})=>{
  test.skip(browserName!=='chromium','Run the cross-course palette check in Chromium.')
  test.setTimeout(180000)
  await p.setViewportSize(dark?{width:320,height:740}:{width:1440,height:900})
  if(dark){
    await p.goto('/settings')
    await p.getByRole('button',{name:'Dark',exact:true}).click()
    await expect(p.locator('html')).toHaveAttribute('data-theme','dark')
  }
  for(const id of ['calc2','physics1','calc3','linear','statics','diffeq','materials','thermo','fluids','heat','controls','capstone1','aero','fracture']){
    await test.step(id,async()=>{
      await p.goto('/courses/'+id+'/01')
      await expect(p.locator('main#content')).toHaveAttribute('data-volume',volumeFor(id)!)
      await expect(p.locator('article.reader h1')).toBeVisible()
      await p.evaluate(()=>document.fonts.ready.then(()=>true))
      expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
      const scan=await new AxeBuilder({page:p}).include('.chapter-leaf').include('#example-1')
        .withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
      expect(scan.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
    })
  }
})
