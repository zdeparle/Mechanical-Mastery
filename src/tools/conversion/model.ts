import {convertQuantity,parseQuantity,quantityParts,unitDetails} from '../../bank/units'
import {quantities} from './catalog'
import type {Quantity} from './catalog'

interface Pair {
  quantity: Quantity
  from: string
  to: string
  raw: string
}
export interface Reading extends Pair {
  notice?: string
  reverse?: Pair
}
interface UnitChoice {
  quantity: Quantity
  unit: string
}
interface Failure {
  error: string
  from: string
  suggestion?: Reading
}
export interface Conversion {
  from: string
  amount: number
  result: number
  explicit: boolean
}
const byDimension=new Map(quantities.map(q=>[unitDetails(q.si)!.dimension,q]))
const byKey=new Map(quantities.flatMap(quantity=>
  quantity.units.map(unit=>[unitDetails(unit)!.key,{quantity,unit}] as const)))
const defaults:Record<string,string>={
  mm:'in',in:'mm',ft:'m','μm':'in',km:'mi',mi:'km',L:'US gal','US gal':'L',kg:'lbm',lbm:'kg',
  Pa:'psi',kPa:'psi',MPa:'ksi',GPa:'ksi',psi:'kPa',ksi:'MPa',J:'kJ',kJ:'J',W:'hp',kW:'hp',
  '°C':'°F','°F':'°C',K:'°C','°R':'K','ΔK':'Δ°F','Δ°C':'Δ°F','Δ°F':'ΔK',
  'N·m':'lbf·ft','lbf·ft':'N·m','lbf·in':'N·m','rpm':'rad/s','rad/s':'rpm',
  '°':'rad',rad:'°',Hz:'kHz','s⁻¹':'min⁻¹','min⁻¹':'s⁻¹','h⁻¹':'s⁻¹',
  '%':'ratio',ratio:'%','% rated':'fraction of rated speed','% of move':'fraction of move',
  'mPa·s':'Pa·s','Pa·s':'mPa·s','J/(kg·K)':'kJ/(kg·K)',
}

/** A written alias may correspond to a display spelling or a unit with the
 * same scale and origin. Never match by scale alone across quantities. */
export function resolveUnit(text:string):UnitChoice|undefined {
  if(!text.trim()||text.length>80)return
  const info=unitDetails(text)
  if(!info)return
  const exact=byKey.get(info.key)
  if(exact)return exact
  const quantity=byDimension.get(info.dimension)
  if(!quantity)return
  if(info.key==='1/s')return {quantity,unit:'s⁻¹'}
  const unit=quantity.units.find(u=>{
    const candidate=unitDetails(u)!
    return candidate.offset===info.offset && candidate.scale===info.scale
  })
  if(unit)return {quantity,unit}
}

export function startReading(quantity:Quantity,from=quantity.units[0],raw='1'):Reading {
  const alternative=from===quantity.si ? quantity.units.find(u=>u!==from)! : quantity.si
  const to=defaults[from] ?? (from===quantity.units[0] ? quantity.units[1] : alternative)
  return {quantity,from,to,raw}
}

export function fromQuery(query:URLSearchParams):Reading {
  const source=query.get('unit'),target=query.get('to')
  const fallback=startReading(quantities[0])
  if(query.getAll('unit').length>1 || query.getAll('to').length>1)
    return {...fallback,raw:'',notice:'This link names more than one source or target. Choose the two units here.'}
  if(source===null && target===null)return fallback
  const selected=source!==null ? resolveUnit(source) : undefined
  const output=target!==null ? resolveUnit(target) : undefined
  if(source===null && output){
    const from=output.quantity.units.find(u=>u!==output.unit)!
    return {...startReading(output.quantity,from),to:output.unit}
  }
  if(!selected)return {...fallback,raw:'',notice:'The source in this link is unavailable. Choose a quantity and two units.'}
  const initial=startReading(selected.quantity,selected.unit)
  if(target===null)return initial
  if(output?.quantity!==selected.quantity)return {...initial,raw:'',
    notice:'This link has no compatible target unit. Check the quantity and choose a target before entering a value.'}
  return {...initial,to:output.unit}
}

