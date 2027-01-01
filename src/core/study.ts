import {scenarioId,setupId,setupIds} from '../bank/scenario'
import type {Answer,Grade,Item,Slot} from '../bank/types'
import {chapterFor,skills,skillFor,titleFor} from '../course/catalog'
import {responseKey,sameResponse} from './exposure'
export const DAY=86400000
export type Confidence='sure'|'maybe'|'guess'|''
export type Activity='lesson'|'review'|'mix'|'placement'|'chapter'|'cumulative'|'repair'|'transfer'
export type Mode='foundations'|'refresh'|'build'
/** First exposure to this prompt, in the calendar where it was shown.
 * Hand-in, marks and feedback keep the original attempt timestamp. */
export type Encounter={at:number,day:number}
export type Attempt={
  id:string
  question:string
  session:string
  at:number
  day:number
  presented?:Encounter
  activity:Activity
  item:Item
  answer:Answer
  confidence:Confidence
  unsure?:boolean
  prior?:'setup'|'question'
  grade:Grade
  hints:number
  reveal:boolean
  try:number
}
export type Submission={id:string,at:number,rows:Attempt[],title:string,kind:Activity,form:'A'|'B',timed:boolean,limitSeconds?:number,reason:'submitted'|'expired',seconds:number}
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
export const identity=(item:Item)=>item.id+'/'+item.form+'/'+item.version+'/'+item.seed+(item.revision?'/r'+item.revision:'')
export const attempted=(r:Attempt)=>['correct','partial','incorrect'].includes(r.grade.status)
export const exposed=(r:Attempt)=>attempted(r)||r.reveal||r.hints>0
/** Record what was already on this desk when the answer was made.
 * A later clock correction must not bury a solution behind its recipient.
 * A genuinely later reveal leaves the earlier result intact. */
