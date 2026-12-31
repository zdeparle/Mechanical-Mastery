import {parseQuantity,quantityParts,unitDetails} from '../bank/units'
import {wordEntry} from './unitWords'
import type {DiscreteRule,Exercise} from './types'

type Numeric=Extract<Exercise,{kind:'number'}>
type Field=Pick<Numeric,'unit'|'discrete'|'context'|'unitWords'>
type Reading={value:number,whole?:bigint|null}|{error:string}

/** Keep authors' counts distinct from ratios and from other counted objects. */
export function discrete(question:Numeric,rule:DiscreteRule):Numeric{
  return {...question,abs:0,rel:undefined,discrete:rule}
}

/** Specify what the unit means in this edition of the problem. */
export function reported(question:Numeric,context:NonNullable<Numeric['context']>):Numeric{
  return {...question,context}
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
    // Integer conversion in nanoseconds, nanometers or square micrometers.
    // Every registered alias is an integer at its respective scale.
    if(rule==='milliseconds'&&u.dimension==='time'||rule==='millimeters'&&u.dimension==='length')
      return {numerator:Math.round(u.scale*1e9),denominator:1e6}
    if(rule==='ten-square-mm'&&u.dimension==='area')return u.scale>=1
      ?{numerator:u.scale*1e5,denominator:1}:{numerator:Math.round(u.scale*1e12),denominator:1e7}
    if(rule==='seconds'&&u.dimension==='time')return u.scale<1
      ?{numerator:1,denominator:Math.round(1/u.scale)}:{numerator:u.scale,denominator:1}
  }
}

/** Convert the submitted decimal before rounding to binary floating point.
 * The shared parser bounds nonzero values and the length of the coefficient.
 * Zero has no such exponent bound, so short-circuit it before exponentiation. */
function fraction(literal:string,by:Scale):[bigint,bigint]{
  const [decimal,power='0']=literal.toLowerCase().split('e')
  const digits=BigInt(decimal.replace('.',''))
  if(!digits)return [0n,1n]
  const places=(decimal.split('.')[1]?.length??0)-Number(power)
  const n=digits*BigInt(by.numerator)*10n**BigInt(Math.max(-places,0))
  const d=BigInt(by.denominator)*10n**BigInt(Math.max(places,0))
  return [n,d]
}
function native(literal:string,by:Scale){
  const [n,d]=fraction(literal,by)
  return n%d===0n?n/d:null
}

/** Use after the quantity parser has identified the counted object.
 * All its aliases represent one object, so the decimal itself must be whole. */
export function wholeCount(answer:string){
  const parts=quantityParts(answer)
  return !('error' in parts)&&native(parts.literal,{numerator:1,denominator:1})!==null
}

/** A drawing limit has a finite decimal representation in its native unit.
 * Convert both lengths to picometers without rounding the typed value.
 * An equivalent reading in a unit such as inches can be a repeating
 * decimal. Only that conversion gets room for 12 significant digits. */
export function drawingLimit(answer:string,key:number,unit:string){
  const parts=quantityParts(answer)
  if('error' in parts)return false
  const from=unitDetails(parts.suffix||unit)
  if(from?.dimension!=='length')return false
  const scale=Math.round(from.scale*1e12)
  const targetScale=unit==='m'?1e12:unit==='cm'?1e10:unit==='mm'?1e9:unit==='μm'?1e6:0
  if(!targetScale)throw RangeError('Unsupported drawing unit.')
  const limit=native(String(key),{numerator:targetScale,denominator:1})
  if(limit===null||!Number.isSafeInteger(scale)||scale<=0||scale/1e12!==from.scale)
    throw RangeError('Check the precision of the length conversion.')
  const [n,d]=fraction(parts.literal,{numerator:scale,denominator:1})
  const target=d*limit
  if(n===target)return true
  let factor=BigInt(scale)
  while(factor%2n===0n)factor/=2n
  while(factor%5n===0n)factor/=5n
  if(limit%factor===0n)return false
  const delta=n<target?target-n:n-target
  return delta*200_000_000_000n<=(target<0n?-target:target)
}

/** For a fixed setting, compare the actual decimal submitted. Binary
 * rounding must never turn an off-grid entry into a design limit.
 * Each registered scale in a dimension is an integer in the units below.
 * Only the conversion constant is rounded, never the submitted reading. */
