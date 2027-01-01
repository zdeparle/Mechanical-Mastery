import type {Vault} from '../../../core/vault'
import {dayAt,DAY} from '../../../core/study'
import {workbookKey} from '../../mark'
import {outcome,type Draft,type Outcome} from '../../entry/record'
import type {Answer,Opening} from '../../recall/record'
import {planPath} from '../path'
import type {Application,Method} from './types'

type Book=Pick<Vault,'entry'>
type Part='opened'|'hint'|'answer'|'draft'
export type Trigger={from:number,due:number}
export type Position=Trigger&{
  edition:string,index:number,state:Outcome,opened?:number,answered?:number,
  blocked?:boolean,early?:boolean,verified?:boolean
}
export type Evidence={
  method:Method
  attempts:Position[]
  next?:Position
  latest?:Position
  independentAt?:number
  retainedAt?:number
  fresh:number
  reviewDue:boolean
  /** A later independent application may settle this issue only if
   * the learner first saw that application after the issue arose. */
  settledAfter:number
}

/** Reuse the portable, write-once opening/hint/response format. Every
 * application has its own unique edition and exactly one first attempt.
 * It must never share a slot with a weekly return or any former edition. */
export function field(m:Method,edition:string,part:Part){
  return workbookKey(m.course,m.week,'recall-'+edition+'-a-'+part)
}
export const practicePath=(m:Method,edition:string,goal?:string)=>planPath(m.course,goal)+'&practice='+edition
export const hasPractice=(db:Book,m:Method)=>m.editions.some(edition=>!!db.entry(field(m,edition,'opened'))?.value)

export function response(db:Book,m:Method,edition:string){
  const key=(part:Part)=>field(m,edition,part)
  const opened=db.entry<Opening>(key('opened'))
  const answer=db.entry<Answer>(key('answer'))
  const hint=db.entry<boolean>(key('hint'))
  const draft=db.entry<Draft>(key('draft'))
  // A hint from another tab may arrive after the answer. Respect the
  // order of events, not the order of retrieval. Ties are conservative.
  const helped=answer?.value&&hint?.value&&hint.at<=answer.at
  const reply=answer?.value&&helped?{...answer.value,helped:true}:answer?.value??undefined
  const earlierDraft=!!(opened&&draft?.value&&draft.at<opened.at)
  return {opened,answer,reply,earlierDraft}
}

export function progress(db:Book,m:Method,sheet:Application[],today:number,trigger?:Trigger):Evidence{
  const attempts:Position[]=[]
  let next:Position|undefined
  let fresh=0,settledAfter=-1
  let independentAt:number|undefined,retainedAt:number|undefined
  let schedule=trigger
  for(const [index,edition] of m.editions.entries()){
    const {opened,answer,reply,earlierDraft}=response(db,m,edition)
    if(!opened?.value){
      if(schedule)next={...schedule,edition,index,state:'open',blocked:!!reply}
      break
    }
    const {from,due,offset}=opened.value
    const step:Position={index,edition,from,due,opened:opened.at,early:dayAt(opened.at,offset)<due,
      state:outcome(sheet[index].task,reply)}
    if(!answer||!reply){next=step;break}
    // Preserve the written answer if clocks disagree. It cannot establish
    // freshness or a delayed success until the sequence is defensible.
    const previous=attempts.at(-1)?.answered
    step.answered=answer.at
    step.verified=opened.at>from&&answer.at>=opened.at&&!earlierDraft&&
      (previous===undefined||previous===from)
    attempts.push(step)
    if(step.state==='correct'&&step.verified){
      fresh++
      settledAfter=Math.max(settledAfter,opened.at)
      if(fresh===2)independentAt=answer.at
      // Opening early and waiting a week to submit is still early.
      if(independentAt!==undefined&&opened.at-independentAt>=7*DAY&&retainedAt===undefined){
        retainedAt=answer.at
      }
    }
    const days=step.state==='correct'&&step.verified&&independentAt!==undefined?7:1
    schedule={from:answer.at,due:dayAt(answer.at,reply.offset)+days}
  }
  const latest=attempts.at(-1)
  const unsettled=!!trigger&&trigger.from>=settledAfter
  const reviewDue=next?next.opened!==undefined||next.due<=today:
    unsettled||!!latest&&(latest.state!=='correct'||!latest.verified)
  return {method:m,attempts,next,latest,fresh,independentAt,retainedAt,reviewDue,settledAfter}
}
export function level(e:Evidence){
  return e.retainedAt!==undefined?'Retained':e.independentAt!==undefined?'Independent':'In progress'
}
