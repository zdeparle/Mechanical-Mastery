import {exactKey,instruction,readQuantity} from './discrete'
import type {Exercise} from './types'

export type Work={
  entry:string, tries:number, help:boolean, reveal:boolean, first:'open'|'met'|'miss'|'guided',
  /** The text last checked. Editing never changes that evidence. */
  submitted:string
}
export const fresh:Work={entry:'',tries:0,help:false,reveal:false,first:'open',submitted:''}
export type Check={state:'invalid'|'correct'|'miss',note:string}

// Roundoff follows the quantity scale. A fixed floor near 1e-15 would
// accept zero for a nonzero photon energy or charge expressed in SI.
function close(value:number,target:number,limits:{abs:number,rel:number}){
  const tolerance=Math.max(limits.abs,Math.abs(target)*limits.rel)
  const rounding=8*Number.EPSILON*Math.max(Math.abs(target),Math.abs(value),tolerance)
  return Math.abs(value-target)<=tolerance+rounding
}
export function studyNumber(value:number,significant=10){
  if(!Number.isFinite(value))throw RangeError('A course quantity must be finite')
  return Number(value.toPrecision(significant)).toString().replace(/^-/, '−')
}

export function answerGuide(q:Extract<Exercise,{kind:'number'}>){
  if(q.discrete)return instruction(q)
  const unit=q.unit?' '+q.unit:''
  const rel=q.rel?' or '+studyNumber(q.rel*100,5)+'%, whichever is larger':''
  return 'Tolerance ±'+studyNumber(q.abs,6)+unit+rel+'.'+(q.unit?' A bare value uses '+q.unit+'.':'')
}

export function evaluate(task:Exercise,answer:string):Check{
  if(!answer.trim())return {state:'invalid',note:task.kind==='number'?'Enter a value.':'Choose an answer.'}
  if(task.kind==='choice'){
    if(!task.options[Number(answer)]||!/^\d+$/.test(answer))return {state:'invalid',note:'Choose one of the available answers.'}
    return {state:Number(answer)===task.correct?'correct':'miss',note:task.options[Number(answer)].feedback}
  }
  const parsed=readQuantity(task,answer)
  if('error' in parsed)return {state:'invalid',note:parsed.error}
  const tolerance={abs:task.abs,rel:task.rel??0}
  if(task.discrete?parsed.whole===exactKey(task):close(parsed.value,task.value,tolerance))return {state:'correct',note:task.check}
  const slip=task.slips?.find(s=>close(parsed.value,s.value,tolerance))
  if(parsed.whole===null&&!slip)return {state:'miss',note:instruction(task)+' Check the last complete increment before rounding.'}
  return {state:'miss',note:slip?.feedback??'Check the givens and your units. You can try again before reading the solution.'}
}

export function record(work:Work,result:Check,guided=false):Work{
  if(result.state==='invalid'||work.entry===work.submitted)return work
  const first=work.first!=='open'?work.first:guided||work.help||work.reveal?'guided':result.state==='correct'?'met':'miss'
  return {...work,first,tries:work.tries+1,submitted:work.entry}
}

export const workbookKey=(course:string,week:string,part:string)=>'coursework:'+course+':'+week+':'+part
export type WeekEntry={
  course:string,id:string,title:string,question:string,examples:number,
  former?:Record<number,string[]>,problems:string[],read:()=>Promise<import('./types').Week>
}
export const problemKey=(row:WeekEntry,i:number)=>workbookKey(row.course,row.id,'q'+(i+1)+'-'+row.problems[i])
