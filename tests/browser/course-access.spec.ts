import {test,expect} from '@playwright/test'

test('hints and worked solutions keep keyboard focus and closing help preserves the first attempt record',async({page})=>{
  await page.setViewportSize({width:320,height:740})
  await page.goto('/courses/physics1/01#problem-2')
  const q=page.locator('#problem-2')
  const value=q.getByRole('textbox',{name:/Total distance/})
  await q.getByRole('button',{name:'Check answer'}).press('Enter')
  await expect(value).toBeFocused()
  await expect(value).toHaveAttribute('aria-invalid','true')
  await expect(value).toHaveAccessibleDescription(/Enter a value/)
  await q.getByRole('button',{name:'Get a hint'}).press('Enter')
  const hide=q.getByRole('button',{name:'Hide hint'})
  await expect(hide).toBeFocused()
  await expect(hide).toHaveAttribute('aria-expanded','true')
  const hint=q.locator('[aria-live=polite]').filter({hasText:'Hint.'})
  await expect(hint).toBeVisible()
  await expect(hide).toHaveAttribute('aria-controls',(await hint.getAttribute('id'))!)
  await hide.press('Space')
  await expect(hint).toBeHidden()
  await expect(q.getByRole('button',{name:'Get a hint'})).toBeFocused()
  await value.fill('850 cm')
  await value.press('Enter')
  await expect(q.getByRole('status')).toContainText('Correct')
  await expect(q.getByRole('status')).toContainText('followed a hint')
  await q.getByRole('button',{name:'Show solution'}).press('Enter')
  const close=q.getByRole('button',{name:'Hide solution'})
  await expect(close).toBeFocused()
  await expect(q.getByRole('heading',{name:'Worked solution'})).toBeVisible()
  await close.press('Enter')
  await expect(q.getByRole('heading',{name:'Worked solution'})).toBeHidden()
  await expect(q.getByRole('button',{name:'Show solution'})).toBeFocused()
  await page.reload()
  await expect(value).toHaveValue('850 cm')
  await expect(q.getByRole('status')).toContainText('followed a hint')
})

test('an equation is in the tab order only while there is more of it to read',async({page})=>{
  await page.setViewportSize({width:320,height:640})
  await page.goto('/courses/statistics/07#idea-2')
  const line=page.locator('#idea-2 .equation').filter({hasText:'4.60517'}).first()
  await expect(line).toHaveAttribute('tabindex','0')
  await expect(line.locator('math')).toHaveCount(1)
  await expect(line).toHaveAccessibleDescription(/Home and End/)
  await line.press('End')
  await expect.poll(()=>line.evaluate(e=>e.scrollWidth-e.clientWidth-e.scrollLeft)).toBeLessThanOrEqual(1)
  await line.press('Home')
  await expect.poll(()=>line.evaluate(e=>e.scrollLeft)).toBe(0)
  await page.setViewportSize({width:1440,height:900})
  await expect.poll(()=>line.evaluate(e=>e.tabIndex)).toBe(-1)
  await page.setViewportSize({width:320,height:640})
  await expect(line).toHaveAttribute('tabindex','0')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
})

test('in-page reading links keep the week title and the timetable keeps the active picker',async({page})=>{
  await page.setViewportSize({width:360,height:740})
  await page.goto('/courses/calc2/01')
  const title='Integration by parts · Calculus II · Mechanical Mastery'
  await expect(page).toHaveTitle(title)
  await page.locator('.chapter-running a').press('Enter')
  await expect(page.locator('#textbook')).toBeFocused()
  await expect(page).toHaveTitle(title)
  await page.getByRole('link',{name:'Week 01 timetable'}).press('Enter')
  for(const name of ['Term','Week']){
    const picker=page.getByRole('combobox',{name,exact:true})
    await picker.focus()
    await picker.selectOption('2')
    await expect(picker).toHaveValue('2')
    await expect(picker).toBeFocused()
  }
  await expect(page).toHaveTitle(/Term 2 · Week 2/)
})

