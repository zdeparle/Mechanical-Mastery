import {scenarioId} from '../bank/scenario'
import type {Answer,Grade,Item,Slot} from '../bank/types'
import {chapterFor,skills,skillFor,titleFor} from '../course/catalog'
export const DAY=86400000
export type Confidence='sure'|'maybe'|'guess'|''
export type Activity='lesson'|'review'|'mix'|'placement'|'chapter'|'cumulative'|'repair'|'transfer'
export type Mode='foundations'|'refresh'|'build'
export type Attempt={
  id:string
  question:string
  session:string
  at:number
  day:number
  activity:Activity
  item:Item
  answer:Answer
  confidence:Confidence
  grade:Grade
  hints:number
  reveal:boolean
  try:number
}
export type Submission={id:string,at:number,rows:Attempt[],title:string,kind:Activity,form:'A'|'B',timed:boolean,reason:'submitted'|'expired',seconds:number}
export type Bookmark={title:string,route:string}
export type Journey={id:string,route:string,name:string,detail:string,minutes:number}
export type Exposure={skill:string,kind:'entered'|'worked'|'film'|'investigated'|'setup'|'explained',at:number}
export type SkillState='New'|'In progress'|'Independent'|'Retained'
export type Clock={now:()=>number,day:(stamp:number)=>number}
export function dayAt(stamp:number,offsetMinutes=new Date(stamp).getTimezoneOffset()){
  return Math.floor((stamp-offsetMinutes*60000)/DAY)
}
export const clock:Clock={now:()=>Date.now(),day:dayAt}
export const reviewDays=[1,3,7,14,30] as const
export const calendarLabel=(day:number)=>new Date((day+.5)*DAY).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'})
export const identity=(item:Item)=>item.id+'/'+item.form+'/'+item.version+'/'+item.seed
export const attempted=(r:Attempt)=>['correct','partial','incorrect'].includes(r.grade.status)
export const first=(r:Attempt)=>attempted(r)&&!r.hints&&!r.reveal&&r.try===1
export const unaided=(r:Attempt)=>first(r)&&r.grade.correct&&r.confidence!=='guess'
export const sortAttempts=(a:Attempt,b:Attempt)=>a.at-b.at||a.id.localeCompare(b.id)
export function uniqueAttempts(rows:Attempt[]){
  return [...new Map(rows.map(r=>[r.id,r])).values()].sort(sortAttempts)
}
export type Evidence={
  skill:string,state:SkillState,rows:Attempt[],firsts:Attempt[],eligible:Attempt[],exposures:Exposure[],
  families:string[],application:boolean,independent?:number,retained?:number,transfer?:number,
  due:boolean,dueDay?:number,last?:number,repair?:Attempt,reviewIndex:number,patterns:string[],needsApplication:boolean
}
export function progress(id:string,attempts:Attempt[],seen:Exposure[]=[],timer=clock):Evidence{
  const rows=uniqueAttempts(attempts.filter(a=>a.item.skill===id))
  const exposures=seen.filter(e=>e.skill===id)
  const used=new Set<string>(),families=new Set<string>(),history=new Map<string,Set<string>>()
  const eligible:Attempt[]=[],firsts:Attempt[]=[]
  let application=false,independent:number|undefined,retained:number|undefined,transfer:number|undefined,dueDay:number|undefined
  let day=0,index=0,base=0,session='',repair:Attempt|undefined,lastCheck=-Infinity
  for(const a of rows){
    const key=scenarioId(a.item)
    const fresh=!used.has(key)
    if(attempted(a)||a.reveal||a.hints)used.add(key)
    if(!fresh||!first(a))continue
    firsts.push(a)
    if(!unaided(a)){
      if(!a.grade.correct){
        const tag=a.grade.pattern
        if(tag){
          const bucket=history.get(tag)??new Set<string>()
          bucket.add(a.item.id)
          history.set(tag,bucket)
        }
        repair=a
        if(independent!==undefined || a.activity!=='placement'){
          dueDay=a.day+1
          lastCheck=a.day
          base=a.day
          index=0
        }
      }
      continue
    }
    eligible.push(a)
    const unfamiliar=!families.has(a.item.id) && !rows.some(r=>r.at<a.at&&r.item.id===a.item.id&&(attempted(r)||r.reveal||r.hints))
    families.add(a.item.id)
    application ||= a.item.application
    if(a.item.slot==='transfer')transfer=a.at
    if(repair)repair=undefined
    if(independent===undefined&&families.size>=2&&application){
      independent=a.at;session=a.session;day=base=a.day
      dueDay=day+reviewDays[0]
      lastCheck=day
      index=0
      continue
    }
    if(independent!==undefined&&retained===undefined&&unfamiliar&&a.item.application&&
      a.session!==session&&a.day-day>=7&&a.at-independent>=7*DAY){
      retained=a.at
    }
    // A late return advances only one rung. A local date change while traveling
    // cannot turn a second success on that same scheduled date into two checks.
    if(dueDay!==undefined&&a.day>=dueDay&&a.day>lastCheck){
      lastCheck=a.day
      if(independent===undefined){dueDay=undefined;continue}
      const next=reviewDays[index+1]
      const step=next===undefined?30:next-reviewDays[index]
      if(next!==undefined)index++
      dueDay=Math.max(base+reviewDays[index],a.day+step)
    }
  }
  const today=timer.day(timer.now())
  return {skill:id,rows,firsts,eligible,exposures,application,independent,retained,transfer,
    state:retained!==undefined?'Retained':independent!==undefined?'Independent':rows.some(a=>attempted(a)||a.hints||a.reveal)||exposures.length?'In progress':'New',
    families:Array.from(families),due:dueDay!==undefined&&dueDay<=today,dueDay,repair,
    last:Math.max(0,...exposures.map(e=>e.at),...rows.filter(r=>attempted(r)||r.hints||r.reveal).map(r=>r.at))||undefined,
    reviewIndex:index,patterns:Array.from(history).filter(([,set])=>set.size>1).map(([p])=>p),
    needsApplication:independent!==undefined&&retained===undefined&&today-day>=7&&timer.now()-independent>=7*DAY}
}
export type Book=Record<string,Evidence>
export function evidenceFor(attempts:Attempt[],seen:Exposure[]=[],timer=clock):Book{
  return Object.fromEntries(skills.map(s=>[s.id,progress(s.id,attempts,seen,timer)]))
}
export function reviewList(book:Book,max=3){
  return Object.values(book).filter(e=>e.due).sort((a,b)=>Number(!!b.repair)-Number(!!a.repair)||(a.dueDay??0)-(b.dueDay??0)||a.skill.localeCompare(b.skill)).slice(0,max)
}
export function reviewSlot(e:Evidence):Slot{
  if(e.needsApplication&&!e.rows.some(r=>r.item.slot==='transfer'&&attempted(r)))return 'transfer'
  const pool:Slot[]=e.needsApplication?['exit','apply','mixed','transfer']:['mixed','concept','apply','debug','exit']
  const recent=e.rows.filter(r=>attempted(r)||r.reveal||r.hints).map(r=>r.item.slot)
  return pool.find(s=>!recent.includes(s))??pool.toSorted((a,b)=>recent.lastIndexOf(a)-recent.lastIndexOf(b))[0]
}
export function ready(book:Book,id:string){return book[id]?.independent!==undefined}
export function gaps(book:Book,id:string){
  return (skillFor(id)?.prerequisites??[]).filter(key=>!ready(book,key))
}
export function schedule(book:Book,minutes:number,goal:Mode,last?:Journey){
  const reviews=reviewList(book,minutes<=5?1:minutes<=15?2:3)
  const lastId=last&&skillFor(last.id)?.id
  const reason=reviews[0]?.repair?'Check the step that changed your answer.':reviews[0]?.needsApplication?'Use last week’s idea on a different machine.':'See which model you can choose from memory.'
  const fresh=skills.find(s=>!ready(book,s.id)&&!gaps(book,s.id).length)
  const next=lastId||((goal==='build'&&!ready(book,'06-03'))?'06-03':fresh?.id||'12-04')
  const start=last??{id:next,name:titleFor(next),route:'/lesson/'+next,detail:chapterFor(next).build,minutes}
  const mix=Object.values(book).filter(e=>e.last&&!reviews.includes(e)&&e.skill!==next).sort((a,b)=>(b.last??0)-(a.last??0)).slice(0,minutes>=15?2:0)
  return {reviews,start,mix,reason:reviews.length?reason:last?'Resume at the point you left open.':goal==='build'?'Begin with the working camera rail.':'Start with a skill whose prerequisites you have covered.'}
}
export function summary(book:Book){
  const all=Object.values(book),firsts=all.flatMap(e=>e.firsts),delayed=firsts.filter(r=>{
    const origin=book[r.item.skill]?.independent
    return origin!==undefined&&r.at-origin>=7*DAY
  })
  const recovery=all.flatMap(e=>e.firsts.filter((a,i)=>unaided(a)&&e.firsts.slice(0,i).some(m=>!m.grade.correct&&m.question!==a.question)))
  const count=(rows:Attempt[])=>({n:rows.length,correct:rows.filter(unaided).length})
  return {first:count(firsts),delayed:count(delayed),transfer:count(firsts.filter(a=>a.item.slot==='transfer')),recovered:new Set(recovery.map(r=>r.item.skill)).size,missed:all.filter(e=>e.firsts.some(a=>!a.grade.correct)).length,
    patterns:all.filter(e=>e.patterns.length).length,independent:all.filter(s=>s.independent!==undefined).length,retained:all.filter(s=>s.retained!==undefined).length}
}
