/** Closed list of quantity units, never evaluate learner input as an expression.
 * Factors convert to SI. Temperature readings use an offset. Increments use ΔK.
 * A bare answer inherits the requested unit, including a percent sign. */
import type { Field } from './types'

type Unit = { dimension: string; scale: number; offset: number }
const convert = new Map<string, Unit>()
function normalize(unit: string) {
  // Preserve the operator structure. A product like m·N and the prefixed
  // force unit mN must remain distinct. Only explicit aliases below can match.
  if (unit.trim()==='×') return '×' // a magnification, distinct from N × m
  return unit.normalize('NFKC').trim().replace(/μ/g, 'u').replace(/−/g,'-')
    .replace(/[⋅∙*×.]/gu,'·')
    .replace(/\s*([·/^])\s*/gu,'$1')
    .replace(/\(\s+/gu,'(').replace(/\s+\)/gu,')')
    .replace(/°\s+([CFR])/gu,'°$1')
    .replace(/([a-zA-Z)])\^(-?[1-5])\b/gu,'$1$2')
    .replace(/\s+/gu,'·')
}
function add(dimension: string, ...groups: [number, string, number?][]) {
  for (const [scale, aliases, offset = 0] of groups) {
    for (const unit of aliases.split('|')) {
      const key = normalize(unit)
      if (convert.has(key)) throw new Error('Duplicate unit ' + unit)
      convert.set(key, { dimension, scale, offset })
      // Accept compact products (Nmm, kgm²) as well as N mm and kg·m².
      // m·s⁻¹ is a speed. Compacting that to ms⁻¹ would turn the meter
      // into a prefix and change the physical quantity to inverse time.
      if (key.includes('·') && !key.endsWith('·N') && !/-[1-5]/u.test(key) && !/^(% |fraction of )/.test(unit)) {
        const compact=key.replaceAll('·','')
        if (convert.has(compact)) throw new Error('Ambiguous compact unit ' + unit)
        convert.set(compact,{dimension,scale,offset})
      }
    }
  }
}
add('ratio', [1,'|ratio|strain|m/m|mm/mm'],[1e-2,'%|percent'],[1e-6,'με|microstrain|ppm'])
add('fraction of rated speed',[1e-2,'% rated|% of rated speed'],[1,'fraction of rated speed'])
add('fraction of movement',[1e-2,'% of move'],[1,'fraction of move'])
add('magnification',[1,'×|x'])
add('length', [1,'m|meter|meters|metre|metres'],[1e-3,'mm|millimeters|millimetres'],[1e-6,'μm|microns'],[1e-9,'nm'],[.01,'cm'],[1e3,'km'],[.0254,'in|inch|inches'],[.3048,'ft|feet'])
add('area', [1,'m²'],[1e-6,'mm²'],[1e-4,'cm²'],[.0254**2,'in²'])
add('volume', [1,'m³'],[1e-3,'L|l|liters|litres|dm³'],[1e-6,'mL|ml|cm³|cc'],[1e-9,'mm³'])
add('volume per time', [1,'m³/s'],[1e-3,'L/s|l/s'],[1e-3/60,'L/min|l/min|LPM'],[1e-6,'mL/s|cm³/s'],[1/3600,'m³/h'])
add('second moment of area', [1,'m⁴'],[1e-12,'mm⁴'],[1e-8,'cm⁴'])
add('time', [1,'s|sec|seconds|second'],[1e-3,'ms'],[1e-6,'μs'],[60,'min|minute|minutes'],[3600,'h|hr|hours'])
add('angle', [1,'rad|radian|radians'],[Math.PI/180,'°|deg|degree|degrees'],[2*Math.PI,'rev|turns|turn'])
add('angular speed', [1,'rad/s'],[Math.PI/180,'°/s|deg/s'],[2*Math.PI/60,'rpm|RPM|rev/min'],[2*Math.PI,'rev/s|rps'])
add('angular acceleration', [1,'rad/s²'],[Math.PI/180,'°/s²|deg/s²'],[2*Math.PI,'rev/s²'],[Math.PI/30,'rpm/s|RPM/s|rev/(min·s)'])
add('viscous coefficient', [1,'N·s/m'],[1e3,'kN·s/m'])
add('frequency', [1,'Hz|1/s|s-1|cycles/s'],[1e3,'kHz'],[.001,'mHz'])
add('frequency', [1/60,'min⁻¹|1/min'],[1/3600,'h⁻¹|1/h'])
add('velocity', [1,'m/s|mps'],[1e-3,'mm/s'],[1e-2,'cm/s'],[1/60,'m/min'],[1e-3/60,'mm/min'],[1e-2/60,'cm/min'],[1/3.6,'km/h|km/hr|kph'],[.44704,'mph'])
add('acceleration', [1,'m/s²'],[1e-3,'mm/s²'],[1e-2,'cm/s²'])
add('mass', [1,'kg|kilograms'],[1e-3,'g|grams'],[1e-6,'mg'],[1e3,'t|tonne'])
add('mass moment of inertia', [1,'kg·m²'],[1e-6,'kg·mm²'],[1e-7,'g·cm²'])
add('mass flow', [1,'kg/s'],[1e-3,'g/s'],[1/60,'kg/min'])
add('density', [1,'kg/m³'],[1e3,'g/cm³|kg/L'])
add('specific volume', [1,'m³/kg'],[1e-3,'L/kg|cm³/g'],[1e-6,'cm³/kg'])
add('quadratic head loss coefficient',[1,'m/(m³/s)²|s²/m⁵'],[1e6,'m/(L/s)²'],[60000**2,'m/(L/min)²'])
add('force', [1,'N|newton|newtons|kg·m/s²'],[1e3,'kN|kilonewtons'],[1e6,'MN'],[1e-3,'mN'])
add('moment', [1,'N·m|N-m|m·N|newton·meters|newton·meter|kN·mm|kg·m²/s²'],[1e3,'kN·m|kN-m'],[1e-3,'N·mm|mm·N|N-mm'],[.01,'N·cm|cm·N'])
add('energy', [1,'J|joule|joules|W·s|Pa·m³|kPa·L'],[1e3,'kJ|kW·s|kPa·m³|MPa·L'],[1e-3,'mJ'],[1e6,'MJ'],[3600,'W·h'],[3.6e6,'kW·h'])
add('impulse', [1,'N·s|kg·m/s'],[1e3,'kN·s'],[1e-3,'N·ms'])
add('power', [1,'W|watt|watts|J/s|N·m/s'],[1e-3,'mW'],[1e3,'kW|kJ/s'],[1e6,'MW'])
add('force per length', [1,'N/m'],[1e3,'N/mm|kN/m'],[1e6,'kN/mm|MN/m'])
add('pressure or stress', [1,'Pa|N/m²'],[1e3,'kPa|kN/m²'],[1e6,'MPa|N/mm²|MN/m²'],[1e9,'GPa|kN/mm²'],[1e5,'bar'])
add('temperature', [1,'K|kelvin'],[1,'°C|C|degC|celsius',273.15],[5/9,'°F|F|degF',273.15-32*5/9])
add('temperature difference', [1,'ΔK|Δ°C|ΔC'])
add('pressure rate', [1,'Pa/s'],[1e3,'kPa/s'],[1e6,'MPa/s'])
add('temperature rate', [1,'K/s|°C/s'],[1/60,'K/min|°C/min'])
add('thermal resistance', [1,'K/W|°C/W'],[1e-3,'K/kW|°C/kW'])
add('thermal conductance', [1,'W/K|W/°C'],[1e3,'kW/K|kW/°C'])
add('thermal conductivity', [1,'W/(m·K)|W/(m·°C)|W/m·K|W/m·°C'],[.001,'mW/(m·K)'])
// Linear strain per temperature *interval*. A kelvin spans 1.8 Fahrenheit degrees.
add('linear expansion coefficient',[1,'K⁻¹|1/K|1/°C|1/ΔK|1/Δ°C'],[9/5,'1/°F|1/Δ°F'],
  [1e-6,'μm/(m·K)|μm/(m·°C)|ppm/K|ppm/°C'],[1.8e-6,'μin/(in·°F)|ppm/°F'])
