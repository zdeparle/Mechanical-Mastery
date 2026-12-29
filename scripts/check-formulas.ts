/**
 * Exercise every formula against the compiled site with a temporary local
 * browser. Only selected blank papers are retained.
 * Usage: node --import tsx scripts/check-formulas.ts [local port] [courses…]
 */
import assert from 'node:assert/strict'
import {mkdirSync,readFileSync} from 'node:fs'
import {chromium,type Page} from '@playwright/test'
import {derivations} from '../src/degree/derivations'
import {formulaPath} from '../src/degree/algebra/record'

const port=Number(process.argv[2]??5275)
assert(Number.isInteger(port)&&port>0&&port<65536)
const selected=process.argv.slice(3)
const wanted=derivations.filter(r=>!selected.length||selected.includes(r.course))
assert(wanted.length&&selected.every(c=>wanted.some(r=>r.course===c)))
const directory='.cache/formula-paper'
mkdirSync(directory,{recursive:true})
const browser=await chromium.launch()
const issues:string[]=[]
const privateText='A private sign convention'
let count=0,printed=0,steps=0,checked=0
async function inspect(p:Page,name:string,selector='#derive'){
  const problems=await p.evaluate(async selector=>{
    await document.fonts.ready
    const failures=[]
    const root=document.querySelector(selector)!
    if(document.documentElement.scrollWidth>innerWidth+1)failures.push('oversize page '+document.documentElement.scrollWidth)
    if(root.querySelector('.katex-error'))failures.push('bad equation')
    for(const el of root.querySelectorAll('p,button,summary,h1,h2,h3,label,textarea,input,dd,dt,.equation,li,code')){
      const rect=el.getBoundingClientRect()
      if(!rect.width)continue
      if(rect.left< -1||rect.right>innerWidth+1)failures.push(el.tagName+' '+el.textContent?.slice(0,36)+' left '+rect.left+' right '+rect.right)
      if(el.matches('.formula-pad button')&&(rect.height<43||rect.width<43))failures.push('narrow keyboard button')
      if(el.matches('.equation')&&el.scrollWidth>el.clientWidth+2){
        if(selector==='.model-print'||!el.matches('.scroll[tabindex="0"]'))failures.push('clipped math '+el.textContent?.slice(0,24))
      }
    }
    return failures
  },selector)
  for(const problem of problems)issues.push(name+' '+problem)
  checked++
}
try{
  // Start each course with an empty notebook. Keep per-course storage and
  // the in-memory print preview bounded on a complete curriculum walk.
  let p:Page|undefined,current=''
  const deadline=Number(process.env.MM_LOCAL_ACTION_MS??8500)
  assert(Number.isInteger(deadline)&&deadline>=1000&&deadline<=60000)
  for(const row of wanted){
    if(!p||current!==row.course){
      await p?.close()
      current=row.course
      p=await browser.newPage({baseURL:'http://127.0.0.1:'+port,
        reducedMotion:'reduce',serviceWorkers:'block',viewport:{width:320,height:750},colorScheme:'dark'})
      p.setDefaultTimeout(deadline)
      p.on('pageerror',e=>issues.push(current+' '+e.message.slice(0,160)))
      await p.addInitScript(()=>{window.print=()=>{}})
    }
    const begin=performance.now()
    const q=await row.read()
    const name=row.course+'/'+row.week
    const proofs:{week:string,equivalent:string}[]=JSON.parse(readFileSync('tests/algebra/fixtures/'+row.course+'.json','utf8'))
    const alt=proofs.find(r=>r.week===row.week)!.equivalent
    await p.goto(formulaPath(row))
    const area=p.locator('#derive')
    const box=area.locator('#formula-input')
    await box.waitFor()
    await area.getByText('Write out the steps',{exact:true}).press('Enter')
    await area.getByRole('textbox',{name:'Derivation notes'}).fill(privateText)
    await box.fill('(')
    await box.press('Enter')
    await area.getByRole('alert').waitFor()
    await area.getByRole('button',{name:'Check formula',exact:true}).waitFor()
    await box.fill(q.errors[0].expression)
    await box.press('Enter')
    const status=area.getByRole('status')
    await status.locator('.model-feedback').waitFor()
    assert((await status.textContent())?.includes(q.errors[0].why),name)
    const example=status.locator('summary')
    if(await example.count())await example.press('Enter')
    await inspect(p,name+' mobile feedback')
    await box.fill(q.errors[1].expression)
    await box.press('Enter')
    await status.getByText(q.errors[1].why,{exact:true}).waitFor()
    await inspect(p,name+' second feedback')
    await box.fill(alt)
    await box.press('Enter')
    await status.getByText('Equivalent formula').waitFor()
    await area.getByText('Compare your first formula',{exact:true}).press('Enter')
    assert.equal(await area.locator('details[open] code').first().textContent(),q.errors[0].expression,name)
    await area.getByRole('button',{name:'Show derivation'}).press('Enter')
    await area.locator('.model-solution').waitFor()
    assert.equal(await area.locator('.model-solution li').count(),q.derivation.length)
    assert((await area.innerText()).includes('First check · Incorrect without help'),name)
    steps+=q.derivation.length
    await inspect(p,name+' mobile solution')
    await p.setViewportSize({width:1440,height:950})
    await p.emulateMedia({colorScheme:'light'})
    await inspect(p,name+' wide solution')
    await p.setViewportSize({width:716,height:1024})
    for(const format of ['A4','Letter'] as const){
      await area.getByRole('button',{name:'Print this problem'}).press('Enter')
      await p.emulateMedia({media:'print'})
      const paper=p.locator('.model-print')
      await paper.waitFor()
      const text=await paper.textContent()
      assert(text?.includes(q.prompt)&&!text.includes(privateText)&&q.errors.every(e=>!text.includes(e.why))&&!text.includes(q.check),name)
      assert.equal(await paper.locator('input,button,textarea,.model-solution').count(),0)
      assert.equal(await paper.locator('.model-givens dt').count(),q.variables.length)
      assert.equal(await paper.locator('math').count(),q.givenMath?.length??0)
      assert((await paper.innerText()).includes(formulaPath(row)),name+' return address')
      assert.equal(await paper.locator('.study-print-lines i').count(),8)
      await inspect(p,name+' '+format,'.model-print')
      const retain=format==='Letter'&&['calc2/01','calc2/04','physics1/07','physics1/01'].includes(name)
      const path=retain?directory+'/'+row.course+'-'+row.week+'.pdf':undefined
      const data=await p.pdf({path,format,margin:{top:'0.4in',bottom:'0.4in',left:'0.38in',right:'0.38in'}})
      const pages=data.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
      if(pages!==1)issues.push(name+' '+format+' '+pages+' pages')
      printed++
      if(await paper.count())await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
      await paper.waitFor({state:'detached'})
      await p.emulateMedia({media:'screen'})
    }
    await p.setViewportSize({width:320,height:750})
    await p.emulateMedia({colorScheme:'dark'})
    count++
    const elapsed=Math.round(performance.now()-begin)
    if(elapsed>8500)console.log('Slow case',name,elapsed,'ms')
    if(row.week==='14'||issues.length)console.log(name,count,'formulae checked',issues.length,'issues',issues.slice(-2))
  }
}finally{await browser.close()}
console.log({count,steps,printed,checked,issues:issues.length})
if(issues.length){console.log(issues.join('\n'));process.exitCode=1}
