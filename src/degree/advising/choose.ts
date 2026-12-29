import {entryPath} from '../entry/record'
import {labDraft,labStep,nextStep} from '../record/plan'
import type {CourseRecord,WeeklyRecord} from '../record/track'
import type {Action,Finding,Findings} from './findings'

function unfinished(row:WeeklyRecord){
  const draft=row.set.items.filter(q=>q.editing).map(q=>({action:'Continue problem '+q.number,path:q.path,at:q.touchedAt,
    reason:'Week '+row.row.id+' has an unchecked answer. Reopen it before making another attempt.'}))
  for(const link of row.links)for(const [i,item] of link.items.entries()){
    if(item.editing)draft.push({action:'Check problem '+(i+1),path:link.path+'#problem-'+(i+1),at:item.at,
      reason:link.row.title+' · Return to the entry you changed.'})
  }
  if(row.formula?.editing)draft.push({action:'Continue the formula',path:row.formula.path,at:row.formula.at,reason:row.formula.title})
  if(row.pair?.pending)draft.push({action:'Continue the two-part problem',reason:row.pair.title,...row.pair.pending})
  const lab=labDraft(row)
  if(lab)draft.push(lab)
  return draft.sort((a,b)=>b.at-a.at)[0]
}
function destination(row:WeeklyRecord):Action{
  const pending=unfinished(row)
  if(pending)return pending
  const lab=labStep(row)
  if(lab&&lab.at>=row.set.at)return lab
  const untried=row.set.items.find(q=>!q.tried)
  if(row.set.tried&&untried)return {action:'Try problem '+untried.number,path:untried.path,
    reason:'You chose week '+row.row.id+'. This question is still unchecked.'}
  return {action:'Open week '+row.row.id,path:row.path,reason:row.row.question}
}

/** Keep an explicit choice available even if a running exam or due check
 * is more urgent. Old misses remain inspectable without hijacking new work. */
export function choose(book:CourseRecord,report:Findings,week?:string){
  const goal=book.rows.find(r=>r.row.id===week)
  const next=nextStep(book)
  const target=goal&&destination(goal)
  const urgent=book.active.length>0||book.ready>0
  const working=urgent||book.rows.some(row=>row.active)||book.finished.length>0||book.checks.some(q=>q.tried||q.skipped)
  // A destination limits the evidence we compare. Checking another week's
  // problems should never displace a deliberately selected line of study.
  const scope=goal?[goal]:book.rows
  const draft=scope.map(unfinished).filter(d=>!!d).sort((a,b)=>b.at-a.at)[0]
  const checkedAt=(r:WeeklyRecord)=>Math.max(r.set.at,report.assessedAt?.[r.row.id]??-1,
    ...r.memory.filter(m=>m.answered&&!m.skipped).map(m=>m.at))
  const current=Math.max(-1,...scope.flatMap(r=>[
    checkedAt(r),r.lab?.at??-1,r.formula?.at??-1,...r.links.map(l=>l.at)
  ]),goal?-1:book.finished[0]?.finished??-1)
  const editing=draft&&draft.at>=current
  const heading:Action=target??(!urgent&&editing?draft:next)
  const relevant=report.items.filter(item=>{
    if(goal&&item.week!==goal.row.id)return false
    if((item.pairTime??item.at)<current)return false
    // Answering the partner keeps a pair together unless a newer check
    // intervened between the original error and the partner's answer.
    const row=item.source==='pair'&&scope.find(r=>r.row.id===item.week)
    return !row||item.at>=checkedAt(row)
  })
  if(goal)relevant.sort((a,b)=>b.at-a.at)
  const distinct=new Set<string>()
  const options=report.items.filter(item=>{
    if(distinct.has(item.path))return false
    distinct.add(item.path)
    return true
  })
  // A new opening check can have a later date than every numbered lesson.
  const signal=urgent?undefined:relevant.find(item=>!editing||item.at>draft.at)
  const milestone=!editing&&!goal&&report.continuation&&report.continuation.at>=current?report.continuation:undefined
  const primary:Action=urgent?next:signal??milestone??heading
  // A fresh destination stays available even on a profile that started at a final.
  const alternate=primary.path===heading.path||(!goal&&heading.path===book.rows[0]?.path)?undefined:heading
  const start:Action={action:'Check prerequisites',path:entryPath(book.c.id),
    reason:'Three short questions sample the starting skills for this course. You can skip any question.'}
  return {primary,alternate,signal,goal,working,start,
    others:options.filter(item=>item.path!==signal?.path),missing:report.missing,samples:report.samples,all:options}
}
export type Selection=ReturnType<typeof choose>

export function goalSummary(book:CourseRecord,report:Selection){
  const {goal,signal}=report
  const fresh=!report.working&&!goal
  const primary=fresh?report.start:report.primary
  const alternate=fresh?report.primary:report.alternate
  const safePath=(path:string)=>path.includes('?paper=')?'/courses/'+book.c.id+'#exams':path
  const text=['Mechanical Mastery · Study plan',book.c.title,
    goal?'Week '+goal.row.id+' · '+goal.row.title:'Following saved work','',
    ...(signal?[signal.label]:[]),primary.action,primary.reason,safePath(primary.path)]
  if(alternate)text.push('',alternate.action,safePath(alternate.path))
  if(report.samples.length){
    text.push('','Starting skills')
    for(const sample of report.samples)text.push(sample.title+' · '+sample.first+
      (sample.second?' · Follow-up · '+sample.second:''),sample.url)
  }
  text.push('','These checks sample individual methods. They do not establish proficiency in a whole course.')
  return text.join('\n')+'\n'
}
