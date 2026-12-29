import {convertQuantity} from '../../bank/units'
import type {Reading,Conversion} from './model'

const names:Record<string,string>={
  'm':'meter','mm':'millimeter','μm':'micrometer','nm':'nanometer','cm':'centimeter','km':'kilometer',
  'in':'inch','thou':'thousandth of an inch','ft':'foot','yd':'yard','mi':'mile','nmi':'nautical mile','ha':'hectare',
  'L':'liter','mL':'milliliter','US gal':'US liquid gallon','imp gal':'imperial gallon',
  'US fl oz':'US fluid ounce','imp fl oz':'imperial fluid ounce','μin':'microinch',
  'kg':'kilogram','lbm':'pound-mass','lb':'pound-mass','g':'gram','mg':'milligram','t':'metric ton',
  'oz':'ounce of mass','slug':'slug','s':'second','ms':'millisecond','μs':'microsecond','ns':'nanosecond',
  'min':'minute','h':'hour','day':'day','mph':'mile per hour','knot':'nautical mile per hour',
  'g₀':'standard gravity','°':'degree','rad':'radian','rev':'revolution','arcmin':'minute of arc',
  'arcsec':'second of arc','rpm':'revolution per minute','rpm/s':'rpm per second','Hz':'hertz','kHz':'kilohertz',
  'mHz':'millihertz','MHz':'megahertz','% rated':'percent of rated speed','% of move':'percent of move time',
  'fraction of rated speed':'fraction of rated speed','fraction of move':'fraction of move time',
  'N':'newton','lbf':'pound-force','kN':'kilonewton','MN':'meganewton','mN':'millinewton','μN':'micronewton',
  'kip':'thousand pound-force','kgf':'kilogram-force','ozf':'ounce-force',
  'psi':'pound-force per square inch','Pa':'pascal','hPa':'hectopascal','mPa':'millipascal','μPa':'micropascal',
  'kPa':'kilopascal','MPa':'megapascal','GPa':'gigapascal','bar':'bar','mbar':'millibar','atm':'standard atmosphere',
  'ksi':'kip per square inch','Torr':'torr','mmHg':'conventional millimeter of mercury','inHg':'conventional inch of mercury',
  'MWh':'megawatt-hour','kWh':'kilowatt-hour','Wh':'watt-hour','J':'joule','mJ':'millijoule','kJ':'kilojoule','MJ':'megajoule',
  'cal':'thermochemical calorie','kcal':'thermochemical kilocalorie','Btu':'British thermal unit (IT)',
  'ft·lbf (work)':'foot-pound of work','N·m (work)':'newton-meter of work','hp':'mechanical horsepower',
  'W':'watt','mW':'milliwatt','kW':'kilowatt','MW':'megawatt','PS':'metric horsepower',
  'με':'microstrain','%':'percent','ratio':'ratio','ppm':'part per million',
  'cP':'centipoise','P':'poise','cSt':'centistokes','St':'stokes',
  'm/(L/min)²':'meter per (liter per minute) squared','m/(L/s)²':'meter per (liter per second) squared',
  'm/(m³/s)²':'meter per (cubic meter per second) squared',
  '°C':'degree Celsius','°F':'degree Fahrenheit','K':'kelvin','°R':'degree Rankine',
  'Δ°F':'change in Fahrenheit degrees','Δ°C':'change in Celsius degrees','ΔK':'change in kelvins',
  'Δ°R':'change in Rankine degrees','mol':'mole','mmol':'millimole','kmol':'kilomole'
}

/** Expand just the authored symbols for labels. These words never serve as
 * a free-form unit parser. */
export function unitName(unit:string):string {
  if(names[unit])return names[unit]
  if(unit.startsWith('1/'))return 'per '+unitName(unit.slice(2))
  if(unit.endsWith('⁻¹'))return 'per '+unitName(unit.slice(0,-2))
  const [numerator,denominator]=unit.split('/')
  if(denominator)return unitName(numerator)+' per '+denominator.replace(/[()]/g,'').split('·').map(unitName).join(' per ')
  if(unit.includes('·'))return unit.split('·').map(unitName).join(' ')
  const exponent=unit.slice(-1)
  if(exponent==='²'||exponent==='³'||exponent==='⁴'){
    const term=unitName(unit.slice(0,-1))
    if(exponent==='⁴')return term+' to the fourth power'
    if(term==='second'||term==='minute')return term+(exponent==='²'?' squared':' cubed')
    return (exponent==='²'?'square ':'cubic ')+term
  }
  return unit
}