function factor(n:number){
  const integer=Math.round(n)
  if(!Number.isSafeInteger(integer)||Math.abs(n-integer)>Math.abs(n)*8*Number.EPSILON)
    throw RangeError('Unsupported precision for a specified limit.')
  return BigInt(integer)
}
// The pressure references have different denominators. Use a common
// multiple so a decimal in Pa, psi, Torr or a mercury column can be
// compared by cross multiplication. This also distinguishes Torr from
// mmHg, whose conversion uses the conventional density in the unit table.
function pressureTicks(key:string,scale:number){
  const perPascal=10n**10n*760n*254n**2n
  const psi=45359237n*980665n*(perPascal/(100000n*254n**2n))
  const mercury=135951n*980665n
  switch(key){
    case 'psi':case 'lbf/in2':return psi
    case 'ksi':case 'kip/in2':return psi*1000n
    case 'Torr':case 'torr':return 101325n*(perPascal/760n)
    case 'mmHg':return mercury*(perPascal/10n**9n)
    case 'inHg':return mercury*254n*(perPascal/10n**10n)
    default:return factor(scale*1000)*(perPascal/1000n)
  }
}
// Use common integer units for power, work and moments. The number
// of ticks represents an electronvolt exactly, including its SI exponent.
// The extra factor of nine also accommodates conversion from Btu/h.
// The dimension check in specifiedLimit still separates torque and energy.
const perSI=9n*10n**28n
const inchPound=45359237n*980665n*254n*(perSI/10n**17n)
const footPound=inchPound*12n
const btu=41868n*45359237n*5n*(perSI/(9n*10n**9n))
const derived=new Map<number,bigint>()
function exactScale(name:string,ticks:bigint){
  // Aliases share a conversion factor in the closed unit registry.
  const unit=unitDetails(name)!
  if(Math.abs(Number(ticks)/Number(perSI)-unit.scale)>unit.scale*8*Number.EPSILON)
    throw RangeError('Conversion disagrees with the unit table for '+name+'.')
  derived.set(unit.scale,ticks)
}
exactScale('in·lbf',inchPound)
exactScale('ft·lbf',footPound)
exactScale('kip·ft',footPound*1000n)
exactScale('hp',footPound*550n)
exactScale('PS',75n*980665n*(perSI/100000n))
exactScale('Btu',btu)
exactScale('Btu/h',btu/3600n)
function mechanicalScale(scale:number){
  const mapped=derived.get(scale)
  if(mapped!==undefined)return mapped
  // The remaining SI, calorie and electronvolt scales are given as
  // literal decimals. Keep them in base 10 even at sub-picojoule scales.
  const [n,d]=fraction(String(scale),{numerator:1,denominator:1})
  if(perSI%d)throw RangeError('Check the precision of the mechanical conversion.')
  return n*(perSI/d)
}

function inRadians(scale:number){return scale===1||scale===.001||scale===1e-6}

function ticks(u:NonNullable<ReturnType<typeof unitDetails>>):[bigint,bigint]{
  const {scale,dimension,offset}=u
  switch(dimension){
    case 'temperature':
      // 900 ticks per kelvin accommodates both 5/9 and hundredth-degree offsets.
      return [factor(scale*900),factor(offset*900)]
    case 'time':return [factor(scale*1e9),0n]
    case 'US currency':return [factor(scale*100),0n]
    case 'data size':return [factor(scale),0n]
    case 'temperature difference':return [factor(scale*9),0n]
    case 'electric current':return [factor(scale*1e9),0n]
    case 'capacitance':return [factor(scale*1e12),0n]
    case 'angle':
      // The two angle families use microradians or arcseconds. A conversion
      // between families takes the separate pi branch below.
      return [factor(inRadians(scale)?scale*1e6:scale*648000/Math.PI),0n]
    case 'acceleration':return [factor(scale*1e5),0n]
    case 'change in current per time':
    case 'electrical resistance':return [factor(scale*1e3),0n]
    case 'thermal resistance':{
      // An hour-degree Fahrenheit per Btu is 3600 / (4186.8 × 0.45359237)
      // K/W. The temperature and heat-unit factors of 5/9 cancel.
      const perKW=41868n*45359237n
      return [scale===1||scale===.001?factor(1000*scale)*perKW:3600n*10n**12n,0n]
    }
    case 'heat transfer coefficient':{
      // Convert Btu/(h·ft²·°F) by (4186.8 × 0.45359237)/(3600 × 0.3048²)
      // W/(m²·K). The heat and temperature-difference factors of 5/9 cancel.
      const perSI=36000n*3048n**2n
      if(scale===1||scale===1000)return [factor(scale)*perSI,0n]
      // The registry also accepts the compact product Btu/(hft²°F).
      if(scale===unitDetails('Btu/(h·ft²·°F)')?.scale)return [41868n*45359237n,0n]
      throw RangeError('Unsupported heat transfer coefficient scale.')
    }
    case 'quadratic head loss coefficient':
    case 'specific energy':return [factor(scale),0n]
    case 'frequency':
      // One millihertz is 18 cycles in five hours. One cycle per hour
      // is 5 cycles in the same interval. Multiply large prefixes as integers.
      return [scale>=1?factor(scale)*18000n:factor(scale*18000),0n]
    case 'amount of substance':return [factor(scale*1e9),0n]
    case 'angular impulse':return [factor(scale*1e6),0n]
    case 'force per length':{
      // A pound force is 0.45359237 × 9.80665 N. Divide by 0.3048 m
      // or 0.0254 m before comparing spring rates in the two systems.
      const foot=45359237n*980665n
      if(u.key==='lbf/ft')return [foot,0n]
      if(u.key==='lbf/in')return [12n*foot,0n]
      return [factor(scale)*3048n*10n**9n,0n]
    }
    case 'teaching cost':return [factor(scale),0n]
    case 'part rate':
    case 'inverse time squared':return [factor(scale*3600),0n]
    case 'mass flow':return [factor(scale*3600e8),0n]
    case 'moment':
    case 'power':
    case 'energy':return [mechanicalScale(scale),0n]
    case 'voltage gain':
    case 'ratio':return [factor(scale*1e6),0n]
    case 'pressure or stress':return [pressureTicks(u.key,scale),0n]
    case 'mass':{
      // One pound is exactly 0.45359237 kg, split into 16 ounces.
      // A slug multiplies that mass by standard gravity in ft/s².
      if(u.key==='slug'||u.key==='slugs')return [45359237n*16n*980665n,0n]
      return [factor(scale*1.6e9)*30480n,0n]
    }
    case 'area':return [scale>=1?factor(scale)*10n**12n:factor(scale*1e12),0n]
    case 'velocity':return [factor(scale*3600e6),0n]
    case 'volume per time':return [factor(scale*3600e12),0n]
    case 'force':{
      // Exact definitions of the pound and standard gravity. One ounce
      // force is 1/16 pound force. Larger SI prefixes use nanonewtons.
      const pound=45359237n*980665n*16n
      if(u.key==='lbf')return [pound,0n]
      if(u.key==='ozf')return [pound/16n,0n]
      if(u.key==='kip')return [1000n*pound,0n]
      return [factor(scale*1e9)*160000n,0n]
    }
    default:throw RangeError('Unsupported dimension for a specified limit.')
  }
}

