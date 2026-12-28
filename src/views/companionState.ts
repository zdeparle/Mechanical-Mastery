/** Pure navigation and edition rules shared with the headless player tests. */
import type {Decision,Film,Manuscript} from '../../media/types'

export type Scene=Manuscript['chapters'][number]
export type Prompt=NonNullable<Scene['decision']>
export type Figure=NonNullable<Scene['figure']>
export type VideoEdition={film:Film,source:string,proof:boolean}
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
export const cueIndex=(film:Film,t:number)=>film.cues.findIndex(c=>c.start<=t&&t<c.end)
export const decisionFor=(film:Film,index:number)=>film.decisions.find(d=>chapterIndex(film.chapters,d.time)===index)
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
export function bookIndex(q:URLSearchParams,length:number,saved=0){
  const raw=q.get('chapter'),chosen=raw!==null&&/^[1-9]\d*$/.test(raw)?Number(raw)-1:saved
  return Math.floor(clamp(chosen,length-1))
}
export function enterFilm(q:URLSearchParams,film:Film,saved?:FilmPlace){
  const previous=q.has('v')&&q.get('v')!==film.version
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
export function readManuscript(data:unknown,id:string):Manuscript {
  const item=data as Manuscript
  if(item?.id!==id||!item.title||!Array.isArray(item.chapters)||!item.chapters.length||
    !item.chapters.every(c=>typeof c.title==='string'&&typeof c.description==='string'&&Array.isArray(c.lines)&&c.lines.every(s=>typeof s==='string'))){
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
  if(f?.id!==id||!/^\d\d-0[1-4]$/.test(id)||!(/^[a-f0-9]{8,64}$/i.test(f.version))||
    f.asset!==asset||expected&&(expected.version!==f.version||expected.asset!==f.asset)||
    f.captions!==folder+id+'.vtt'||!(typeof f.poster==='string'&&f.poster.startsWith(folder+id)&&/^[a-zA-Z0-9_./-]+\.webp$/.test(f.poster)&&!f.poster.includes('..'))||
    !Number.isFinite(f.duration)||f.duration<=0||!f.chapters?.length||!f.cues?.length||!f.decisions?.length||
    f.chapters[0].time!==0||!f.chapters.every((c,i)=>c.time>=0&&c.time<f.duration&&(!i||c.time>f.chapters[i-1].time)&&typeof c.title==='string'&&typeof c.description==='string')||
    !f.cues.every((c,i)=>c.start>=0&&c.end>c.start&&c.end<=f.duration+.01&&(!i||c.start>=f.cues[i-1].end)&&typeof c.text==='string')||
    !f.decisions.every((d,i)=>d.time>0&&d.resume>=d.time&&d.resume<f.duration&&(!i||d.time>f.decisions[i-1].resume)&&d.preset&&typeof d.prompt==='string'&&typeof d.camera==='string')){
    throw Error('Film and release index disagree')
  }
  return {film:f,proof,source:base+asset}
}