add('heat flux', [1,'W/m²'],[1e3,'kW/m²'])
add('heat transfer coefficient', [1,'W/(m²·K)|W/(m²·°C)|W/m²·K|W/m²·°C'])
add('entropy or heat capacity', [1,'J/K|J/°C'],[1e3,'kJ/K|kJ/°C'])
add('amount of substance', [1,'mol'],[1e-3,'mmol'])
// Keep the original generic target for already-issued questions. New
// commands and part lists specify what was counted.
add('count', [1,'count|cycles|parts'])
add('gear tooth count',[1,'teeth|tooth'])
add('path count',[1,'paths|path'])
add('encoder count',[1,'counts|ticks|tick|encoder counts|encoder count'])
add('bolt count',[1,'bolts|bolt|fasteners|fastener'])

// NIST SP 811 §6.1.6 also permits division to be written with negative
// exponents. These are aliases for the same physical dimensions above.
add('velocity',[1,'m·s⁻¹'],[.001,'mm·s⁻¹'],[.01,'cm·s⁻¹'],[1/3.6,'km·h⁻¹'])
add('acceleration',[1,'m·s⁻²'],[.001,'mm·s⁻²'],[.01,'cm·s⁻²'])
add('angular speed',[1,'rad·s⁻¹'],[Math.PI/180,'°·s⁻¹'],[Math.PI/30,'rev·min⁻¹'])
add('angular acceleration',[1,'rad·s⁻²'],[Math.PI/180,'°·s⁻²'])
add('volume per time',[1,'m³·s⁻¹'],[1e-3,'L·s⁻¹'],[1/60000,'L·min⁻¹'],[1e-6,'mL·s⁻¹|cm³·s⁻¹'])
add('mass flow',[1,'kg·s⁻¹'],[1e-3,'g·s⁻¹'])
add('density',[1,'kg·m⁻³'],[1e3,'g·cm⁻³'])
add('specific volume',[1,'m³·kg⁻¹'],[1e-3,'L·kg⁻¹'])
add('force',[1,'kg·m·s⁻²'])
add('moment',[1,'kg·m²·s⁻²|newton·metre|newton·metres'])
add('impulse',[1,'kg·m·s⁻¹'])
add('power',[1,'J·s⁻¹|N·m·s⁻¹|kg·m²·s⁻³'],[1e3,'kJ·s⁻¹'])
add('force per length',[1,'N·m⁻¹'],[1e3,'N·mm⁻¹|kN·m⁻¹'],[1e6,'kN·mm⁻¹|N/μm'])
add('viscous coefficient',[1,'N·s·m⁻¹'])
add('pressure or stress',[1,'N·m⁻²|kg·m⁻¹·s⁻²'],[1e6,'N·mm⁻²'])
add('temperature difference',[5/9,'Δ°F|ΔF|Δ°R'])
add('temperature rate',[1,'K·s⁻¹|°C·s⁻¹'],[1/60,'K·min⁻¹|°C·min⁻¹'],
  [5/9,'°F/s|°F·s⁻¹'],[5/540,'°F/min|°F·min⁻¹'])
