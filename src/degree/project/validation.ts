// Keep this file usable by both the account transport and the local vault.
import {validAssembly} from './assembly/validation.js'
type Dict=Record<string,unknown>
function strings(v:unknown,limits:Record<string,number>):v is Record<string,string>{
  if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).length!==Object.keys(limits).length)return false
  return Object.entries(limits).every(([key,n])=>{
    const x=(v as Dict)[key]
    return typeof x==='string'&&x.length<=n
  })
}
export function validDesignNote(key:string,v:unknown){
  if(key.includes(':design-ax1-'))return validAssembly(key,v)
  if(/^coursework:capstone[12]:(?:0[1-9]|1[0-4]):design-log$/.test(key)){
    return strings(v,{version:80,decision:2200,basis:2500,next:1500,tags:7})&&/^[01]{7}$/.test(v.tags)
  }
  const type=/^coursework:capstone2:14:design-(D1|B1|B2|B3|own)-(R[1-7]|review)$/.exec(key)?.[2]
  if(!type)return false
  if(type==='review')return strings(v,{recommendation:4000,objection:2500,reply:2500,action:2500})
  return strings(v,{source:480,condition:650,value:100,second:100,bound:100,extra:100,coverage:7,claim:9,reason:2600,next:1500})&&
    ['','yes','no'].includes(v.coverage)&&['','supported','open','failed','missing'].includes(v.claim)
}
