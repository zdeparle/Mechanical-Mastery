/** npm run film -- 06-03 | npm run films:changed. See docs/films.md */
import { mkdtempSync, existsSync, statSync, renameSync, rmSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { createCanvas } from '@napi-rs/canvas'
import {
  audioRoot, available, captions, contentHash, encode, encoder, FPS, inputs, inspect,
  json, manifest, manifestPath, masterRoot, mediaRoot, metadata, proofMetadata, save,
  screenplay, sha, spaceCheck, voice, webRoot
} from './production'
import type { Episode, Timeline } from './storyboard'
import type { FilmInventory } from './types'
import { checkMetadata,checkNarration } from './checks'
import { studio, type DrawFrame } from './art/canvas'
import { predictionSeconds, stressSeconds } from './episodes/06-03'
import { railFrame } from './art/rail'
import { drawRail } from '../src/rail/draw'
import { cameraPose } from './stage'
import { startCapture, type Capture } from './bridge'
import { loadRig } from '../src/rigs/index'

const args=process.argv.slice(2)
const flag=(s:string)=>args.includes(s)
const changed=flag('--changed')
const audition=flag('--voice')
const board=flag('--board')
const proof=flag('--proof')
const testOnly=board||proof
const selected=args.filter(a=>!a.startsWith('--'))
const todo=selected.length?selected:changed?available():[]
if(!todo.length)throw Error('Choose a lesson. For example npm run film -- 06-03')
const flags=['--changed','--voice','--board','--proof','--plates']
for(const f of args.filter(a=>a.startsWith('--')))if(!flags.includes(f))throw Error('Unknown flag '+f)
if(flag('--plates')&&!testOnly)throw Error('The 2D preview override is only valid for --proof or --board.')

function auditionTimes(e:Episode,timeline:Timeline){
  if(e.id==='06-03')return [.8,4.8,...[.8,2.5,4.9,8,10.2,12.2,16.2,19.8,24.6,25.9,27.9,28.65,29.6,31.5,34.6,38,41,44,46,49,50.8,52,54,56,58,63.9,66,70,72.9,76,79.2,82,85.7,89.1,94.8,99,104.5,109,111.9,113.1,117,120.4,122,124].map(t=>t+predictionSeconds+(t<104?0:t>=112.5?stressSeconds-8.5:(t-104)*(stressSeconds/8.5-1)))]
  return e.scenes.flatMap((s,i)=>s.shots.map(({line},j)=>{
    const {end,cues}=timeline.scenes[i]
    const start=cues[line].start
    const next=cues[s.shots[j+1]?.line]?.start??end
    return start+(next-start)*.8
  }))
}

async function schedule(episode:Episode,timeline:Timeline):Promise<{draw:DrawFrame,pose?:typeof cameraPose}> {
  const id=episode.id
  if(id==='06-03'){
    const {checkClaims}=await import('./art/general')
    checkClaims(episode,await loadRig(id))
    const editorialTime=(time:number)=>{
      const t=time-predictionSeconds
      if(t<104)return t
      return t<104+stressSeconds ? 104+(t-104)*8.5/stressSeconds : t-stressSeconds+8.5
    }
    const draw:DrawFrame=(c,t,image)=>railFrame(c,editorialTime(t),drawRail,image)
    return {draw,pose:(time:number)=>cameraPose(editorialTime(time))}
  }
  const {compose}=await import('./art/general')
  return compose(episode,timeline,await loadRig(id))
}

async function run(id:string){
  spaceCheck()
  const old=manifest().films.find(f=>f.id===id)
  const fingerprint=inputs(id)
  if(changed&&!testOnly&&!audition&&old&&old.inputs===fingerprint){
    await checkMetadata(old)
    if(!existsSync(join(webRoot,old.asset))||sha(join(webRoot,old.asset))===old.sha256) {
      console.log(id,'unchanged, keeping',old.asset)
      return
    }
  }
  const episode=await screenplay(id)
  const timeline=voice(episode)
  checkNarration(metadata(episode,timeline,'preflight'),episode)
  if(audition)return
  const {draw,pose}=await schedule(episode,timeline)
  const {frame}=studio(draw)
  let capture:Capture|undefined
  const makeFrame=async (time:number)=>{
    const state=pose?.(time)
    if(!state||flag('--plates'))return frame(time)
    if(!capture)capture=await startCapture()
    return frame(time,await capture.still(state))
  }
  const work=mkdtempSync(join('.renders/jobs/',id+'-'))
  try {
    if(board){
      const times=auditionTimes(episode,timeline)
      const out=createCanvas(3*480,Math.ceil(times.length/3)*270)
      const ctx=out.getContext('2d')
      const target=join('.renders/proofs',id)
      mkdirSync(target,{recursive:true})
      for (const [i,t] of times.entries()){
        const pic=await makeFrame(t)
        ctx.drawImage(pic,i%3*480,Math.floor(i/3)*270,480,270)
        save(join(target,i.toString().padStart(2,'0')+'-'+t.toFixed(1)+'.webp'),pic.toBuffer('image/webp',90))
      }
      const path=target+'/board.jpg'
      save(path,out.toBuffer('image/jpeg',96))
      console.log(id,'storyboard',path)
      return
    }
    const master=join(work,'master.mp4')
    const web=join(work,'web.mp4')
    const audio=join(audioRoot,id+'.wav')
    const poster=createCanvas(960,540)
    const [sceneNumber,fraction]=episode.poster, scene=timeline.scenes[sceneNumber]
    poster.getContext('2d').drawImage(await makeFrame(scene.time+(scene.end-scene.time)*fraction),0,0,960,540)
    await encode({id,duration:timeline.duration,master,web,audio},makeFrame)
    const fpsInfo=inspect(web,timeline.duration)
    inspect(master,timeline.duration,encoder(),true)
    if(inputs(id)!==fingerprint)throw Error('Render inputs changed during production of '+id+'. Re-render the updated shot.')
    const sha256=sha(web), version=sha256.slice(0,16)
    const posterImage=poster.toBuffer('image/webp',90)
    if(testOnly){
      mkdirSync('.renders/proofs',{recursive:true})
      const local=join('.renders/proofs',id)
      const view=proofMetadata(episode,timeline,version)
      // Keep older proofs intact when replacing the local preview.
      if(existsSync(local+'.mp4')){
        const old=sha(local+'.mp4').slice(0,16)
        const archive=join(local,'archive',old)
        mkdirSync(archive,{recursive:true})
        for(const ext of ['mp4','json','vtt','webp']){
          const file=local+'.'+ext
          if(existsSync(file)&&!existsSync(join(archive,id+'.'+ext)))renameSync(file,join(archive,id+'.'+ext))
        }
      }
      renameSync(web,local+'.mp4')
      save(local+'.webp',posterImage)
      save(local+'.vtt',captions(view.cues))
      save(local+'.json',json(view))
      console.log('Proof only',local+'.mp4',fpsInfo)
      return
    }
    const film=metadata(episode,timeline,version)
    const webVtt=captions(film.cues),info=json(film)
    const entry:FilmInventory={
      id,version,asset:film.asset,duration:timeline.duration,
      chapters:film.chapters.length,decisions:film.decisions.length,cues:film.cues.length,
      bytes:statSync(web).size,sha256,inputs:fingerprint,...fpsInfo,
      webVttSha256:contentHash(webVtt),posterSha256:contentHash(posterImage),metadataSha256:contentHash(info)
    }
    const base=join(work,id)
    save(base+'.vtt',webVtt)
    save(base+'.webp',posterImage)
    save(base+'.json',info)
    await checkMetadata(entry,work)
    renameSync(master,join(masterRoot,film.asset))
    renameSync(web,join(webRoot,film.asset))
    for(const ext of ['vtt','webp','json'])renameSync(base+'.'+ext,join(mediaRoot,id+'.'+ext))
    const index=manifest()
    index.films=index.films.filter(f=>f.id!==id).concat(entry).sort((a,b)=>a.id.localeCompare(b.id))
    save(manifestPath,json(index))
    console.log('Verified',film.asset,entry.duration+' s,',entry.bytes+' bytes,',entry.frames+' frames,',entry.peakDb+' dB peak, max GOP '+entry.maxKeyframeInterval+' s')
  } finally {
    await capture?.close()
    rmSync(work,{recursive:true,force:true})
  }
}

for (const id of todo) {
  console.time('Production '+id)
  await run(id)
  console.timeEnd('Production '+id)
}
