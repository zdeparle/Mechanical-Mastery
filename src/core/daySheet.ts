import {ongoing,todayKey,todayRoute,updateTask,type Today} from './daily'
import {draftKey,openSheet} from './cards'
import {assemble,type Plan,type Sheet} from './sheets'
import {historyRows} from './shelf'
import {uid,vault} from './vault'

const origin=(p:Today,i:number)=>todayRoute(p.id)+'&step='+i
export function ownsTask(plan:Today,index:number,sheet:Sheet){
  const step=plan.tasks[index]
  if(!step||step.kind==='trial'||sheet.deadline!==0||sheet.returnTo!==todayRoute(plan.id)||sheet.origin!==origin(plan,index))return false
  if(step.kind==='recall'?sheet.kind!=='transfer'&&sheet.kind!=='review':sheet.kind!==(step.kind==='quiz'?'lesson':'mix'))return false
  return sheet.questions.length>0&&sheet.questions.every(q=>step.skills.includes(q.item.skill))
}
export function sameTask(base:Today,current:Today|undefined,index:number):current is Today{
  if(!current||base.id!==current.id||base.created!==current.created||current.finished||index<0||
    ongoing(current)!==index||ongoing(base)!==index)return false
  const a=base.tasks[index],b=current.tasks[index]
  return a.kind!=='trial'&&a.kind===b.kind&&a.skills.join('/')===b.skills.join('/')&&a.slots?.join('/')===b.slots?.join('/')
}
export function taskSheet(plan:Today,index:number){
  const key=plan.tasks[index]?.sheet
  const sheet=key?openSheet(key):undefined
  return sheet&&ownsTask(plan,index,sheet)?sheet:undefined
}
export async function openDaySheet(base:Today,plan:Plan){
  const scope=vault.scope,index=ongoing(base),key=todayKey(base.id)
  if(index<0||plan.timed||base.tasks[index].kind==='trial')return
  const current=()=>{
    const p=vault.get<Today>(key)
    return vault.scope===scope&&sameTask(base,p,index)?p:undefined
  }
  if(!current())return
  // Loading the chapter can take time. No lock is held during network I/O.
  const candidate=await assemble({...plan,origin:origin(base,index),returnTo:todayRoute(base.id)},historyRows(),uid())
  if(!ownsTask(base,index,candidate))throw Error('The questions do not belong to this step.')
  const commit=async()=>{
    if(vault.scope!==scope)return
    await vault.refreshDraft(key)
    const active=current()
    if(!active)return
    const linked=active.tasks[index].sheet
    if(linked){
      await vault.refreshDraft(draftKey(linked))
    }else{
      // A tab might have closed between storing the questions and linking
      // the plan. Recover that sheet, including any answers, before issuing one.
      const saved=vault.list<Sheet>('sheet:').find(s=>s.value&&ownsTask(active,index,s.value))?.value
      const sheet=saved??candidate
      if(!saved&&!vault.put(draftKey(sheet.id),sheet))throw Error('The questions could not be saved.')
      if(!vault.put(key,updateTask(active,index,{sheet:sheet.id})))throw Error('The plan could not be saved.')
      await vault.flush()
    }
    const next=current()
    if(next)return taskSheet(next,index)
  }
  if(typeof navigator!=='undefined'&&navigator.locks){
    return navigator.locks.request('mm2:'+scope+':'+key+':'+index,commit)
  }
  return commit()
}
