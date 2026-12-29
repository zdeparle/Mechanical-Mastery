import {vault,uid} from '../core/vault'
import {testClock} from '../core/testTime'
import {begin,due,pendingOrder,paperKey,handInKey,sealedAt,type Publication,type Script,type ScriptRow} from './paper'

export function startPaper(pub:Publication,timed:boolean){
  const paper=begin(pub,uid(),timed,Date.now())
  return vault.put(paperKey(paper.id),paper)?paper:undefined
}
export function handIn(id:string,at?:number){
  const previous=vault.get<Script>(handInKey(id))
  if(previous)return previous
  const open=vault.get<Script>(paperKey(id))
  if(!open)return
  const closed=sealedAt(open,at??testClock(open))
  if(!vault.put(handInKey(id),closed))return vault.get<Script>(handInKey(id))
  vault.put(paperKey(id),null)
  return closed
}
/** Re-read the paper at every input. Changes to another answer from a
 * second tab must survive, even if the two tabs show different items. */
export function revise(id:string,delta:{index?:number,review?:boolean,atRow?:number,patch?:Partial<ScriptRow>}){
  const old=vault.get<Script>(paperKey(id))
  if(!old||old.finished||vault.entry(handInKey(id)))return false
  const now=testClock(old)
  if(due(old,now)){handIn(id,now);return false}
  const {index,review,atRow,patch}=delta
  const rows=patch?old.rows.map((v,i)=>i===atRow?{...v,...patch}:v):old.rows
  return vault.put(paperKey(id),{...old,observed:Math.max(old.observed,now),index:index??old.index,review:review??old.review,rows})
}
export function expirePapers(){
  for(const {value:p} of vault.list<Script>('coursepaper:')){
    if(!p||!p.deadline||p.finished||vault.entry(handInKey(p.id)))continue
    const now=testClock(p)
    if(due(p,now))handIn(p.id,now)
  }
}
export function history(course?:string){
  const finished=vault.list<Script>('coursegrade:').map(r=>r.value!).filter(p=>!course||p.course===course)
  const active=vault.list<Script>('coursepaper:').map(r=>r.value!).filter(p=>(!course||p.course===course)&&!p.finished&&!vault.entry(handInKey(p.id)))
  return {finished:finished.sort((a,b)=>b.finished-a.finished),active:active.sort(pendingOrder)}
}
