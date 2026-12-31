/** Run against a local production build. Each item must survive a miss,
 * a revision, a full solution, paper export and a script-free reading. */
import {chromium,expect,type Page} from '@playwright/test'
import assert from 'node:assert/strict'
import {mkdirSync} from 'node:fs'
import {pairedProblems} from '../src/degree/connections/pairs'
import {casePath} from '../src/degree/connections/record'
import {displayed} from '../src/degree/choices'
import {href} from '../src/degree/catalog'
import {assignmentFor} from '../src/degree/entry/assignment'
import {volumeFor} from '../src/degree/books/volumes'

const port=Number(process.argv[2]??5275)
assert(Number.isInteger(port)&&port>0&&port<65536)
const chosen=process.argv.slice(3)
const rows=pairedProblems.filter(r=>!chosen.length||chosen.includes(r.to))
assert(rows.length&&chosen.every(k=>rows.some(r=>r.to===k)))
const browser=await chromium.launch()
const errors:string[]=[]
let submissions=0,prints=0,steps=0,mobile=0,plates=0,readings=0
const folder='.cache/paired-paper'
mkdirSync(folder,{recursive:true})

async function inspect(p:Page,label:string,selector:string){
  const issues=await p.evaluate(async group=>{
    await document.fonts.ready
    const root=document.querySelector(group)!
    const faults=[]
    if(document.documentElement.scrollWidth>innerWidth+1)faults.push('oversize page '+document.documentElement.scrollWidth)
    if(root.querySelector('.katex-error'))faults.push('bad equation')
    for(const value of root.querySelectorAll('span.quantity')){
      if(value.getClientRects().length>1)faults.push('split measurement '+value.textContent)
    }
    for(const el of root.querySelectorAll('p,a,button,summary,h1,h2,h3,input,.equation,label,li,dd,dt')){
      const rect=el.getBoundingClientRect()
      if(!rect.width)continue
      if(rect.left< -1||rect.right>innerWidth+1)faults.push(el.tagName+' '+el.textContent?.slice(0,28)+' outside viewport')
      if(el.matches('.equation')&&el.scrollWidth>el.clientWidth+2&&(!el.matches('.scroll[tabindex="0"]')||group==='.pair-print'))
        faults.push('clipped equation '+el.textContent?.slice(0,36))
    }
    return faults
  },selector)
  for(const issue of issues)errors.push(label+' '+issue)
}

