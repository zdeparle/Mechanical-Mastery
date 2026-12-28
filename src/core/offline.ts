/** Populate the offline copy of modules loaded before the worker took control. */
export async function offline(){
  if(!import.meta.env.PROD||!('serviceWorker' in navigator))return
  try{
    await navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'})
    const registration=await navigator.serviceWorker.ready
    const capture=()=>{
      const paths=performance.getEntriesByType('resource').flatMap(r=>{
        try{
          const url=new URL(r.name)
          return url.origin===location.origin&&!url.search&&/^\/(assets|films)\//.test(url.pathname)?[url.pathname]:[]
        }catch{return []}
      })
      const channel=new MessageChannel()
      channel.port1.onmessage=()=>{document.documentElement.dataset.offline='ready';channel.port1.close()}
      registration.active?.postMessage({type:'used-assets',paths:[...new Set(paths)]},[channel.port2])
    }
    capture()
    navigator.serviceWorker.addEventListener('controllerchange',capture)
  }catch{
    document.documentElement.dataset.offline='limited'
  }
}
