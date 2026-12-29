import type {Vault} from '../../core/vault'
import type {Entry} from '../../core/records'
import {dayAt,DAY} from '../../core/study'
import {workbookKey,problemKey,type Work,type WeekEntry} from '../mark'
import {previous} from '../previous'
import {practiceEntry} from '../first'
import {outcome,type Response} from '../entry/record'
import type {Exercise} from '../types'
import type {RecallPair} from './types'

export type SetInfo={course:string,items:{week:string,anchor:number,edition:string,prior?:string[]}[],read:()=>Promise<RecallPair[]>}
export type Variant='a'|'b'
export type Topic=SetInfo['items'][number]&{set:SetInfo,row:WeekEntry}
type Book=Pick<Vault,'entry'>
type Part='opened'|'hint'|'draft'|'answer'
export type Start={from:number,offset:number,wait:0|1}
export type Opening={from:number,due:number,offset:number}
export type Answer=Response&{wait:1|7,offset:number}
export type Round={topic:Topic,variant:Variant,from:number,due:number,opened?:Entry<Opening>&{value:Opening},answer?:Entry<Answer>&{value:Answer}}
export const recallPath='/courses/recall'
export const roundId=(r:Pick<Round,'topic'|'variant'>)=>r.topic.edition+'-'+r.variant
export const reviewPath=(subject?:string)=>subject?recallPath+'?subject='+encodeURIComponent(subject):recallPath
export const roundPath=(r:Round,subject?:string)=>reviewPath(subject)+(subject?'&':'?')+'round='+roundId(r)
export const slot=(r:Pick<Round,'topic'|'variant'>,part:Part)=>workbookKey(r.topic.set.course,r.topic.week,'recall-'+roundId(r)+'-'+part)
export const anchorKey=(t:Topic)=>problemKey(t.row,t.anchor-1)
export const startKey=(t:Topic)=>workbookKey(t.set.course,t.week,'recall-'+t.edition+'-start')
/** Save the calendar used at first check, not the calendar used to edit a
 * later draft. Upgraded students keep the last known pre-update timestamp. */
export function studyStart(topic:Topic,entry?:Entry<Work>){
  if(!entry?.value||!(entry.value.tries||entry.value.reveal)||entry.key!==anchorKey(topic))return
  const start:Start={from:entry.at,offset:new Date(entry.at).getTimezoneOffset(),wait:entry.value.first==='met'?1:0}
  return start
}

export function joinTopics(sets:SetInfo[],weeks:WeekEntry[]){
  const lookup=new Map(weeks.map(w=>[w.course+'/'+w.id,w]))
  return sets.flatMap(set=>set.items.map(t=>({...t,set,row:lookup.get(set.course+'/'+t.week)!})))
}

export function planReply(task:Exercise,r:Response,offset:number):Answer{
  return {...r,wait:outcome(task,r)==='correct'?7:1,offset}
}
export function firstLook(r:Round,offset:number):Opening{
  return {from:r.from,due:r.due,offset}
}
// A local day can change during a very short layover. Display elapsed time
// separately. A date on this calendar is never evidence of retention.
export function elapsed(from:number,to:number){
  const dt=to-from
  if(dt<0)return 'The device clocks disagree'
  if(dt<60000)return 'Less than a minute later'
  const unit=dt<3600000?60000:dt<DAY?3600000:DAY
  const n=Math.floor(dt/unit)
  return n+' '+(unit===DAY?'day':unit===60000?'minute':'hour')+(n===1?'':'s')+' later'
}
export function early(r:Round){
  return !!r.opened&&(r.opened.at<r.from||dayAt(r.opened.at,r.opened.value.offset)<r.due)
}
function saved<T>(db:Book,key:string){
  const item=db.entry<T>(key)
  if(item?.value)return {...item,value:item.value}
}
/** Keep the learner's last agreed return date after an editorial change.
 * A new pair starts at A. An old grade can never open B of the revision. */
function previousDate(db:Book,topic:Topic){
  const dates=topic.prior?.flatMap(edition=>{
    if(edition===topic.edition)return []
    const old={...topic,edition,prior:undefined}
    const stamp=saved<Start>(db,startKey(old))?.value
    const rounds=trail(db,old)
    const last=rounds.findLast(r=>r.opened)
    if(last?.answer){
      const {at,value}=last.answer
      return [{from:at,due:dayAt(at,value.offset)+value.wait}]
    }
    if(last)return [{from:last.from,due:last.due}]
    return stamp?[{from:stamp.from,due:dayAt(stamp.from,stamp.offset)+stamp.wait}]:[]
  })
  return dates?.sort((a,b)=>b.from-a.from)[0]
}

export function trail(db:Book,topic:Topic):Round[]{
  const key=anchorKey(topic)
  const row=practiceEntry(db,key)
  const active=row?.value?{...row,value:row.value}:undefined
  // A revised exercise can suggest a useful review. The old response
  // cannot be scored against the revised exercise or used to mark it done.
  const prior=previous(db,key,topic.row.former?.[topic.anchor]).find(r=>r.value.tries||r.value.reveal)
  const source=active&&(active.value.tries||active.value.reveal)?active:prior
  const start=saved<Start>(db,startKey(topic))?.value
  const held=source&&!start?previousDate(db,topic):undefined
  const result:Round[]=[]
  for(const variant of ['a','b'] as const){
    const id={topic,variant}
    const after=result[0]?.answer
    if(variant==='b'&&!after)break
    const opened=saved<Opening>(db,slot(id,'opened'))
    if(!opened&&!source&&!after)break
    const from=opened?.value.from??after?.at??start?.from??held?.from??source!.at
    const wait=after?.value.wait??start?.wait??(source?.value.first==='met'?1:0)
    const due=opened?.value.due??(!after?held?.due:undefined)??(dayAt(from,after?.value.offset??start?.offset)+wait)
    // Separate immutable records can arrive in either order. Never expose
    // the next question on receipt of an orphan answer.
    const original=opened?saved<Answer>(db,slot(id,'answer')):undefined
    // A different browser may have asked for help before the first response
    // synchronized. A later look at an explanation leaves that response intact.
    const hint=original&&saved<boolean>(db,slot(id,'hint'))
    const answer=original&&hint&&hint.at<=original.at&&!original.value.helped?
      {...original,value:{...original.value,helped:true,wait:1 as const}}:original
    result.push({topic,variant,from,due,opened,answer})
  }
  return result
}

export function plan(db:Book,topics:Topic[],today:number){
  const history:Round[]=[],waiting:Round[]=[],available:Round[]=[]
  for(const topic of topics)for(const r of trail(db,topic)){
    if(r.answer)history.push(r)
    else if(r.opened||r.due<=today)available.push(r)
    else waiting.push(r)
  }
  const byDate=(a:Round,b:Round)=>a.due-b.due||a.from-b.from||roundId(a).localeCompare(roundId(b))
  waiting.sort(byDate)
  history.sort((a,b)=>b.answer!.at-a.answer!.at||byDate(a,b))
  available.sort((a,b)=>Number(!!b.opened)-Number(!!a.opened)||byDate(a,b))
  // Resume interrupted questions first. Then alternate subjects where the
  // queue allows it, keeping the earliest due problem in each subject first.
  const mixed:Round[]=[]
  let last=history[0]?.topic.set.course
  while(available.length&&mixed.length<3){
    const i=available[0].opened?0:available.findIndex(r=>r.topic.set.course!==last)
    const [r]=available.splice(Math.max(0,i),1)
    mixed.push(r)
    last=r.topic.set.course
  }
  return {ready:mixed,more:available,waiting,history}
}
