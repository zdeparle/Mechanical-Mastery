/* This worker is compiled with an explicit allowlist of public, static
   assets. Never cache a navigation response, an API request, a movie,
   credentials, or a private page. Saved state belongs to the scoped vault. */
const prefix='mechanical-mastery-public:'
const bucket=prefix+session.revision
const stamp='mechanical-mastery-active:'
const shared='mechanical-mastery-versioned'
const publicCache=k=>k.startsWith(prefix)&&/^[a-f0-9]{16}$/.test(k.slice(prefix.length))
const olderCaches=names=>names.filter(k=>publicCache(k)&&k!==bucket).reverse()
const markerFor=k=>stamp+k.slice(prefix.length)
const known=new Set(session.files)
const immutable=path=>/^\/assets\/[\w.-]+-[\w-]{8}\.(js|css|woff2)$/.test(path)||
  /^\/readings\/[a-f0-9]{16}\/(?:films\/(?:(?:0[1-9]|1[0-2])-0[1-4](?:\.read)?|manifest)\.json|handbook\.json)$/.test(path)
const mutable=path=>path==='/mark.svg'||/^\/covers\/[a-z0-9-]+\.webp$/.test(path)
const staticPath=path=>known.has(path)&&(immutable(path)||mutable(path))
const reusable=path=>immutable(path)&&known.has(path)&&!session.integrity[path]
const filesFor=path=>caches.open(reusable(path)?shared:bucket)
const types={
  js:['application/javascript','text/javascript'],css:['text/css'],woff2:['font/woff2','application/font-woff2'],
  json:['application/json'],svg:['image/svg+xml'],webp:['image/webp']
}
const isFresh=(path,response)=>{
  if(!response||response.status!==200||response.redirected||response.url!==self.location.origin+path)return false
  const type=(response.headers.get('content-type')||'').split(';')[0].trim().toLowerCase()
  return types[path.split('.').at(-1)]?.includes(type)===true
}
async function publicFile(path,integrity){
  if(!staticPath(path))throw Error('Unknown public file')
  const reply=await fetch(path,{mode:'same-origin',credentials:'same-origin',redirect:'error',integrity:integrity||''})
  if(!isFresh(path,reply))throw Error('Unusable public file')
  return reply
}
async function previous(path){
  if(!immutable(path))return
  // A rollback can make the retiring cache current again. A previously
  // archived reading may live there instead of in the shared pool.
  const alternate=await caches.match(path,{cacheName:reusable(path)?bucket:shared})
  if(isFresh(path,alternate))return alternate
  for(const name of (await caches.keys()).reverse()){
    if(!publicCache(name)||name===bucket)continue
    const hit=await caches.match(path,{cacheName:name})
    if(isFresh(path,hit))return hit
  }
}
async function stored(box,path){
  const hit=await box.match(path)
  if(isFresh(path,hit))return hit
  // The same immutable URL may still be listed by the new release. Reuse
  // the earlier copy without fetching or duplicating the entire old cache.
  return previous(path)
}
async function cacheAsset(path){
  if(!staticPath(path))return
  const box=await filesFor(path)
  if(await stored(box,path))return
  await box.put(path,await publicFile(path,session.integrity[path]))
}
// Pre-marker workers could leave an unfinished cache newer than the
// active one. While the incumbent is still serving, ask it which public
// entry belongs to it. Never send paths from a user's open windows.
async function rememberIncumbent(){
  const active=self.registration?.active
  if(!active)return
  const names=await caches.keys()
  const older=olderCaches(names)
  if(older.length<2||older.some(k=>names.includes(markerFor(k))))return
  const matches=await Promise.all(older.map(async name=>{
    const files=await (await caches.open(name)).keys()
    const entry=files.map(request=>new URL(request.url)).find(u=>
      u.origin===self.location.origin&&/^\/assets\/index-[\w-]{8}\.js$/.test(u.pathname))
    if(!entry)return
    const current=await new Promise(resolve=>{
      const channel=new MessageChannel()
      const finish=ok=>{clearTimeout(timer);channel.port1.close();resolve(ok)}
      const timer=setTimeout(()=>finish(false),1000)
      channel.port1.onmessage=e=>finish(e.data==='current')
      try{active.postMessage({type:'used-assets',paths:[],entry:entry.pathname},[channel.port2])}
      catch{finish(false)}
    })
    if(current)return {name,size:files.length}
  }))
  // Content-only releases may share the entry. Prefer the fuller copy.
  const keep=matches.filter(Boolean).sort((a,b)=>b.size-a.size)[0]
  if(keep)await caches.open(markerFor(keep.name))
}
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    // Check the browser's integrity result and the final URL and type for
    // every dependency before making this release available to any tab.
    const replies=await Promise.all(session.required.map(path=>{
      if(!session.integrity[path])throw Error('Unverified shell file')
      return publicFile(path,session.integrity[path])
    }))
    const existed=await caches.has(bucket)
    const box=await caches.open(bucket)
    const writes=await Promise.allSettled(replies.map((r,i)=>box.put(session.required[i],r)))
    if(writes.some(r=>r.status==='rejected')){
      if(!existed)await caches.delete(bucket)
      throw Error('The offline copy could not be saved')
    }
    await rememberIncumbent().catch(()=>{/* Optional migration from pre-marker workers. */})
    await self.skipWaiting()
  })())
})
// A reading or lazy chunk can remain identical for many releases. Store
// one copy. When its URL changes, leave the retiring file to the previous
// edition's open tabs. Move only verified public files, one at a time.
async function move(source,target,select,installed){
  for(const request of await source.keys()){
    const path=new URL(request.url).pathname
    if(request.url!==self.location.origin+path)continue
    // Retired covers cannot be reused. Identical shell files are already
    // verified in the new cache, so keep only one copy after activation.
    if(mutable(path)||session.integrity[path]&&isFresh(path,await installed.match(request))){
      await source.delete(request)
      continue
    }
    if(!immutable(path)||!select(path))continue
    const reply=await source.match(request)
    if(!isFresh(path,reply))continue
    try{
      if(!isFresh(path,await target.match(request)))await target.put(request,reply)
      await source.delete(request)
    }catch{/* A failed move must leave the last copy available. */}
  }
}
async function keepPrevious(){
  // An interrupted install can leave a newer, incomplete cache behind.
  // Remember only the activated version in an empty, public marker.
  const names=await caches.keys()
  const older=olderCaches(names)
  const keep=older.find(k=>names.includes(markerFor(k)))||older[0]
  const marker=stamp+session.revision
  await caches.open(marker)
  const retired=names.filter(k=>k.startsWith(stamp)&&k!==marker&&/^[a-f0-9]{16}$/.test(k.slice(stamp.length)))
  if(keep){
    const pool=await caches.open(shared)
    const old=await caches.open(keep)
    const installed=await caches.open(bucket)
    await move(pool,old,path=>!reusable(path),installed)
    // A previously required file may now be loaded only on demand.
    await move(old,pool,reusable,installed)
  }
  await Promise.all([...retired,...older.filter(k=>k!==keep)].map(k=>caches.delete(k)))
}
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    await self.clients.claim()
    await keepPrevious().catch(()=>{/* A failed cleanup must not block a verified install. */})
  })())
})
self.addEventListener('message',event=>{
  if(event.data?.type!=='used-assets'||!Array.isArray(event.data.paths))return
  const list=event.data.paths.filter(p=>typeof p==='string'&&staticPath(p)).slice(0,160)
  event.waitUntil(Promise.allSettled(list.map(cacheAsset)).then(results=>{
    const ok=results.every(r=>r.status==='fulfilled')
    // A pre-upgrade worker also answers "stored", even if it ignored
    // every new asset. Confirm that this client belongs to the active build.
    const entry=event.data.entry
    const current=entry&&session.required.includes(entry)
    event.ports[0]?.postMessage(!ok?'limited':!entry?'stored':current?'current':'different')
  }))
})
async function navigation(request){
  try{return await fetch(request)}catch{
    return new Response(session.shell,{headers:{
      'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store',
      'Content-Security-Policy':session.policy,'X-Content-Type-Options':'nosniff'
    }})
  }
}
async function asset(path){
  let box
  try{
    box=await filesFor(path)
    const saved=await stored(box,path)
    if(saved)return saved
  }catch{/* The public file may still be reachable without local storage. */}
  const res=await publicFile(path,session.integrity[path])
  try{if(box)await box.put(path,res.clone())}catch{/* Low disk space must not block use. */}
  return res
}
self.addEventListener('fetch',event=>{
  const r=event.request,u=new URL(r.url)
  if(u.origin!==self.location.origin||r.method!=='GET'||u.pathname.startsWith('/api/')||u.pathname.startsWith('/_')||r.headers.has('range'))return
  if(r.mode==='navigate'&&!/\.[A-Za-z0-9]{2,6}$/.test(u.pathname)){event.respondWith(navigation(r));return}
  if(u.search)return
  if(staticPath(u.pathname)){event.respondWith(asset(u.pathname));return}
  if(immutable(u.pathname)){
    // A newer page may have arrived before its worker. Do not cache its
    // assets in this edition or follow an authentication redirect.
    event.respondWith((async()=>{
      const saved=await previous(u.pathname).catch(()=>undefined)
      if(saved)return saved
      const response=await fetch(r,{mode:'same-origin',redirect:'error'})
      return isFresh(u.pathname,response)?response:Response.error()
    })())
  }
})
