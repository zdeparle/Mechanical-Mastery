// Two decisions in a worked example. A skipped decision has a null
// choice, distinct from a deleted draft. Only the draft is editable.
const field=/^coursework:[a-z][a-z0-9-]{1,28}:(?:0[1-9]|1[0-4]):example-[a-f0-9]{12}-(start|pause)-(draft|response)$/
export function fixedExample(key:string){return field.exec(key)?.[2]==='response'}
export function validExample(key:string,v:unknown){
  const type=field.exec(key)?.[2]
  if(!type)return false
  const option=(n:unknown)=>n===0||n===1||n===2
  if(type==='draft')return option(v)
  if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).length!==1)return false
  const {choice}=v as {choice?:unknown}
  return choice===null||option(choice)
}
