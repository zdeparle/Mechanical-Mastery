/** Pure navigation and edition rules shared with the headless player tests. */
import type {Decision,Film,Manuscript} from '../../media/types'

export type Scene=Manuscript['chapters'][number]
export type Prompt=NonNullable<Scene['decision']>
export type Figure=NonNullable<Scene['figure']>
export type VideoEdition={film:Film,source:string,proof:boolean,archive?:string}
export type ClipRequest=Pick<FilmClip,'version'|'start'|'end'>
export type FilmPlace={time:number,chapter:number}
export type FilmClip={id:string,skill:string,title:string,route:string,start:number,end:number,version:string}
export type ResponseRecord={answer:string,responded:boolean,original?:string,values?:Record<string,number>,fraction?:number}
export const none:ResponseRecord={answer:'',responded:false}
export const positionKey=(id:string,version:string)=>'film:'+id+':'+version
export const responseKey=(id:string,version:string,index:number)=>'decision:'+id+':'+version+':'+(index+1)
export const order=(i:number)=>String(i+1).padStart(2,'0')
export const sec=(t:number)=>Math.round(t*1000)/1000
export const clamp=(n:number,max:number)=>Math.min(max,Math.max(0,Number.isFinite(n)?n:0))
export const chapterIndex=(items:{time:number}[],t:number)=>Math.max(0,items.findLastIndex(ch=>ch.time<=t))
// Compare on the WebVTT millisecond clock. A browser can report
// 132.051999 s after seeking to 132.052, and JSON can store the same
// cue boundary as a binary approximation. Keep exclusive end times.
export function cueIndex(film:Film,t:number){
  const now=sec(t)
  return film.cues.findIndex(c=>sec(c.start)<=now&&now<sec(c.end))
}
export const decisionFor=(film:Film,index:number)=>film.decisions.find(d=>chapterIndex(film.chapters,d.time)===index)
// A later heading can give away the answer before the first prediction.
// Keep the full heading once reached. Older films with their own titles retain
// their own labels unless the exact text is part of the same reveal.
export const futureHeadings:Record<string,[string,string]>={
  '01-02#2':['A flat trace','The gate reading'],
  '03-02#5':['Same height, twice the base','The second velocity triangle'],
  '04-04#5':['The order reverses','Compare the lamp positions'],
  '05-04#5':['A gain from radius','Check the equal-mass shafts'],
  '06-03#8':['The 90° Fix','The second take'],
  '07-02#5':['A tie on either side','The three final speeds'],
  '08-03#3':['The bolt stretches as the members relax','Two sets of springs'],
  '09-01#5':['Below the air outside','Inside and outside pressures'],
  '09-04#5':['Less heat in, the same work out','Trace heat through the store'],
  '10-01#5':['One extra meter that isn’t there','The level indicator'],
  '10-04#4':['The square root sets the split','The two branch readings'],
  '11-03#6':['When the heat flows inward','A hotter enclosure'],
  '12-01#4':['A negative gap','The tightest assembly'],
}
export function indexTitle(id:string,title:string,i:number,place:number){
  const pair=futureHeadings[id+'#'+(i+1)]
  return i>place&&pair?.[0]===title?pair[1]:title
}
/** The local transcript is part of the same edition as the recording. If an
 * independent reading file is unavailable, its chapter timing still works. */
export function transcriptOf(f:Film):Manuscript {
  return {id:f.id,title:f.title,version:f.version,credit:f.credit,sources:[],
    chapters:f.chapters.map((c,i)=>{
      const end=f.chapters[i+1]?.time??f.duration
      const lines=f.cues.filter(q=>q.start>=c.time&&q.start<end).map(q=>q.text)
      const decision=decisionFor(f,i)
      return {title:c.title,description:c.description,lines,...(decision?{decision}:{})}
    })}
}
export function acknowledge(old:ResponseRecord,values?:Record<string,number>,fraction?:number):ResponseRecord {
  const answer=old.answer.trim()
  return {...old,answer,responded:true,...(answer&&!old.original?{original:answer}:{}),
    ...(values?{values,...(fraction===undefined?{}:{fraction})}:{})}
}
export function crossed(f:Film,from:number,to:number,done:(d:Decision)=>boolean=()=>false){
  return to>from?f.decisions.filter(d=>from<d.time&&d.time<=to&&!done(d)):[]
}
export function replayAt(f:Film,time:number){
  const i=chapterIndex(f.chapters,time)
  return f.chapters[Math.max(0,i-(time-f.chapters[i].time<2?1:0))].time
}
// Keep a changing cue in the fragment, so a step between sections does not
// remount the route, fetch both editions again, or discard keyboard focus.
export function readingIndex(hash:string,length=Number.MAX_SAFE_INTEGER){
  const match=/^#scene-([1-9]\d*)$/.exec(hash)
  const section=match?Number(match[1]):0
  return section>0&&section<=length?section-1:undefined
}
export const readingCue=(url:string,index:number)=>url.split('#')[0]+'#scene-'+(index+1)
export const readingRoute=(id:string,index:number)=>readingCue('/watch/'+id+'?chapter='+(index+1)+'&mode=read',index)
export function bookIndex(q:URLSearchParams,length:number,saved=0){
  const raw=q.get('chapter'),chosen=raw!==null&&/^[1-9]\d*$/.test(raw)?Number(raw)-1:saved
  return Math.floor(clamp(chosen,length-1))
}
export function anotherEdition(q:URLSearchParams,version:string){
  return q.has('v')&&(q.getAll('v').length!==1||q.get('v')!==version)
}
/** A saved range uses the millisecond clock. Never silently truncate an old
 * interval, use a chapter from a new edit or infer an edition from a time. */
