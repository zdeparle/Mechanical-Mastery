// A saved interval is a planning preference. It must never stand in for a
// mark. The question's own scoring rule is used whenever an answer is read.
import {validResponse} from '../entry/validation.js'

const field=/^coursework:[a-z][a-z0-9-]{1,28}:(?:0[1-9]|1[0-4]):recall-[0-9a-f]{12}-(?:[ab]-(draft|hint|opened|answer)|(start))$/
export function fixedRecall(key:string){
  const matches=field.exec(key)
  const part=matches?.[1]??matches?.[2]
  return !!part&&part!=='draft'
}
function integer(value:unknown,min:number,max:number){
  return typeof value==='number'&&Number.isSafeInteger(value)&&value>=min&&value<=max
}
export function validRecall(key:string,v:unknown){
  const matches=field.exec(key)
  const part=matches?.[1]??matches?.[2]
  if(!part)return false
  if(part==='hint')return v===true
  if(!v||typeof v!=='object'||Array.isArray(v))return false
  const fields=v as Record<string,unknown>
  if(part==='draft')return validResponse('draft',fields)
  if(!integer(fields.offset,-840,840))return false
  if(part==='start')return Object.keys(fields).length===3&&integer(fields.from,0,8e15)&&integer(fields.wait,0,1)
  if(part==='opened'){
    return Object.keys(fields).length===3&&integer(fields.from,0,8e15)&&integer(fields.due,-1,92600000)
  }
  const {offset,wait,...reply}=fields
  return (wait===1||wait===7)&&validResponse('answer',reply)
}
