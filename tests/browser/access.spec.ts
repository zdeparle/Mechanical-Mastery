import {test,expect} from '@playwright/test'
import {AxeBuilder} from '@axe-core/playwright'

const pages=[
  '/', '/lesson/06-03', '/today', '/lesson/01-02', '/lesson/02-03?step=worked',
  '/lesson/06-03/text','/watch/01-01','/learn','/learn/map','/index','/lab','/lab/01-01',
  '/lab/06-03','/challenge/08-04','/practice','/quiz/08-03','/test/03','/progress',
  '/reference/01-02','/reference/glossary','/about','/notebook','/settings','/account',
  '/math','/math/06-03','/tools','/tools/converter','/tools/beam','/tools/stress','/tools/torsion',
  '/tools/gas','/tools/process?case=adiabatic','/tools/pipe?case=custom','/tools/heat?case=cooling','/tools/projectile-calc',
  '/projects/ghost','/projects/cooling','/projects/rover','/harder/06-03','/harder/06-03?part=flanges','/harder/06-03?part=gauge','/harder/06-03?part=stop','/status',
]
// Chromium runs the automated semantics sweep. Cross-engine checks in
// learner.spec.ts also exercise keyboard, reduced motion and touch layouts.
for(const colorScheme of ['light','dark'] as const)test('accessibility of public and guest screens · '+colorScheme,async({page,browserName})=>{
  test.skip(browserName!=='chromium','The axe sweep is once per color scheme.')
  test.setTimeout(210000)
  await page.emulateMedia({colorScheme,reducedMotion:'reduce'})
  const phone=colorScheme==='dark'
  await page.setViewportSize(phone?{width:360,height:780}:{width:1440,height:900})
  if(phone){
    await page.goto('/settings')
    await page.getByRole('button',{name:'Dark',exact:true}).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
  }
  for(const path of pages)await test.step(path,async()=>{
    await page.goto(path)
    // Wait for the mounted article. Static HTML has its own heading and is
    // independently checked in public.spec.ts with JavaScript disabled.
    await page.locator('main#content h1').first().waitFor()
    await expect(page.locator('main')).not.toContainText('That page didn’t open.')
    if(path==='/account')await page.getByLabel('Username',{exact:true}).waitFor()
    if(path.startsWith('/tools/')&&path!=='/tools/converter')await page.locator('main#content math').first().waitFor()
    await page.evaluate(()=>document.fonts.ready)
    await expect(page.locator('html')).toHaveAttribute('data-theme',phone?'dark':'paper')
    const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']).analyze()
    const issues=result.violations.map(({id,nodes})=>({id,count:nodes.length,
      target:nodes[0].target,help:nodes[0].failureSummary}))
    expect.soft(issues,path).toEqual([])
    expect.soft(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),path).toBeLessThanOrEqual(1)
  })
})
