import {convertQuantity,parseQuantity,unitChoices,quantityParts,unitDetails} from '../bank/units'
import {magnitude,preferredUnit,difference} from '../core/measurement'
import type {ToolDraft,Entered} from './schema'
import type {Case,Input,Reading,Calculation,Values} from './types'

export function starting(c:Case,example:number|null=null):ToolDraft{
  const demo=example===null?undefined:c.examples[example]
  return {
    version:1,
    values:Object.fromEntries(c.inputs.map(f=>[f.key,{text:String(demo?.values[f.key]??f.initial),unit:f.unit}])),
    display:{},baseline:null,example:demo?example:null
  }
}

type Parsed={value:number}|{error:string}
function field(f:Input,entry:Entered):Parsed{
  const unit=preferredUnit(f.unit,entry.unit)
  if(unit!==entry.unit)return {error:'Select a compatible unit and enter the value again.'}
  if(!entry.text.trim())return {error:'Enter a value for '+f.label.toLowerCase()+'.'}
  // A suffix is already a unit choice. Convert it straight to the model
  // boundary to avoid rounding twice when a different menu unit is active.
  const bare=Number.isFinite(Number(entry.text.trim().replace(/−/g,'-')))
  const parsed=parseQuantity(entry.text,bare?unit:f.unit)
  if('error' in parsed)return {error:parsed.error}
  try{return {value:bare?convertQuantity(parsed.value,unit,f.unit):parsed.value}}
  catch{return {error:'This reading falls outside the numerical range. Check the scale.'}}
}

/** Keep the unit menu in step with a typed suffix, including the next
 * entry without units. Parsing stays anchored to the model's own scale. */
export function writtenUnit(f:Input,text:string,current:string){
  const parts=quantityParts(text)
  if('error' in parts||!parts.suffix)return current
  const given=unitDetails(parts.suffix)
  if(!given||'error' in parseQuantity(text,f.unit))return current
  const list=unitChoices(f.unit)
  return list.find(u=>unitDetails(u)?.key===given.key)??list.find(u=>{
    const opt=unitDetails(u)
    return opt&&opt.dimension===given.dimension&&opt.scale===given.scale&&opt.offset===given.offset
  })??current
}

export type Editable={unit:string,text:string,value?:number,error?:string}
export function editField(f:Input,draft:ToolDraft):Editable{
  const entry=draft.values[f.key]??{text:String(f.initial),unit:f.unit}
  const selected=preferredUnit(f.unit,draft.display['i.'+f.key]??entry.unit)
  const number=field(f,entry)
  // Never change the original decimal string when the reader changes scale.
  // A round trip through a menu must leave the solution bit-for-bit intact.
  if('error' in number)return {unit:preferredUnit(f.unit,entry.unit),text:entry.text,error:number.error}
  try{
    const text=selected===entry.unit?entry.text:magnitude(convertQuantity(number.value,f.unit,selected),12)
    return {unit:selected,text,value:number.value}
  }catch{return {unit:entry.unit,text:entry.text,error:'That change of scale exceeds the display range.'}}
}

export function checked(c:Case,inputs:Values):Calculation{
  if(!c.inputs.every(f=>Number.isFinite(inputs[f.key])))throw new RangeError('A required quantity is missing.')
  const data=c.solve(inputs)
  if(!data.readings.length||data.readings.some(r=>r.value===null?!r.note:!Number.isFinite(r.value))){
    throw new RangeError('The result is outside the model’s numerical range. Check the units and scale of the inputs.')
  }
  return data
}
export function evaluate(c:Case,d:ToolDraft){
  const fields=Object.fromEntries(c.inputs.map(f=>[f.key,editField(f,d)]))
  const bad=c.inputs.filter(f=>fields[f.key].error)
  const values:Record<string,number>={}
  let result:Calculation|undefined,error:string|undefined
  if(!bad.length){
    for(const f of c.inputs)values[f.key]=fields[f.key].value!
    try{result=checked(c,values)}
    catch(e){error=e instanceof RangeError?e.message:'The calculation could not be completed. Check the inputs.'}
  }
  let prior:Calculation|undefined
  if(d.baseline){
    try{prior=checked(c,d.baseline)}catch{/* Keep the editable fields available even if an older baseline has become invalid. */}
  }
  return {fields,values,bad,result,error,prior}
}

export function inUnits(r:Reading,unit:string){
  if(r.value===null)return 'Unavailable'
  return magnitude(convertQuantity(r.value,r.unit,unit),8)
}
export function matchesExample(c:Case,d:ToolDraft,state:ReturnType<typeof evaluate>){
  const demo=d.example===null?undefined:c.examples[d.example]
  if(state.bad.length)return false
  return c.inputs.every(f=>{
    const expected=demo?.values[f.key]??f.initial
    const observed=state.values[f.key]
    const roundoff=16*Number.EPSILON*Math.max(Math.abs(observed),Math.abs(expected))
    return Math.abs(observed-expected)<=roundoff
  })
}

function change(r:Reading,base:Reading|undefined,unit:string){
  if(!base||base.value===null||r.value===null)return
  try{
    const {delta,deltaUnit}=difference(r.value,base.value,r.unit,unit)
    if(delta===0)return 'No change'
    return (delta>0?'+':'')+magnitude(delta,8)+(deltaUnit?' '+deltaUnit:'')
  }catch{
    return 'Change outside display range'
  }
}

export function readout(r:Reading,d:ToolDraft,prior?:Calculation){
  const base=prior?.readings.find(q=>q.key===r.key&&q.unit===r.unit)
  const options=unitChoices(r.unit)
  const unit=preferredUnit(r.unit,d.display['o.'+r.key])
  try{
    const now=inUnits(r,unit)
    const before=base?inUnits(base,unit):undefined
    return {options,unit,now,before,change:change(r,base,unit)}
  }catch{
    return {options,unit:r.unit,now:inUnits(r,r.unit),before:base?inUnits(base,r.unit):undefined,
      change:change(r,base,r.unit),warning:'That unit would exceed the display range. Showing the original unit.'}
  }
}
