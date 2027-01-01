import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const source=readFileSync(new URL('../../scripts/service-worker.js',import.meta.url),'utf8')
const origin='https://local.invalid'
const js='/assets/index-a11b22c3.js',css='/assets/paper-a11b22c3.css'
const page='/assets/Courses-abcde_12.js',cover='/covers/harbor.webp'
const reading='/readings/2aece61bfac725ce/films/07-02.read.json'
const pathOf=(r:Request|string)=>typeof r==='string'?r:new URL(r.url).pathname
const typeOf=(path:string)=>path.endsWith('css')?'text/css':path.endsWith('.webp')?'image/webp':
  path.endsWith('.json')?'application/json':'text/javascript'
function file(path:string,type=typeOf(path),url=origin+path){
  const r=new Response(path,{headers:{'content-type':type}})
  Object.defineProperty(r,'url',{value:url})
  r.clone=()=>file(path,type,url)
  return r
}

// Run the actual worker against a private cache and a controlled fetch.
// Nothing in this harness connects to the network or opens a real account.
function device(){
  const stores=new Map<string,Map<string,Response>>()
  const local={online:true,blocked:'',redirect:'',html:'',offOrigin:'',activations:0}
  const fetched:string[]=[]
  const caches={
    keys:async()=>[...stores.keys()],
    has:async(name:string)=>stores.has(name),
    delete:async(name:string)=>stores.delete(name),
    match:async(path:string,{cacheName}:{cacheName:string})=>stores.get(cacheName)?.get(path)?.clone(),
    open:async(name:string)=>{
      const data=stores.get(name)??new Map<string,Response>()
      stores.set(name,data)
      return {
        keys:async()=>[...data.keys()].map(p=>new Request(origin+p)),
        match:async(r:Request|string)=>data.get(pathOf(r))?.clone(),
        put:async(r:Request|string,response:Response)=>{
          if(pathOf(r)===local.blocked)throw Error('Storage unavailable')
          data.set(pathOf(r),response)
        },
        delete:async(r:Request|string)=>data.delete(pathOf(r))
      }
    }
  }
  const fetch=async(request:Request|string,opts:RequestInit)=>{
    const path=pathOf(request)
    fetched.push(path)
    assert.equal(opts.mode,'same-origin')
    assert.equal(opts.redirect,'error')
    if([css,js].includes(path))assert.equal(opts.integrity,'integrity-'+path)
    if(!local.online||local.redirect===path)throw Error('Unavailable')
    if(local.html===path)return file(path,'text/html')
    if(local.offOrigin===path)return file(path,typeOf(path),'https://portal.invalid'+path)
    return file(path)
  }
  type Signal={request?:Request,waitUntil?:(task:Promise<void>)=>void,respondWith?:(task:Promise<Response>)=>void}
  type Incumbent={postMessage:(msg:{type:string,entry:string,paths:string[]},ports:MessagePort[])=>void}
  function build(digit:string,lesson=reading,active?:Incumbent){
    const handlers=new Map<string,(event:Signal)=>void>()
    const version=digit.repeat(16)
    const session={revision:version,files:[js,css,cover,page,lesson],required:[js,css],
      integrity:{[js]:'integrity-'+js,[css]:'integrity-'+css}}
    const self={location:{origin},registration:{active},addEventListener:(name:string,listener:(event:Signal)=>void)=>handlers.set(name,listener),
      skipWaiting:async()=>{local.activations++},clients:{claim:async()=>{}}}
    runInNewContext(source,{self,session,caches,fetch,URL,Response,MessageChannel,setTimeout,clearTimeout})
    const lifecycle=(name:string)=>{
      let task:Promise<void>|undefined
      handlers.get(name)!({waitUntil:work=>{task=work}})
      assert.ok(task)
      return task
    }
    const get=(path:string,options?:RequestInit)=>{
      let task:Promise<Response>|undefined
      handlers.get('fetch')!({request:new Request(new URL(path,origin),options),respondWith:work=>{task=work}})
      return task
    }
    return {name:'mechanical-mastery-public:'+version,get,install:()=>lifecycle('install'),activate:()=>lifecycle('activate')}
  }
  return {stores,local,fetched,build}
}

