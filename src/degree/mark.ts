import {quantityParts} from '../bank/units'
import {drawingLimit,specifiedLimit,exactKey,instruction,readQuantity} from './discrete'
import {wordEntry,wordHint} from './unitWords'
import type {Exercise} from './types'

export type Work={
  entry:string, tries:number, help:boolean, reveal:boolean, first:'open'|'met'|'miss'|'guided',
  /** The text last checked. Editing never changes that evidence. */
  submitted:string
  /** Checking time stays fixed when only the draft, hint or disclosure changes. */
  checkedAt?:number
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

/** The text a learner can copy from a worked answer. Exercise this exact
 * rounding and notation against the marker, including archived papers. */
export function printedResult(q:Exercise,significant=10){
  if(q.kind==='choice')return q.options[q.correct].text
  return studyNumber(q.value,significant)+(q.unit?' '+q.unit:'')
}

export function answerGuide(q:Extract<Exercise,{kind:'number'}>){
  const words=wordHint(q)
  if(q.discrete)return instruction(q)+words
  if(q.context==='specified limit')return 'Use the stated inputs to give the exact value'+(q.unit?' in '+q.unit:' as a ratio')+'. For a repeating unit conversion, keep at least 12 significant digits.'+words
  if(q.context==='length limit')return 'Use the stated inputs to give the exact limit in '+q.unit+'. For a repeating unit conversion, keep at least 12 significant digits.'+words
  const unit=q.unit?' '+q.unit:''
  const rel=q.rel?' or '+studyNumber(q.rel*100,5)+'%, whichever is larger':''
  const note=q.context==='nonperiodic rate'?' Use reciprocal time units such as 1/s or 1/min.':
    q.context==='length ratio'?' You can also use mm/m or μm/m.':
    q.context==='revolutions'?' You can also use degrees or radians.':''
  const tolerance=q.abs===0&&!q.rel?'Give the exact result.':'Tolerance ±'+studyNumber(q.abs,6)+unit+rel+'.'
  return tolerance+(q.unit?' A bare value uses '+q.unit+'.':'')+note+words
}

/** A conversion shown only after a check. Pass the submitted text, never a
 * live draft. The unit scale depends on the field, not the answer key. */
export function convertedReading(task:Exercise,answer:string){
  if(task.kind!=='number')return
  const parts=quantityParts(answer)
  if('error' in parts||!parts.suffix||parts.suffix===task.unit)return
  const input=readQuantity(task,answer)
  if('error' in input)return
  const zero=readQuantity(task,'0 '+parts.suffix)
  const one=readQuantity(task,'1 '+parts.suffix)
  if('error' in zero||'error' in one||zero.value===0&&one.value===1)return
  const label=(n:number)=>studyNumber(n,12)+(task.unit?' '+task.unit:' as a ratio')
  let per='0 '+parts.suffix+' ≈ '+label(zero.value)+'.'
  if(zero.value===0&&one.value>0){
    const factor=one.value<1?1/one.value:one.value
    const rounded=Number(factor.toPrecision(10))
    const approx=Math.abs(factor-rounded)>factor*8*Number.EPSILON?'about ':''
    per='To convert '+parts.suffix+' to '+(task.unit||'a ratio')+', '+
      (one.value<1?'divide':'multiply')+' by '+approx+studyNumber(factor)+'.'
  }
  // A rounded representation could make an off-grid input look exact.
  if(input.whole===null||task.context==='length limit'||task.context==='specified limit')return {per}
  return {per,reading:label(input.value)}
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
  const correct=task.discrete?parsed.whole===exactKey(task):
    task.context==='specified limit'?specifiedLimit(wordEntry(task,answer),task.value,task.unit):
    task.context==='length limit'?drawingLimit(wordEntry(task,answer),task.value,task.unit):close(parsed.value,task.value,tolerance)
  if(correct)return {state:'correct',note:task.check}
  // A diagnostic value can be a repeating decimal even when the specified
  // limit is exact. It can select feedback only after the answer missed.
  const diagnostic=task.context==='length limit'||task.context==='specified limit'?{abs:0,rel:5e-12}:tolerance
  const slip=task.slips?.find(s=>close(parsed.value,s.value,diagnostic))
  if(!slip&&task.limitFeedback){
    // Two different decimals can round to the same binary value. Never
    // infer a physical direction when they cannot be distinguished here.
    if(close(parsed.value,task.value,{abs:0,rel:0}))return {state:'miss',note:'Check the last digit you entered. Use the exact decimal in the requested unit. For a repeating conversion, keep at least twelve significant digits.'}
    // A signed clearance may itself be negative. Compare in the signed coordinate.
    if(parsed.value>0||task.value<=0)return {state:'miss',note:parsed.value<task.value?task.limitFeedback.below:task.limitFeedback.above}
    if(task.value>0)return {state:'miss',note:'Check whether zero or a negative value can meet the stated conditions. Start with a positive trial value and test the limiting case.'}
  }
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
  course:string,id:string,title:string,question:string,examples:number,onPaper?:string,
  former?:Record<number,string[]>,problems:string[],read:()=>Promise<import('./types').Week>
}
export const problemKey=(row:WeekEntry,i:number)=>workbookKey(row.course,row.id,'q'+(i+1)+'-'+row.problems[i])