try{
  const baseURL='http://127.0.0.1:'+port
  const fresh=(javaScriptEnabled:boolean)=>browser.newPage({baseURL,javaScriptEnabled,serviceWorkers:'block',viewport:{width:320,height:738},reducedMotion:'reduce',colorScheme:'dark'})
  const p=await fresh(true)
  const text=await fresh(false)
  for(const page of [p,text]){
    // A long print run can pause while the browser retires PDF renderers.
    // Retain the normal assertions and identify any slow case separately.
    page.setDefaultTimeout(45000)
    page.on('pageerror',e=>errors.push('Page error '+e.message.slice(0,120)))
  }
  await p.addInitScript(()=>{window.print=()=>{}})
  for(const [k,row] of rows.entries()){
    const path=casePath(row),started=Date.now()
    const pair=await row.read()
    await Promise.all([p.goto(path,{waitUntil:'domcontentloaded'}),text.goto(path,{waitUntil:'domcontentloaded'})])
    await expect(p.locator('main article.paired h1')).toHaveText(row.title)
    await expect(text.locator('.static-course h1')).toHaveText(row.title)
    await inspect(p,path+' empty','article.paired')
    await expect(p.locator('article.paired .pair-reading')).toHaveCount(0)
    for(const [i,q] of [pair.recall,pair.apply].entries()){
      const group='#problem-'+(i+1)
      const item=p.locator('main '+group)
      const printed=text.locator('.static-course '+group)
      const button=(name:string)=>item.getByRole('button',{name,exact:true})
      const course=i?row.to:row.from,week=i?row.after:row.before
      const book=volumeFor(course)!,link=assignmentFor(href(course,week))!
      const block=p.locator('article.paired-problem').nth(i)
      const plate=pair.drawings?.[i?'b':'a']
      await expect(block).toHaveAttribute('data-volume',book)
      await expect(printed).toHaveAttribute('data-volume',book)
      await expect(printed.locator('.pair-reading')).toBeHidden()
      for(const area of [item,printed]){
        const svg=area.locator('.engineering-plate svg')
        await expect(svg).toHaveCount(plate?1:0)
        if(plate)await expect(svg).toHaveAccessibleName(plate.description)
      }
      if(plate)plates++
      await expect(item).toContainText(q.prompt)
      await expect(printed).toContainText(q.prompt)
      await printed.locator('summary').filter({hasText:'Show solution'}).press('Enter')
      await expect(printed.getByText(q.check,{exact:true})).toBeVisible()
      const answer=async(correct:boolean)=>{
        if(q.kind==='number'){
          const entry=correct?q.value:q.slips![0].value
          await item.locator('input[type=text]').fill(String(entry)+(q.unit?' '+q.unit:''))
        }else{
          const choice=correct?q.correct:(q.correct+1)%q.options.length
          await item.locator('input[value="'+choice+'"]').check()
        }
        await button(correct?'Check again':'Check answer').click()
        await expect(item.getByRole('status').locator('strong'),path+' '+group).toHaveText(correct?'Correct':'Try again')
        submissions++
      }
      if(q.kind==='choice'){
        const labels=displayed(q).map(v=>v.option.text)
        await expect(printed.locator('ol li')).toHaveText(labels)
        await expect(item.locator('fieldset label')).toHaveText(labels)
      }
      await answer(false)
      for(const area of [block,printed]){
        const ref=area.locator('.pair-reading')
        await expect(ref).toBeVisible()
        await expect(ref).toContainText(link.pdf)
        await expect(ref.locator('a')).toHaveText(link.text)
        await expect(ref.locator('a')).toHaveAttribute('href',link.href)
      }
      readings++
      if(!i)await expect(p.locator('article.paired-problem').last().locator('.pair-reading')).toHaveCount(0)
      await answer(true)
      await item.locator('summary').filter({hasText:'Compare with your first answer'}).press('Enter')
      await button('Show solution').click()
      await expect(item.locator('.steps-reading>div')).toHaveCount(q.solution.length)
      steps+=q.solution.length
    }
    await expect(p.locator('main')).toContainText(pair.reason)
    await expect(p.locator('#setup')).toContainText('2 of 2 checked · 0 correct')
    await text.locator('summary').filter({hasText:'Compare the models'}).press('Enter')
    await expect(text.getByText(pair.reason,{exact:true})).toBeVisible()
    await inspect(p,path+' full','article.paired')
    await inspect(text,path+' static','.static-course')
    mobile+=3
    await p.setViewportSize({width:1240,height:900})
    for(const format of ['Letter','A4'] as const){
      await p.getByRole('button',{name:'Print both problems'}).click()
      await p.emulateMedia({media:'print'})
      const sheet=p.locator('.pair-print')
      await sheet.waitFor()
      const output=await sheet.textContent()
      for(const [index,course] of [row.from,row.to].entries()){
        const q=sheet.locator('section').nth(index)
        await expect(q).toHaveAttribute('data-binding',volumeFor(course)!)
        const plate=pair.drawings?.[index?'b':'a']
        const svg=q.locator('.engineering-plate svg')
        await expect(svg).toHaveCount(plate?1:0)
        if(plate)await expect(svg).toHaveAccessibleName(plate.description)
      }
      assert(output&&output.includes(pair.compare)&&output.includes(pair.setup)&&output.includes(pair.recall.prompt)&&output.includes(pair.apply.prompt),path)
      for(const q of [pair.recall,pair.apply]){
        for(const excluded of [q.hint,q.check,pair.reason,q.solution[0].text])assert(!output.includes(excluded),path)
      }
      assert.equal(await sheet.locator('input,button,textarea,.inkline,.pair-reading').count(),0)
      assert((await sheet.innerText()).includes(path),path)
      await inspect(p,path+' '+format,'.pair-print')
      const keep=process.env.MM_KEEP_PDFS==='1'||format==='Letter'&&(k===0||['physics1/statics','calc2/thermo','heat/energy','practice/capstone2','mechatronics/capstone2','materials/fracture'].includes(row.from+'/'+row.to))
      const data=await p.pdf({path:keep?folder+'/'+row.from+'-'+row.to+'-'+format+'.pdf':undefined,format,margin:{top:'0.4in',bottom:'0.4in',left:'0.38in',right:'0.38in'}})
      const pages=data.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
      if(pages!==1)errors.push(path+' '+format+' '+pages+' pages')
      prints++
      if(await sheet.count())await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
      await sheet.waitFor({state:'detached'})
      await p.emulateMedia({media:'screen'})
    }
    await p.setViewportSize({width:320,height:738})
    if(Date.now()-started>7000)console.log('Slow pair',path,Date.now()-started,'ms')
    if((k+1)%10===0)console.log(k+1,'pairs checked',errors.length,'issues')
  }
}finally{await browser.close()}
console.log({cases:rows.length,mobile,submissions,steps,prints,readings,plates,issues:errors.length})
assert.deepEqual(errors,[])
