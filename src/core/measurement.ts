import {convertQuantity,parseQuantity,quantityParts,unitChoices,unitDetails} from '../bank/units'
import type {Control,Metric} from '../rigs/types'

export type DisplayUnits=Record<string,string>
export const unitName=(unit:string)=>unit||'Ratio'
// The laboratory uses kelvins both for absolute readings and for intervals.
// A temperature *difference* has no offset when the scale changes.
const intervals=new Set(['11-01.pad','11-01.joint','11-02.rise','11-04.error'])
export const readingUnit=(id:string,m:Metric)=>m.unit==='K'&&intervals.has(id+'.'+m.key)?'ΔK':m.unit
export const preferredUnit=(base:string,saved?:string)=>saved&&unitChoices(base).includes(saved)?saved:base
export const magnitude=(value:number,digits=9)=>String(Number(value.toPrecision(digits))).replace(/^-/,'−')

/** A number without a suffix uses the displayed scale. A suffix overrides
 * that scale, e.g. 1.5 kN in a box currently showing pounds-force. */
export function readSetting(c:Control,input:string,unit=c.unit){
  if(c.options)return {error:'Choose one of the listed settings.'}
  const selected=preferredUnit(c.unit,unit)
  const parts=quantityParts(input)
  if('error' in parts)return {error:parts.error}
  let value:number
  if(parts.suffix){
    // Never take an explicit quantity through the current menu unit.
    const direct=parseQuantity(input,c.unit)
    if('error' in direct)return {error:direct.error}
    value=direct.value
  }else{
    try{value=convertQuantity(parts.given,selected,c.unit)}
    catch{return {error:'This reading is outside the numerical range. Try a smaller magnitude.'}}
  }
  const bound=(v:number)=>magnitude(convertQuantity(v,c.unit,selected),12)
  if(c.integer&&!Number.isInteger(value))return {error:'Enter a whole number of '+c.unit+'.'}
  const native=unitDetails(c.unit),source=unitDetails(parts.suffix||selected)
  if(source&&native&&(source.scale!==native.scale||source.offset!==native.offset)){
    // Match the exact numeral printed in the *source* scale, including
    // equivalent spellings. A nearby value keeps its original precision.
    const displayed=unitChoices(c.unit).find(u=>{
      const option=unitDetails(u)
      return option?.dimension===source.dimension&&option.scale===source.scale&&option.offset===source.offset
    })
    if(displayed!==undefined)for(const edge of [c.min,c.max]){
      const shown=Number(convertQuantity(edge,c.unit,displayed).toPrecision(12))
      if(parts.given===shown)return {value:edge}
    }
    // Only a real conversion can move an exact stop by a few floating-point
    // steps. Native inputs, even one step outside the range, stay untouched.
    const eps=32*Number.EPSILON*Math.max(1,Math.abs(value),Math.abs(c.min),Math.abs(c.max))
    if(value<c.min&&c.min-value<=eps)value=c.min
    if(value>c.max&&value-c.max<=eps)value=c.max
  }
  if(value<c.min||value>c.max)return {error:'Enter '+bound(c.min)+' to '+bound(c.max)+(selected?' '+selected:'')+'.'}
  return {value}
}

/** Work in the original scale first to retain small changes. Temperature
 * readings use offsets, but a change is an interval, even in Fahrenheit. */
export function difference(value:number,prior:number,base:string,unit:string){
  const absolute=['K','°C','°F','°R'].includes(base)
  const from=absolute?'Δ'+base:base
  const to=absolute?'Δ'+unit:unit
  const delta=convertQuantity(value-prior,from,to)
  return {delta,deltaUnit:to==='%'?'percentage points':to}
}

/** A panel can report the same quantity in two native units. Keep the
 * reading as labeled, even when the simulated encoder is misconfigured. */
function priorValue(id:string,m:Metric,prior?:Metric){
  if(!prior||prior.key!==m.key)return
  const from=readingUnit(id,prior),to=readingUnit(id,m)
  if(from===to)return prior.value
  try{
    const x=convertQuantity(prior.value,from,to)
    // A label switch on the same reading can round once in the instrument
    // and once in conversion. Do not erase a same-unit change.
    const eps=2*Number.EPSILON*Math.max(Math.abs(x),Math.abs(m.value))
    return Math.abs(x-m.value)<=eps?m.value:x
  }catch{return}
}

type Measured={value:number,unit:string,before?:number,delta?:number,deltaUnit?:string}
export function measurement(id:string,m:Metric,selection?:string,prior?:Metric):Measured{
  const base=readingUnit(id,m)
  const unit=preferredUnit(base,selection)
  const value=convertQuantity(m.value,base,unit)
  const original=priorValue(id,m,prior)
  if(original===undefined)return {value,unit}
  const before=convertQuantity(original,base,unit)
  return {value,unit,before,...difference(m.value,original,base,unit)}
}
