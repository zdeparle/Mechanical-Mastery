import type {Item} from '../bank/types'
import {grade} from '../bank/grade'
import {scenarioId,setupId} from '../bank/scenario'
import {attempted,encounteredAt,first,sortAttempts,unaided} from '../core/study'
import type {Attempt,Book,Evidence} from '../core/study'
import type {Cause} from './steps'
import {authoredRule,decisionFor,matchingRule,sameError} from './decisions'

export type Status='open'|'checked'|'regressed'|'mixed'|'future'
export type Relation='task'|'step'|'related'|'skill'|'different'
export type Entry={
  a:Attempt
  /** The first graded response to this issuance, including one made with help. */
  original?:Attempt
  /** The last answer to this same issuance. A revision never checks the repair. */
  revision?:Attempt
  fresh:boolean
  certain:boolean
  resolved:boolean
  cause:Cause
  step:string
  status:Status
  /** An unguessed first miss on a different task with the same reviewed decision. */
  repeated?:Attempt
  /** The most recent directly comparable success and setback, where available. */
  success?:Attempt
  setback?:Attempt
  /** A later fresh success on a different decision in this skill. */
  related?:Attempt
  /** A later correct answer excluded from the independent record. */
  practice?:Attempt
  due:boolean
  /** Local day already scheduled by the skill record, never a new date. */
  dueDay?:number
  needsApplication:boolean
}

export const miss=(a:Attempt)=>!a.grade.correct&&!a.unsure&&
  (a.grade.status==='incorrect'||a.grade.status==='partial')

/** Check the demand of the response as well as the topic. Recognition can
 * lead to production. A recognition answer alone cannot establish that a
 * learner can now construct a diagram, design a part or calculate a number. */
function responseFits(from:Item,to:Item) {
  if (from.application&&!to.application)return false
  if (from.kind==='single')return true
  if (from.kind==='number')return to.kind==='number'||to.kind==='vector'
  if (from.kind==='vector')return to.kind==='vector'&&to.fields.length>=from.fields.length
  if (from.kind==='order')return to.kind==='order'&&to.choices.length>=from.choices.length
  if (from.kind==='match')return to.kind==='match'&&to.left.length>=from.left.length
  return from.kind===to.kind
}

// The numerical grader recognizes some slips even where no distractor was
// authored. An opposite sign at an encoder and an opposite sign on a torque
// are different decisions. Keep these generic rules local to the exact setup.
// Check a hypothetical mistake on the candidate only. Never regrade a save.
function numericRule(a:Attempt) {
  const signal=a.grade.pattern
  if(a.item.kind==='number'&&(signal==='sign'||signal==='scale')&&
    !authoredRule(a))return signal
}
function comparableNumeric(from:Item,to:Item,signal:'sign'|'scale'){
  if(from.kind!=='number'||to.kind!=='number'||setupId(from)!==setupId(to)||from.field.unit!==to.field.unit)return false
  const x=to.values[0]
  if(!Number.isFinite(x)||x===0)return false
  return (signal==='sign'?[-1]:[1000,0.001,1e6,1e-6,100,0.01]).some(k=>
    grade(to,String(x*k)).pattern===signal)
}

/** A step is supported only by a response rule that is present in the
 * candidate's saved question. We never infer it from the correct answer,
 * neighboring skills, the chapter, a broad filter, or the learner's notes.
 * For an untagged miss only the actual task can supply a direct recheck. */
export function relation(a:Attempt,to:Item):Relation {
  const from=a.item
  if (from.skill!==to.skill)return 'different'
  const same=from.id===to.id
  const signal=a.grade.pattern
  const generic=numericRule(a)
  // Without a reviewed decision link, matching units or task IDs do
  // not make different editions comparable.
  if(same&&(generic||!signal)&&from.revision!==to.revision)return 'related'
  const target=generic?comparableNumeric(from,to,generic):signal
    ?!!matchingRule(a,to)
    :same&&setupId(from)===setupId(to)&&from.kind===to.kind&&(!from.purpose||!to.purpose||from.purpose===to.purpose)
  if (!target||!responseFits(from,to))return target||same?'related':'skill'
  return same?'task':'step'
}

export const direct=(kind:Relation)=>kind==='task'||kind==='step'
const unguessedMiss=(a:Attempt)=>first(a)&&miss(a)&&a.confidence!=='guess'
const nextCase=(a:Attempt,b:Attempt)=>b.question!==a.question&&b.id!==a.id&&
  (a.item.id!==b.item.id||scenarioId(a.item)!==scenarioId(b.item))

/** Only pass first attempts from the evidence projection. The notebook
 * can point to both members of a pair. A coach looks strictly backwards
 * from the answer being discussed, even on a reopened sheet. */
export function repeatedClue(a:Attempt,firsts:readonly Attempt[],earlierOnly=false){
  if(!unguessedMiss(a))return
  const rule=authoredRule(a)
  if(!rule||decisionFor(a.item,rule).cause==='unknown')return
  return firsts.find(b=>(!earlierOnly||b.at<a.at)&&b.item.id!==a.item.id&&
    b.question!==a.question&&unguessedMiss(b)&&sameError(a,b))
}

