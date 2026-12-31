import {test,expect,type Page} from '@playwright/test'
import {skills} from '../../src/course/catalog'

const article=(page:Page)=>page.locator('main#content article.reading')
const disclosure=(page:Page,name:string)=>article(page).locator('summary').filter({hasText:name}).first()
async function expand(page:Page,name:string){
  const summary=disclosure(page,name)
  await summary.focus()
  await summary.press('Enter')
}
const noOverflow=async(page:Page)=>{
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
}

test('All 48 reading routes have a text-equivalent experiment, equation and optional practice at 320 px',async({page})=>{
  test.setTimeout(140_000)
  await page.setViewportSize({width:320,height:770})
  const errors:string[]=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.goto('/lesson/01-01/text')
  for(const {id,title} of skills){
    // Stay within the same app session, as when following course links.
    if(id!=='01-01')await page.evaluate(path=>{
      history.pushState({},'',path)
      window.dispatchEvent(new PopStateEvent('popstate'))
    },'/lesson/'+id+'/text')
    const text=article(page)
    await expect(text.getByRole('heading',{level:2}),id).toHaveText(title)
    await expect(disclosure(page,'Try these settings'),id).toBeVisible()
    await expect(text.getByRole('region',{name:'Simulated readings'}).getByRole('table'),id).toContainText('Simulation')
    await expect(text.getByRole('group',{name:'Equation'}).locator('math'),id).toBeAttached()
    await expect(text.locator('canvas,video'),id).toHaveCount(0)
    await expect(disclosure(page,'Extra practice'),id).toBeVisible()
    await expect(text.getByRole('heading',{name:'Finish the calculation'}),id).toBeHidden()
    // The second scene is a different set of givens. It stays folded until requested.
    const diagrams=text.locator('figure.worked-plate')
    await expect(diagrams.first().locator('figcaption'),id).toBeVisible()
    await expect(diagrams.nth(1),id).toBeHidden()
    await expand(page,'Another case')
    await expect(text.locator('.worked-case').getByRole('group'),id).toBeVisible()
    await expect(diagrams.nth(1).locator('figcaption'),id).toBeVisible()
    const views=await diagrams.evaluateAll(items=>items.map(figure=>{
      const svg=figure.querySelector('svg')!
      const width=svg.getBoundingClientRect().width
      return width>0&&width<=figure.clientWidth+1&&figure.scrollWidth<=figure.clientWidth+1&&
        svg.getAttribute('aria-hidden')==='true'&&!!figure.querySelector('figcaption')?.textContent?.trim()
    }))
    expect(views,id).toEqual([true,true])
    await noOverflow(page)
  }
  expect(errors).toEqual([])
})
test('Trial settings, prediction, confidence and reflection survive the switch to guided study',async({page})=>{
  await page.setViewportSize({width:355,height:765})
  await page.goto('/lesson/07-02/text')
  const text=article(page)
  await text.getByRole('radio',{name:'Yes. A bigger radius can slow the shaft’s response.',exact:true}).check()
  await text.getByRole('button',{name:'Fairly sure'}).click()
  await text.getByRole('button',{name:'Keep first prediction'}).click()
  await expand(page,'Try these settings')
  const trial=text.getByRole('button',{name:'12.5 mm',exact:true})
  await trial.click()
  await expect(trial).toHaveAttribute('aria-pressed','true')
  await expect(text.getByLabel('Pulley pitch radius value')).toHaveValue('12.5')
  await expect(text.getByLabel('Run position')).toHaveValue('1')
  await expect(text).toContainText('22.959')
  await text.getByRole('button',{name:'Keep this reading'}).click()
  await expect(text.getByText('Saved for reflection.')).toBeVisible()
  await expand(page,'Compare with your prediction')
  await expect(text.getByText('Your first prediction').first()).toBeVisible()
  await expand(page,'Sample values from your experiment')
  await expect(text.getByRole('heading',{name:'Radius tradeoff'})).toBeVisible()
  const note=text.locator('textarea')
  await note.fill('Check the torque curve as shaft speed rises.')
  await noOverflow(page)
  await page.goto('/lesson/07-02?step=reflect')
  await expect(page.locator('main textarea')).toHaveValue('Check the torque curve as shaft speed rises.')
  await expect(page.locator('main')).toContainText('The moving mass contributes 25 kg·mm²')
  await page.goto('/lesson/07-02/text')
  await expect(text.getByRole('button',{name:'Fairly sure'})).toHaveAttribute('aria-pressed','true')
  await expand(page,'Try these settings')
  await expect(trial).toHaveAttribute('aria-pressed','true')
  await expect(note).toHaveValue('Check the torque curve as shaft speed rises.')
})
test('The exact reversal trial can be replayed and a collapsed experiment stops playback',async({page})=>{
  await page.goto('/lesson/07-01/text')
  const text=article(page)
  await expand(page,'Try these settings')
  await text.getByRole('button',{name:'0.30 s',exact:true}).click()
  await expect(text.getByLabel('Run position')).toHaveValue('0.75')
  await expect(text).toContainText('Velocity is zero at this instant.')
  await text.getByRole('button',{name:'Play',exact:true}).click()
  await expand(page,'Try these settings')
  await expect(text.getByLabel('Run position')).toHaveCount(0)
  await expand(page,'Try these settings')
  await expect(text.getByRole('button',{name:'Pause',exact:true})).toHaveCount(0)
})
for(const path of ['/lesson/06-03/text','/lesson/06-03']){
  test('Paper reader keeps an open exercise and keyboard focus through a slow start at '+path,async({page})=>{
    test.skip(!!process.env.MM_TEST_URL,'Exercises the prerendered version with the local production bundle.')
    let release!:()=>void
    const gate=new Promise<void>(accept=>{release=accept})
    await page.route(/\/assets\/index-[\w-]+\.js$/,async route=>{
      await gate
      await route.continue()
    })
    const paper=page.locator('main:not(#content) article.reading')
    try{
      await page.goto(path,{waitUntil:'commit'})
      await paper.getByText('Extra practice',{exact:true}).press('Enter')
      await paper.getByText('Show solution',{exact:true}).press('Enter')
      await expect(paper.locator('details[data-reveal="solution"][open]')).toBeVisible()
    }finally{release()}
    const text=article(page)
    await expect(text.getByLabel('Answer in mm')).toBeVisible()
    await expect(page).toHaveURL(/\/lesson\/06-03\/text$/)
    const solution=text.locator('details[data-reveal="solution"][open]')
    await expect(solution.locator('summary')).toBeFocused()
    await expect(solution.locator('summary')).toBeInViewport()
    await expect(solution.locator('p')).toContainText('0.125')
    await text.getByLabel('Answer in mm').fill('125 µm')
    await text.getByRole('button',{name:'Check step'}).click()
    await expect(text.getByText(/result is within tolerance/)).toBeVisible()
  })
}
test('Extra calculation supports alternate units and keeps guided attempts separate from the quiz',async({page})=>{
  await page.goto('/lesson/06-03/text')
  const text=article(page)
  await expect(text.getByRole('table')).toContainText('0.195')
  await expand(page,'Extra practice')
  const answer=text.getByLabel('Answer in mm',{exact:true})
  await answer.fill('125 µm')
  await text.getByRole('button',{name:'Check step'}).click()
  await expect(text.getByText(/result is within tolerance/)).toBeVisible()
  await page.reload()
  await expand(page,'Extra practice')
  await expect(answer).toHaveValue('125 µm')
  await expect(text.getByText(/result is within tolerance/)).toBeVisible()
  await expect(page.locator('main').getByRole('link',{name:'Check your understanding'})).toHaveAttribute('href','/quiz/06-03')
})

