import { createHash } from 'node:crypto'
import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { existsSync, readFileSync, mkdirSync, renameSync, writeFileSync, statfsSync, readdirSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import type { Canvas } from '@napi-rs/canvas'
import type { Cue, Decision, Film, FilmManifest } from './types'
import { fractionAtCut, type Episode, type Timeline } from './storyboard'

export const FPS=24
export const mediaRoot='public/films'
export const masterRoot='.renders/master'
export const webRoot='.renders/web'
export const audioRoot='.renders/audio'
export const manifestPath=join(mediaRoot,'manifest.json')
export const voicePython=process.env.MM_VOICE_PYTHON || [
  '.renders/python/bin/python3',
  join(homedir(),'Library/Application Support/Textbook Tutor/voice/venv/bin/python3')
].find(p=>existsSync(p)) || 'python3'

export function encoder(){
  if(process.env.MM_FFMPEG)return process.env.MM_FFMPEG
  const result=spawnSync(voicePython,['-c','import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())'],{encoding:'utf8'})
  if(result.status===0)return result.stdout.trim()
  return 'ffmpeg'
}

export function contentHash(data:Buffer|string){return createHash('sha256').update(data).digest('hex')}
export function sha(file:string){return contentHash(readFileSync(file))}
export function readJson<T>(path:string):T{return JSON.parse(readFileSync(path,'utf8'))}
export function save(path:string,value:string|Buffer){
  const tmp=path+'.'+process.pid+'.part'
  writeFileSync(tmp,value)
  renameSync(tmp,path)
}
export function json(data:unknown){return JSON.stringify(data,null,2)+'\n'}
export function manifest():FilmManifest{
  return existsSync(manifestPath)?readJson(manifestPath):{schema:1,films:[]}
}
export const ids=Array.from({length:48},(_,i)=>String(1+Math.floor(i/4)).padStart(2,'0')+'-0'+(i%4+1))
export function assertId(id:string){
  if(!ids.includes(id))throw Error('Expected a published lesson ID. Received '+id)
}
const GiB=1024**3
export function diskUsage(){
  const fs=statfsSync('.')
  let cache=0
  const add=(root:string)=>{
    if(!existsSync(root))return
    for(const entry of readdirSync(root,{withFileTypes:true})){
      const name=join(root,entry.name)
      if(entry.isDirectory())add(name)
      if(entry.isFile())cache+=statSync(name,{throwIfNoEntry:false})?.size??0
    }
  }
  add('.renders')
  return {free:fs.bavail*fs.bsize,cache}
}
export function spaceCheck(){
  const {free,cache}=diskUsage()
  if(free<9*GiB)throw Error('The film queue requires 9 GiB free before starting each job. No files have been removed.')
  if(cache>=1.5*GiB)console.warn('Film cache has reached '+(cache/GiB).toFixed(2)+' GiB. Verify archival storage before reclaiming previous batches.')
  if(cache>=4_700_000_000)throw Error('Render cache is near its 5 GB working allowance. No files have been removed.')
  for(const dir of [audioRoot,webRoot,masterRoot,mediaRoot,'.renders/jobs'])mkdirSync(dir,{recursive:true})
}
export function available(){
  return ids.filter(id=>existsSync('media/episodes/'+id+'.ts'))
}

/** The app's renderer and solver are part of the film source.
 * Deliberately hash the imported modules, not the rest of the app. */
export function productionFiles(id:string){
  assertId(id)
  const chapter=['motion','calculus','forces','statics','materials','beams','vibration','machine','thermo','fluids','heat','judgment'][Number(id.slice(0,2))-1]
  const files=new Set<string>()
  const include=(path:string)=>{
    if(files.has(path))return
    files.add(path)
    if(!path.endsWith('.ts'))return
    const txt=readFileSync(path,'utf8')
    // Traverse the local source files needed for this particular chapter.
    // Dynamic imports are only the selected episode, its rig and the optional studio.
    for(const match of txt.matchAll(/(?:import|export)\s+(?!type\b)[^';"]*?from\s*['"](\.[^'"]+)['"]/g)){
      const full=join(dirname(path),match[1])
      const name=existsSync(full+'.ts')?full+'.ts':full
      include(name)
    }
  }
  // The runner chooses a renderer by ID. Include its timeline logic without
  // importing the optional camera studio into every exercise's dependency set.
  files.add('media/render.ts')
  for(const path of ['media/voice.py','media/art/canvas.ts','media/production.ts','media/storyboard.ts',
    'media/episodes/'+id+'.ts','media/requirements.txt'])include(path)
  if(id==='06-03'){
    for(const path of ['media/art/rail.ts','media/bridge.ts','media/bridge.html','src/rail/draw.ts','src/studio/rail.ts'])include(path)
  }else{
    include('media/art/general.ts')
    include('src/rigs/'+chapter+'.ts')
  }
  return [...files].sort()
}
export function inputs(id:string){
  const hash=createHash('sha256')
  for(const f of productionFiles(id))hash.update(f+'\0'+sha(f)+'\n')
  const deps=readJson<{packages:Record<string,{version:string}>}>('package-lock.json').packages
  for(const dependency of ['@napi-rs/canvas','@fontsource-variable/inter','@fontsource-variable/source-serif-4','@fontsource/ibm-plex-mono',...(id==='06-03'?['three']:[])]){
    hash.update(dependency+'\0'+deps['node_modules/'+dependency].version+'\n')
  }
  return hash.digest('hex')
}

export async function screenplay(id:string):Promise<Episode>{
  assertId(id)
  const episode:Episode=(await import('./episodes/'+id+'.ts')).default
  if(episode.id!==id)throw Error('Episode ID mismatch')
  for(const scene of episode.scenes){
    if(scene.shots[0]?.line!==0||!scene.lines.length)throw Error('Start with a phenomenon: '+scene.title)
    if(scene.description.trim().length<35)throw Error('Add an accessible description for '+scene.title)
    for(const [i,shot] of scene.shots.entries()){
      if(shot.line>=scene.lines.length||(i>0&&shot.line<=scene.shots[i-1].line))throw Error('Cue order in '+scene.title)
    }
  }
  return episode
}
export function voice(episode:Episode):Timeline{
  const r=spawnSync(voicePython,['media/voice.py'],{stdio:['pipe','inherit','inherit'], input:JSON.stringify(episode)})
  if(r.status!==0)throw r.error||Error('The speech edit failed. Check the scene limits and media/requirements.txt.')
  return readJson<Timeline>(join(audioRoot,episode.id+'.json'))
}

const stamp=(t:number)=>{
  const ms=Math.round(t*1000)
  const n=(i:number,len=2)=>Math.floor(i).toString().padStart(len,'0')
  return n(ms/3600000)+':'+n((ms/60000)%60)+':'+n((ms/1000)%60)+'.'+n(ms%1000,3)
}
function wrap(text:string){
  if(!text.trim()||/[\r\n<>]/.test(text))throw Error('Use one plain-text caption per line.')
  const s=text.split(' ')
  if(text.length<=42||s.length===1&&text.length<=46)return text
  let score=Infinity, chosen=''
  for(let i=1;i<s.length;i++){
    const l=s.slice(0,i).join(' '), r=s.slice(i).join(' ')
    const cost=Math.abs(l.length-r.length)+(/[,?.!]$/.test(l)?-10:0)+100*Math.max(0,l.length-44,r.length-44)
    if(cost<score){ score=cost; chosen=l+'\n'+r }
  }
  if(!chosen||chosen.split('\n').some(line=>line.length>46))throw Error('Shorten the spoken cue: '+text)
  return chosen
}
export function captions(cues:Cue[]){
  let previous=0
  return 'WEBVTT\n\n'+cues.map(c=>{
    if(!Number.isFinite(c.start)||!Number.isFinite(c.end)||c.start<previous||
      Math.round(1000*c.end)<=Math.round(1000*c.start))throw Error('Invalid WebVTT timing at '+c.start)
    previous=c.end
    return stamp(c.start)+' --> '+stamp(c.end)+'\n'+wrap(c.text).replaceAll('&','&amp;')+'\n'
  }).join('\n')
}
export function metadata(e:Episode, timeline:Timeline,version:string):Film{
  const decisions:Decision[]=[]
  const chapters=timeline.scenes.map(({time,end,title,description},i)=>{
    const point=e.scenes[i].decision
    if(point){
      const {at,resume,...fields}=point
      const snap=(s:number)=>Math.round(s*1000)/1000
      decisions.push({
        id:e.id+'-'+point.kind+'-'+String(i+1),
        time:snap(at!==undefined?time+at:end-.62),
        resume:snap(resume!==undefined?time+resume:end),
        fraction:fractionAtCut(e.scenes[i]),
        ...fields,
      })
    }
    return {time,title,description}
  })
  return {
    id:e.id, title:e.title, version, asset:e.id+'-'+version+'.mp4',duration:timeline.duration,
    poster:'/films/'+e.id+'.webp', captions:'/films/'+e.id+'.vtt', chapters,
    cues:timeline.cues, decisions,
    credit:'Mechanical Mastery. Original script, animation and models. Synthetic narration by Kokoro 1.0 Heart (Apache 2.0), rendered locally with sherpa-onnx.',
  }
}
export function proofMetadata(e:Episode,timeline:Timeline,version:string):Film{
  const film=metadata(e,timeline,version)
  const local='/__proofs/'+film.id
  return {...film,asset:film.id+'.mp4',poster:local+'.webp',captions:local+'.vtt'}
}

/** One 1080p stream, two encodes. Neither frames nor uncompressed video go to disk. */
export async function encode(
  input:{id:string;duration:number;audio:string;master:string;web:string},
  frame:(t:number)=>Promise<Canvas>,
){
  const {id,duration,audio,master,web}=input
  const common=['-c:v','libx264','-pix_fmt','yuv420p','-threads','3','-g',String(2*FPS),'-keyint_min',String(FPS),
    '-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart',
    '-c:a','aac','-ac','1','-ar','48000','-metadata:s:a:0','language=eng']
  const proc=spawn(encoder(),[
    '-hide_banner','-loglevel','error','-nostdin','-xerror','-f','rawvideo','-pixel_format','rgba',
    '-video_size','1920x1080','-framerate',String(FPS),'-i','pipe:0','-i',audio,
    '-filter_complex_threads','2','-filter_complex',
    '[0:v]split=2[hi][lo];[hi]scale=1920:1080:out_color_matrix=bt709:out_range=tv,format=yuv420p[a];[lo]scale=1280:720:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p[b]',
    '-map','[a]','-map','1:a:0',...common,'-preset','veryfast','-crf','14','-b:a','128k',master,
    '-map','[b]','-map','1:a:0',...common,'-preset','fast','-crf','20','-profile:v','high','-level:v','3.1','-b:a','88k',web,
  ],{stdio:['pipe','ignore','inherit']})
  const done=once(proc,'close')
  let err:Error|undefined
  proc.stdin.on('error',e=>{err=e})
  const count=Math.round(duration*FPS), start=performance.now()
  try {
    for(let i=0;i<count;i++){
      const canvas=await frame(i/FPS)
      if(canvas.width!==1920||canvas.height!==1080)throw Error('Master frame size mismatch')
      if(err)throw err
      if(!proc.stdin.write(canvas.data()))await once(proc.stdin,'drain')
      if(i>0&&i%(FPS*15)===0){
        const usage=diskUsage()
        if(usage.free<9*GiB||usage.cache>=4_880_000_000){
          throw Error('Paused at the film storage allowance. Completed editions are untouched.')
        }
        const elapsed=(performance.now()-start)/1000
        console.log(id,(i/FPS)+' / '+duration+' s, '+(i/elapsed).toFixed(1)+' fps render')
      }
    }
    proc.stdin.end()
    const [code,signal]=await done
    if(code!==0)throw Error('FFmpeg encoding failed: '+(signal||code))
  }catch(e){
    proc.stdin.destroy()
    if(proc.exitCode===null)proc.kill()
    await done.catch(()=>{})
    throw e
  }
}

/** Decode both streams. Inspect keyframes from the decoder, not encoder flags. */
export function inspect(path:string,duration:number,exe=encoder(),master=false){
  const data=readFileSync(path)
  if(data.toString('ascii',4,8)!=='ftyp'||data.indexOf('moov')<0||data.indexOf('moov')>data.indexOf('mdat')){
    throw Error('Missing faststart MP4 boxes: '+path)
  }
  const r=spawnSync(exe,['-hide_banner','-nostdin','-xerror','-threads','3','-i',path,'-map','0:v:0','-map','0:a:0',
    '-vf','showinfo=checksum=0','-af','volumedetect','-progress','pipe:1','-f','null','-'],{encoding:'utf8',maxBuffer:30_000_000})
  if(r.status!==0)throw r.error||Error('Could not decode '+path+'\n'+r.stderr?.slice(-1400))
  const frames=Number([...r.stdout.matchAll(/^frame=(\d+)$/gm)].at(-1)?.[1])
  const video=r.stderr.match(/Video: h264[^\n]*yuv420p[^\n]*? (\d+)x(\d+)[^\n]*? ([\d.]+) fps/)
  const width=Number(video?.[1]),height=Number(video?.[2]),fps=Number(video?.[3])
  const audioRate=Number(/Audio: aac[^\n]*? (\d+) Hz, mono/.exec(r.stderr)?.[1])
  const averageDb=Number(/mean_volume: ([-.\d]+) dB/.exec(r.stderr)?.[1])
  const peakDb=Number(/max_volume: ([-.\d]+) dB/.exec(r.stderr)?.[1])
  const offsets=[...r.stderr.matchAll(/ n:\s*(\d+)[^\n]*?iskey:1/g)].map(x=>Number(x[1]))
  const maxKeyframeInterval=Math.max(...offsets.map((f,i)=>((offsets[i+1]??frames)-f)/fps))
  const keyframes=offsets.length
  const stats={width,height,fps,frames,keyframes,maxKeyframeInterval,averageDb,peakDb,audioRate}
  if(width!==(master?1920:1280)||height!==(master?1080:720)||fps!==FPS||frames!==Math.round(duration*fps)
    ||offsets[0]!==0||!(maxKeyframeInterval<=2)||audioRate!==48000||!(averageDb>-38&&averageDb<-10&&peakDb> -13&&peakDb<-.2)){
    throw Error('Invalid video or audio: '+JSON.stringify(stats)+'\n'+r.stderr.slice(0,1500))
  }
  return stats
}