/** Read only the graded rows from the original evidence projection. This
 * preserves the application's clock, duplicate, hint and prior-exposure rules.
 * On a sealed paper, every row has the same timestamp. A different question
 * in that batch cannot be a response to feedback received after hand-in. */
function entriesFor(e:Evidence,resolved:ReadonlySet<string>):Entry[] {
  const firstIds=new Set(e.firsts.filter(first).map(a=>a.id))
  const wins=e.eligible.filter(a=>unaided(a)&&!a.unsure).toReversed()
  const winIds=new Set(wins.map(a=>a.id))
  const wrong=e.firsts.filter(unguessedMiss).toReversed()
  const rows=e.rows.filter(attempted)
  const training=new Map<string,Attempt>()
  const firstByQuestion=new Map<string,Attempt>(),lastByQuestion=new Map<string,Attempt>()
  for (const a of rows) {
    if(a.grade.correct&&!winIds.has(a.id))training.set(setupId(a.item),a)
    if (a.try===1&&!firstByQuestion.has(a.question))firstByQuestion.set(a.question,a)
    const old=lastByQuestion.get(a.question)
    if (!old||old.try<a.try)lastByQuestion.set(a.question,a)
  }
  const practice=[...training.values()].sort((a,b)=>sortAttempts(b,a))
  function base(a:Attempt,status:Status):Entry {
    const generic=numericRule(a)
    const detail=generic==='sign'?{cause:'direction' as const,step:'Sign of the reported value'}:
      generic==='scale'?{cause:'units' as const,step:'Scale of the reported value'}:decisionFor(a.item,authoredRule(a))
    return {a,status,...detail,fresh:status!=='future'&&firstIds.has(a.id),
      certain:a.confidence==='sure',resolved:resolved.has(a.id),
      due:status!=='future'&&e.due,dueDay:status==='future'?undefined:e.dueDay,
      needsApplication:status!=='future'&&e.needsApplication}
  }
  const entries=rows.filter(miss).map(a=>{
    const result=base(a,'open')
    const last=lastByQuestion.get(a.question)
    result.original=firstByQuestion.get(a.question)
    if (last&&last.try>a.try)result.revision=last
    const certainSignal=result.fresh&&unguessedMiss(a)
    if (certainSignal)result.repeated=repeatedClue(a,wrong)
    const fits=(b:Attempt)=>direct(relation(a,b.item))&&nextCase(a,b)
    // Finishing an older draft today says nothing about a response to
    // feedback received after its question was already visible.
    const later=wins.find(b=>encounteredAt(b)>a.at&&fits(b))
    const prior=wins.find(b=>b.at<encounteredAt(a)&&fits(b))
    // A different error on a question that could also test this step
    // cannot be used as evidence that this particular error returned.
    const generic=numericRule(a)
    const again=wrong.find(b=>encounteredAt(b)>a.at&&
      (!a.grade.pattern||sameError(a,b)||generic&&generic===numericRule(b))&&fits(b))
    const loss=again??(certainSignal?a:undefined)
    if (later&&(!loss||encounteredAt(later)>loss.at)) {
      result.status='checked'
      result.success=later
    } else if (later&&loss&&later.at===loss.at) {
      result.status='mixed'
      result.success=later
      result.setback=loss
    } else if (loss&&(later||prior)) {
      result.status='regressed'
      result.success=later??prior
      result.setback=loss
    }
    if (result.status!=='checked') {
      result.related=wins.find(b=>encounteredAt(b)>a.at&&!direct(relation(a,b.item))&&nextCase(a,b))
      result.practice=practice.find(b=>b.at>a.at&&(a.question===b.question||direct(relation(a,b.item))))
    }
    return result
  })
  // A clock correction can put both the original answer and its revision
  // ahead of this device. Keep them legible without granting either credit.
  for(const a of e.future)if(attempted(a)){
    if(a.try===1&&!firstByQuestion.has(a.question))firstByQuestion.set(a.question,a)
    if((lastByQuestion.get(a.question)?.try??-1)<a.try)lastByQuestion.set(a.question,a)
  }
  for (const a of e.future.filter(miss)){
    const result=base(a,'future')
    result.original=firstByQuestion.get(a.question)
    const last=lastByQuestion.get(a.question)
    if(last&&last.try>a.try)result.revision=last
    entries.push(result)
  }
  return entries
}

/** Keep every actual graded miss. Resolution changes visibility only.
 * The returned records are views of the original immutable snapshots. */
export function casebook(book:Book,resolved:ReadonlySet<string>=new Set()):Entry[] {
  return Object.values(book).flatMap(e=>entriesFor(e,resolved))
    .sort((a,b)=>sortAttempts(b.a,a.a))
}

/** Counts are per graded fresh first miss. One follow-up may speak to
 * multiple earlier misses. This is neither a skill count nor a gain score. */
export function recoverySummary(book:Book,notebook:readonly Entry[]=casebook(book)) {
  const entries=notebook.filter(e=>e.fresh)
  return {missed:entries.length,checked:entries.filter(e=>e.status==='checked').length,
    regressed:entries.filter(e=>e.status==='regressed').length,
    repeated:entries.filter(e=>e.repeated).length,certain:entries.filter(e=>e.certain).length}
}