export function withPrior(a:Attempt,history:Attempt[]):Attempt{
  const rows=history.filter(r=>r.id!==a.id&&r.item.id===a.item.id&&exposed(r))
  if(!rows.length)return a
  const setting=setupId(a.item),key=scenarioId(a.item)
  // The existing question flag also records that the precise response
  // was available for this task, even if the question changed its givens.
  if(rows.some(r=>scenarioId(r.item)===key||sameResponse(r.item,a.item)))return {...a,prior:'question'}
  return rows.some(r=>setupId(r.item)===setting)?{...a,prior:'setup'}:a
}
export const first=(r:Attempt)=>attempted(r)&&r.prior!=='question'&&!r.hints&&!r.reveal&&r.try===1
export const unaided=(r:Attempt)=>first(r)&&r.grade.correct&&r.confidence!=='guess'
// A saved answer cannot get younger when a sheet is reopened or submitted.
// Preserve legacy results when only the grading instant was recorded.
export const encounteredAt=(a:Attempt)=>Math.min(a.at,a.presented?.at??a.at)
const encounteredDay=(a:Attempt)=>Math.min(a.day,a.presented?.day??a.day)
export const sortAttempts=(a:Attempt,b:Attempt)=>a.at-b.at||a.id.localeCompare(b.id)
export function uniqueAttempts(rows:Attempt[]){
  return [...new Map(rows.map(r=>[r.id,r])).values()].sort(sortAttempts)
}
export type Evidence={
  skill:string,state:SkillState,rows:Attempt[],future:Attempt[],firsts:Attempt[],eligible:Attempt[],exposures:Exposure[],
  setups:string[],newApplications:Attempt[],delayed:Attempt[],
  families:string[],application:boolean,independent?:number,retained?:number,transfer?:number,
  due:boolean,dueDay?:number,last?:number,repair?:Attempt,checkAgain?:Attempt,reviewIndex:number,patterns:string[],needsApplication:boolean
}
export function progress(id:string,attempts:Attempt[],seen:Exposure[]=[],timer=clock):Evidence{
  const now=timer.now()
  // Keep a copy of later responses for clock recovery. A laptop set to the
  // wrong date cannot grant tomorrow’s credit or move today’s review.
  const timeline=uniqueAttempts(attempts.filter(a=>a.item.skill===id))
  const future=timeline.filter(a=>a.at>now)
  const rows=timeline.filter(a=>a.at<=now)
  const exposures=seen.filter(e=>e.skill===id&&e.at<=now)
  const used=new Set<string>(),responses=new Set<string>(),families=new Set<string>(),history=new Map<string,Set<string>>()
  const eligible:Attempt[]=[],firsts:Attempt[]=[],newApplications:Attempt[]=[],delayed:Attempt[]=[]
  // The same fixture with new numbers is a new question, but not a new
  // application. A second apparatus can show transfer within one family.
  const setups=new Set<string>()
  const supportAt=new Map<string,number>(),shownAt=new Map<string,number>(),answerAt=new Map<string,number>()
  for(const r of rows)if(r.hints||r.reveal){
    const setup=setupId(r.item),scenario=scenarioId(r.item)
    supportAt.set(setup,Math.min(supportAt.get(setup)??Infinity,r.at))
    shownAt.set(scenario,Math.min(shownAt.get(scenario)??Infinity,r.at))
    const response=responseKey(r.item)
    if(response)answerAt.set(response,Math.min(answerAt.get(response)??Infinity,r.at))
  }
  let application=false,independent:number|undefined,retained:number|undefined,transfer:number|undefined,dueDay:number|undefined
  let day=0,index=0,base=0,session='',repair:Attempt|undefined,checkAgain:Attempt|undefined,lastCheck=-Infinity
  for(const a of rows){
    if(!exposed(a))continue
    // Reconstruct exposure from saved snapshots as well. Older records can
    // lack the prior flag, and a second device can add an earlier answer.
    const key=scenarioId(a.item),setup=setupId(a.item),response=responseKey(a.item)
    const fresh=!used.has(key)&&(!response||!responses.has(response))
    const unfamiliar=!a.prior&&!setups.has(setup)&&(supportAt.get(setup)??Infinity)>a.at
    const helped=(shownAt.get(key)??Infinity)<=a.at||!!response&&(answerAt.get(response)??Infinity)<=a.at
    used.add(key)
    if(response)responses.add(response)
    setups.add(setup)
    const when=encounteredAt(a),date=encounteredDay(a)
    // Help on a due recall postpones that one check. It is practice, so
    // don't advance the interval or infer an error from a requested hint.
    if(fresh&&dueDay!==undefined&&date>=dueDay&&['review','transfer','repair'].includes(a.activity)&&
      (helped||a.confidence==='guess'&&a.grade.correct)){
      dueDay=a.day+1
      checkAgain=a
    }
    // An offline device can sync a hint in the same millisecond as an
    // answer on another device. Lexical order of IDs cannot confer credit.
    if(!fresh||!first(a)||helped)continue
    firsts.push(a)
    const later=independent!==undefined&&a.session!==session&&date-day>=7&&when-independent>=7*DAY
    if(later)delayed.push(a)
    if(unfamiliar&&a.item.application)newApplications.push(a)
    if(!unaided(a)){
      if(!a.grade.correct){
        const tag=a.grade.pattern
        if(tag){
          const bucket=history.get(tag)??new Set<string>()
          bucket.add(a.item.id)
          history.set(tag,bucket)
        }
        repair=a
        checkAgain=undefined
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
    families.add(a.item.id)
    application ||= a.item.application
    if(a.item.slot==='transfer')transfer=a.at
    // A batch exam is one instant. Another result in the same batch
    // cannot demonstrate recovery after receiving that feedback.
    if(repair&&when>repair.at)repair=undefined
    if(independent===undefined&&families.size>=2&&application){
      independent=a.at;session=a.session;day=base=a.day
      checkAgain=undefined
      dueDay=day+reviewDays[0]
      lastCheck=day
      index=0
      continue
    }
    if(later&&retained===undefined&&unfamiliar&&a.item.application){
      retained=a.at
    }
    // A late return advances only one rung. A local date change while traveling
    // cannot turn a second success on that same scheduled date into two checks.
    if(dueDay!==undefined&&date>=dueDay&&date>lastCheck){
      lastCheck=date
      checkAgain=undefined
      if(independent===undefined){dueDay=undefined;continue}
      const next=reviewDays[index+1]
      const step=next===undefined?30:next-reviewDays[index]
      if(next!==undefined)index++
      dueDay=Math.max(base+reviewDays[index],date+step)
    }
  }
  const today=timer.day(now)
  return {skill:id,rows,future,firsts,eligible,exposures,application,independent,retained,transfer,
    setups:[...setups],newApplications,delayed,
    state:retained!==undefined?'Retained':independent!==undefined?'Independent':rows.some(a=>attempted(a)||a.hints||a.reveal)||exposures.length?'In progress':'New',
    families:Array.from(families),due:dueDay!==undefined&&dueDay<=today,dueDay,repair,checkAgain,
    last:Math.max(0,...exposures.map(e=>e.at),...rows.filter(r=>attempted(r)||r.hints||r.reveal).map(r=>r.at))||undefined,
    reviewIndex:index,patterns:Array.from(history).filter(([,set])=>set.size>1).map(([p])=>p),
    needsApplication:independent!==undefined&&retained===undefined&&today-day>=7&&now-independent>=7*DAY}
}
export type Book=Record<string,Evidence>
export function evidenceFor(attempts:Attempt[],seen:Exposure[]=[],timer=clock):Book{
  const bySkill=new Map<string,Attempt[]>(),byExposure=new Map<string,Exposure[]>()
  for(const row of attempts){
    const id=row.item.skill
    if(!bySkill.has(id))bySkill.set(id,[])
    bySkill.get(id)!.push(row)
  }
  for(const e of seen){
    if(!byExposure.has(e.skill))byExposure.set(e.skill,[])
    byExposure.get(e.skill)!.push(e)
  }
  const now=timer.now()
  const at={now:()=>now,day:(stamp:number)=>timer.day(stamp)}
  return Object.fromEntries(skills.map(({id})=>[id,progress(id,bySkill.get(id)??[],byExposure.get(id)??[],at)]))
}
export function reviewList(book:Book,max=3){
  return Object.values(book).filter(e=>e.due).sort((a,b)=>Number(!!b.repair)-Number(!!a.repair)||(a.dueDay??0)-(b.dueDay??0)||a.skill.localeCompare(b.skill)).slice(0,max)
}
export function reviewChoices(e:Evidence):Slot[]{
  const pool:Slot[]=e.needsApplication?['transfer','exit','apply','mixed','debug']:['mixed','concept','apply','debug','exit']
  const seen=new Set(e.setups)
  const recent=e.rows.filter(exposed).map(r=>r.item.slot)
  const unused=(slot:Slot)=>setupIds(e.skill,slot).some(k=>!seen.has(k))
  const rank=(slot:Slot)=>e.needsApplication&&unused(slot)?0:!recent.includes(slot)?1:unused(slot)?2:3
  return pool.toSorted((a,b)=>rank(a)-rank(b)||(rank(a)===3?recent.lastIndexOf(a)-recent.lastIndexOf(b):0))
}
export function reviewSlot(e:Evidence){return reviewChoices(e)[0]}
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
  const all=Object.values(book),firsts=all.flatMap(e=>e.firsts),delayed=all.flatMap(e=>e.delayed)
  const novel=all.flatMap(e=>e.newApplications.filter(a=>e.delayed.includes(a)))
  const recovery=all.filter(e=>{
    const miss=e.firsts.find(r=>!r.grade.correct)
    return miss&&e.eligible.some(a=>encounteredAt(a)>miss.at&&miss.question!==a.question)
  })
  const count=(rows:Attempt[])=>({n:rows.length,correct:rows.filter(unaided).length})
  return {first:count(firsts),delayed:count(delayed),transfer:count(firsts.filter(a=>a.item.slot==='transfer')),novel:count(novel),
    assisted:all.reduce((n,e)=>n+new Set(e.rows.filter(a=>a.hints||a.reveal).map(a=>a.question)).size,0),
    retries:all.reduce((n,e)=>n+e.rows.filter(a=>a.try>1&&attempted(a)).length,0),
    recovered:recovery.length,missed:all.filter(e=>e.firsts.some(a=>!a.grade.correct)).length,
    patterns:all.filter(e=>e.patterns.length).length,independent:all.filter(s=>s.independent!==undefined).length,retained:all.filter(s=>s.retained!==undefined).length}
}