add('thermal resistance',[1,'K·W⁻¹|°C·W⁻¹'])
add('thermal conductance',[1,'W·K⁻¹|W·°C⁻¹'])
add('thermal conductivity',[1,'W·m⁻¹·K⁻¹|W·m⁻¹·°C⁻¹'])
add('heat flux',[1,'W·m⁻²'],[1e3,'kW·m⁻²'])
add('heat transfer coefficient',[1,'W·m⁻²·K⁻¹|W·m⁻²·°C⁻¹'],[1e3,'kW·m⁻²·K⁻¹|kW/(m²·K)'])
add('entropy or heat capacity',[1,'J·K⁻¹|J·°C⁻¹'],[1e3,'kJ·K⁻¹'])

// Exact factors from the international inch, avoirdupois pound and
// conventional standard gravity. Keep US gallons explicit in written input.
// NIST SP 811 Appendix B.8 distinguishes mass, force and force moments.
const inch=.0254, foot=12*inch, pound=.45359237
const poundForce=pound*9.80665, psi=poundForce/inch**2, gallon=231*inch**3
add('area',[foot**2,'ft²'])
add('volume',[inch**3,'in³'],[foot**3,'ft³'],[gallon,'US gal'])
add('volume per time',[gallon/60,'US gal/min|US gpm'],[foot**3/60,'ft³/min|cfm'],[foot**3,'ft³/s'])
add('second moment of area',[inch**4,'in⁴'],[foot**4,'ft⁴'])
add('velocity',[foot,'ft/s'],[inch,'in/s'],[foot/60,'ft/min'],[inch/60,'in/min'])
add('acceleration',[foot,'ft/s²'],[inch,'in/s²'])
add('mass',[pound,'lb|lbm'],[pound/16,'oz'])
add('density',[pound/foot**3,'lb/ft³|lbm/ft³'])
add('force',[poundForce,'lbf'],[1000*poundForce,'kip'],[9.80665,'kgf'])
add('moment',[poundForce*foot,'ft·lbf|lbf·ft|ft-lbf|lbf-ft'],
  [poundForce*inch,'in·lbf|lbf·in|in-lbf|lbf-in'],[1e-3,'mN·m'],[1e-6,'N·μm|μN·m'])