test('a new reader reuses exact public files across successive releases without retaining obsolete or mutable copies',async()=>{
  const {stores,local,build,fetched}=device()
  const first=build('1')
  await first.install()
  await first.activate()
  assert.equal(await (await first.get(cover))!.text(),cover)
  // Mimic the earlier worker that kept readers and scripts in its release cache.
  stores.delete('mechanical-mastery-active:'+'1'.repeat(16))
  for(const path of [reading,page])stores.get(first.name)!.set(path,file(path))
  for(const n of ['2','3']){
    const next=build(n)
    await next.install()
    await next.activate()
    local.online=false
    const before=fetched.length
    for(const path of [reading,page]){
      assert.equal(await (await next.get(path))!.text(),path)
    }
    for(const path of [reading,page,css,js])assert.equal([...stores.values()].filter(s=>s.has(path)).length,1)
    assert.equal([...stores.values()].some(s=>s.has(cover)),false)
    assert.equal(fetched.length,before)
    await assert.rejects(next.get(cover)!,/Unavailable/)
    local.online=true
  }
  assert.equal(stores.has(first.name),false)
  const current=reading.replace('2aece61bfac725ce','a'.repeat(16))
  const revised=build('4',current)
  await revised.install()
  await revised.activate()
  local.online=false
  await assert.rejects(revised.get(current)!,/Unavailable/)
  assert.equal(await (await revised.get(reading))!.text(),reading)
  local.online=true
  const later=build('5',current)
  await later.install()
  await later.activate()
  assert.equal([...stores.values()].some(s=>s.has(reading)),false)
})

test('returning to an earlier published release finds its exact saved reader with no change to a later edition',async()=>{
  const {stores,local,build}=device()
  const edited=reading.replace('2aece61bfac725ce','8'.repeat(16))
  const original=build('1'),next=build('2',edited)
  await original.install()
  await original.activate()
  assert.equal(await (await original.get(reading))!.text(),reading)
  await next.install()
  await next.activate()
  assert.equal(await (await next.get(edited))!.text(),edited)
  await original.install()
  await original.activate()
  local.online=false
  for(const path of [reading,edited]){
    assert.equal(await (await original.get(path))!.text(),path)
    assert.equal([...stores.values()].filter(s=>s.has(path)).length,1)
  }
})

test('an interrupted move cannot discard the only readable copy of a public resource',async()=>{
  const {stores,local,build}=device()
  const old=build('1'),next=build('2')
  await old.install()
  await old.activate()
  stores.get(old.name)!.set(reading,file(reading))
  await next.install()
  local.blocked=reading
  await next.activate()
  local.online=false
  assert.equal(stores.get(old.name)!.has(reading),true)
  assert.equal(await (await next.get(reading))!.text(),reading)
})

test('an interrupted or substituted install cannot supersede the previous cache or activate partial code',async()=>{
  const {stores,local,build}=device()
  const old=build('1'),candidate=build('2')
  await old.install()
  await old.activate()
  for(const reason of ['blocked','html','redirect','offOrigin'] as const){
    local[reason]=css
    await assert.rejects(candidate.install())
    assert.equal(stores.has(candidate.name),false)
    assert.equal(local.activations,1)
    local[reason]=''
  }
  // A terminated tab may leave a newer incomplete cache without an activation.
  const partial='mechanical-mastery-public:'+'e'.repeat(16)
  stores.set(partial,new Map([[js,file(js)]]))
  await candidate.install()
  await candidate.activate()
  assert.equal(stores.has(old.name),true)
  assert.equal(stores.has(partial),false)
  assert.equal(local.activations,2)
})

test('an older worker can identify its complete cache even when a newer partial install predates activation markers',async()=>{
  const {stores,local,build}=device()
  const old=build('1'),partial=build('2')
  const oldEntry='/assets/index-a1111111.js',partialEntry='/assets/index-b2222222.js'
  // The orphan has more files. Neither creation order nor size identifies the active release.
  stores.set(old.name,new Map([oldEntry,reading].map(path=>[path,file(path)])))
  stores.set(partial.name,new Map([partialEntry,css,cover].map(path=>[path,file(path)])))
  const requested:string[]=[]
  const next=build('3',reading,{postMessage({type,paths,entry},[port]){
    assert.equal(type,'used-assets')
    assert.equal(paths.length,0)
    requested.push(entry)
    port.postMessage(entry===oldEntry?'current':'different')
    port.close()
  }})
  await next.install()
  await next.activate()
  assert.deepEqual(requested.sort(),[oldEntry,partialEntry])
  assert.equal(stores.has(old.name),true)
  assert.equal(stores.has(partial.name),false)
  local.online=false
  for(const path of [reading,oldEntry])assert.equal(await (await next.get(path))!.text(),path)
})

test('private, third-party, media, range and query requests stay outside the worker',async()=>{
  const {build,fetched}=device()
  const next=build('a')
  for(const path of ['/api/workspace','/api/workspace?x=1','/_auth','https://portal.invalid'+page,
    '/recordings/bed.mp4',page+'?note=private','/films/07-02.read.json','/assets/anonymous.js']){
    assert.equal(next.get(path),undefined)
  }
  assert.equal(next.get(js,{method:'POST'}),undefined)
  assert.equal(next.get(css,{headers:{Range:'bytes=0-5'}}),undefined)
  assert.deepEqual(fetched,[])
})