export function loadExample(quantity:Quantity):Reading {
  const {value,from,to}=quantity.example
  return {quantity,raw:String(value),from,to}
}

export function chooseSource(reading:Reading,from:string):Reading {
  const {quantity,to,raw}=reading
  const parts=quantityParts(raw)
  return {quantity,from,to,raw:'error' in parts||/^[eE][+-]?$/u.test(parts.suffix) ? raw : parts.literal}
}

/** A valid typed suffix updates the actual source, including the next bare
 * entry. Never leave a different source hidden behind the selected option. */
export function editValue({quantity,from,to}:Reading,raw:string):Reading {
  const next={quantity,from,to,raw}
  return {...next,from:evaluate(next).from}
}

export function chooseQuantity(reading:Reading,quantity:Quantity):Reading {
  const answer=evaluate(reading)
  if('suggestion' in answer && answer.suggestion?.quantity===quantity)return answer.suggestion
  const parts=quantityParts(reading.raw)
  // Carry a bare value between tasks, as in the original unit tool. A pasted
  // unit only follows the number when the new quantity actually accepts it.
  if('error' in parts)return startReading(quantity)
  const initial=startReading(quantity,quantity.units[0],parts.literal)
  if(!parts.suffix)return initial
  const typed=editValue(initial,reading.raw)
  return 'error' in evaluate(typed)?startReading(quantity):typed
}

function explainMismatch(q:Quantity,suffix:string,other:UnitChoice|undefined,fallback:string) {
  if(/^(gal|gpm|gal\/min|fl\s*oz|gallons?)$/iu.test(suffix))
    return 'US and imperial gallons differ. Include the system, as in US gal, imp gal or US gal/min.'
  if(q.id==='temperature'&&other?.quantity.id==='temperature-change')
    return 'A temperature change has no zero-point offset. Choose Temperature difference for a rise or drop.'
  if(q.id==='temperature-change'&&other?.quantity.id==='temperature')
    return 'Mark a change with Δ or type delta, as in 18 delta F. Choose Temperature reading for a thermometer value.'
  if(q.id==='force' && other?.quantity.id==='mass')
    return 'That is a mass. Use lbf for pound-force. Finding weight from mass requires the local gravity.'
  if(q.id==='mass' && other?.quantity.id==='force')
    return 'That is a force. Use lbm for pound-mass. Finding mass from weight also requires the local gravity.'
  if(q.id==='acceleration' && suffix==='g')
    return 'Use g₀ or standard gravity for acceleration. The symbol g means gram.'
  if(q.id==='torque' && suffix==='mN')
    return 'mN is millinewton, a unit of force. A torque needs a length as well. Try N·m or N·mm.'
  if(q.id==='torque' && other?.quantity.id==='energy')
    return 'Joules describe energy. A torque requires force times perpendicular distance. Use N·m or lbf·ft.'
  if((q.id==='dynamic-viscosity'&&other?.quantity.id==='kinematic-viscosity')||
     (q.id==='kinematic-viscosity'&&other?.quantity.id==='dynamic-viscosity'))
    return 'Centipoise describes dynamic viscosity and centistokes describes kinematic viscosity. You need density to move between them.'
  if((q.id==='power'&&other?.quantity.id==='energy')||(q.id==='energy'&&other?.quantity.id==='power'))
    return 'Power is energy per unit time. A kW measures power and a kWh measures energy. You need a time interval to relate them.'
  if((q.id==='frequency'&&other?.quantity.id==='angular-speed')||(q.id==='angular-speed'&&other?.quantity.id==='frequency'))
    return 'Decide how many cycles occur per turn. For one cycle per turn, 60 rpm corresponds to 1 Hz and 2π rad/s.'
  if((q.id==='flow'&&other?.quantity.id==='mass-flow')||(q.id==='mass-flow'&&other?.quantity.id==='flow'))
    return 'Mass flow and volume flow are related by density. Use a density for the same fluid at the same conditions.'
  if(other)return 'That unit belongs to '+other.quantity.label+'. Choose a unit from the current list or change the quantity.'
  if(/^[eE][+-]?$/u.test(suffix))return 'Finish the exponent with digits. For example, 1.2e-3 means 0.0012.'
  return fallback
}

