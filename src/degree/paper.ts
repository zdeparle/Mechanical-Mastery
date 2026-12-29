import type {Confidence} from '../core/study'
import type {Assessment,Exercise} from './types'
import {parseQuantity} from '../bank/units'
import {evaluate,type Check} from './mark'

export type Publication={
  course:string,id:string,edition:string,title:string,minutes:number,length:number,current:boolean
  read:()=>Promise<Assessment>
}
export type ScriptRow={entry:string,notes:string,flag:boolean,confidence:Confidence}
export type Script={
  id:string,course:string,form:string,edition:string,minutes:number,
  started:number,deadline:number,observed:number,finished:number,index:number,review:boolean,
  rows:ScriptRow[]
}
export const paperKey=(id:string)=>'coursepaper:'+id
export const handInKey=(id:string)=>'coursegrade:'+id
export const examLink=(course:string,id:string,run?:string)=>'/courses/'+course+'/'+id+(run?'?paper='+run:'')
export const resume=(s:Script)=>examLink(s.course,s.form,s.id)
export function begin(p:Publication,id:string,timed:boolean,at:number):Script{
  return {id,course:p.course,form:p.id,edition:p.edition,minutes:p.minutes,
    started:at,deadline:timed?at+p.minutes*60000:0,observed:at,finished:0,index:0,review:false,
    rows:Array.from({length:p.length},()=>({entry:'',notes:'',flag:false,confidence:''}))}
}
export const due=(script:Script,now:number)=>!!script.deadline&&now>=script.deadline
export const sealedAt=(script:Script,now:number)=>{
  if(script.finished)return script
  const at=Math.max(script.observed,script.started,now)
  const finished=due(script,at)?script.deadline:at
  return {...script,review:false,finished,observed:finished}
}
/** During review the checker may use only the field type, available choices and units. */
export function syntax(task:Exercise,entry:string):string{
  if(!entry.trim())return ''
  if(task.kind==='choice')return task.options.some((_,i)=>entry===String(i))?'':'Choose an available option.'
  const parsed=parseQuantity(entry,task.unit)
  return 'error' in parsed?parsed.error:''
}
export const answerLabel=(task:Exercise,value:string)=>
  !value.trim()?'Unanswered':task.kind==='choice'?task.options[Number(value)]?.text??'Invalid selection':value
export function resultFor(script:Script,exam:Assessment){
  if(!script.finished||script.form!==exam.id||script.rows.length!==exam.questions.length)throw Error('Wait for a matching, submitted paper.')
  const marks=exam.questions.map(({task,week},i)=>{
    const row=script.rows[i]
    const mark:Check|{state:'empty',note:string}=row.entry.trim()?evaluate(task,row.entry):{state:'empty',note:'You left this question open.'}
    const correct=mark.state==='correct'
    return {task,week,row,mark,correct,uncertain:correct&&row.confidence==='guess',surprise:!correct&&mark.state==='miss'&&row.confidence==='sure'}
  })
  const targets=[...new Set([
    ...marks.filter(r=>r.surprise),...marks.filter(r=>!r.correct),...marks.filter(r=>r.uncertain)
  ].map(r=>r.week))]
  const weeks=[...new Set(marks.map(r=>r.week))].sort().map(week=>{
    const group=marks.filter(r=>r.week===week)
    return {week,right:group.filter(r=>r.correct).length,total:group.length}
  })
  return {marks,weeks,targets,right:marks.filter(r=>r.correct).length,empty:marks.filter(r=>r.mark.state==='empty').length,
    mistakes:marks.filter(r=>r.surprise).length,guesses:marks.filter(r=>r.uncertain).length}
}