export interface Precision {digits:number;scientific:boolean}
export const standard:Precision={digits:6,scientific:false}
export function format(value:number,{digits,scientific}=standard) {
  if(!Number.isFinite(value))throw RangeError('A finite reading is required.')
  if(value===0)return scientific?'0e0':'0'
  const [m,e]=value.toExponential(digits-1).split('e')
  const exponent=Number(e)
  const mantissa=m.includes('.') ? m.replace(/0+$/,'').replace(/\.$/,'') : m
  // Rounding Number.MAX_VALUE to four digits would print 1.798e308,
  // which cannot be re-entered as a finite number.
  if(exponent===308&&!Number.isFinite(Number(mantissa+'e308')))return value.toExponential().replace('e+','e')
  if(scientific||exponent < -4||exponent>=Math.max(6,digits))return mantissa+'e'+exponent
  return String(Number(mantissa+'e'+exponent))
}

export function otherUnits(reading:Reading,{from,amount}:Conversion) {
  return reading.quantity.units.filter(unit=>unit!==reading.to&&unit!==from).map(unit=>{
    try{return {unit,value:convertQuantity(amount,from,unit)}}
    catch{return {unit,value:null}}
  })
}

const toKelvin:Record<string,string>={'°C':'Add 273.15','°F':'Add 459.67, then divide by 1.8','°R':'Divide by 1.8'}
const fromKelvin:Record<string,string>={'°C':'Subtract 273.15','°F':'Multiply by 1.8, then subtract 459.67','°R':'Multiply by 1.8'}
export interface Step {instruction:string;reading:string}
export function explain({quantity,to}:Reading,{from,amount,result}:Conversion,precision:Precision=standard) {
  const {si}=quantity
  const steps:Step[]=[]
  const show=(value:number)=>format(value,precision)
  const factor=(unit:string)=>format(convertQuantity(1,unit,si),{digits:12,scientific:precision.scientific})
  const absolute=quantity.id==='temperature'
  const start=show(amount)+' '+from, end=show(result)+' '+to
  if(from===to)return [{instruction:'Both labels use the same unit.',reading:start}]
  const exponent=from.slice(-1)
  if(['area','volume','area-inertia'].includes(quantity.id)&&['²','³','⁴'].includes(exponent)&&to.endsWith(exponent)){
    const unitA=from.slice(0,-1),unitB=to.slice(0,-1)
    const divide=convertQuantity(1,unitA,unitB)<1
    const [large,small]=divide?[unitB,unitA]:[unitA,unitB]
    const scale=format(convertQuantity(1,large,small),{digits:12,scientific:precision.scientific})
    const count=exponent==='²'?'twice':exponent==='³'?'three times':'four times'
    return [{instruction:'One '+unitName(large)+' spans '+scale+' '+small+'. Apply that length factor '+count+'.',
      reading:show(amount)+(divide?' ÷ ':' × ')+'('+scale+')'+exponent+' ≈ '+end}]
  }
  if(!absolute&&convertQuantity(1,from,to)===1)return [{
    instruction:quantity.id==='temperature-change'?'The degree sizes agree. Offsets cancel in a difference.':
      'The two units have the same scale for this quantity.',
    reading:start+' = '+end
  }]
  if(quantity.id==='temperature-change'){
    const divide=convertQuantity(1,from,to)<1
    const small=[from,to].includes('Δ°R')?'Rankine':'Fahrenheit'
    return [{instruction:'Subtracting the two readings cancels the offset. Each kelvin of change spans 1.8 '+small+' degrees.',
      reading:show(amount)+(divide?' ÷ ':' × ')+'1.8 ≈ '+end}]
  }
  let base:number
  try{base=convertQuantity(amount,from,si)}catch{
    return [{instruction:'The intermediate value exceeds the range. A direct factor keeps the result in range.',
      reading:start+' × '+show(convertQuantity(1,from,to))+' ≈ '+end}]
  }
  if(from!==si)steps.push({
    instruction:absolute ? toKelvin[from]+'.' : 'Each '+from+' corresponds to '+factor(from)+' '+si+'.',
    reading:absolute ? start+' → '+show(base)+' '+si : show(amount)+' × '+factor(from)+' ≈ '+show(base)+' '+si
  })
  if(to!==si)steps.push({
    instruction:absolute ? fromKelvin[to]+'.' : 'Divide by the number of '+si+' in one '+to+'.',
    reading:absolute ? show(base)+' K → '+end : show(base)+' ÷ '+factor(to)+' ≈ '+end
  })
  return steps
}
