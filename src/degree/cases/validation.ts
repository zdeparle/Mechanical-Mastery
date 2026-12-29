// This module is also used by the sync endpoint. Keep it independent of
// React, the published problem index and the solutions.
type Dict=Record<string,unknown>
function shape(v:unknown,fields:string):v is Dict{
  const keys=fields.split(' ')
  return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k))
}
const flags=(x:unknown,n:number):x is boolean[]=>Array.isArray(x)&&x.length===n&&Array.from(x).every(b=>typeof b==='boolean')
const note=(s:unknown,max:number)=>typeof s==='string'&&s.length<=max
const count=(x:unknown,limit:number):x is number=>typeof x==='number'&&Number.isInteger(x)&&x>=0&&x<=limit
const inputs=(x:unknown,n:number,submitted=false):x is string[]=>Array.isArray(x)&&x.length===n&&
  Array.from(x).every(s=>note(s,100)&&(!submitted||s.trim().length>0))
export function validCase(key:string,v:unknown){
  const part=/^coursework:[a-z][a-z0-9-]{1,28}:(?:07|14):case-[a-f0-9]{12}-(plan|rubric|main[3-5]|transfer[23])$/.exec(key)?.[1]
  if(!part)return false
  if(part==='plan')return note(v,2400)
  if(part==='rubric')return shape(v,'opened checked reflection')&&typeof v.opened==='boolean'&&flags(v.checked,3)
    &&note(v.reflection,4000)&&(v.opened||(!v.checked.some(Boolean)&&v.reflection===''))
  return validStage(Number(part.at(-1)),v)
}
export function validStage(n:number,v:unknown){
  if(!shape(v,'entries argument hints viewed tries first last')||!inputs(v.entries,n)||!note(v.argument,5000)
    ||!flags(v.hints,n)||typeof v.viewed!=='boolean'||!count(v.tries,100000))return false
  if(!v.tries)return v.first===null&&inputs(v.last,0)
  const first=v.first
  if(!shape(first,'entries argument guided correct')||!inputs(first.entries,n,true)||!note(first.argument,5000)
    ||typeof first.guided!=='boolean'||!count(first.correct,n)||!inputs(v.last,n,true))return false
  const original=first.entries
  return v.tries!==1||v.last.every((s,i)=>s===original[i])
}
