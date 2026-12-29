// Run on the compiled local site. Render with and without scripts, then check
// the actual submissions, printed problems and keyboard access to long math.
import {chromium,expect,type Page} from '@playwright/test'
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
import {termReviews} from '../src/degree/termReview'
import {reviewUrl} from '../src/degree/termReview/record'
import {displayed} from '../src/degree/choices'

const port=Number(process.argv[2]??5275)
assert(Number.isInteger(port)&&port>0&&port<65536)
const rows=termReviews.filter(r=>process.argv.length<=3||process.argv.slice(3).includes(String(r.term)))
assert(rows.length>0)
const folder='.cache/term-reviews'
mkdirSync(folder,{recursive:true})
const errors:string[]=[],sheets:Record<string,number>={}
let entries=0,changes=0,prints=0,staticTasks=0
async function inspect(p:Page,label:string,selector:string){
  const issues=await p.evaluate(async group=>{
    await document.fonts.ready
    const root=document.querySelector(group)!
    const faults=[]
    if(document.documentElement.scrollWidth>innerWidth+1)faults.push('oversize page '+document.documentElement.scrollWidth)
    if(root.querySelector('.katex-error'))faults.push('bad equation')
    for(const el of root.querySelectorAll('p,a,button,summary,h1,h2,h3,textarea,input,.equation,label,li,dd,dt')){
      const rect=el.getBoundingClientRect()
      if(!rect.width)continue
      if(rect.left< -1||rect.right>innerWidth+1)faults.push(el.tagName+' '+el.textContent?.slice(0,28)+' outside viewport')
      if(el.matches('.equation')&&el.scrollWidth>el.clientWidth+2&&(!el.matches('.scroll[tabindex="0"]')||group==='.study-print'))
        faults.push('clipped equation '+el.textContent?.slice(0,36))
    }
    return faults
  },selector)
  for(const issue of issues)errors.push(label+' '+issue)
}

const browser=await chromium.launch()
try{
  const baseURL='http://127.0.0.1:'+port
  const open=(javaScriptEnabled:boolean)=>browser.newPage({baseURL,javaScriptEnabled,serviceWorkers:'block',viewport:{width:320,height:780},reducedMotion:'reduce'})
  const p=await open(true),text=await open(false)
  const button=(name:string)=>p.getByRole('button',{name,exact:true})
  for(const page of [p,text])page.on('pageerror',e=>errors.push(String(e)))
  await p.addInitScript(()=>{window.print=()=>{}})
  for(const row of rows){
    const data=await row.read()
    const path=reviewUrl(row.term)
    await Promise.all([p.goto(path),text.goto(path)])
    await expect(p.locator('.term-design h1')).toHaveText(data.title)
    await expect(p.locator('#transfer')).toHaveCount(0)
    await expect(text.locator('#B1')).not.toBeVisible()
    await inspect(p,path+' open','.term-design')
    if(row.term===1||row.term===7){
      await p.setViewportSize({width:1390,height:940})
      await p.screenshot({path:folder+'/term-'+row.term+'.png'})
      await p.setViewportSize({width:320,height:780})
    }
    for(const [j,phase] of (['first','revision'] as const).entries()){
      const letter=j?'B':'A'
      const stage=data[phase]
      if(j)await text.locator('summary').filter({hasText:'Read part B'}).press('Enter')
      const group=p.getByRole('form',{name:'Part '+letter+' answers'})
      await expect(group).toBeVisible()
      for(const [i,q] of stage.tasks.entries()){
        const item='#'+letter+(i+1),task=p.locator(item)
        await expect(text.locator(item)).toBeVisible()
        await expect(text.locator(item)).toContainText(q.prompt)
        if(q.kind==='choice'){
          const labels=displayed(q).map(r=>r.option.text)
          await expect(task.locator('label span')).toHaveText(labels)
          await expect(text.locator(item+' li')).toHaveText(labels)
          await task.locator('input[value="'+((q.correct+1)%q.options.length)+'"]').check()
        }else await task.locator('input').fill(q.slips![0].value+' '+q.unit)
        entries++
      }
      await group.locator('textarea').fill('Private recommendation '+row.term+' '+letter)
      await button('Check part '+letter).press('Enter')
      await expect(group.locator('.case-result')).toContainText('0 of '+stage.tasks.length+' correct')
      for(const [i,q] of stage.tasks.entries()){
        const item='#'+letter+(i+1),task=p.locator(item)
        if(q.kind==='choice'){
          await expect(task).toContainText(q.options[(q.correct+1)%q.options.length].feedback)
          await task.locator('input[value="'+q.correct+'"]').check()
        }else{
          await expect(task).toContainText(q.slips![0].feedback)
          await task.locator('input').fill(q.value+' '+q.unit)
        }
        changes++
      }
      await button('Recheck part '+letter).click()
      await expect(group.locator('.case-result')).toContainText(stage.tasks.length+' of '+stage.tasks.length+' correct')
      await button('Show part '+letter+' solution').click()
      await text.locator('summary').filter({hasText:'Check part '+letter}).press('Enter')
      for(const q of stage.tasks){
        await expect(text.getByText(q.check,{exact:true})).toBeVisible()
        await expect(group.locator('.case-solution').getByText(q.check,{exact:true})).toBeVisible()
        staticTasks++
      }
      await inspect(p,path+' '+letter,'.term-design')
      await inspect(text,path+' static '+letter,'.static-course')
      await p.setViewportSize({width:1240,height:910})
      for(const format of ['Letter','A4'] as const){
        await button('Print blank part '+letter).click()
        await p.emulateMedia({media:'print'})
        const sheet=p.locator('.study-print')
        await expect(sheet).toBeVisible()
        const output=await sheet.innerText()
        assert(!output.includes('Private recommendation'))
        if(!j)assert(!output.includes(data.revision.brief))
        for(const q of stage.tasks){
          assert(output.includes(q.prompt),path)
          for(const excluded of [q.hint,q.check,q.solution[0].text])assert(!output.includes(excluded),path)
        }
        assert.equal(await sheet.locator('input,button,textarea,.inkline').count(),0)
        await inspect(p,path+' '+letter+' '+format,'.study-print')
        const name=row.term+letter+'-'+format
        const dataPdf=await p.pdf({path:[1,7].includes(row.term)?folder+'/'+name+'.pdf':undefined,format,
          margin:{top:'0.4in',bottom:'0.4in',left:'0.38in',right:'0.38in'}})
        const pages=dataPdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length??0
        sheets[name]=pages
        if(pages<1||pages>3)errors.push(path+' '+name+' '+pages+' pages')
        prints++
        if(await sheet.count())await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
        await sheet.waitFor({state:'detached'})
        await p.emulateMedia({media:'screen'})
      }
      await p.setViewportSize({width:320,height:780})
    }
    await button('Show writing checklist').click()
    await p.locator('#extension summary').press('Enter')
    await text.locator('summary').filter({hasText:'Review both recommendations'}).press('Enter')
    await text.locator('summary').filter({hasText:'Check your reasoning'}).press('Enter')
    for(const page of [text,p])await expect(page.getByText(data.extensionNotes[0].text,{exact:true})).toBeVisible()
    await inspect(p,path+' complete','.term-design')
    await inspect(text,path+' complete static','.static-course')
    console.log(path,entries,'checked',errors.length,'findings')
  }
  console.log({entries,changes,staticTasks,prints,sheets})
  assert.deepEqual(errors,[])
}finally{
  await browser.close()
}
