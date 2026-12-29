import {floorTime,testClock} from './testTime'
import {assemble,finish,expired,sealed,validate,questionId,diagnosticQuestion,freshItem,response} from './sheets'
import type {Sheet,Plan,Response} from './sheets'
import {uid,vault,sessionId} from './vault'
import {makeAttempt,record,historyRows} from './shelf'
import type {Attempt,Submission} from './study'
import {dayAt,withPrior} from './study'

export const draftKey=(id:string)=>'sheet:'+id
export const reportKey=(id:string)=>'submit:'+id
export function unfinished(){
  return vault.list<Sheet>('sheet:').map(e=>e.value!).filter(s=>!s.finished&&!vault.get(reportKey(s.id)))
}
export function openSheet(id:string){return vault.get<Sheet>(draftKey(id))}
export function getReport(id:string){return vault.get<Submission>(reportKey(id))}
export async function startSheet(plan:Plan){
  const scope=vault.scope
  const sheet=await assemble(plan,historyRows(),uid())
  if(scope!==vault.scope)throw Error('The active workspace changed before the sheet loaded.')
  if(!vault.put(draftKey(sheet.id),sheet))throw Error('Unable to keep this problem sheet. Export your progress and check available storage.')
  return sheet
}
export function submit(id:string,now?:number){
  const prior=getReport(id)
  if(prior)return prior
  const s=openSheet(id)
  if(!s||!sealed(s.kind))return
  const at=floorTime(s,now??testClock(s))
  const report=finish(s,sessionId(dayAt(expired(s,at)?s.deadline:at)),at)
  const history=historyRows()
  report.rows=report.rows.map(a=>withPrior(a,history))
  if(!vault.put(reportKey(id),report))return getReport(id)
  // Keep the original questions and notes on the device for post-test review.
  vault.put(draftKey(id),{...s,finished:report.at,review:false})
  return report
}
export function amend(id:string,delta:Partial<Sheet>,now?:number){
  const s=openSheet(id)
  if(!s||s.finished||getReport(id))return false
  const at=floorTime(s,now??testClock(s))
  if(expired(s,at)){submit(id,at);return false}
  return vault.put(draftKey(id),{...s,...delta,...(s.deadline?{observed:at}:{})})
}
export function edit(s:Sheet,delta:Partial<Response>){
  const prior=openSheet(s.id)
  if(!prior||prior.index!==s.index||questionId(prior)!==questionId(s))return
  const questions=prior.questions.map((v,i)=>i===s.index?{...v,...delta}:v)
  return amend(prior.id,{questions})
}
export async function probe(s:Sheet){
  const scope=vault.scope,base=vault.entry<Sheet>(draftKey(s.id))
  if(s.kind!=='placement'||s.review||s.finished||s.index!==s.questions.length-1||base?.value!==s)return false
  const q=await diagnosticQuestion(s.questions,historyRows())
  // A different answer (or an intervening hand-in) can change the branch.
  // Never rebuild the sheet from a stale copy as another chapter loads.
  if(vault.scope!==scope||vault.entry(draftKey(s.id))?.rev!==base.rev)return false
  if(!q)return amend(s.id,{review:true})
  return amend(s.id,{questions:JSON.parse(JSON.stringify([...s.questions,response(q)])),index:s.questions.length})
}
export function gradePractice(s:Sheet){
  const q=s.questions[s.index]
  if(sealed(s.kind)||q.graded||q.reveal||s.finished)return
  const g=validate(q)
  if(g.status==='invalid'||g.status==='unanswered')return g.feedback
  const n=q.tries+1,id=questionId(s)
  const a=withPrior(makeAttempt(id,q.item,q.answer,g,s.kind,q.confidence,q.hints,false,n,undefined,id+'-try-'+n),historyRows())
  if(edit(s,{tries:n,first:q.first??a,graded:a}))record(a)
}
export function assist(s:Sheet,reveal:boolean){
  const q=s.questions[s.index]
  if(sealed(s.kind)||q.reveal||s.finished)return
  const hints=Math.min(2,q.hints+(reveal?0:1))
  const id=questionId(s)
  const event=makeAttempt(id,q.item,q.answer,{correct:false,score:0,status:'unanswered',feedback:reveal?'Opened the solution.':'Used a hint.'},s.kind,q.confidence,hints,reveal,q.tries+1,undefined,id+(reveal?'-solution':'-hint-'+hints))
  if(edit(s,{hints,reveal}))record(event)
}
export function markExplanation(a:Attempt){
  if(a.grade.status!=='unanswered'&&a.grade.status!=='invalid')return
  const at=Date.now(),day=dayAt(at)
  record({...a,id:a.id+'-opened',at,day,session:sessionId(day),reveal:true})
}
export function expireAll(now?:number){
  for(const s of unfinished()){
    const at=now??testClock(s)
    if(expired(s,at))submit(s.id,at)
  }
}
export function repairTarget(s:Sheet){
  return '/session/'+s.id+'?question='+s.index+'&case='+(s.questions[s.index].revision??0)
}
// A second device may finish the work or resume this repair first. In
// either case leave the newer sheet intact. Only this one question changes.
export async function variant(id:string,index:number,revision=0){
  const s=openSheet(id)
  if(!s||sealed(s.kind)||s.finished||!s.questions[index]||getReport(id))return false
  const q=s.questions[index]
  if((q.revision??0)!==revision||!q.graded&&!q.reveal)return false
  const scope=vault.scope
  const item=await freshItem(q.item,historyRows(),q.item.seed+1)
  const latest=openSheet(id)
  if(vault.scope!==scope||!latest||latest.index!==s.index||latest.review!==s.review||JSON.stringify(latest.questions[index])!==JSON.stringify(q))return false
  const prompt:Response={...response(item),revision:revision+1}
  const questions=latest.questions.map((v,i)=>i===index?JSON.parse(JSON.stringify(prompt)):v)
  return amend(id,{questions,index})
}
