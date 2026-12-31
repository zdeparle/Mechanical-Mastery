/**
 * Run after a build against a fresh local preview. Add course names after
 * the port to limit the check. No account, stored profile or outside PDFs.
 */
import assert from 'node:assert/strict'
import {mkdirSync,readFileSync} from 'node:fs'
import {chromium,expect,type Page} from '@playwright/test'
import {extended} from '../src/degree/extended'
import {caseUrl} from '../src/degree/cases/record'
import {caseReading} from '../src/degree/cases/Sources'
import type {Drawing} from '../src/degree/figures/Ink'
const port=Number(process.argv[2]??5275),courses=process.argv.slice(3)
assert(Number.isInteger(port)&&port>0&&port<65536)
const rows=extended.filter(r=>!courses.length||courses.includes(r.course))
assert(rows.length&&courses.every(c=>rows.some(r=>r.course===c)))
const out='.cache/cases'
mkdirSync(out,{recursive:true})
const browser=await chromium.launch()
const issues:string[]=[]
let plates=0,printed=0,runs=0,readings=0
const note='Check the datum on the first plate before calculating.'
const shots=new Set(['machine-07','controls-07','dynamics-07','capstone2-07','fluids-07','graphics-14','calc2-07','physics1-14'])
const any=process.env.MM_KEEP_PDFS==='1'
async function geometry(page:Page,scope:string,id:string){
  const errors=await page.locator(scope).evaluate(async root=>{
    await document.fonts.ready
    const findings:string[]=[]
    const print=root.classList.contains('case-paper')
    const px=document.documentElement.scrollWidth-innerWidth
    if(px>1)findings.push('wide by '+px)
    for(const el of root.querySelectorAll('h1,h2,h3,p,li,button,summary,figure,figcaption,input,select,label,textarea,.equation,.katex-error')){
      const rect=el.getBoundingClientRect()
      if(!rect.width)continue
      if(rect.left< -1||rect.right>innerWidth+1||el.classList.contains('katex-error'))findings.push(el.tagName+' at '+rect.left+' to '+rect.right)
      if(print&&el.matches('.equation')&&el.scrollWidth>el.clientWidth+1)findings.push('equation '+el.scrollWidth+'/'+el.clientWidth)
    }
    return findings
  })
  for(const problem of errors)issues.push(id+' '+problem)
}
async function drawing(p:Page,selector:string,item?:Drawing){
  const plate=p.locator(selector+' .engineering-plate')
  await expect(plate).toHaveCount(item?1:0)
  if(!item)return
  await expect(plate.locator('figcaption strong')).toHaveText(item.name)
  await expect(plate.locator('svg')).toHaveAccessibleName(item.description)
}
async function exportedText(p:Page){
  const pending=p.waitForEvent('download')
  await p.getByRole('button',{name:'Download my work'}).press('Enter')
  const file=await pending,text=readFileSync(await file.path(),'utf8')
  await file.delete()
  return text
}
try{
  const base={baseURL:'http://127.0.0.1:'+port,serviceWorkers:'block' as const,reducedMotion:'reduce' as const}
  const p=await browser.newPage(base)
  const plain=await browser.newPage({...base,javaScriptEnabled:false,viewport:{width:360,height:800}})
  for(const page of [p,plain]){
    page.on('pageerror',err=>issues.push('Exception '+err.message.slice(0,100)))
    page.setDefaultTimeout(13000)
  }
  await p.addInitScript(()=>{window.print=()=>{}})
  for(const row of rows){
    const item=await row.read(),platesA=item.drawings?.main,platesB=item.drawings?.transfer
    const id=row.course+'-'+row.week,url=caseUrl(row),keep=shots.has(id)
    await p.setViewportSize({width:1440,height:960})
    await p.goto(url)
    await expect(p.locator('main .extended-reader h1')).toHaveText(item.title)
    await drawing(p,'#main',platesA)
    await expect(p.locator('#transfer,.case-solution,#case-reading')).toHaveCount(0)
    if(platesB)assert(!(await p.locator('main').innerText()).includes(platesB.name),id)
    await geometry(p,'.extended-reader',id+' desktop')
    if(keep)await p.screenshot({path:out+'/'+id+'.png'})
    await p.setViewportSize({width:320,height:800})
    await geometry(p,'.extended-reader',id+' phone')
    await p.locator('#plan textarea').fill(note)
    const text=await exportedText(p)
    assert(text.includes(note)&&!text.includes(item.transfer.brief),id)
    if(platesA)assert(text.includes(platesA.description),id)
    if(platesB)assert(!text.includes(platesB.description),id)
    if(keep&&platesA)await p.locator('#main figure').screenshot({path:out+'/'+id+'-A.png'})
    await p.getByRole('button',{name:'Show part A solution'}).press('Enter')
    await p.locator('#main-solution').waitFor()
    await p.locator('#transfer').waitFor()
    await drawing(p,'#transfer>.case-brief',platesB)
    const second=await exportedText(p)
    assert(second.includes(item.transfer.brief)&&!second.includes('Textbook sections'),id)
    if(platesB)assert(second.includes(platesB.description),id)
    if(keep&&platesB)await p.locator('#transfer>.case-brief figure').screenshot({path:out+'/'+id+'-B.png'})
    await p.getByRole('button',{name:'Show part B solution'}).press('Enter')
    await p.locator('#transfer-solution').waitFor()
    const completed=await exportedText(p)
    const references=caseReading(row.course,item.weeks)
    readings+=references.length
    assert(completed.includes('Textbook sections'),id)
    for(const r of references)assert(completed.includes(r.text+' · '+r.pdf)&&completed.includes(r.href),id)
    await geometry(p,'.extended-reader',id+' both solutions')
    await p.setViewportSize({width:768,height:1024})
    await geometry(p,'.extended-reader',id+' tablet')
    await plain.goto(url)
    await drawing(plain,'#main',platesA)
    await drawing(plain,'#transfer',platesB)
    for(const tab of [plain,p]){
      const refs=tab.locator('#case-reading')
      await expect(refs.locator('a')).toHaveCount(references.length)
      for(const r of references){
        await expect(refs.locator('a[href="'+r.href+'"]')).toHaveText(r.text)
        await expect(refs).toContainText(r.pdf)
      }
    }
    await geometry(plain,'.static-course',id+' without JavaScript')
    plates+=Number(!!platesA)+Number(!!platesB)
    for(const format of ['Letter','A4'] as const){
      await p.getByRole('button',{name:'Print blank worksheet'}).press('Enter')
      await p.emulateMedia({media:'print'})
      const paper=p.locator('.case-paper')
      await paper.waitFor()
      await drawing(p,'.case-main',platesA)
      await drawing(p,'.case-transfer',platesB)
      await expect(paper.locator('details,button,input,textarea,.case-solution')).toHaveCount(0)
      const content=await paper.innerText()
      for(const [prefix,part] of [['A','main'],['B','transfer']] as const){
        const copy=paper.locator('.case-'+part)
        await expect(copy.locator('.case-brief-text')).toHaveText(item[part].brief,{useInnerText:true})
        for(let j=1;j<=item[part].tasks.length;j++)assert(content.includes(prefix+j+' · '),id)
      }
      assert(!content.includes(note)&&!content.includes(item.main.review[0].text)&&!content.includes(item.transfer.review[0].text),id)
      await geometry(p,'.case-paper',id+' print')
      const path=keep||any?out+'/'+id+'-'+format+'.pdf':undefined
      const data=await p.pdf({format,path,margin:{top:'.4in',bottom:'.4in',left:'.38in',right:'.38in'}})
      const pages=data.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length??0
      if(pages!==3)issues.push(id+' '+format+' has '+pages+' pages')
      printed+=pages
      runs++
      if(await paper.count())await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
      await p.emulateMedia({media:'screen'})
    }
    if(row.week==='14')console.log({course:row.course,plates,runs,printed,issues:issues.length})
  }
}finally{await browser.close()}
console.log({cases:rows.length,plates,readings,runs,printed,issues:issues.length})
if(issues.length){console.log(issues.slice(0,15));process.exitCode=1}
