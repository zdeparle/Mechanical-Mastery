import {href} from '../catalog'
import {evaluate,workbookKey} from '../mark'
import type {Exercise} from '../types'
import type {Entry} from './types'

export type SubjectCheck={
  course:string,skills:{title:string,edition:string}[],read:()=>Promise<Entry[]>
}
export type Stage='initial'|'followup'
export type Draft={entry:string,confidence:''|'sure'|'unsure'}
export type Response=Draft&{skipped:boolean,helped:boolean}
export const blank:Draft={entry:'',confidence:''}

export const entryPath=(course:string)=>href(course,'readiness')
export function entryLink(course:string,index:number,stage:Stage='initial'){
  return entryPath(course)+'?skill='+(index+1)+(stage==='followup'?'&try=2':'')+'#check'
}
export function entryKey(row:SubjectCheck,index:number,stage:Stage,part:'draft'|'hint'|'answer'){
  return workbookKey(row.course,'01','entry-'+row.skills[index].edition+'-'+stage+'-'+part)
}
export function recordResponse(task:Exercise,draft:Draft,helped:boolean,skip=false):Response|undefined{
  if(skip)return {...blank,skipped:true,helped}
  if(evaluate(task,draft.entry).state!=='invalid')return {...draft,helped,skipped:false}
}

export type Outcome='open'|'skip'|'invalid'|'miss'|'guided'|'uncertain'|'correct'
export function outcome(task:Exercise,r?:Response):Outcome{
  if(!r)return 'open'
  if(r.skipped)return 'skip'
  const result=evaluate(task,r.entry)
  if(result.state!=='correct')return result.state
  return r.helped?'guided':r.confidence==='unsure'?'uncertain':'correct'
}
export const descriptions:Record<Outcome,string>={
  open:'Untried',skip:'Skipped',invalid:'Answer unreadable',miss:'Incorrect',
  guided:'Correct with a hint',uncertain:'Correct, marked unsure',correct:'Correct without a hint'
}
export function formatAnswer(task:Exercise,r:Response){
  if(r.skipped)return 'Skipped'
  if(task.kind==='choice')return task.options[Number(r.entry)]?.text??'No matching choice'
  return r.entry+((task.unit&&/^[\s0-9eE+−.\-]+$/.test(r.entry))?' '+task.unit:'')
}
export function recommendation(first:Outcome,second:Outcome,confident=false){
  if(first==='open')return 'Try the opening question or go straight to the course.'
  if(second==='correct')return first==='correct'?'Both questions worked out. Apply the same idea in the course.':'You solved the follow-up. Check again in a few days without the worked steps.'
  if(second!=='open')return second==='guided'||second==='uncertain'
    ?'Rebuild the follow-up from a blank page tomorrow. Write down why the method applies.'
    :'Read the linked lesson, then return to the worked example and explain the step that changed your answer.'
  if(first==='correct')return 'Move on when you’re ready. The follow-up tests this skill in a different problem.'
  if(first==='miss'&&confident)return 'You felt sure. Compare your assumption with the solution before trying the follow-up.'
  if(first==='uncertain'||first==='guided')return 'Explain the method in your own words, then try the follow-up without a hint.'
  return 'Work through the refresher, then try the follow-up with the example closed.'
}
export type Report={
  entry:Entry,first?:Response,second?:Response,initial:Outcome,followup:Outcome,advice:string
}
export function report(entry:Entry,first?:Response,second?:Response):Report{
  // Synced records can arrive in either order. Do not count an orphan answer.
  const initial=outcome(entry.checks[0],first)
  const followup=outcome(entry.checks[1],first?second:undefined)
  return {entry,first,second:first?second:undefined,initial,followup,advice:recommendation(initial,followup,first?.confidence==='sure')}
}
export function studyPlan(title:string,rows:Report[],assignment?:typeof import('./assignment').assignmentFor){
  const lines=[title,'Prerequisite check','A small sample for planning. Follow-ups and first attempts are separate.','']
  rows.forEach(({entry,first,second,initial,followup,advice},i)=>{
    lines.push((i+1)+'. '+entry.skill)
    for(const [j,r] of [first,second].entries()){
      if(!r)continue
      const q=entry.checks[j]
      lines.push((j?'Follow-up':'First question')+' · '+descriptions[j?followup:initial],q.prompt,
        'My response — '+formatAnswer(q,r))
      if(r.confidence)lines.push(r.confidence==='sure'?'Felt sure':'Felt unsure')
      if(r.helped)lines.push('Hint opened')
    }
    lines.push(advice)
    if(first){
      for(const item of entry.repair.preparation??[]){
        if(item.opening)lines.push('Warm-up · '+item.title+' · '+item.opening.path)
      }
      lines.push((entry.repair.related??'Review · '+entry.repair.title)+' · '+entry.repair.url)
    }
    const reading=first&&assignment?.(entry.repair.url)
    if(reading)lines.push(reading.week,reading.text+' · '+reading.pdf,reading.href)
    lines.push('')
  })
  return lines.join('\n')
}
