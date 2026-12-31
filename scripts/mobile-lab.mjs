/**
 * Local lab sample, never field Core Web Vitals. Run against npm run preview.
 * The event sample is latency of one scripted interaction, not a 75th
 * percentile INP statistic. No analytics or performance beacons are sent.
 */
import {chromium} from '@playwright/test'
import {mkdir,writeFile} from 'node:fs/promises'
const server=process.env.MM_TEST_URL?null:await (await import('vite')).preview({preview:{port:5278,host:'127.0.0.1',strictPort:true}})
const origin=new URL(process.env.MM_TEST_URL??'http://127.0.0.1:5278')
if(!['localhost','127.0.0.1'].includes(origin.hostname))throw Error('Use a local preview.')
const runs=Number(process.env.MM_SAMPLES??3)
if(!Number.isInteger(runs)||runs<1||runs>10)throw Error('Choose one to ten samples.')
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const results=[]
try{
  for(const route of ['/','/lesson/06-03','/lesson/01-01'])for(let pass=0;pass<runs;pass++){
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:2,hasTouch:true,serviceWorkers:'block'})
    try{
      const page=await context.newPage()
      const cdp=await context.newCDPSession(page)
      await cdp.send('Network.enable')
      await cdp.send('Network.setCacheDisabled',{cacheDisabled:true})
      await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})
      await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1_600_000/8,uploadThroughput:750_000/8,connectionType:'cellular4g'})
      await page.addInitScript(()=>{
        const sample={lcp:0,cls:0,element:'',long:0,events:[],shifts:[]}
        window.study=sample
        // LCP can represent the first full illustration. Measure the comparison
        // separately, after both sources have decoded and the split has returned.
        if(location.pathname==='/'){
          let started=false
          const paired=()=>{
            const art=document.querySelector('.roadster')
            const plates=art?.querySelectorAll('img')
            if(started||plates?.length!==2)return
            started=true
            document.removeEventListener('load',paired,true)
            Promise.all(Array.from(plates,i=>i.decode())).then(()=>{
              function split(){
                if(!art.isConnected)return
                const fraction=parseFloat(art.style.getPropertyValue('--reveal'))
                if(fraction>0&&fraction<100)sample.pair=Math.round(performance.now())
                else requestAnimationFrame(split)
              }
              requestAnimationFrame(split)
            },()=>{sample.pair='unavailable'})
          }
          document.addEventListener('load',paired,true)
        }
        // Measure on the frame where the mounted control first has layout.
        // Playwright's locator polling can otherwise add several hundred ms.
        const selector=location.pathname==='/'?'main#content a.primary':'main#content input[type=radio]'
        const mark=new MutationObserver(()=>{
          const el=document.querySelector(selector)
          if(!el)return
          const onFrame=()=>{
            if(!sample.control&&el.isConnected&&el.getClientRects().length){sample.control=performance.now();mark.disconnect()}
          }
          requestAnimationFrame(onFrame)
        })
        mark.observe(document,{childList:true,subtree:true})
        let first=-1,last=-1,sum=0
        function listen(type,callback,more={}){
          if(!PerformanceObserver.supportedEntryTypes.includes(type))return
          new PerformanceObserver(items=>items.getEntries().forEach(callback)).observe({type,buffered:true,...more})
        }
        listen('largest-contentful-paint',e=>{sample.lcp=e.startTime;sample.element=e.element?.tagName??'removed'})
        listen('layout-shift',e=>{
          if(e.hadRecentInput)return
          if(first<0||e.startTime-last>1000||e.startTime-first>5000){first=e.startTime;sum=0}
          sum+=e.value;last=e.startTime;sample.cls=Math.max(sample.cls,sum)
          if(e.value>.01)sample.shifts.push([Math.round(e.startTime),Number(e.value.toFixed(3)),e.sources?.map(s=>s.node?.className??s.node?.nodeName)])
        })
        listen('longtask',e=>{sample.long=Math.max(e.duration,sample.long)})
        listen('event',e=>{if(e.interactionId)sample.events.push(e.duration)},{durationThreshold:16})
      })
      await page.goto(new URL(route,origin).toString(),{waitUntil:'domcontentloaded'})
      const control=route==='/'?page.getByRole('link',{name:'Try a lesson',exact:true}):page.getByRole('radio').first()
      await control.waitFor({timeout:30000})
      const observed=Math.round(await page.evaluate(()=>performance.now()))
      const resources=await page.evaluate(()=>performance.getEntriesByType('resource').filter(e=>e.name.startsWith(location.origin+'/assets/')).map(e=>({
        asset:new URL(e.name).pathname.slice(8),start:Math.round(e.startTime),end:Math.round(e.responseEnd),bytes:e.transferSize
      })))
      await page.evaluate(()=>document.fonts.ready)
      await page.waitForTimeout(650)
      if(route==='/'){
        await page.waitForFunction(()=>window.study.pair!==undefined,{},{timeout:10000})
        // Include the first three links even if their low-priority images
        // finish after the motorcycle or the font swap.
        await page.waitForFunction(()=>{
          const plates=document.querySelectorAll('.firsts img')
          return plates.length===3&&Array.from(plates).every(i=>i.complete&&i.naturalWidth>0)
        },{},{timeout:10000})
      }
      const bytes=await page.evaluate(()=>performance.getEntriesByType('resource').reduce((sum,x)=>sum+x.transferSize,0)+performance.getEntriesByType('navigation')[0].transferSize)
      await control.tap()
      await page.waitForTimeout(650)
      const sample=await page.evaluate(()=>window.study)
      const data={route,pass:pass+1,ready:Math.round(sample.control??observed),observed,lcp:Math.round(sample.lcp),cls:Number(sample.cls.toFixed(3)),element:sample.element,pair:sample.pair,long:Math.round(sample.long),
        interaction:sample.events.length?Math.max(...sample.events):'<16 or unreported',bytes,shifts:sample.shifts}
      results.push({...data,resources})
      console.log(JSON.stringify(data))
    }finally{await context.close()}
  }
}finally{
  await browser.close()
  if(server)await server.close()
  await mkdir('.cache',{recursive:true})
  await writeFile('.cache/mobile-lab.json',JSON.stringify(results,null,2))
}
