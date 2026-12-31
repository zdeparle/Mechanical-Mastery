import {test,expect,type Page,type Locator} from '@playwright/test'

const press=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).first().press('Enter')
const fits=async(p:Page)=>{
  await expect.poll(()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
}
const space=async(p:Page)=>{
  await p.addStyleTag({content:'*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-block-end:2em!important}'})
  await p.evaluate(async()=>{await document.fonts.ready})
}
const reachEnds=async(pane:Locator)=>{
  await expect(pane).toHaveAttribute('tabindex','0')
  await expect.poll(()=>pane.evaluate(n=>n.scrollWidth-n.clientWidth)).toBeGreaterThan(1)
  await pane.press('End')
  await expect.poll(()=>pane.evaluate(n=>n.scrollWidth-n.clientWidth-n.scrollLeft)).toBeLessThanOrEqual(1)
  await pane.press('Home')
  await expect.poll(()=>pane.evaluate(n=>n.scrollLeft)).toBe(0)
}
test.use({viewport:{width:320,height:480},reducedMotion:'reduce',hasTouch:true})

test('spaced text keeps the menu, stages and first prediction usable before revealing the comparison',async({page:p})=>{
  await p.goto('/lesson/04-01')
  const trial=p.getByRole('radio',{name:'The 150° pull gives a larger moment.'})
  await trial.waitFor()
  await space(p)
  const menu=p.getByRole('button',{name:/Account and workshop menu/})
  await fits(p)
  await expect(menu).toBeInViewport({ratio:1})
  await menu.tap()
  await expect(p.getByRole('navigation',{name:'All areas'})).toBeVisible()
  await p.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await p.setViewportSize({width:970,height:610})
  await expect.poll(()=>p.locator('.mast').evaluate(head=>{
    const right=head.querySelector('.brand')!.getBoundingClientRect().right
    return head.querySelector('.main-nav')!.getBoundingClientRect().left-right
  })).toBeGreaterThan(2)
  await p.setViewportSize({width:320,height:256})
  await trial.press('Space')
  const reason='At either angle, a 100 N pull gives 50 N upward.'
  await expect(p.locator('main')).not.toContainText(reason)
  await press(p,'Run the experiment')
  await p.getByRole('button',{name:'Show all controls'}).waitFor()
  await expect(p.locator('main')).not.toContainText(reason)
  await press(p,'Keep this reading')
  await expect(p.locator('main')).toContainText(reason)
  await p.addStyleTag({content:'html{font-size:200%!important}'})
  await fits(p)
  await p.getByRole('link',{name:/Finish it/}).press('Enter')
  await expect(p.locator('#calculation-entry')).toBeVisible()
  await fits(p)
  await expect(p.getByRole('navigation',{name:'Lesson chapters'}).getByRole('link')).toHaveCount(7)
})

test('a pressure path keeps a single accessible equation and a keyboard route to the last sample column',async({page:p})=>{
  await p.goto('/lesson/09-02/text')
  const eq=p.getByRole('group',{name:'Equation',exact:true})
  await eq.locator('math').waitFor({state:'attached'})
  await space(p)
  await expect(eq.locator('math')).toHaveCount(1)
  await expect(eq.locator('math annotation')).toContainText(String.raw`pV^\gamma`)
  await expect(eq.locator('.relation-line[aria-hidden=true] .katex-display')).toHaveCount(3)
  await expect(eq).toHaveAccessibleDescription(/Home and End/)
  await reachEnds(eq)
  await p.locator('main summary').filter({hasText:'Sample values from your experiment'}).press('Enter')
  const region=p.getByRole('region',{name:'Data for Three pressure paths'})
  await expect(region.getByRole('table')).toContainText('kPa')
  await p.locator('main .slider input[type=range]').first().press('Tab')
  await expect(region).toBeFocused()
  await reachEnds(region)
  await fits(p)
  await p.setViewportSize({width:1440,height:920})
  await expect.poll(()=>eq.evaluate(n=>n.tabIndex)).toBe(-1)
})

test('system inks preserve both the 0.8 m lift and its clear space in the pump diagram',async({page:p,browserName})=>{
  test.skip(browserName!=='chromium','Forced color palettes are emulated in Chromium.')
  await p.setViewportSize({width:390,height:750})
  await p.goto('/lesson/10-03/text')
  const article=p.locator('main#content article.reading')
  const plate=article.locator('.worked-plate').first()
  await expect(plate.getByText('0.8 m',{exact:true})).toBeVisible()
  await expect(plate.locator('figcaption')).toContainText(/0.8\sm/)
  for(const colorScheme of ['dark','light'] as const){
    await p.emulateMedia({forcedColors:'active',colorScheme})
    const inks=await plate.locator('svg').evaluate(svg=>{
      const label=[...svg.querySelectorAll('text')].find(n=>n.textContent==='0.8 m')!
      const colour=(value:string)=>{
        const swatch=document.createElement('span')
        swatch.style.cssText='forced-color-adjust:none;color:'+value
        document.body.append(swatch)
        const result=getComputedStyle(swatch).color
        swatch.remove()
        return result
      }
      return {text:getComputedStyle(label).fill,cut:getComputedStyle(label).stroke,ink:colour('CanvasText'),paper:colour('Canvas')}
    })
    expect(inks.text).toBe(inks.ink)
    expect(inks.cut).toBe(inks.paper)
    expect(inks.cut).not.toBe(inks.text)
    await fits(p)
  }
  // This expression has a matched pair of scalable delimiters and must
  // remain undivided. Its width can change after the typesetter loads.
  const eq=article.getByRole('group',{name:'Equation',exact:true})
  await space(p)
  await reachEnds(eq)
})

test('a pump setting reports both physical readings without grading the open paper',async({page:p})=>{
  await p.setViewportSize({width:320,height:256})
  await p.goto('/test/10')
  await press(p,'Start test · Form A')
  await press(p,'Question 4, unanswered')
  const speed=p.getByRole('slider',{name:'Pump speed'})
  await speed.press('Home')
  for(let n=50;n<75;n++)await speed.press('ArrowRight')
  await expect(speed).toHaveValue('75')
  await expect(speed).toBeFocused()
  const readings=p.getByRole('region',{name:'Simulated readings'}).locator('dl')
  await expect(readings).toHaveAttribute('aria-live','polite')
  // At n=.75 the head balance gives Q²=70 and H=2+.06×70.
  await expect(readings).toContainText('8.3666 L/min')
  await expect(readings).toContainText('6.2 m')
  await fits(p)
  await press(p,'Review answers')
  await expect(p.getByRole('heading',{name:'Review your answers'})).toBeFocused()
  await expect(p.locator('main')).not.toContainText(/Correct|Incorrect|One design that works|Worked answer/)
  await press(p,'Submit test')
  await press(p,'Submit now')
  await expect(p.locator('summary').filter({hasText:/^4 · .*Correct/})).toBeVisible()
})

test('a touch submission preserves all pressure digits and both forms of a negative energy',async({page:p})=>{
  await p.setViewportSize({width:390,height:780})
  await p.goto('/test/09')
  await press(p,'Start test · Form A')
  await press(p,'Question 2, unanswered')
  const points=p.locator('.sample-entry input')
  await points.first().waitFor()
  await space(p)
  for(const [i,t] of ['200','100','66.6667','50'].entries())await points.nth(i).fill(t)
  const figure=p.getByRole('figure',{name:'Your plotted samples'})
  await expect(figure.locator('svg [data-sample]')).toHaveCount(4)
  const label=figure.locator('svg text').filter({hasText:'66.6667'})
  expect(await label.evaluate(n=>n.getBoundingClientRect().left-n.closest('svg')!.getBoundingClientRect().left)).toBeGreaterThan(0)
  await expect(figure.locator('svg line')).toHaveCount(0)
  await fits(p)
  await p.getByRole('button',{name:'Question 8, unanswered'}).tap()
  const energy=p.locator('.answer-body input[type=text]')
  // A 360 J gain followed by a 30 J loss requires −330 J to close the
  // cycle. At fixed volume and without other work, heat is the same.
  for(const [i,t] of ['-0.330 kJ','−330 J'].entries()){
    await energy.nth(i).tap()
    await p.keyboard.insertText(t)
  }
  await p.getByRole('button',{name:'Review answers',exact:true}).first().tap()
  const sheet=p.locator('main#content')
  await expect(sheet).toContainText('-0.330 kJ')
  await expect(sheet).toContainText('−330 J')
  await expect(sheet).not.toContainText(/Correct|Incorrect|Worked answer|Check format/)
  await p.getByRole('button',{name:'Submit test'}).tap()
  await p.getByRole('button',{name:'Submit now'}).tap()
  for(const number of [2,8]){
    await expect(sheet.locator('summary').filter({hasText:new RegExp('^'+number+' · .*Correct')})).toBeVisible()
  }
  await fits(p)
})