test('dimension labels and applied loads use system inks in both forced palettes',async({page,browserName})=>{
  test.skip(browserName!=='chromium','Forced palette emulation is checked in Chromium.')
  await page.setViewportSize({width:320,height:740})
  await page.goto('/courses/capstone1/06#problem-5')
  const drawing=page.locator('#problem-5 .plate-paper svg')
  await expect(drawing).toBeVisible()
  for(const colorScheme of ['dark','light'] as const){
    await page.emulateMedia({forcedColors:'active',colorScheme})
    await expect.poll(()=>drawing.evaluate(svg=>{
      const expected=(ink:string)=>{
        const swatch=document.createElement('span')
        swatch.style.cssText='forced-color-adjust:none;color:'+ink
        document.body.append(swatch)
        const value=getComputedStyle(swatch).color
        swatch.remove()
        return value
      }
      const colors=[...svg.querySelectorAll('text')].map(label=>getComputedStyle(label).fill)
      return getComputedStyle(svg).color===expected('CanvasText')&&
        colors.includes(expected('CanvasText'))&&colors.includes(expected('LinkText'))&&
        !colors.includes(expected('Canvas'))
    })).toBe(true)
  }
})

test('expanding a textbook or course search visits the first new reading, and clearing restores the field',async({page})=>{
  await page.setViewportSize({width:320,height:640})
  await page.goto('/courses?book=shigley#book-index')
  const index=page.locator('.lookup-results')
  await index.getByRole('button',{name:/Show \d+ more/}).press('Enter')
  await expect(index.getByRole('link').nth(6)).toBeFocused()
  await expect(index.getByRole('link').nth(6)).toBeInViewport()
  const field=page.getByRole('searchbox',{name:'Find a subject'})
  await field.fill('force')
  const results=page.getByRole('region',{name:'Coursework results'})
  await results.getByRole('button',{name:'Show more readings'}).press('Enter')
  await expect(results.getByRole('link').nth(10)).toBeFocused()
  await page.getByRole('button',{name:'Clear search'}).press('Enter')
  await expect(field).toBeFocused()
  await expect(field).toBeEmpty()
})

test('the local textbook copy hands focus between the file picker and page field',async({page})=>{
  await page.goto('/courses/calc2/01#textbook')
  const panel=page.locator('#textbook .own-copy')
  await panel.locator('summary').press('Enter')
  const picker=panel.locator('input[type=file]')
  await picker.focus()
  await picker.setInputFiles({name:'textbook.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4\n%%EOF')})
  const number=panel.getByLabel('PDF page to open')
  await expect(number).toBeFocused()
  await number.fill('0')
  await expect(number).toHaveAttribute('aria-invalid','true')
  await expect(number).toHaveAccessibleDescription('Enter a positive page number.')
  await panel.getByRole('button',{name:'Forget this PDF'}).press('Enter')
  await expect(picker).toBeFocused()
})

test('larger reading text includes choices, mathematical steps, instructions and notes',async({page})=>{
  await page.setViewportSize({width:320,height:640})
  const path='/courses/calc2/01#margin-note'
  const measure=async()=>{
    await page.getByRole('textbox',{name:'My first approach'}).waitFor()
    return page.evaluate(()=>['#problem-1 label span','#idea-1 .equation .katex','#assignment li','#assignment textarea','.margin-field textarea'].map(
      selector=>parseFloat(getComputedStyle(document.querySelector(selector)!).fontSize)
    ))
  }
  await page.goto(path)
  const original=await measure()
  await page.goto('/settings')
  await page.getByRole('checkbox',{name:'Use larger reading text'}).check()
  await expect(page.locator('html')).toHaveAttribute('data-read','true')
  await page.goto(path)
  const large=await measure()
  large.forEach((size,i)=>expect(size).toBeGreaterThan(original[i]))
  await page.getByRole('textbox',{name:'My first approach'}).fill('D'.repeat(1200))
  await page.getByRole('link',{name:'Read my course notes'}).press('Enter')
  await expect(page.locator('.course-margins')).toContainText('D'.repeat(1200))
  const saved=await page.locator('.margin-copy div p').first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize))
  expect(saved).toBeGreaterThanOrEqual(large[4])
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
})

test('a short viewport keeps the current question, timer and start of the prompt together',async({page})=>{
  await page.setViewportSize({width:320,height:256})
  await page.goto('/courses/statistics/final-a')
  await page.getByRole('radio',{name:/^Timed/}).check()
  await page.locator('main').getByRole('button',{name:/^Start /}).press('Enter')
  await page.getByRole('button',{name:'Question 2, unanswered'}).press('Enter')
  await expect(page.locator('.exam-heading')).toBeFocused()
  await expect(page.locator('.exam-heading')).toBeInViewport({ratio:.98})
  await expect(page.getByRole('timer')).toBeInViewport()
  await expect(page.locator('#question-stem')).toBeInViewport()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
})
