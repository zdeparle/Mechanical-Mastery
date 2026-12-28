import {assemble,finish,expired,sealed,validate,initialAnswer,nextProbe,freshItem,response} from './sheets'
import type {Sheet,Plan,Response} from './sheets'
import {uid,vault,sessionId} from './vault'
import {makeAttempt,record,historyRows} from './shelf'
import type {Attempt,Submission} from './study'

export const draftKey=(id:string)=>'sheet:'+id
export const reportKey=(id:string)=>'submit:'+id
export function unfinished(){
  return vault.list<Sheet>('sheet:').map(e=>e.value!).filter(s=>!s.finished&&!vault.get(reportKey(s.id)))
}
export function openSheet(id:string){return vault.get<Sheet>(draftKey(id))}
export function getReport(id:string){return vault.get<Submission>(reportKey(id))}
export async function startSheet(plan:Plan){
  const sheet=await assemble(plan,historyRows(),uid())
  if(!vault.put(draftKey(sheet.id),sheet))throw Error('Unable to keep this problem sheet. Export your progress and check available storage.')
  return sheet
}
export function submit(id:string,now=Date.now()){
  const prior=getReport(id)
  if(prior)return prior
  const s=openSheet(id)
  if(!s||!sealed(s.kind))return
  const report=finish(s,sessionId,now)
  if(!vault.put(reportKey(id),report))return getReport(id)
  // Keep the original questions and notes on the device for post-test review.
  vault.put(draftKey(id),{...s,finished:report.at,review:false})
  return report
}
export function amend(id:string,delta:Partial<Sheet>,now=Date.now()){
  const s=openSheet(id)
  if(!s||s.finished||getReport(id))return false
  if(expired(s,now)){submit(id,now);return false}
  return vault.put(draftKey(id),{...s,...delta})
}
export function edit(s:Sheet,delta:Partial<Response>){
  const prior=openSheet(s.id)
  if(!prior||prior.index!==s.index)return
  const questions=prior.questions.map((v,i)=>i===s.index?{...v,...delta}:v)
  return amend(prior.id,{questions})
}
export async function probe(s:Sheet){
  const id=nextProbe(s.questions)
  if(!id)return amend(s.id,{review:true})
  const q=await freshItem({skill:id,slot:'diagnostic'},historyRows())
  if(openSheet(s.id)?.questions.length!==s.questions.length)return false
  return amend(s.id,{questions:JSON.parse(JSON.stringify([...s.questions,response(q)])),index:s.questions.length})
}
function qid(s:Sheet){return s.id+'-'+s.index}
export function gradePractice(s:Sheet){
  const q=s.questions[s.index]
  if(sealed(s.kind)||q.graded||q.reveal||s.finished)return
  const g=validate(q)
  if(g.status==='invalid'||g.status==='unanswered')return g.feedback
  const n=q.tries+1,id=qid(s)
  const a=makeAttempt(id,q.item,q.answer,g,s.kind,q.confidence,q.hints,false,n,undefined,id+'-try-'+n)
  if(edit(s,{tries:n,first:q.first??a,graded:a}))record(a)
}
export function assist(s:Sheet,reveal:boolean){
  const q=s.questions[s.index]
  if(sealed(s.kind)||q.reveal||s.finished)return
  const hints=Math.min(2,q.hints+(reveal?0:1))
  const id=qid(s)
  const event=makeAttempt(id,q.item,q.answer,{correct:false,score:0,status:'unanswered',feedback:reveal?'Opened the solution.':'Used a hint.'},s.kind,q.confidence,hints,reveal,q.tries+1,undefined,id+(reveal?'-solution':'-hint-'+hints))
  if(edit(s,{hints,reveal}))record(event)
}
export function markExplanation(a:Attempt){
  if(a.grade.status!=='unanswered'&&a.grade.status!=='invalid')return
  record({...a,id:a.id+'-opened',at:Date.now(),reveal:true})
}
export function expireAll(now=Date.now()){
  for(const s of unfinished())if(expired(s,now))submit(s.id,now)
}
export async function variant(id:string,index:number){
  const s=openSheet(id)
  if(!s||sealed(s.kind)||s.finished)return false
  const q=s.questions[index]
  const item=await freshItem(q.item,historyRows(),q.item.seed+1)
  const questions=s.questions.map((v,i)=>i===index?JSON.parse(JSON.stringify(response(item))):v)
  return amend(id,{questions,index})
}
