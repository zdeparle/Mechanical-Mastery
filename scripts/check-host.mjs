/**
 * Check one clean build against the deployed public files. Preview access is
 * accepted over standard input only. No personal browser data, answers, or
 * account requests are needed. Run with --files to validate locally first.
 */
import {createInterface} from 'node:readline'
import {createHash} from 'node:crypto'
import {readFileSync as read} from 'node:fs'
import assert from 'node:assert/strict'
import {request} from '@playwright/test'

const production=process.argv.includes('--production')
const local=process.argv.includes('--files')
const origin='https://mechanical-mastery.vercel.app'
const baseURL=production?origin:'https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app'
const root=process.env.MM_LOCAL_BUILD??''
const expected=process.env.MM_EXPECTED?.slice(0,8)
const file=path=>read(root+'dist'+path)
const text=path=>file(path).toString('utf8')
const xml=text('/sitemap.xml')
const publicPaths=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>{
  const u=new URL(m[1])
  assert(u.origin===origin&&u.href===origin+u.pathname&&/^\/[a-z0-9\/-]*$/.test(u.pathname))
  return u.pathname
})
const canonical=new Set(publicPaths)
assert.equal(canonical.size,publicPaths.length)
assert(canonical.size>=1055)
for(const route of ['/courses/calc2/lab-01','/courses/physics1/case-07','/courses/senior-design','/courses/senior-design/drive',
  '/courses/capstone2/01','/courses/physics1/readiness','/courses/recall','/courses/calc2/review','/courses/capstone2/review',
  '/courses/graphics/14','/tools','/tools/converter','/math','/reference','/lab'])assert(canonical.has(route),route)
const ids=Array.from({length:48},(_,i)=>String(1+Math.floor(i/4)).padStart(2,'0')+'-0'+(1+i%4))
const stamp=read(root+'.cache/reading-id','utf8').trim()
assert(/^[0-9a-f]{16}$/.test(stamp))
const readings=['/handbook.json','/films/manifest.json',...ids.flatMap(id=>['/films/'+id+'.read.json','/films/'+id+'.json'])].map(f=>'/readings/'+stamp+f)
const other=['/','/today','/today/session','/learn','/learn/map','/learn/foundations','/lab','/lab/08-03','/lab/11-04','/challenge/12-04','/harder/06-03','/harder/06-03?part=gauge','/harder/06-03?part=stop','/harder/06-03?part=flanges','/practice','/progress','/placement','/quiz/06-03','/review/06-03','/test/06','/exam','/reference','/reference/glossary','/reference/06-03','/settings','/account','/index','/notebook','/mistakes','/projects','/projects/rover','/projects/ghost','/projects/cooling','/about','/status']
const views=ids.flatMap(id=>['/lesson/'+id+'/text',...local?[]:['/lab/'+id]])
const queue=[...new Set([...publicPaths,...readings,...views,...(local?[]:[...other,'/unknown-page-must-be-missing'])])]
const workerData=body=>JSON.parse(body.split('\n',1)[0].replace(/^const session=/,''))
const localShell=workerData(text('/sw.js'))
const valid=[],failed=[]
let total=0,client

