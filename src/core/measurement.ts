import {convertQuantity,parseQuantity,unitChoices} from '../bank/units'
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
  const parsed=parseQuantity(input,selected)
  if('error' in parsed)return {error:parsed.error}
  let value:number
  try{value=convertQuantity(parsed.value,selected,c.unit)}
  catch{return {error:'This reading is outside the numerical range. Try a smaller magnitude.'}}
  const bound=(v:number)=>magnitude(convertQuantity(v,c.unit,selected),12)
  // A displayed endpoint can have fewer significant figures than the
  // internal scale. Recognize that exact decimal without relaxing the range.
  for(const edge of [c.min,c.max]){
    const shown=Number(bound(edge).replace('−','-'))
    if(parsed.value===shown)return {value:edge}
  }
  // A typed suffix may already be the original model unit. Convert that
  // quantity directly instead of making it travel through a display scale.
  if(selected!==c.unit&&!Number.isFinite(Number(input.trim().replace('−','-')))){
    const direct=parseQuantity(input,c.unit)
    if('error' in direct)return {error:direct.error}
    value=direct.value
  }
  if(c.integer&&!Number.isInteger(value))return {error:'Enter a whole number of '+c.unit+'.'}
  // Accept a mathematically exact end stop after changing scale. Keep every
  // interior value unrounded for the actual physical model.
  const eps=32*Number.EPSILON*Math.max(1,Math.abs(value),Math.abs(c.min),Math.abs(c.max))
  if(value<c.min&&c.min-value<=eps)value=c.min
  if(value>c.max&&value-c.max<=eps)value=c.max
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

type Measured={value:number,unit:string,before?:number,delta?:number,deltaUnit?:string}
export function measurement(id:string,m:Metric,selection?:string,prior?:Metric):Measured{
  const base=readingUnit(id,m)
  const unit=preferredUnit(base,selection)
  const value=convertQuantity(m.value,base,unit)
  if(!prior||prior.key!==m.key||prior.unit!==m.unit)return {value,unit}
  const before=convertQuantity(prior.value,base,unit)
  return {value,unit,before,...difference(m.value,prior.value,base,unit)}
}