test('Expanded reading tools retain keyboard and semantic access',async({page,browserName})=>{
  test.skip(browserName!=='chromium','One semantic scan in addition to the cross-engine interaction checks.')
  const {AxeBuilder}=await import('@axe-core/playwright')
  await page.setViewportSize({width:360,height:800})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/lesson/07-02/text')
  for(const name of ['Try these settings','Load a preset','Compare with your prediction','Sample values from your experiment','How the equation follows','Another case','Extra practice'])await expand(page,name)
  const text=article(page)
  await text.getByRole('button',{name:'Small pulley'}).click()
  await expect(text.getByLabel('Pulley pitch radius value')).toHaveValue('5')
  await noOverflow(page)
  const result=await new AxeBuilder({page}).include('article.reading')
    .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']).analyze()
  expect(result.violations.map(({id,nodes})=>({id,target:nodes[0].target,reason:nodes[0].failureSummary}))).toEqual([])
})

test.describe('The public article without JavaScript',()=>{
  test.use({javaScriptEnabled:false})
  test('Native disclosures expose the actual controls, reasoning and solution without client state',async({page})=>{
    const [{createElement},{renderToStaticMarkup},{Written},{getLesson}]=await Promise.all([
      import('react'),import('react-dom/server'),import('../../scripts/reading'),import('../../src/course/book')
    ])
    const lesson=await getLesson('07-01')
    // Use the exact public body while leaving the application build directory untouched.
    const body=renderToStaticMarkup(createElement(Written,{l:lesson}))
    await page.setContent('<!doctype html><html lang="en"><head><title>Reading</title></head><body><main id="content">'+body+'</main></body></html>')
    const text=article(page)
    await expect(text.locator('math')).toBeAttached()
    await expect(text.locator('canvas,video,script,input,button')).toHaveCount(0)
    await expand(page,'Input values for each trial')
    await expect(text.getByText(/75%/).filter({hasText:'Run position'})).toBeVisible()
    await expand(page,'Compare with your prediction')
    await expect(text.getByText(lesson.guide!.prediction.why,{exact:true})).toBeVisible()
    await expand(page,'Another case')
    const other=text.locator('details[data-reveal="comparison"]')
    await other.locator('[data-reveal="comparison-why"] summary').press('Enter')
    await expect(other.getByText(lesson.comparison!.pivot.why,{exact:true})).toBeVisible()
    await expand(page,'Extra practice')
    const solution=text.getByText(lesson.guide!.finish.solution,{exact:true})
    await expect(solution).toBeHidden()
    await expand(page,'Show solution')
    await expect(solution).toBeVisible()
  })
})
