import {validStage} from '../cases/validation.js'

// This small schema is shared by offline imports and by the account endpoint.
// Neither needs to load a course, its solution or a React component.
const slot=/^termreview:[1-8]:[a-f0-9]{12}:(plan|rubric|extension|[ab][3-5](?:-(?:first|help|open))?)$/
const text=(s:unknown,n:number):s is string=>typeof s==='string'&&s.length<=n
const shape=(o:unknown,keys:string[]):o is Record<string,unknown>=>!!o&&typeof o==='object'&&!Array.isArray(o)&&
  Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k))

export function fixedTermReview(key:string){
  return key.startsWith('termreview:')&&slot.test(key)&&/-(?:first|help|open)$/.test(key)
}

export function validTermReview(key:string,v:unknown):boolean{
  const part=slot.exec(key)?.[1]
  if(!part)return false
  if(v===null)return !fixedTermReview(key)
  if(part==='plan'||part==='extension')return text(v,2400)
  if(part==='rubric')return shape(v,['checked','opened','reflection'])&&typeof v.opened==='boolean'&&
    text(v.reflection,4000)&&Array.isArray(v.checked)&&v.checked.length===3&&Array.from(v.checked).every(x=>typeof x==='boolean')&&
    (v.opened||(!v.checked.some(Boolean)&&!v.reflection))
  const n=Number(part[1])
  if(part.endsWith('-help')||part.endsWith('-open'))return v===true
  if(part.endsWith('-first')){
    return shape(v,['entries','argument','guided','correct'])&&text(v.argument,5000)&&!!v.argument.trim()&&
      typeof v.guided==='boolean'&&typeof v.correct==='number'&&Number.isInteger(v.correct)&&v.correct>=0&&v.correct<=n&&
      Array.isArray(v.entries)&&v.entries.length===n&&Array.from(v.entries).every(s=>text(s,100)&&!!s.trim())
  }
  return validStage(n,v)&&shape(v,['entries','argument','hints','viewed','tries','first','last'])&&
    (!v.first||validTermReview(key+'-first',v.first))
}
