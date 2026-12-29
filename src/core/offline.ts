/** The worker only knows public, build-listed resources. Never send API
 * paths, URL parameters, navigation history or the contents of a page. */
function publicPath(name:string){
  try{
    const url=new URL(name)
    if(url.origin!==location.origin||url.search||url.hash)return
    if(/^\/(?:assets\/[\w.-]+\.(?:js|css|woff2)|films\/(?:\d\d-\d\d\.read|manifest)\.json|handbook\.json|mark\.svg)$/.test(url.pathname))return url.pathname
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
    let copying=false,again=false
    const collect=(list:PerformanceEntry[])=>{
      for(const e of list){
        if(e.entryType!=='resource'||(e as PerformanceResourceTiming).workerStart>0)continue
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
      channel.port1.onmessage=e=>finish(e.data==='stored')
      channel.port1.onmessageerror=()=>finish(false)
      try{worker.postMessage({type:'used-assets',paths},[channel.port2])}
      catch{finish(false)}
    }
    const scan=()=>{
      collect(performance.getEntriesByType('resource'))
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
