/** Frame the same rail studio, at rest, for the first measured takes.
 * Rebuild with node --import tsx media/covers/center.ts. Only inputs
 * recorded here may use these stills. All motion stays with the solver.
 */
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {build} from 'vite'
import {chromium} from 'playwright'
import type {createRailStudio} from '../../src/studio/rail'
import {centerPose} from '../../src/views/railPose'
import {lens} from '../../src/core/take'
import {loadImage} from '@napi-rs/canvas'

type Client=Window&{rig:ReturnType<typeof createRailStudio>}
const source='src/views/centerShots.json'
const digest=(data:Buffer|string)=>createHash('sha256').update(data).digest('hex')
const sizes={wide:[2331,900],narrow:[1260,1000]}
const takes={
  first:{edge:false,ghost:false,flip:false},
  upright:{edge:true,ghost:false,flip:false},
  comparison:{edge:true,ghost:true,flip:false},
  reversed:{edge:false,ghost:true,flip:true},
  enlarged:{edge:false,ghost:false,flip:false},
  raised:{edge:true,ghost:false,flip:false}
}
const list=Object.entries(sizes).flatMap(([size,[width,height]])=>Object.entries(takes).map(
  ([name,values])=>({key:name+'-'+size,width,height,mag:['enlarged','raised'].includes(name)?10:1,...values})
))
const render=async()=>{
  const output=await build({configFile:false,publicDir:false,envFile:false,logLevel:'error',
    build:{write:false,minify:false,lib:{entry:'src/studio/rail.ts',formats:['es'],fileName:'rail'}}})
  const target=Array.isArray(output)?output[0]:output
  assert.ok('output' in target&&target.output.length===1&&target.output[0].type==='chunk')
  const bundle=target.output[0].code
  const browser=await chromium.launch({
    channel:process.env.MM_BROWSER_CHANNEL || (existsSync('/Applications/Google Chrome.app')?'chrome':undefined),
    args:['--enable-webgl'],timeout:90000
  })
  const pictures:Array<{key:string,src:string,width:number,height:number,pose:ReturnType<typeof centerPose>,sag:number,cut:readonly number[],hash:string}>=[]
  const saved:typeof pictures=process.argv.includes('--extend')?JSON.parse(readFileSync(source,'utf8')):[]
  try{
    const p=await browser.newPage()
    p.setDefaultTimeout(90000)
    const origin='http://127.0.0.1:5173'
    await p.route('**/*',r=>{
      switch(r.request().url()){
        case origin+'/':return r.fulfill({contentType:'text/html',body:'<!doctype html><canvas width="2331" height="900"></canvas>'})
        case origin+'/studio.js':return r.fulfill({contentType:'application/javascript',body:bundle})
        default:return r.abort()
      }
    })
    await p.goto(origin)
    await p.evaluate(async entry=>{
      const stage=await import(/* @vite-ignore */entry)
      ;(window as unknown as Client).rig=stage.createRailStudio(document.querySelector('canvas')!,{preserve:true,quality:'film'})
    },origin+'/studio.js')
    for(const {key,width,height,edge,ghost,flip,mag} of list){
      const prior=saved.find(s=>s.key===key)
      if(prior){pictures.push(prior);continue}
      const pose=centerPose(.5,edge,flip,mag,ghost)
      const {cut,url}=await p.evaluate(({width,height,pose})=>{
        const c=document.querySelector('canvas')!
        if(c.width!==width||c.height!==height){c.width=width;c.height=height}
        const {cut}=(window as unknown as Client).rig.render(pose)
        return {cut,url:c.toDataURL('image/webp',.93)}
      },{width,height,pose})
      assert.ok(url.startsWith('data:image/webp;base64,'))
      const data=Buffer.from(url.split(',')[1],'base64')
      const hash=digest(data)
      const src='/covers/take-'+key+'-'+hash.slice(0,12)+'.webp'
      const sag=lens(edge,.5).sag
      pictures.push({key,src,width,height,pose,sag,cut,hash})
      writeFileSync('public'+src,data)
      console.log(key,data.length,cut,sag)
    }
    await p.evaluate(()=>(window as unknown as Client).rig.dispose())
  }finally{await browser.close()}
  return pictures
}
const only=process.argv.includes('--check')
const pictures:Awaited<ReturnType<typeof render>>=only?JSON.parse(readFileSync(source,'utf8')):await render()
assert.equal(pictures.length,list.length)
for(const [i,{key,width,height,edge,ghost,flip,mag}] of list.entries()){
  const s=pictures[i]
  assert.equal(s.key,key)
  assert.deepEqual(s.pose,centerPose(.5,edge,flip,mag,ghost))
  assert.ok(Math.abs(s.sag-(edge ? .1953125 : 3.125))<1e-10)
  assert.ok(s.cut.length===2&&Math.abs(s.cut[0]-.5)<.002&&s.cut[1]>.54&&s.cut[1]<.81)
  assert.equal(s.src,'/covers/take-'+key+'-'+s.hash.slice(0,12)+'.webp')
  const data=readFileSync('public'+s.src)
  assert.equal(digest(data),s.hash)
  const img=await loadImage(data)
  assert.deepEqual([img.width,img.height],[width,height])
  assert.deepEqual([s.width,s.height],[width,height])
  assert.ok(data.length>5000&&data.length<650000)
}
if(!only)writeFileSync(source,JSON.stringify(pictures,null,2)+'\n')
console.log('Verified',pictures.length,'camera frames at the center mark.')