export function clipRequest(q:URLSearchParams):ClipRequest|undefined{
  const one=(key:string)=>q.getAll(key).length===1?q.get(key)!:''
  const version=one('v'),a=one('t'),b=one('end')
  const seconds=/^\d{1,5}(?:\.\d{1,3})?$/
  if(!/^[0-9a-f]{16}$/.test(version)||!seconds.test(a)||!seconds.test(b)||Number(a)>=Number(b))return
  return {version,start:Number(a),end:Number(b)}
}
export function enterFilm(q:URLSearchParams,film:Film,saved?:FilmPlace){
  const previous=anotherEdition(q,film.version)
  const chapter=film.chapters[bookIndex(q,film.chapters.length)].time
  const hasTime=q.has('t')&&!previous
  const time=hasTime?Number(q.get('t')):q.has('chapter')?chapter:saved?.time??0
  const start=clamp(time,film.duration)
  const end=hasTime?clamp(Number(q.get('end')),film.duration):0
  return {time:start,previous,...(end>start?{clip:{start,end}}:{})}
}
export function clipRoute(f:Film,start:number,end:number){
  const a=sec(start),b=sec(end)
  if(!Number.isFinite(a)||!Number.isFinite(b)||a<0||b>f.duration||b<=a)throw RangeError('Select an end after the start within the film.')
  return '/watch/'+f.id+'?t='+a+'&end='+b+'&v='+f.version
}
export function clipStamp(seconds:number){
  const ms=Math.round(seconds*1000)
  return Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')+'.'+String(ms%1000).padStart(3,'0')
}
function validPreset(v:Figure['preset']){
  return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length>0&&Object.values(v).every(Number.isFinite)
}
function validFigure(f:Figure){
  return !!f&&['machine','diagram','studio'].includes(f.camera)&&validPreset(f.preset)&&
    (f.comparison===undefined||!!f.comparison&&typeof f.comparison.first==='string'&&typeof f.comparison.second==='string'&&
      validPreset(f.comparison.preset))&&
    (f.fraction===undefined||Number.isFinite(f.fraction)&&f.fraction>=0&&f.fraction<=1)
}
function validPrompt(d:Prompt){
  return validFigure(d)&&['predict','calculate','design'].includes(d.kind)&&typeof d.prompt==='string'&&!!d.prompt.trim()
}
export function readManuscript(data:unknown,id:string):Manuscript {
  const item=data as Manuscript
  if(item?.id!==id||typeof item.title!=='string'||!item.title||typeof item.credit!=='string'||
    !/^[a-f0-9]{16}$/.test(item.version??'')||!Array.isArray(item.chapters)||!item.chapters.length||
    !item.chapters.every(c=>typeof c?.title==='string'&&typeof c.description==='string'&&Array.isArray(c.lines)&&
      c.lines.length&&c.lines.every(s=>typeof s==='string'&&s.trim().length>0)&&
      (c.decision?validPrompt(c.decision):!!c.figure&&validFigure(c.figure)))){
    throw Error('Missing written lesson')
  }
  return item
}
/** Only immutable local proof metadata or known, versioned release names can supply src. */
export function readEdition(data:unknown,id:string,base:string,expected?:{version:string,asset:string}):VideoEdition{
  const f=data as Film
  const proof=!expected
  const asset=proof?id+'.mp4':id+'-'+expected.version+'.mp4'
  const folder=proof?'/__proofs/':'/films/'
  if(f?.id!==id||!/^(?:0[1-9]|1[0-2])-0[1-4]$/.test(id)||!(/^[a-f0-9]{8,64}$/i.test(f.version))||
    typeof f.title!=='string'||!f.title||typeof f.credit!=='string'||
    f.asset!==asset||expected&&(expected.version!==f.version||expected.asset!==f.asset)||
    f.captions!==folder+id+'.vtt'||!(typeof f.poster==='string'&&f.poster.startsWith(folder+id)&&/^[a-zA-Z0-9_./-]+\.webp$/.test(f.poster)&&!f.poster.includes('..'))||
    !Number.isFinite(f.duration)||f.duration<=0||!f.chapters?.length||!f.cues?.length||!f.decisions?.length||
    f.chapters[0].time!==0||!f.chapters.every((c,i)=>Number.isFinite(c.time)&&c.time>=0&&c.time<f.duration&&(!i||c.time>f.chapters[i-1].time)&&typeof c.title==='string'&&typeof c.description==='string')||
    !f.cues.every((c,i)=>Number.isFinite(c.start)&&Number.isFinite(c.end)&&c.start>=0&&c.end>c.start&&c.end<=f.duration+.01&&(!i||c.start>=f.cues[i-1].end)&&typeof c.text==='string')||
    !f.decisions.every((d,i)=>Number.isFinite(d.time)&&Number.isFinite(d.resume)&&d.time>0&&d.resume>=d.time&&
      d.resume<f.duration&&(!i||d.time>f.decisions[i-1].resume)&&typeof d.id==='string'&&!!d.id&&validPrompt(d)&&
      !f.cues.some(c=>c.start<d.resume&&c.end>d.time))||
    new Set(f.decisions.map(d=>d.id)).size!==f.decisions.length||
    new Set(f.decisions.map(d=>chapterIndex(f.chapters,d.time))).size!==f.decisions.length){
    throw Error('Film and release index disagree')
  }
  return {film:f,proof,source:base+asset}
}
