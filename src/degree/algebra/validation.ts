/** The first hand-in and opening help are immutable events. The last
 * hand-in and both drafts may change without rewriting those events. */
const name=/^coursework:[a-z][a-z0-9-]{1,28}:(?:0[1-9]|1[0-4]):formula-[a-f0-9]{12}-(input|notes|hint|solution|first|last)$/
export const formulaLength=144
export function fixedFormula(key:string){
  const kind=name.exec(key)?.[1]
  return kind==='first'||kind==='hint'||kind==='solution'
}
export function validFormula(key:string,value:unknown){
  const kind=name.exec(key)?.[1]
  if(!kind)return false
  if(kind==='hint'||kind==='solution')return value===true
  if(kind==='input'||kind==='notes')return typeof value==='string'&&value.length<=(kind==='notes'?2400:formulaLength)
  if(!value||typeof value!=='object'||Array.isArray(value))return false
  const {entry,correct,guided}=value as Record<string,unknown>
  return Object.keys(value).length===3&&typeof entry==='string'&&entry.length<=formulaLength&&!!entry.trim()
    &&typeof correct==='boolean'&&typeof guided==='boolean'
}