export function specifiedLimit(answer:string,key:number,unit:string){
  const input=quantityParts(answer,unit)
  if('error' in input)return false
  const original=unitDetails(input.suffix||unit,unit,'specified limit'),to=unitDetails(unit)
  if(!original||!to)return false
  // A question about a temperature change also accepts plain degrees.
  // Apply the unit scale, with no absolute-zero offset, as in parseQuantity.
  const from=to.dimension==='temperature difference'&&original.dimension==='temperature'
    ?{...original,dimension:to.dimension,offset:0}:original
  const gain=to.dimension==='voltage gain'&&from.dimension==='ratio'&&['%','percent','ratio'].includes(input.suffix)
  const energy=to.dimension==='energy'&&from.dimension==='moment'
  if(from.dimension!==to.dimension&&!gain&&!energy)return false
  if(to.dimension==='angle'&&inRadians(from.scale)!==inRadians(to.scale)){
    // A nonzero degree value is irrational in radians. Only a conversion
    // through pi gets rounding room. A radian prefix stays exact.
    const target=key*to.scale/from.scale
    return Number.isFinite(target)&&Math.abs(input.given-target)<=Math.abs(target)*5e-12
  }
  const [mult,zero]=ticks(from)
  const [scale,offset]=ticks(to)
  const [n,d]=fraction(input.literal,{numerator:1,denominator:1})
  const [a,b]=fraction(String(key),{numerator:1,denominator:1})
  const value=n*mult*b
  const target=(a*scale+(offset-zero)*b)*d
  if(value===target)return true
  // A nonterminating equivalent, such as 36 N in pounds force, must
  // be rounded. Test the exact target in the learner's chosen unit.
  let rest=mult*b
  while(rest%2n===0n)rest/=2n
  while(rest%5n===0n)rest/=5n
  if((a*scale+(offset-zero)*b)%rest===0n)return false
  const delta=value<target?target-value:value-target
  return delta*200_000_000_000n<=(target<0n?-target:target)
}

export function instruction({unit,discrete:rule}:Field){
  if(!rule)return ''
  if(typeof rule==='object')return 'Enter an exact integer, alone or with the unit “'+rule.count[rule.count.length>1?1:0]+'”.'
  if(rule==='millions')return 'Give an exact sample count. A bare value means millions of samples.'
  if(rule==='ratio')return 'Enter an exact integer ratio or its equivalent percentage.'
  if(rule==='milliseconds')return 'Give the exact setting in whole milliseconds. A bare value uses ms.'
  if(rule==='millimeters')return 'Give the exact length in whole millimeters. A bare value uses mm.'
  if(rule==='ten-square-mm')return 'Give the exact stock area in multiples of 10 mm². A bare value uses mm².'
  return (rule==='bytes'?'Give the exact number of bytes.':'Give the exact time in whole seconds.')+' A bare value uses '+unit+'.'
}

/** Exam preflight may inspect only the public field, never the solution. */
export function readQuantity(field:Field,raw:string):Reading{
  raw=wordEntry(field,raw)
  if(!field.discrete)return parseQuantity(raw,field.unit,field.context)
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