add('power',[550*poundForce*foot,'hp'],[poundForce*foot,'ft·lbf/s'])
add('pressure or stress',[psi,'psi|lbf/in²'],[1e3*psi,'ksi|kip/in²'],[101325,'atm'])
add('force per length',[poundForce/inch,'lbf/in'],[poundForce/foot,'lbf/ft'])
add('temperature',[5/9,'°R|degR'])

// Keep the menus short. Spelling variants belong in the input vocabulary.
// The requested unit always stays first, including the empty ratio unit.
const menus:Record<string,string[]> = {
  'ratio':['ratio','%'],
  'fraction of rated speed':['% rated','fraction of rated speed'],
  'fraction of movement':['% of move','fraction of move'],
  'length':['mm','cm','m','μm','in','ft'],
  'area':['mm²','cm²','m²','in²','ft²'],
  'volume':['L','mL','cm³','m³','in³','ft³','US gal'],
  'volume per time':['L/min','L/s','m³/s','m³/h','US gal/min','ft³/min'],
  'second moment of area':['mm⁴','cm⁴','m⁴','in⁴','ft⁴'],
  'time':['s','ms','μs','min','h'],
  'angle':['°','rad','rev'],
  'angular speed':['rpm','rad/s','°/s','rev/s'],
  'angular acceleration':['rpm/s','rad/s²','°/s²','rev/s²'],
  'viscous coefficient':['N·s/m','kN·s/m'],
  'frequency':['Hz','kHz','mHz'],
  'velocity':['m/s','mm/s','m/min','mm/min','km/h','ft/s','in/s','mph'],
  'acceleration':['m/s²','mm/s²','ft/s²','in/s²'],
  'mass':['kg','g','lb','oz'],
  'mass moment of inertia':['kg·mm²','kg·m²','g·cm²'],
  'mass flow':['kg/s','g/s','kg/min'],
  'density':['kg/m³','g/cm³','lb/ft³'],
  'specific volume':['m³/kg','L/kg','cm³/kg'],
  'quadratic head loss coefficient':['m/(L/min)²','m/(L/s)²','m/(m³/s)²'],
  'force':['N','kN','mN','lbf','kip'],
  'moment':['N·m','N·mm','kN·m','in·lbf','ft·lbf'],
  'energy':['J','kJ','MJ','W·h','kW·h'],
  'impulse':['N·s','kN·s','N·ms','kg·m/s'],
  'power':['W','kW','mW','hp'],
  'force per length':['N/m','N/mm','kN/m','kN/mm','lbf/in'],
  'pressure or stress':['Pa','kPa','MPa','GPa','bar','psi','ksi'],
  'temperature':['°C','K','°F','°R'],
  'temperature difference':['ΔK','Δ°C','Δ°F'],
  'pressure rate':['Pa/s','kPa/s','MPa/s'],
  'temperature rate':['K/s','K/min','°F/s','°F/min'],
  'thermal resistance':['K/W','K/kW','°C/W'],
  'thermal conductance':['W/K','kW/K','W/°C'],
  'thermal conductivity':['W/(m·K)','mW/(m·K)'],
  'linear expansion coefficient':['μm/(m·K)','K⁻¹','μin/(in·°F)'],
  'heat flux':['W/m²','kW/m²'],
  'heat transfer coefficient':['W/(m²·K)','kW/(m²·K)'],
  'entropy or heat capacity':['J/K','kJ/K'],
  'amount of substance':['mol','mmol'],
}
export function unitChoices(unit:string):string[] {
  const key=normalize(unit)
  const entry=convert.get(key)
  if(!entry)return [unit]
  if(!key)return [unit,'%']
  const options=entry.dimension==='ratio' && !['ratio','%','percent'].includes(key)
    ? ['strain','%','με']
    : entry.dimension==='frequency' && !['Hz','kHz','mHz','cycles/s'].includes(key)
      ? ['s⁻¹','min⁻¹','h⁻¹']
      : menus[entry.dimension]??[]
  return [unit,...options.filter(other=>normalize(other)!==key)]
}

function scaledValue(value:number,from:Unit,to:Unit):number {
  // Applying a direct factor avoids overflow in an unnecessary SI intermediate.
  if(from.offset===to.offset)return value*(from.scale/to.scale)
  // Preserve the exact Celsius/Fahrenheit freezing point through both directions.
  if(from.offset && to.offset)return from.scale===1 ? value*1.8+32 : (value-32)/1.8
  return (value*from.scale+from.offset-to.offset)/to.scale
}

