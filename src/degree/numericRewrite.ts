import {readQuantity} from './discrete'
import type {Exercise} from './types'

// This helper never sees a correct value, tolerance or a student's score.
// It proposes an edit only after the existing field rejects a notation.
export type NumberField=Pick<Extract<Exercise,{kind:'number'}>,'unit'|'unitWords'|'context'|'discrete'>
export type Rewrite={entry:string,why:'decimal comma'|'grouping'|'fraction'|'rounded fraction'}

// Integer long division keeps terminating decimals exact. For a repeating
// decimal, offer a visibly rounded option only on approximate fields.
function quotient(top:string,bottom:string,exact:boolean){
  const n=BigInt(top),d=BigInt(bottom)
  if(d===0n)return
  let remainder=n%d
  const whole=String(n/d)
  if(!remainder)return {value:whole,rounded:false}
  let digits=''
  while(remainder&&digits.length<64){
    remainder*=10n
    digits+=String(remainder/d)
    remainder%=d
  }
  if(!remainder)return {value:whole+'.'+digits,rounded:false}
  if(exact||n>1_000_000_000n||d>1_000_000_000n)return
  return {value:(Number(n)/Number(d)).toPrecision(15),rounded:true}
}

export function proposedEntries(field:NumberField,source:string):Rewrite[]{
  if(!source.trim()||source.length>100||!('error' in readQuantity(field,source)))return []
  const out:Rewrite[]=[]
  const raw=source.trim().replace(/−/gu,'-')
  const add=(entry:string,why:Rewrite['why'])=>{
    if(entry.length>100||out.some(p=>p.entry===entry))return
    const proposed=readQuantity(field,entry)
    if('error' in proposed||proposed.whole===null)return
    out.push({entry,why})
  }
  // A unit, if present, follows a space. Do not guess the scope of a slash
  // in a compound unit or take a mixed number for a fraction.
  const frac=/^([+-]?)(\d{1,18})\s*[/⁄]\s*(\d{1,18})(?:\s+([^\d\s+.,-].*))?$/u.exec(raw)
  if(frac){
    const fixed=!!field.discrete||field.context==='length limit'||field.context==='specified limit'
    const value=quotient(frac[2],frac[3],fixed)
    if(value)add(frac[1]+value.value+(frac[4]?' '+frac[4]:''),value.rounded?'rounded fraction':'fraction')
    return out
  }
  const prefix=field.unit.startsWith('USD')?raw.match(/^[+-]?(?:US\$|USD|\$)\s*/u)?.[0]??'':''
  const body=raw.slice(prefix.length)
  const offer=(pattern:RegExp,remove?:RegExp)=>{
    const token=body.match(pattern)?.[0]
    if(!token)return
    const rest=body.slice(token.length)
    if(/^[.,\d]/u.test(rest))return
    const number=remove?token.replace(remove,''):token
    add(prefix+number.replace(',','.')+rest,remove?'grouping':'decimal comma')
  }
  // Offer *both* readings of 1,250. A choice replaces the text and still
  // requires the learner to check it, or submit their paper, independently.
  offer(/^[+-]?\d*,\d+(?:e[+-]?\d+)?/iu)
  offer(/^[+-]?[1-9]\d{0,2}(?:,\d{3})+(?:\.\d+)?(?:e[+-]?\d+)?/iu,/,/gu)
  offer(/^[+-]?[1-9]\d{0,2}(?:\.\d{3})+(?:,\d+)?(?:e[+-]?\d+)?/iu,/\./gu)
  offer(/^[+-]?[1-9]\d{0,2}(?:[ \u00a0\u2009\u202f]\d{3})+(?:[.,]\d+)?(?:e[+-]?\d+)?/iu,/[ \u00a0\u2009\u202f]/gu)
  return out
}
