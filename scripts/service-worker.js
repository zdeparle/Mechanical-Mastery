/* This worker is compiled with an explicit allowlist of public, static
   assets. Never cache a navigation response, an API request, a movie,
   credentials, or a private page. Saved state belongs to the scoped vault. */
const prefix='mechanical-mastery-public:'
const bucket=prefix+session.revision
const known=new Set(session.files)
const staticPath=path=>known.has(path)&&path.startsWith('/')
const isFresh=(path,response)=>{
  const type=response.headers.get('content-type')||''
  if(!response.ok||response.redirected||type.includes('html'))return false
  return path.endsWith('.json')?type.includes('json'):true
}
async function cacheAsset(path){
  if(!staticPath(path))return
  const box=await caches.open(bucket)
  if(await box.match(path))return
  const reply=await fetch(path,{credentials:'same-origin',cache:'default'})
  if(!isFresh(path,reply))throw Error('Public resource unavailable')
  await box.put(path,reply)
}
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    await Promise.all(session.required.map(cacheAsset))
    await self.skipWaiting()
  })())
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    // One prior bundle protects already-open tabs across a new deployment.
    const older=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==bucket)
    await Promise.all(older.slice(0,-1).map(k=>caches.delete(k)))
    await self.clients.claim()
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
async function asset(request,path){
  const box=await caches.open(bucket)
  const saved=await box.match(path)
  if(saved)return saved
  const res=await fetch(request)
  if(isFresh(path,res)){
    try{await box.put(path,res.clone())}catch{/* Low disk space must not block use. */}
  }
  return res
}
self.addEventListener('fetch',event=>{
  const r=event.request,u=new URL(r.url)
  if(u.origin!==self.location.origin||r.method!=='GET'||u.pathname.startsWith('/api/')||u.pathname.startsWith('/_')||r.headers.has('range'))return
  if(r.mode==='navigate'&&!/\.[A-Za-z0-9]{2,6}$/.test(u.pathname)){event.respondWith(navigation(r));return}
  if(u.search)return
  if(staticPath(u.pathname)){event.respondWith(asset(r,u.pathname));return}
  if(/^\/assets\/[\w.-]+\.(js|css|woff2)$/.test(u.pathname)||
    /^\/readings\/[a-f0-9]{16}\/(?:films\/(?:(?:0[1-9]|1[0-2])-0[1-4](?:\.read)?|manifest)\.json|handbook\.json)$/.test(u.pathname)){
    event.respondWith((async()=>{
      for(const key of (await caches.keys()).filter(k=>k.startsWith(prefix))){
        const old=await (await caches.open(key)).match(u.pathname)
        if(old)return old
      }
      return fetch(r)
    })())
  }
})