async function access(){
  if(local)return
  assert(expected&&/^[0-9a-f]{8}$/.test(expected),'Set MM_EXPECTED to the deployed revision.')
  let link=origin
  if(!production){
    const io=createInterface({input:process.stdin,terminal:false})
    console.log('Waiting for preview access')
    link=await new Promise(ok=>io.once('line',line=>ok(line.trim())))
    io.close()
    process.stdin.pause()
    if(new URL(link).origin!==baseURL)throw Error('Unexpected preview address')
  }
  client=await request.newContext({baseURL,timeout:32000})
  const access=await client.get(link,{maxRedirects:5,failOnStatusCode:false})
  if(!access.ok()||new URL(access.url()).origin!==baseURL)throw Error('Access unavailable')
  await access.dispose()
  const meta=await client.get('/inventory.json')
  const inventory=await meta.json()
  if(inventory.version!==expected)throw Error('Wrong edition')
  const sitemap=await client.get('/sitemap.xml')
  assert.equal(await sitemap.text(),xml)
  await meta.dispose()
  await sitemap.dispose()
}
async function checkShell(){
  let shell=localShell
  if(client){
    const sw=await client.get('/sw.js')
    assert(sw.status()===200&&new URL(sw.url()).origin===baseURL)
    assert(sw.headers()['cache-control']?.includes('no-cache'))
    shell=workerData(await sw.text())
    await sw.dispose()
  }
  assert.equal(new Set(shell.required).size,shell.required.length)
  assert(shell.required.length>0&&shell.required.length===Object.keys(shell.integrity).length)
  assert(shell.files.every(p=>/^\/(?:assets\/|readings\/|covers\/|mark\.svg$)/.test(p)))
  for(const name of shell.required){
    assert(/^\/assets\/[a-z0-9_.-]+\.(?:js|woff2|css)$/i.test(name)&&shell.files.includes(name))
    let bytes
    if(client){
      const r=await client.get(name,{maxRedirects:0})
      const kind=r.headers()['content-type']?.split(';')[0]
      const allowed=name.endsWith('.js')?['text/javascript','application/javascript']:name.endsWith('.css')?['text/css']:['font/woff2','application/font-woff2']
      assert(r.status()===200&&r.url()===baseURL+name&&allowed.includes(kind),name)
      bytes=await r.body()
      await r.dispose()
    }else bytes=file(name)
    assert.equal('sha256-'+createHash('sha256').update(bytes).digest('base64'),shell.integrity[name],name)
  }
  console.log('Offline entry files',shell.required.length,'verified against their integrity values')
}
async function probe(){
  while(queue.length){
    const path=queue.shift()
    let r
    try{
      const data=path.startsWith('/readings/')
      const lesson=path.startsWith('/lesson/')
      const url=path.endsWith('/text')?path.slice(0,-5):path
      const code=path.startsWith('/unknown-page')?404:200
      const issues=[]
      let t
      if(client){
        r=await client.get(path)
        t=await r.text()
        if(r.status()!==code)issues.push('http '+r.status())
        if(new URL(r.url()).origin!==baseURL)issues.push('origin')
        if(!r.headers()['content-security-policy']?.includes("object-src 'none'"))issues.push('CSP')
        if(data&&!r.headers()['content-type']?.includes('json'))issues.push('reading type')
      }else t=text(data?path:path==='/'?'/index.html':path+'.html')
      total+=Buffer.byteLength(t)
      if(data){
        if(t!==text(path))issues.push('reading mismatch')
        JSON.parse(t)
      }else if(!/<h1(?: |>)|<h1\n/.test(t)||!t.includes('Mechanical Mastery'))issues.push('missing HTML')
      if(canonical.has(url)&&!t.includes('href="'+origin+url+'"'))issues.push('canonical')
      if(path.startsWith('/tools/')&&!path.endsWith('converter')&&!t.includes('<math '))issues.push('equation')
      if(/^\/courses\/[a-z0-9]+\/\d{2}$/.test(path)&&(!t.includes('id="assignment"')||!t.includes('<summary>Show solution')||!t.includes('id="readings"')))issues.push('weekly reader')
      if(/^\/courses\/[a-z0-9]+\/lab-\d\d$/.test(path)&&(!t.includes('id="report"')||!t.includes('<summary>Show solution')||!t.includes('id="record"')||!t.includes('<table')||!t.includes('id="readings"')))issues.push('data investigation')
      if(/^\/courses\/[a-z0-9]+\/case-\d\d$/.test(path)&&(!t.includes('id="rubric"')||!t.includes('id="transfer"')||!t.includes('id="plan"')||!t.includes('<summary>Show solution')))issues.push('extended problem')
      if(path.endsWith('/readiness')&&(!t.includes('id="skill-3"')||!t.includes('<summary>Try the follow-up')||!t.includes('<summary>Worked refresher')))issues.push('prerequisite check')
      if(path==='/courses/senior-design'&&(!t.includes('id="matrix"')||!t.includes('id="entry"')||!t.includes('id="defense"')))issues.push('design notebook')
      if(lesson&&(!t.includes('<math ')||!t.includes('<summary>Show solution')))issues.push('lesson')
      if(path.startsWith('/watch/')&&!t.includes('<h2>'))issues.push('scenes')
      if(path==='/courses/senior-design/drive'&&((t.match(/Check the calculation at/g)??[]).length!==24||
         (t.match(/<math /g)??[]).length!==18||!t.includes('AX-14-25-H-02')))issues.push('scanner calculations')
      if(path==='/courses/capstone2/01'&&(!t.includes('id="first-trigger"')||!t.includes('520.8 Hz')))issues.push('exposure follow-up')
      if(issues.length)failed.push([path,...issues])
      else valid.push(path)
    }catch{failed.push([path,'unavailable'])}
    finally{await r?.dispose()}
  }
}
try{
  await access()
  await checkShell()
  await Promise.all([probe(),probe(),probe()])
  console.log(local?'Local files':'Hosted responses',valid.length,'verified,',failed.length,'needing attention,',total,'bytes')
  if(failed.length){console.log(failed.slice(0,5));process.exitCode=1}
}catch{
  // Never emit an exception that might contain a preview access key.
  console.error('Check the revision, sitemap, access and offline assets before testing again.')
  process.exitCode=1
}finally{await client?.dispose()}
