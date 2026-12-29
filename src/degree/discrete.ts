import {parseQuantity,quantityParts,unitDetails} from '../bank/units'
import type {DiscreteRule,Exercise} from './types'

type Numeric=Extract<Exercise,{kind:'number'}>
type Field=Pick<Numeric,'unit'|'discrete'>
type Reading={value:number,whole?:bigint|null}|{error:string}

/** Keep authors' counts distinct from ratios and from other counted objects. */
export function discrete(question:Numeric,rule:DiscreteRule):Numeric{
  return {...question,abs:0,rel:undefined,discrete:rule}
}

type Scale={numerator:number,denominator:number}
function scale(rule:DiscreteRule,target:string,suffix:string):Scale|undefined{
  const name=suffix.replace(/\s+/gu,' ')
  if(typeof rule==='object'){
    const match=rule.count.some(word=>word.toLowerCase()===name.toLowerCase())
    if(!name||name===target||match||target==='count'&&name==='counts')return {numerator:1,denominator:1}
  }else if(rule==='millions'){
    if(!name||name==='Msamples'||/^million samples?$/iu.test(name))return {numerator:1e6,denominator:1}
    if(/^samples?$/iu.test(name))return {numerator:1,denominator:1}
  }else if(rule==='ratio'){
    if(!name||name==='ratio')return {numerator:1,denominator:1}
    if(name==='%'||name==='percent')return {numerator:1,denominator:100}
  }else{
    const u=unitDetails(name||target)
    if(!u)return
    if(rule==='bytes'&&u.dimension==='data size')return {numerator:u.scale,denominator:8}
    if(rule==='seconds'&&u.dimension==='time')return u.scale<1
      ?{numerator:1,denominator:Math.round(1/u.scale)}:{numerator:u.scale,denominator:1}
  }
}

/** Convert the submitted decimal before rounding to binary floating point.
 * The shared parser bounds nonzero values and the length of the coefficient.
 * Zero has no such exponent bound, so short-circuit it before exponentiation. */
function native(literal:string,by:Scale){
  const [decimal,power='0']=literal.toLowerCase().split('e')
  const digits=BigInt(decimal.replace('.',''))
  if(!digits)return 0n
  const places=(decimal.split('.')[1]?.length??0)-Number(power)
  const n=digits*BigInt(by.numerator)*10n**BigInt(Math.max(-places,0))
  const d=BigInt(by.denominator)*10n**BigInt(Math.max(places,0))
  return n%d===0n?n/d:null
}

export function instruction({unit,discrete:rule}:Field){
  if(!rule)return ''
  if(typeof rule==='object')return 'Enter an exact integer, alone or with the unit “'+rule.count[rule.count.length>1?1:0]+'”.'
  if(rule==='millions')return 'Give an exact sample count. A bare value means millions of samples.'
  if(rule==='ratio')return 'Enter an exact integer ratio or its equivalent percentage.'
  return (rule==='bytes'?'Give the exact number of bytes.':'Give the exact time in whole seconds.')+' A bare value uses '+unit+'.'
}

/** Exam preflight may inspect only the public field, never the solution. */
export function readQuantity(field:Field,raw:string):Reading{
  if(!field.discrete)return parseQuantity(raw,field.unit)
  const parts=quantityParts(raw)
  if('error' in parts)return parts
  const by=scale(field.discrete,field.unit,parts.suffix)
  if(!by)return {error:'Check the unit. '+instruction(field)}
  const base=scale(field.discrete,field.unit,'')!
  const value=parts.given*((by.numerator*base.denominator)/(by.denominator*base.numerator))
  if(!Number.isFinite(value)||value===0&&parts.given!==0)return {error:'This value is outside the supported range.'}
  return {value,whole:native(parts.literal,by)}
}

export function exactKey(question:Numeric){
  if(!question.discrete)throw Error('An exact question needs a reporting rule.')
  const by=scale(question.discrete,question.unit,'')
  const key=by&&native(String(question.value),by)
  if(key==null)throw Error('The solution is off the requested grid for '+question.label)
  return key
}