// Selectors express the quantity itself. Only learner text below can infer
// the meaning of a bare degree from a field asking for an interval.
export function convertQuantity(value:number,from:string,to:string):number {
  if(!Number.isFinite(value)) throw RangeError('Enter a finite quantity.')
  const source=convert.get(normalize(from)),target=convert.get(normalize(to))
  if(!source||!target||source.dimension!==target.dimension) throw RangeError('Choose compatible units.')
  const result=scaledValue(value,source,target)
  if(!Number.isFinite(result)||(value!==0&&result===0&&source.offset===target.offset)) {
    throw RangeError('The converted value is outside the numerical range.')
  }
  return result
}

export type Parsed = { value: number } | { error: string; pattern: string }

export function parseQuantity(raw: string, unit: string): Parsed {
  const bad = { error: 'Enter one finite decimal or scientific notation value with an optional unit.', pattern: 'format' }
  if (typeof raw !== 'string' || !raw.trim() || raw.length>100) return bad
  const text = raw.trim().replace(/−/gu,'-')
  // An integer thousands separator is deliberately ambiguous. Never silently
  // reinterpret 1,000 as either one or one thousand.
  if (/[0-9],[0-9]/u.test(text)) return {error:'Use a decimal point and omit thousands separators.', pattern:'format'}
  const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(.*)$/u.exec(text)
  if (!match || /^[+\-.,]/u.test(match[2])) return bad
  const given = Number(match[1])
  if (!Number.isFinite(given) || (given===0 && /[1-9]/.test(match[1].split(/[eE]/)[0]))) return bad
  const target = convert.get(normalize(unit))
  if (!target) throw new RangeError('Unknown requested unit ' + unit)
  const suffix = match[2].trim()
  if (!suffix) return { value: given }
  let from = convert.get(normalize(suffix))
  if ((target.dimension==='bolt count'||target.dimension==='encoder count') && /^counts?$/u.test(suffix)) from=target
  if (target.dimension==='count' && suffix==='teeth') from=target // legacy generic count
  if (from && (target.dimension==='fraction of rated speed'||target.dimension==='fraction of movement')
    && ['%','percent','ratio'].includes(suffix)) from={...from,dimension:target.dimension}
  if (target.dimension==='force' && from?.dimension==='mass') return {
    error:'That unit reports mass. Use a force unit such as N, kN or lbf. Converting a mass to its weight also requires the local gravity.',
    pattern:'unit',
  }
  if (target.dimension.startsWith('volume') && /^(gal|gpm|gal\/min)$/iu.test(suffix)) return {
    error:'US and imperial gallons differ. Specify US gal or US gal/min, or convert the reading to liters or liters per minute.',
    pattern:'unit',
  }
  if ((target.dimension==='moment'||target.dimension==='energy') && /^(?:(?:ft|in)[·-]?lb|lb[·-]?(?:ft|in))$/u.test(normalize(suffix))) return {
    error:'Specify pound-force in that product. For example, use ft·lbf or in·lbf.',
    pattern:'unit',
  }
  // NIST SP 330 §2.3.4. Work may be reported in N·m. Reporting a moment
  // in joules obscures the physical quantity and should invite a unit repair.
  if (target.dimension==='energy' && from?.dimension==='moment') from={...from,dimension:'energy'}
  if (target.dimension==='moment' && from?.dimension==='energy') return {
    error:'That unit describes energy. Report this moment as force times perpendicular distance, in '+unit+' or an equivalent unit.',
    pattern:'unit',
  }
  if (target.dimension==='viscous coefficient' && from?.dimension==='mass flow') from = {...from, dimension:target.dimension}
  if (target.dimension==='temperature difference' && from?.dimension==='temperature') {
    from = {dimension:target.dimension, scale:from.scale, offset:0}
  }
  if (!from || !normalize(suffix) || from.dimension!==target.dimension) return {
    error: unit ? 'Check the unit for ' + target.dimension + '. Use ' + unit + ' or an equivalent unit.' : 'Enter a dimensionless ratio or a percentage.',
    pattern:'unit'
  }
  const value=scaledValue(given,from,target)
  if (!Number.isFinite(value) || (value===0 && given!==0 && from.offset===target.offset)) return bad
  return { value }
}

export function close(value: number, wanted: number, field: Pick<Field,'abs'|'rel'>) {
  return Math.abs(value - wanted)<=Math.max(field.abs, Math.abs(wanted)*field.rel) + 8*Number.EPSILON*Math.max(1,Math.abs(wanted))
}