const lower:Record<string,number>={'°C':-273.15,'°F':-459.67,'°R':0,K:0}

/** A suffix can specify a different scale in this quantity. A change of
 * physical quantity always requires an explicit choice. */
function evaluatePair({quantity,raw,from,to}:Pair):Conversion|Failure {
  if(!quantity.units.includes(from)||!quantity.units.includes(to))
    return {from,error:'Choose both units from the same quantity.'}
  if(!raw.trim())return {from,error:'Enter a value to see the conversion.'}
  const parts=quantityParts(raw)
  if('error' in parts)return {from,error:parts.error}
  const {suffix}=parts
  if(suffix){
    const match=resolveUnit(suffix)
    const written=unitDetails(suffix)
    let alias=match?.quantity===quantity ? match.unit : undefined
    // The quantity is explicit here. Respect the bank's notation for work
    // and for percentages of a named reference without changing selectors
    // across dimensional boundaries.
    if(quantity.id==='energy' && written?.dimension==='moment'){
      alias=quantity.units.find(u=>u.endsWith('(work)') && unitDetails(u)!.scale===written.scale)
    }
    if((quantity.id==='rated'||quantity.id==='travel')&&['%','percent','ratio'].includes(suffix))
      alias=quantity.units[suffix==='ratio'?1:0]
    if(quantity.id==='damping'&&suffix==='kg/s')alias='N·s/m'
    if(!alias){
      const parsed=parseQuantity(raw,from)
      const generic='error' in parsed ? parsed.error : 'Use a unit listed under '+quantity.label+'.'
      return {from,error:explainMismatch(quantity,suffix,match,generic),
        suggestion:match && match.quantity!==quantity ? startReading(match.quantity,match.unit,raw) : undefined}
    }
    from=alias
  }
  const parsed=parseQuantity(raw,from)
  if('error' in parsed)return {from,error:parsed.error}
  const amount=parsed.value
  if(quantity.id==='temperature' && amount<lower[from])
    return {from,error:'This reading is below absolute zero. The lowest value on this scale is '+lower[from]+' '+from+'. Choose Temperature difference for a change.'}
  try{
    return {amount,from,explicit:Boolean(suffix),result:convertQuantity(amount,from,to)}
  }catch{
    return {from,error:'This result is outside the numerical range. Choose a closer scale or check the exponent.'}
  }
}

export function evaluate(reading:Reading):Conversion|Failure {
  // A direct swap already has both values. Reapplying an offset can lose
  // a very small initial reading, and rounding at the floating-point limit
  // can overflow an otherwise valid inverse. Drop the pair on any edit.
  const previous=reading.reverse
  if(previous&&previous.quantity===reading.quantity&&previous.to===reading.from){
    const prior=evaluatePair(previous)
    if('result' in prior && prior.from===reading.to && String(prior.result)===reading.raw)
      return {from:reading.from,amount:prior.result,result:prior.amount,explicit:false}
  }
  return evaluatePair(reading)
}

/** Reversing the unchanged pair twice restores the literal, including any
 * exponent or explicit unit. No display-rounded number becomes a new input. */
export function swap(reading:Reading):Reading {
  if(reading.reverse)return reading.reverse
  const conversion=evaluate(reading)
  if('error' in conversion||conversion.from===reading.to)return reading
  const {quantity,from,to,raw}=reading
  return {quantity,from:to,to:conversion.from,raw:String(conversion.result),reverse:{quantity,from,to,raw}}
}
