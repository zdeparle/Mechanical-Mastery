import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFileSync,existsSync} from 'node:fs'
import {extname,resolve} from 'node:path'
import {chromium,type Page,type BrowserContext} from '@playwright/test'

type StudyTools={
  classroom:BrowserContext
  snapshot:(page:Page,name:string)=>Promise<void>
  ready:(page:Page)=>Promise<void>
  press:(page:Page,name:string)=>Promise<void>
  deploy:()=>void
}

/** Run a real release transition on one private loopback origin. Saved
 * work and the active service worker survive the switch of public files. */
export async function rehearsal(then:string,now:string,run:(tools:StudyTools)=>Promise<void>){
  assert(then&&[then,now].every(d=>existsSync(resolve(d,'sw.js'))),'Pass the previous dist folder, then the new one.')
  assert(!readFileSync(resolve(then,'sw.js')).equals(readFileSync(resolve(now,'sw.js'))),'Use two different builds.')
  const media:Record<string,string>={
    '.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css',
    '.svg':'image/svg+xml','.woff2':'font/woff2','.json':'application/json'
  }
  let active=then
  // Stand in for a deployment switch on a loopback-only public files server.
  // No directory listings, redirects, API writes, file queries or proxying.
  const server=createServer((req,res)=>{
    const path=(req.url??'').split('?')[0]
    if(req.method!=='GET'||!(path==='/sw.js'||path==='/mark.svg'||path==='/'
      ||/^\/courses(?:\/[a-z0-9-]+)*$/.test(path)||/^\/assets\/[a-zA-Z0-9_][\w.-]*$/.test(path)
      ||/^\/readings\/[a-f0-9]{16}\/(?:films\/)?[a-z0-9.-]+\.json$/.test(path))){
      res.writeHead(404).end()
      return
    }
    const file=extname(path)?path:'/index.html'
    const type=media[extname(file)]
    const target=resolve(active,'.'+file)
    if(!type||!existsSync(target)){res.writeHead(404).end();return}
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'})
    res.end(readFileSync(target))
  })
  const browser=await chromium.launch()
  try{
    await new Promise<void>((ok,fail)=>{server.on('error',fail);server.listen(0,'127.0.0.1',ok)})
    const key=server.address()
    assert(key&&typeof key!=='string')
    const origin='http://127.0.0.1:'+key.port
    const classroom=await browser.newContext({baseURL:origin,viewport:{width:390,height:846},reducedMotion:'reduce'})
    const errors:string[]=[]
    classroom.on('page',p=>p.on('pageerror',e=>errors.push(e.message.slice(0,90))))
    const snapshot=async(p:Page,name:string)=>{
      if(process.env.MM_SHOTS)await p.screenshot({path:resolve(process.env.MM_SHOTS,name+'.png')})
    }
    const press=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).press('Enter')
    const ready=async(p:Page)=>{
      await p.waitForFunction(()=>document.documentElement.dataset.offline==='ready'&&!!navigator.serviceWorker.controller)
      await p.evaluate(()=>document.fonts.ready.then(()=>true))
    }
    await run({classroom,snapshot,ready,press,deploy:()=>{active=now}})
    assert.deepEqual(errors,[])
    await classroom.close()
  }finally{
    server.closeAllConnections()
    server.close()
    await browser.close()
  }
}
