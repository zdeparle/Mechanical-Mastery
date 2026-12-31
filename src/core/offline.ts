/** The worker only knows public, build-listed resources. Never send API
 * paths, URL parameters, navigation history or the contents of a page. */
function publicPath(name:string){
  try{
    const url=new URL(name)
    if(url.origin!==location.origin||url.search||url.hash)return
    if(/^\/(?:assets\/[\w.-]+\.(?:js|css|woff2)|covers\/[a-z0-9-]+\.webp|mark\.svg)$/.test(url.pathname))return url.pathname
    if(url.pathname.startsWith('/readings/'+__READING_ID__+'/')&&
      /^\/readings\/[a-f0-9]{16}\/(?:films\/(?:(?:0[1-9]|1[0-2])-0[1-4](?:\.read)?|manifest)\.json|handbook\.json)$/.test(url.pathname))return url.pathname
  }catch{/* Ignore non-URL timing entries. */}
}

/** Gather resources requested before the worker took control, including
 * requests that finish afterwards. Requests handled by the worker already
 * pass through its cache and need no second copy. */
export async function offline(){
  if(!import.meta.env.PROD||!('serviceWorker' in navigator))return
  const state=document.documentElement.dataset
  try{
    await navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'})
    const registration=await navigator.serviceWorker.ready
    const pending=new Set<string>()
    const entry=new URL(import.meta.url).pathname
    let copying=false,again=false,requested=false
    const collect=(list:PerformanceEntry[],rescan=false)=>{
      for(const e of list){
        if(e.entryType!=='resource'||(!rescan&&(e as PerformanceResourceTiming).workerStart>0))continue
        const path=publicPath(e.name)
        if(path)pending.add(path)
      }
    }
    const capture=()=>{
      if(copying){again=true;return}
      const worker=navigator.serviceWorker.controller??registration.active
      if(!worker){state.offline='limited';return}
      copying=true
      state.offline='saving'
      const paths=[...pending].slice(0,160)
      const channel=new MessageChannel()
      const finish=(ok:boolean)=>{
        clearTimeout(deadline)
        channel.port1.close()
        if(ok)for(const p of paths)pending.delete(p)
        state.offline=ok?'ready':'limited'
        copying=false
        if(again||ok&&pending.size){
          again=false
          capture()
        }
      }
      const deadline=window.setTimeout(()=>finish(false),15000)
      channel.port1.onmessage=e=>{
        const serving=navigator.serviceWorker.controller
        if(!requested&&(e.data==='stored'||e.data==='different')){
          requested=true
          // A version transition can complete after ready resolves. The
          // controllerchange handler checks the new worker's own cache.
          void registration.update().catch(()=>{})
        }
        finish(e.data==='current'&&serving===worker)
      }
      channel.port1.onmessageerror=()=>finish(false)
      try{worker.postMessage({type:'used-assets',paths,entry},[channel.port2])}
      catch{finish(false)}
    }
    const scan=()=>{
      // Resources handled by an older worker can still be absent from
      // this edition's cache when the new worker takes over.
      collect(performance.getEntriesByType('resource'),true)
      capture()
    }
    if(typeof PerformanceObserver!=='undefined'){
      const late=new PerformanceObserver(batch=>{
        const before=pending.size
        collect(batch.getEntries())
        if(pending.size>before)capture()
      })
      late.observe({entryTypes:['resource']})
    }
    navigator.serviceWorker.addEventListener('controllerchange',scan)
    window.addEventListener('online',scan)
    scan()
  }catch{
    state.offline='limited'
  }
}
