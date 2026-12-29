import {test,expect} from '@playwright/test'
import {readFile} from 'node:fs/promises'
import {weeks} from '../../src/degree/editions'
import {investigations} from '../../src/degree/investigations'
import {labUrl} from '../../src/degree/labs/record'
import {papers} from '../../src/degree/papers'

test.describe('Public engineering coursework without JavaScript',()=>{
  test.use({javaScriptEnabled:false})
  test('the course index, syllabus, code and assignment review can be used on a narrow screen',async({page:p})=>{
    test.skip(!!process.env.MM_TEST_URL,'Use the compiled reading pages.')
    await p.setViewportSize({width:340,height:800})
    await p.goto('/courses')
    await p.getByRole('link',{name:/Computing for engineers/}).click()
    await p.getByRole('link',{name:'Quantities, units and expressions',exact:true}).click()
    await expect(p.getByRole('heading',{level:1})).toHaveText('Quantities, units and expressions')
    await expect(p.locator('math').first()).toBeAttached()
    const py=p.locator('.program').first()
    await expect(py.locator('samp')).toBeHidden()
    await py.locator('summary').press('Enter')
    await expect(py.locator('samp')).toHaveText('3.519')
    await expect(py.locator('samp')).toBeVisible()
    await p.getByRole('link',{name:'Problem set',exact:true}).click()
    const solution=p.locator('#problem-1 summary').filter({hasText:'Show solution'})
    await solution.press('Enter')
    await expect(solution.locator('..')).toHaveAttribute('open','')
    await p.getByRole('link',{name:'Take-home assignment'}).click()
    await p.locator('#assignment summary').press('Enter')
    await expect(p.locator('#assignment details p').first()).toBeVisible()
    expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
    await p.getByRole('link',{name:/Next week/}).click()
    await expect(p.locator('h1')).toHaveText('Samples, indices and intervals')
    await p.getByRole('link',{name:/Investigation · Recover a stage/}).click()
    await expect(p.locator('h1')).toHaveText('Recover a stage move across a counter rollover')
    await expect(p.locator('#record table')).toBeHidden()
    await p.locator('summary').filter({hasText:'Open the model'}).press('Enter')
    await expect(p.locator('#record table tbody tr')).toHaveCount(8)
    await p.locator('#report > details > summary').press('Enter')
    await expect(p.locator('#report > details p').first()).toBeVisible()
    expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
  })
  test('each public week has a complete reading and preloads only its own lesson, with no exam bundles',async({request,browserName})=>{
    test.skip(browserName!=='chromium'||!!process.env.MM_TEST_URL,'Inspect each compiled URL in one engine.')
    test.setTimeout(120000)
    const manifest:Record<string,{file:string}>=JSON.parse(await readFile('dist/.vite/manifest.json','utf8'))
    const sitemap=await readFile('dist/sitemap.xml','utf8')
    const own=new Set(weeks.map(w=>'/'+manifest['src/degree/'+w.course+'/'+w.id+'.ts'].file))
    const labs=new Set(investigations.map(w=>'/'+manifest['src/degree/labs/'+w.course+'/'+w.week+'.ts'].file))
    const exams=new Set(Object.entries(manifest).filter(([k])=>k.startsWith('src/degree/assess/')).map(([,v])=>'/'+v.file))
    expect(exams.size).toBeGreaterThan(0)
    for(const w of weeks){
      const path='/courses/'+w.course+'/'+w.id
      const canonical='https://mechanical-mastery.vercel.app'+path
      expect(sitemap).toContain('<loc>'+canonical+'</loc>')
      const r=await request.get(path)
      try{
        const body=await r.text()
        expect(r.status(),path).toBe(200)
        expect(body,path).toContain('rel="canonical" href="'+canonical+'"')
        expect(body,path).toContain('class="flow degree static-course"')
        const sources=Array.from(body.matchAll(/rel="modulepreload"[^>]+href="([^"]+)"/g),m=>m[1])
        expect(sources.filter(s=>own.has(s)),path).toEqual(['/'+manifest['src/degree/'+w.course+'/'+w.id+'.ts'].file])
        expect(sources.filter(s=>exams.has(s)||labs.has(s)),path).toEqual([])
        expect(body.match(/<summary>Show solution/g)?.length,path).toBe(w.problems.length)
        expect(body.match(/<summary>Work through the steps/g)?.length,path).toBe(w.examples)
        expect(body,path).toContain('<summary>Review the assignment')
        expect(body,path).toContain('id="readings"')
        expect(body,path).not.toContain('katex-error')
      }finally{await r.dispose()}
    }
    for(const row of investigations){
      const path=labUrl(row)
      const canonical='https://mechanical-mastery.vercel.app'+path
      expect(sitemap).toContain('<loc>'+canonical+'</loc>')
      const r=await request.get(path)
      try{
        expect(r.status(),path).toBe(200)
        const body=await r.text()
        const sources=Array.from(body.matchAll(/rel="modulepreload"[^>]+href="([^"]+)"/g),m=>m[1])
        expect(sources.filter(s=>labs.has(s)),path).toEqual(['/'+manifest['src/degree/labs/'+row.course+'/'+row.week+'.ts'].file])
        expect(sources.filter(s=>exams.has(s)||own.has(s)),path).toEqual([])
        expect(body,path).toContain('rel="canonical" href="'+canonical+'"')
        expect(body.match(/<summary>Show solution/g)?.length,path).toBe(row.tasks)
        expect(body.match(/<tr/g)?.length,path).toBe(row.rows+1)
        expect(body,path).toContain('id="prediction"')
        expect(body,path).toContain('id="report"')
        expect(body,path).toContain('id="readings"')
        expect(body,path).not.toContain('katex-error')
      }finally{await r.dispose()}
    }
    for(const p of papers)expect(sitemap).not.toContain('/courses/'+p.course+'/'+p.id)
  })
})
