import type {Answer,Item} from '../bank/types'
import {inspectFields} from '../bank/grade'

export type EntryIssue={index:number,label:string,message:string}
type ResponseText={item:Item,answer:Answer,unsure:boolean}

// The archive holds 400 characters per field, while the quantity parser
// accepts 100. Give a long paste room to fail visibly. Cutting it off at
// 100 could silently remove a digit, a sign in an exponent or the unit.
export const entryDraftLimit=400
export function lengthIssue(raw?:string){
  if(raw&&raw.length>100)return 'Use at most 100 characters, including the unit.'
}

/** A sealed paper may point at blank fields and invalid syntax. Never
 * show a score, a hint or the result of checking a model or answer key. */
export function reviewEntry({item,answer,unsure}:ResponseText):EntryIssue[]{
  const values=Array.isArray(answer)?answer:[answer]
  if(unsure||values.every(v=>!v.trim()))return []
  if('choices' in item){
    const labels=item.kind==='order'?item.choices.map((_,i)=>'Step '+(i+1)):
      item.kind==='match'?item.left:[]
    if(!labels.length)return []
    const selected=new Set<string>()
    const rows:EntryIssue[]=[]
    for(const [i,label] of labels.entries()){
      const id=values[i]
      if(!id||!item.choices.some(c=>c.id===id))rows.push({index:i,label,message:'Choose an entry.'})
      else if(selected.has(id))rows.push({index:i,label,message:'This choice is used twice. Use each entry once.'})
      else selected.add(id)
    }
    return rows
  }
  return inspectFields(item,answer).map(i=>{
    const field=item.kind==='vector'?item.fields[i]:item.kind==='design'?item.controls[i]:item.field
    const unit=field.unit?' '+field.unit:''
    const label=item.kind==='sketch'?item.xLabel+' = '+item.xs[i]+' · '+field.label:field.label
    const length=lengthIssue(values[i])
    if(length)return {index:i,label,message:length}
    const missing=!values[i]?.trim()
    const range=field.min!==undefined&&field.max!==undefined?' from '+field.min+' to '+field.max:
      field.min!==undefined?' no lower than '+field.min:field.max!==undefined?' no higher than '+field.max:''
    const step='step' in field?' in steps of '+field.step+unit:''
    const bound=range?range+unit+step:field.unit?' in '+field.unit:''
    const whole=field.unit==='counts'||field.unit==='bolts'
    const message=(missing?'Fill in this field. ':'Check the entry. ')+(whole?'Use a whole number':'Use a number')+bound+'.'
    return {index:i,label,message}
  })
}

export const issueText=(issues:EntryIssue[])=>issues.map(row=>row.label+' · '+row.message).join(' ')
