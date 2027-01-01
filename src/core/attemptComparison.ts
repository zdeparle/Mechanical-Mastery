import {comparable} from '../bank/blueprint'
import {scenarioId,setupIds} from '../bank/scenario'
import {attempted,encounteredAt,first} from './study'
import type {Attempt,Book,Submission} from './study'

export type Change='recovered'|'holding'|'revisit'|'unresolved'
export type Compared={before:Attempt,after:Attempt,change:Change,index:number}
type Exclusion='structure'|'omission'|'support'|'repeat'

/** A comparison is local to one form, the same family pool and a known clock
 * policy. Matching IDs instead of question positions also handles reordering.
 * Legacy timed papers without a recorded allowance still have a report. */
function sameConditions(a:Submission,b:Submission){
  if(!['chapter','cumulative'].includes(a.kind)||b.kind!==a.kind||a.form!==b.form||a.timed!==b.timed)return false
  if(a.timed&&(!a.limitSeconds||a.limitSeconds!==b.limitSeconds))return false
  const count=a.kind==='chapter'?8:24
  const pool=new Set(a.rows.map(r=>r.item.id))
  return pool.size===count&&a.rows.length===count&&b.rows.length===count&&
    new Set(b.rows.map(r=>r.item.id)).size===count&&b.rows.every(r=>pool.has(r.item.id))
}
// The bank explicitly marks a second cumulative setup as version 2. Only
// this paired alternative can cross versions. Silent key changes cannot.
function compatibleVersions(a:Attempt['item'],b:Attempt['item']){
  // A new sheet can ask for an exact limit where the earlier sheet
  // awarded a point within a tolerance. Both marks stand. They cannot
  // measure a change in performance against a single grading rule.
  if(a.revision!==b.revision||a.grid!==b.grid)return false
  if(a.kind==='number'&&b.kind==='number'&&a.field.boundary!==b.field.boundary)return false
  if(a.kind==='vector'&&b.kind==='vector'&&a.fields.some((f,i)=>f.boundary!==b.fields[i]?.boundary))return false
  if(a.version===b.version)return true
  const [base,retake]=a.version<b.version?[a,b]:[b,a]
  return base.slot==='exam'&&base.version===1&&base.setup==='primary'&&
    retake.version===2&&retake.setup==='alternate'&&setupIds(base.skill,'exam').length===2
}
function skip(before:Attempt,after:Attempt,book:Book):Exclusion|undefined {
  if(!comparable(before.item,after.item)||!compatibleVersions(before.item,after.item))return 'structure'
  if(!attempted(before)||!attempted(after))return 'omission'
  if([before,after].some(a=>a.prior==='question'))return 'repeat'
  if([before,after].some(a=>!first(a)||a.confidence==='guess'||a.unsure))return 'support'
  if(encounteredAt(after)<=before.at||scenarioId(before.item)===scenarioId(after.item))return 'repeat'
  if([before,after].some(a=>!book[a.item.skill]?.firsts.some(q=>q.id===a.id)))return 'repeat'
}
export function compareSubmission(report:Submission,history:Submission[],book:Book){
  if(report.kind==='placement')return
  const earlier=history.filter(previous=>previous.id!==report.id&&previous.at<report.at&&sameConditions(report,previous))
    .sort((a,b)=>b.at-a.at||b.id.localeCompare(a.id))[0]
  if(!earlier)return
  const byId=new Map(earlier.rows.map(a=>[a.item.id,a]))
  const pairs:Compared[]=[]
  const excluded:Record<Exclusion,number>={structure:0,omission:0,support:0,repeat:0}
  const counts:Record<Change,number>={recovered:0,holding:0,revisit:0,unresolved:0}
  for(const [index,after] of report.rows.entries()){
    const before=byId.get(after.item.id)!
    const reason=skip(before,after,book)
    if(reason){excluded[reason]++;continue}
    const change:Change=after.grade.correct?(before.grade.correct?'holding':'recovered'):
      before.grade.correct?'revisit':'unresolved'
    pairs.push({before,after,change,index})
    counts[change]++
  }
  return {earlier,pairs,counts,excluded}
}
