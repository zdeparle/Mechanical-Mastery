import {quantityParts} from '../bank/units'
import type {Exercise} from './types'

/** Immutable scoring rules. Leave unmarked exercises, including earlier
 * editions of the same question, on the original unit parser. */
type Numeric=Extract<Exercise,{kind:'number'}>
type WordRule=NonNullable<Numeric['unitWords']>
type Field=Pick<Numeric,'unit'|'context'|'discrete'|'unitWords'>
type Alias=readonly [unit:string,words:RegExp]

// Full words only. Case folding never touches a symbol (mV, MV, mJ, MJ).
// For exact drawing limits and time grids, retain the submitted decimal.
const lengths:Alias[]=[
  ['μm',/^micromet(?:er|re)s?$/i],
  ['nm',/^nanomet(?:er|re)s?$/i],
  ['cm',/^centimet(?:er|re)s?$/i],
]
const times:Alias[]=[
  ['ms',/^milliseconds?$/i],
  ['μs',/^microseconds?$/i],
  ['ns',/^nanoseconds?$/i],
]
const cycles:Alias[]=[['Hz',/^(?:hertz|cycles? per second)$/i]]
const edges:Alias[]=[['Hz',/^(?:hertz|(?:events?|edges?) per second)$/i]]
const rates:Alias[]=[['1/s',/^(?:per second|(?:inverse|reciprocal) seconds?)$/i]]
const aliases=new Map<string,Alias[]>([
  ['cm',lengths],['μm',lengths],['µm',lengths],['nm',lengths],
  ['ms',times],['μs',times],['ns',times],
  ['μm/mm',[['μm/mm',/^micromet(?:er|re)s? per millimet(?:er|re)$/i]]],
  ['mJ',[['mJ',/^millijoules?$/i]]],
  ['mol',[['mol',/^moles?$/i]]],
  ['mV',[['mV',/^millivolts?$/i]]],
  ['mA',[['mA',/^milliamperes?$/i]]],
  ['kW',[['kW',/^kilowatts?$/i]]],
  ['°C',[['°C',/^degrees? celsius$/i]]],
  ['km/h',[['km/h',/^kilomet(?:er|re)s? per hour$/i]]],
  ['rad/s',[['rad/s',/^radians? per second$/i]]],
  ['parts/h',[['parts/h',/^(?:accepted )?parts? per hour$/i]]],
  ['blocks/min',[['blocks/min',/^(?:accepted )?blocks? per minute$/i]]],
])

function vocabulary(field:Field){
  const {unit,discrete,unitWords}=field
  if(discrete)return discrete==='milliseconds'&&unit==='ms'&&unitWords==='v1'?times:undefined
  const context=field.context
  if(unitWords==='edges-v1')return unit==='Hz'&&!context?edges:undefined
  if(unitWords!=='v1')return
  if(context==='nonperiodic rate')return unit==='1/s'||unit==='s⁻¹'?rates:undefined
  if(context&&context!=='length limit'&&context!=='specified limit')return
  if(context==='length limit'&&unit!=='μm')return
  if(unit==='Hz')return cycles
  return aliases.get(unit)
}

/** The preflight and marker both use only public field data to identify
 * the written unit. No input is saved here. */
export function wordEntry(field:Field,raw:string){
  if(!field.unitWords)return raw
  const parts=quantityParts(raw)
  if('error' in parts||!parts.suffix)return raw
  const name=parts.suffix.replace(/\s+/g,' ')
  const match=vocabulary(field)?.find(([,pattern])=>pattern.test(name))
  return match?parts.literal+' '+match[0]:raw
}

const labels:Record<string,string>={
  'μm':'micrometers','µm':'micrometers',nm:'nanometers',cm:'centimeters',ms:'milliseconds','μs':'microseconds',
  'ns':'nanoseconds','μm/mm':'micrometers per millimeter',mJ:'millijoules',mol:'moles',
  mV:'millivolts',mA:'milliamperes',kW:'kilowatts','°C':'degrees Celsius','km/h':'kilometers per hour',
  'rad/s':'radians per second','parts/h':'parts per hour','blocks/min':'blocks per minute',
  '1/s':'per second','s⁻¹':'per second',Hz:'cycles per second'
}
export function wordHint(field:Field){
  if(!field.unitWords)return ''
  const name=field.unitWords==='edges-v1'?'edges per second':labels[field.unit]
  return name?' You can write “'+name+'” after the number.':''
}

/** Reject unsupported combinations in either an inline question or a constructor. */
export function checkWordRule(field:Field & {label:string}){
  if(!field.unitWords)return
  const word=field.unitWords==='edges-v1'?'edges per second':labels[field.unit]
  if(!word||!vocabulary(field)?.some(([,pattern])=>pattern.test(word)))throw Error('Unsupported word rule for '+field.label)
}

/** Apply at authoring time so the contract travels with the exercise. */
export function withWords(q:Exercise,unitWords:WordRule='v1'):Numeric{
  if(q.kind!=='number')throw Error('Written units require a quantity.')
  const result={...q,unitWords}
  checkWordRule(result)
  return result
}
