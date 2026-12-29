import {grade,type Item,type Answer} from '../../src/bank'
import {DAY,dayAt,evidenceFor,type Activity,type Attempt,type Confidence} from '../../src/core/study'

const start=Date.UTC(2026,1,10,12)
export const at=(d:number)=>start+d*DAY
export const clock=(day=10)=>({now:()=>at(day),day:(t:number)=>dayAt(t,0)})
export const record=(rows:Attempt[],day=10)=>evidenceFor(rows,[],clock(day))

let counter=0
type Options={
  answer?:Answer
  error?:string|number
  confidence?:Confidence
  hints?:number
  reveal?:boolean
  unsure?:boolean
  question?:string
  tries?:number
  prior?:Attempt['prior']
  activity?:Activity
  session?:string
}
export function answer(item:Item,d:number,opts:Options={}):Attempt {
  const id='record-'+(++counter)
  const {error}=opts
  const wrong=typeof error==='number'?item.errors[error]:item.errors.find(e=>e.pattern===error)
  if (error!==undefined&&!wrong)throw Error('Missing example '+item.id+' '+String(error))
  const value=opts.answer??(opts.reveal||opts.unsure?'':error!==undefined?wrong!.answer:item.key)
  const activity=opts.activity??(item.slot==='diagnostic'?'placement':item.slot==='exam'?'cumulative':
    item.slot==='test1'||item.slot==='test2'?'chapter':item.slot==='transfer'?'transfer':'lesson')
  const a:Attempt={id,question:opts.question??id,at:at(d),day:dayAt(at(d),0),session:opts.session??'s-'+Math.floor(d),
    activity,item,answer:value,hints:opts.hints??0,reveal:!!opts.reveal,unsure:opts.unsure,try:opts.tries??1,
    prior:opts.prior,confidence:opts.confidence??'maybe',grade:grade(item,value)}
  return JSON.parse(JSON.stringify(a))
}
