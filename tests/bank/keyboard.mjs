// Run separately from the Node checks against a local development server.
// Use only accessible names, printed force directions and the visible results.
import { strict as assert } from 'node:assert'
import { mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium, firefox, webkit } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

const baseURL=process.env.MM_TEST_URL??'http://127.0.0.1:5274'
const samples=[
  [chromium,360,'paper'],
  [webkit,360,'dark'],
  [firefox,390,'dark'],
  [chromium,768,'dark'],
  [webkit,1440,'paper'],
]
const standards=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']

async function exercise(engine,width,theme) {
  // Match playwright.config.ts and leave the personal Firefox profile alone.
  const home=resolve('.cache/qa-tmp/browser-home')
  let browser
  try{
    const overrides=engine===firefox&&process.platform==='darwin'
    if(overrides)await mkdir(resolve(home,'Library/Application Support/Firefox/Profiles'),{recursive:true})
    browser=await engine.launch(overrides?{env:{...process.env,HOME:home,CFFIXED_USER_HOME:home}}:{})
    const context=await browser.newContext({
      viewport:{width,height:width<400?800:960},baseURL,reducedMotion:'reduce',
      colorScheme:theme==='dark'?'dark':'light',
    })
    const page=await context.newPage()
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.setDefaultTimeout(9000)
    const enter=async name=>page.getByRole('button',{name,exact:true}).first().press('Enter')
    const check=async()=>{
      await enter('Check answer')
      await page.getByRole('heading',{name:'Correct',exact:true}).waitFor()
    }
    // The chart's accessible data table can itself be a focus stop. Tab
    // past it and count every force checkbox. WebKit on macOS requires
    // Option-Tab to include controls outside text fields in the default mode.
    const tab=engine===webkit&&process.platform==='darwin'?'Alt+Tab':'Tab'
    const construct=async(body,entries,n,scan=true)=>{
      const group=page.getByRole('group',{name:new RegExp('Isolate the '+body,'i')})
      await group.waitFor()
      assert.equal(await group.getByRole('checkbox').count(),n)
      for(const label of entries){
        assert.equal(await group.getByRole('checkbox',{name:label,exact:true}).count(),1,label)
      }
      await page.locator('.answer-body h1').focus()
      let count=0,checked=0
      for(let i=0;i<n+6&&count<n;i++){
        await page.keyboard.press(tab)
        const c=await page.evaluate(()=>{
          const element=document.activeElement
          return element?.type==='checkbox'?{
            label:element.labels[0].innerText.trim(),checked:element.checked,
            outline:getComputedStyle(element).outlineStyle,
          }:null
        })
        if(!c)continue
        count++
        assert.notEqual(c.outline,'none')
        const needed=entries.includes(c.label)
        if(c.checked!==needed)await page.keyboard.press('Space')
        if(needed)checked++
      }
      assert.equal(count,n)
      assert.equal(checked,entries.length)
      assert.equal(await group.locator('input:checked').count(),entries.length)
      assert.equal(await group.getByRole('status').innerText(),entries.length+' forces selected')
      assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),theme)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1))
      if(scan){
        const results=await new AxeBuilder({page}).include('.answer-body').withTags(standards).analyze()
        assert.deepEqual(results.violations.map(v=>v.id),[],body)
      }
    }

    if(theme==='dark'){
      await page.goto('/settings')
      await enter('Dark')
      await page.locator('html[data-theme=dark]').waitFor()
    }
    await page.goto('/quiz/03-01')
    await page.getByRole('radio',{name:/Both sides of that interaction/}).press('Space')
    await check()
    await enter('Next question')
    await construct('block',['Weight (down)','Track normal (up)'],6)
    await enter('Check answer')
    await page.getByText(/Which surface interaction can change its horizontal velocity/).waitFor()
    await enter('Revise my answer')
    await construct('block',['Weight (down)','Track normal (up)','Sliding friction (left)'],6,false)
    await page.reload()
    await page.locator('.answer-body input:checked').first().waitFor()
    assert.equal(await page.locator('.answer-body input:checked').count(),3)
    await check()
    await enter('Next question')
    await page.getByRole('radio',{name:/Move the object’s pull/}).press('Space')
    await check()
    await enter('Try the exit task')
    await construct('parcel',['Weight (down)','Normal from bed (up)','Static friction from bed (right)'],6)
    await check()

    await page.goto('/practice')
    await page.getByRole('combobox',{name:'Topic'}).selectOption('04-02')
    await enter('Start a set')
    await construct('beam',['Center load (down)','Axial pull (right)','Pin horizontal (left)','Roller reaction (up)','Pin vertical (up)'],7)
    await check()

    // Submit only the force construction question so that 1/8 identifies
    // exactly which response survived the reload and received credit.
    for(const [form,direction,reaction] of [
      ['A','30° above the rightward','80 N upward'],
      ['B','36.87° above the leftward','76 N upward'],
      ['A','60° below the rightward','134.64 N'],
      ['B','53.13° below the leftward','132 N'],
    ]){
      await page.goto('/test/03?form='+form)
      await page.getByRole('button',{name:new RegExp('Start .*test · Form '+form)}).press('Enter')
      await construct('sled',['Weight (down)','Floor normal (up)','Rope tension ('+direction+' horizontal)'],6)
      await page.reload()
      await page.locator('.answer-body input:checked').first().waitFor()
      assert.equal(await page.locator('.answer-body input:checked').count(),3)
      assert.equal(await page.getByText(reaction).count(),0)
      assert.equal(await page.getByRole('button',{name:/Ask the coach|Show solution/}).count(),0)
      await enter('Review answers')
      await page.getByText(/1 of 8 answered/).waitFor()
      await enter('Submit test')
      await enter('Submit now')
      await page.getByText('1 / 8',{exact:true}).waitFor()
      await page.locator('main details summary').first().press('Enter')
      await page.getByText(reaction).first().waitFor()
    }
    assert.deepEqual(errors,[])
    console.log(engine.name(),width,theme,'passed 4 force tasks, both chapter forms and both retakes')
  } finally {
    await browser?.close()
  }
}

for(const sample of samples)await exercise(...sample)
