/** Local-only capture of the same Three.js renderer used by the workshop.
 * No screenshot of UI, no remote assets and no asynchronous playback clock. */
import { existsSync, readFileSync } from 'node:fs'
import type { Page } from 'playwright'
import { loadImage, type Image } from '@napi-rs/canvas'
import {asStill, type Anchors, type Pose, type StudioStill} from './stage'

type Controller = {
  render:(p:Pose)=>Anchors
  dispose:()=>void
}
type Client = Window & { captureRig?:Controller }
export interface Capture {
  still:(pose:Pose)=>Promise<StudioStill>
  close:()=>Promise<void>
}

export async function startCapture(modulePath='/src/studio/rail.ts', factory='createRailStudio'):Promise<Capture>{
  const base=new URL(process.env.MM_STUDIO_URL || 'http://127.0.0.1:5173')
  if(base.protocol!=='http:'||base.hostname!=='127.0.0.1'||base.username||base.password)
    throw Error('Use the local workshop Vite URL on 127.0.0.1')
  const url=base.origin+'/'
  if(!process.env.PLAYWRIGHT_BROWSERS_PATH && existsSync('.cache/browsers'))process.env.PLAYWRIGHT_BROWSERS_PATH='.cache/browsers'
  const {chromium}=await import("playwright")
  const browser=await chromium.launch({
    headless:true,
    executablePath:process.env.MM_CHROMIUM,
    channel:process.env.MM_BROWSER_CHANNEL || (!process.env.MM_CHROMIUM && existsSync('/Applications/Google Chrome.app') ? 'chrome' : undefined),
    args:['--enable-webgl']
  })
  let page:Page|undefined
  async function close(){
    await page?.evaluate(()=>(window as unknown as Client).captureRig?.dispose()).catch(()=>{})
    await browser.close()
  }
  try {
    page=await browser.newPage({viewport:{width:1920,height:1080}})
    page.on('pageerror',err=>console.error('Stage error',err.message))
    page.on('console',msg=>{if(msg.type()==='error')console.error('Stage error',msg.text())})
    await page.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort())
    // Read the bridge as static markup to avoid injecting Vite hot reload while a chapter renders.
    await page.route(url+'media/bridge.html',r=>r.fulfill({contentType:'text/html',body:readFileSync('media/bridge.html','utf8')}))
    await page.goto(url+'media/bridge.html')
    await page.evaluate(async ({src,name})=>{
      const target = document.querySelector('canvas')!
      const mod=await import(/* @vite-ignore */src)
      ;(window as unknown as Client).captureRig=await mod[name](target,{preserve:true,quality:'film'})
    },{src:modulePath,name:factory})
  }catch(err){await close();throw err}
  let lastKey=''
  let lastImage:Image|undefined
  let lastAnchors:Anchors|undefined
  return {
    async still(pose:Pose){
      const key=JSON.stringify(pose)
      if(key!==lastKey||!lastImage){
        const encoded=await page!.evaluate(async p=>{
          const c=document.querySelector('canvas')!
          const {rollers,wheel,cut}=await (window as unknown as Client).captureRig!.render(p)
          if(c.width!==1920 || c.height!==1080)throw Error('The studio changed the film canvas size')
          const bytes=p.style==='night'?c.toDataURL('image/jpeg',.985):c.toDataURL('image/png')
          return {data:bytes.split(',')[1],anchors:{rollers,wheel,cut}}
        },pose)
        lastImage=await loadImage(Buffer.from(encoded.data,'base64'))
        lastAnchors=encoded.anchors
        lastKey=key
      }
      return asStill(lastImage as unknown as CanvasImageSource,lastAnchors!)
    },
    close
  }
}
