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
    .replace(/^deg\s+([CFR])$/u,'deg$1').replace(/^Δ\s+/u,'Δ')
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
      // Nms already means newton-milliseconds. Preserve the separators
      // in N·m·s so angular impulse cannot alias linear impulse.
      if (dimension!=='angular impulse' && key.includes('·') && !key.endsWith('·N') && !/-[1-5]/u.test(key) && !/^(% |fraction of )/.test(unit)) {
        const compact=key.replaceAll('·','')
        if (convert.has(compact)) throw new Error('Ambiguous compact unit ' + unit)
        convert.set(compact,{dimension,scale,offset})
      }
    }
  }
}
// Logarithmic acidity and the fictional currency of teaching problems.
add('acidity',[1,'pH'])
add('preference score',[1,'score points|score point|points|point'])
add('model dipole',[1,'dipole units|dipole unit|model units|model unit'])
add('unmet requests per test',[1,'requests/test|requests per test|request/test|request per test|requests|request'])
add('teaching cost',[1,'cost units|cost unit'])
add('teaching cost per part',[1,'cost units/part|cost units per part|cost unit/part'])
add('teaching cost per year',[1,'cost units/year|cost units per year|cost units/yr'])
add('credits per part',[1,'credits/part|credits per part|credit/part|credits|credit'])
// Course cash flows use a fixed currency. No exchange rates are implied.
add('US currency',[1,'USD|US dollar|US dollars|dollar|dollars|$|US$'],[.01,'cent|cents|¢'])
add('annual cash flow',[1,'USD/yr|USD/year|USD per year|$/yr|$/year|$ per year|dollars per year'],[.01,'cents/yr|cents/year|cents per year|¢/yr'])
add('cost per project day',[1,'USD/day|USD per day|$/day|$ per day|dollars per day'],[.01,'cents/day|cents per day|¢/day'])
add('ratio', [1,'|ratio|strain|m/m|mm/mm'],[1e-2,'%|percent'],[1e-6,'με|microstrain|ppm'])
add('fraction of rated speed',[1e-2,'% rated|% of rated speed'],[1,'fraction of rated speed'])
add('fraction of movement',[1e-2,'% of move'],[1,'fraction of move'])
add('magnification',[1,'×|x'])
add('alignment attempts',[1,'attempts|attempt'])
add('expected units',[1,'units|unit'])
add('completed jobs',[1,'jobs|job|completions|completion|jobs per 1000|completions per 1000 jobs'])
add('effective coil turns',[1,'active turns|active turn|coils|coil'])
add('accepted production',[1,'accepted parts|accepted part|part'])
add('load cycles',[1,'load cycles|load cycle|cycle'])
add('missed flaws',[1,'misses|miss|missed flaw|missed flaws'])
add('duty blocks',[1,'blocks|block'])
add('length', [1,'m|meter|meters|metre|metres'],[1e-3,'mm|millimeters|millimetres'],[1e-6,'μm|microns'],[1e-9,'nm'],[.01,'cm'],[1e3,'km'],[.0254,'in|inch|inches'],[.3048,'ft|feet'])
add('area', [1,'m²'],[1e-6,'mm²'],[1e-4,'cm²'],[.0254**2,'in²'])
add('volume', [1,'m³'],[1e-3,'L|l|liters|litres|dm³'],[1e-6,'mL|ml|cm³|cc'],[1e-9,'mm³'])
add('volume per time', [1,'m³/s'],[1e-3,'L/s|l/s'],[1e-3/60,'L/min|l/min|LPM'],[1e-6,'mL/s|cm³/s'],[1/3600,'m³/h'])
add('flexural rigidity',[1,'N·m²'],[1e-6,'N·mm²'],[1000,'kN·m²'],[.001,'kN·mm²'])
add('second moment of area', [1,'m⁴'],[1e-12,'mm⁴'],[1e-8,'cm⁴'])
add('time', [1,'s|sec|seconds|second'],[1e-3,'ms'],[1e-6,'μs'],[60,'min|minute|minutes'],[3600,'h|hr|hours'])
add('angle', [1,'rad|radian|radians'],[.001,'mrad|milliradian|milliradians'],[1e-6,'μrad|microradian|microradians'],[Math.PI/180,'°|deg|degree|degrees'],[2*Math.PI,'rev|turns|turn'])
add('angular speed', [1,'rad/s'],[Math.PI/180,'°/s|deg/s'],[2*Math.PI/60,'rpm|RPM|rev/min'],[2*Math.PI,'rev/s|rps'])
add('angular acceleration', [1,'rad/s²'],[Math.PI/180,'°/s²|deg/s²'],[2*Math.PI,'rev/s²'],[Math.PI/30,'rpm/s|RPM/s|rev/(min·s)'])
add('viscous coefficient', [1,'N·s/m'],[1e3,'kN·s/m'])
// Fluid properties and damping coefficients describe different quantities.
// NIST SP 811 B.9 distinguishes dynamic viscosity from kinematic viscosity.
add('dynamic viscosity',[1,'Pa·s|N·s/m²|kg·m⁻¹·s⁻¹'],[1e-3,'mPa·s|cP|centipoise'],[1e-6,'μPa·s'],[.1,'P|poise'])
add('kinematic viscosity',[1,'m²/s'],[1e-6,'mm²/s|cSt|centistokes'],[1e-4,'cm²/s|St|stokes'])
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
add('energy', [1,'J|joule|joules|W·s|Pa·m³|kPa·L'],[1e3,'kJ|kW·s|kPa·m³|MPa·L'],[1e-3,'mJ'],[1e6,'MJ'],[3600,'W·h'],[3.6e6,'kW·h'],[3.6e9,'MW·h'])
add('impulse', [1,'N·s|kg·m/s'],[1e3,'kN·s'],[1e-3,'N·ms|mN·s'])
add('angular impulse',[1,'N·m·s|kg·m²/s|kg·m²·s⁻¹|J·s'],[1e3,'kN·m·s|kJ·s'],[1e-3,'N·mm·s|mN·m·s|N·m·ms|mJ·s'],[1e-6,'kg·mm²/s'])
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
add('specific heat capacity',[1,'J/(kg·K)|J/(kg·°C)|J·kg⁻¹·K⁻¹'],
  [1e3,'kJ/(kg·K)|kJ/(kg·°C)|J/(g·K)|J/(g·°C)|kJ·kg⁻¹·K⁻¹'],
  [4186.8,'Btu/(lb·°F)|Btu/(lbm·°F)|BTU/(lb·°F)|BTU/(lbm·°F)'])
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
const inch=.0254, foot=.3048, pound=.45359237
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

// Handbook conversions retain the original reference system. A gallon
// needs an explicit system. Btu means International Table, cal is the
// thermochemical calorie and hp is mechanical horsepower.
const imperialGallon=4.54609e-3,nauticalMile=1852,btu=4186.8*pound*(5/9)
add('length',[.9144,'yd|yard|yards'],[1609.344,'mi|mile|miles'],[nauticalMile,'nmi'],[.0000254,'thou'],
  [.0254,'international inch'],[foot,'foot'],[1e-3,'millimeter|millimetre'],[1e-6,'micron|micrometer|micrometre'])
add('area',[.9144**2,'yd²'],[1e6,'km²'],[1e4,'ha'])
add('volume',[.9144**3,'yd³'],[gallon/128,'US fl oz'],[imperialGallon,'imp gal|UK gal|Imperial gal|imperial gal'],
  [imperialGallon/160,'imp fl oz|UK fl oz|Imperial fl oz'],[1e-3,'liter|litre'])
add('volume per time',[imperialGallon/60,'imp gal/min|UK gal/min|Imperial gal/min|imperial gal/min'],
  [1e-3/3600,'L/h|l/h'],[1e-6/60,'mL/min|cm³/min'],[1/60,'m³/min'])
add('mass',[poundForce/foot,'slug|slugs'],[pound,'pound|pounds|lbs'],[1,'kilogram'],[.001,'gram'])
add('mass flow',[1/3600,'kg/h'],[pound,'lb/s|lbm/s'],[pound/60,'lb/min|lbm/min'],[pound/3600,'lb/h|lbm/h'])
add('density',[pound/inch**3,'lb/in³|lbm/in³'],[poundForce/foot**4,'slug/ft³'])
add('specific volume',[foot**3/pound,'ft³/lb|ft³/lbm'])
add('mass moment of inertia',[pound*inch**2,'lbm·in²'],[pound*foot**2,'lbm·ft²'],[poundForce*foot,'slug·ft²'])
add('velocity',[nauticalMile/3600,'knot|knots|kn|kt'])
add('acceleration',[9.80665,'g₀|standard gravity'])
add('angle',[Math.PI/10800,'arcmin'],[Math.PI/648000,'arcsec'])
add('time',[1e-9,'ns'],[86400,'day|days|d'])
add('frequency',[1e6,'MHz'])
add('force',[poundForce/16,'ozf'])
add('moment',[9.80665,'kgf·m|kgf-m'],[.0980665,'kgf·cm'],[1000*poundForce*foot,'kip·ft'])
// An explicit work label keeps the selector dimensions strict, even though
// the numerical unit factors for force times length are the same.
add('energy',[poundForce*foot,'ft·lbf (work)'],[1,'N·m (work)'],[4.184,'cal|cal_th'],[4184,'kcal|kcal_th'],
  [btu,'Btu|BTU|Btu_IT|BTU_IT'])
add('power',[btu/3600,'Btu/h|BTU/h|Btu_IT/h|BTU_IT/h'],[75*9.80665,'PS|metric hp'])
add('impulse',[poundForce,'lbf·s'])
add('viscous coefficient',[poundForce/foot,'lbf·s/ft'],[poundForce/inch,'lbf·s/in'])
add('pressure or stress',[1e-3,'mPa'],[100,'hPa|mbar'],[98066.5,'kgf/cm²'],[101325/760,'Torr|torr'],
  [13595.1*9.80665/1000,'mmHg'],[13595.1*9.80665*inch,'inHg'])
add('pressure rate',[psi,'psi/s'])
add('dynamic viscosity',[poundForce/foot**2,'lbf·s/ft²'])
add('kinematic viscosity',[foot**2,'ft²/s'])
add('thermal resistance',[3600*(5/9)/btu,'h·°F/Btu'])
add('thermal conductance',[btu/3600*(9/5),'Btu/(h·°F)'])
add('thermal conductivity',[btu/3600/foot*(9/5),'Btu/(h·ft·°F)'])
add('heat transfer coefficient',[btu/3600/foot**2*(9/5),'Btu/(h·ft²·°F)'])
add('heat flux',[btu/3600/foot**2,'Btu/(h·ft²)'])
add('entropy or heat capacity',[btu*(9/5),'Btu/°F'])
add('amount of substance',[1e3,'kmol'])
// Chemistry and electromagnetism. Keep charge, temperature and the
// capacitor unit explicit in the registry. A C or F suffix on its own is
// resolved only in the context of a compatible requested quantity.
add('amount of substance',[1e-6,'μmol'],[1e-9,'nmol'])
add('density',[1,'g/L|mg/mL'],[1000,'g/mL'],[.001,'mg/L'])
add('molar mass',[1,'kg/mol'],[.001,'g/mol|kg/kmol|g·mol⁻¹'])
add('amount concentration',[1,'mol/m³|mmol/L|mM'],[1000,'mol/L|M|mol/dm³|mol·L⁻¹|mol/l'],[.001,'μmol/L|μM'])
add('specific energy',[1,'J/kg|J·kg⁻¹|m²/s²'],[1e3,'kJ/kg|J/g|kJ·kg⁻¹'],[1e6,'MJ/kg|kJ/g'])
add('molality',[1,'mol/kg'],[.001,'mmol/kg'])
add('molar energy',[1,'J/mol|J·mol⁻¹|kJ/kmol'],[1e3,'kJ/mol|kJ·mol⁻¹'],[1e6,'MJ/mol'])
add('molar heat capacity',[1,'J/(mol·K)|J·mol⁻¹·K⁻¹|J/mol/K'],[1e3,'kJ/(mol·K)|kJ·mol⁻¹·K⁻¹|kJ/mol/K'])
add('molar flow',[1,'mol/s'],[1e3,'kmol/s'],[1/60,'mol/min'],[.001,'mmol/s'])
add('molar volume',[1,'m³/mol'],[.001,'L/mol|m³/kmol'],[1e-6,'mL/mol|cm³/mol'])
add('change in concentration per time',[1,'mol/(m³·s)|mmol/(L·s)'],[1000,'mol/(L·s)|M/s|mol/L/s'])
add('second-order rate constant',[1,'m³/(mol·s)'],[.001,'L/(mol·s)|M⁻¹·s⁻¹'])
add('frequency',[1e9,'GHz'],[1e12,'THz'])
add('force',[1e-6,'μN'],[1e-9,'nN'])
add('power',[1e-6,'μW'],[1e-9,'nW'])
add('energy',[1e-12,'pJ'])
add('energy',[1.602176634e-19,'eV'],[1.602176634e-16,'keV'],[1e-6,'μJ'],[1e-9,'nJ'])
add('electric potential',[1,'V|volt|volts|J/C'],[1e3,'kV'],[1e-3,'mV'],[1e-6,'μV'])
add('electric current',[1,'A|ampere|amperes|amps|amp'],[1e-3,'mA'],[1e-6,'μA'],[1e-9,'nA'],[1e3,'kA'])
add('electric charge',[1,'coulomb|coulombs|C (charge)|A·s'],[.001,'mC'],[1e-6,'μC'],[1e-9,'nC'],[1e-12,'pC'],[3600,'A·h'],[3.6,'mA·h'])
add('capacitance',[1,'farad|farads|F (capacitance)|C/V'],[.001,'mF'],[1e-6,'μF'],[1e-9,'nF'],[1e-12,'pF'])
add('electrical resistance',[1,'Ω|ohm|ohms|V/A'],[1e3,'kΩ|kohm|kohms'],[1e6,'MΩ|Mohm|Mohms'],[.001,'mΩ|mohm'])
add('electrical conductance',[1,'S|siemens|A/V'],[.001,'mS'],[1e-6,'μS'])
add('resistivity',[1,'Ω·m|ohm·m'],[.01,'Ω·cm'],[1e-8,'μΩ·cm'])
add('electric field',[1,'V/m|N/C'],[1e3,'kV/m|V/mm'])
add('electric flux',[1,'N·m²/C|V·m'])
add('magnetic flux density',[1,'T|tesla|Wb/m²'],[.001,'mT'],[1e-6,'μT'],[1e-9,'nT'])
add('magnetic flux',[1,'Wb|weber|V·s|T·m²'],[.001,'mWb'],[1e-6,'μWb'])
add('inductance',[1,'H|henry|henries|Wb/A'],[.001,'mH'],[1e-6,'μH'])
// Distinguish the measured quantities even when their dimensions coincide.
// The length in a stress intensity factor is under a square root.
add('stress intensity',[1,'Pa·√m|Pa·sqrt(m)'],[1e3,'kPa·√m|kPa·sqrt(m)'],
  [1e6,'MPa·√m|MPa·sqrt(m)'],[1e6*Math.sqrt(.001),'MPa·√mm|MPa·sqrt(mm)'])
add('energy per area',[1,'J/m²'],[1e3,'kJ/m²'],[1e4,'J/cm²'],[1e6,'J/mm²'])
add('crack extension per cycle',[1,'m/cycle'],[1e-3,'mm/cycle'],[1e-6,'μm/cycle'],[1e-9,'nm/cycle'])
add('torsional stiffness',[1,'N·m/rad'],[1e3,'kN·m/rad'],[1e-3,'N·mm/rad'],
  [180/Math.PI,'N·m/°|N·m/deg'],[.18/Math.PI,'N·mm/°|N·mm/deg'])
add('compliance',[1,'m/N'],[1e-3,'mm/N|m/kN'],[1e-6,'mm/kN|μm/N'],[1e-9,'μm/kN|nm/N'])
add('mass times eccentricity',[1,'kg·m'],[.001,'kg·mm|g·m'],[1e-6,'g·mm'],[1e-9,'mg·mm'])
add('mass ratio',[1,'kg/kg|g/g'],[1e-3,'g/kg'],[1e-6,'mg/kg'])
add('molar flux',[1,'mol/(m²·s)|mol/m²/s'],[.001,'mmol/(m²·s)'],[1e-6,'μmol/(m²·s)'])
add('mass flux',[1,'kg/(m²·s)|kg/m²/s'],[.001,'g/(m²·s)'],[1e-6,'mg/(m²·s)'])
// Keyboard spellings for symbols that can be hard to type on a phone.
add('temperature',[1,'Celsius',273.15],[5/9,'Fahrenheit',273.15-32*5/9],[5/9,'Rankine'])
add('temperature difference',[1,'delta K|delta C|delta °C'],[5/9,'delta F|delta °F|delta R|delta °R'])
add('volume',[gallon,'US gallon|US gallons|US liquid gallon|US liquid gallons'],
  [imperialGallon,'imperial gallon|imperial gallons|UK gallon|UK gallons|imp gallon|imp gallons'])
add('volume per time',[gallon/60,'US gallon/min|US gallons/min'],
  [imperialGallon/60,'imp gpm|UK gpm|imperial gpm|imperial gallon/min|imperial gallons/min'])
add('pressure or stress',[1,'pascal|pascals'],[1e3,'kilopascal|kilopascals'],[1e6,'megapascal|megapascals'])

// Course measurements include products, inverse units and ratios with
// specialized meanings. Match complete unit strings. SI factors are per unit.
const litersPerMinute=1e-3/60
add('capacitance per length',[1,'F/m'],[1e-9,'pF/mm|nF/m'],[1e-12,'pF/m'])
add('mass per length',[1,'kg/m|g/mm'],[1e-3,'g/m|mg/mm'],[1e-6,'mg/m'])
add('length slope',[1e-3,'μm/mm|mm/m'],[1e-6,'μm/m'])
add('temperature gradient',[1,'K/m|°C/m|ΔK/m|Δ°C/m'],[1e3,'K/mm|°C/mm'],[100,'K/cm|°C/cm'])
add('power per squared flow rate',[1,'W/(m³/s)²'],[1/litersPerMinute**2,'W/(L/min)²'],[1e6,'W/(L/s)²'])
add('voltage per force',[1,'V/N|mV/mN'],[1e-3,'mV/N|V/kN'],[1e-6,'μV/N'])
add('angular energy curvature',[1,'J/rad²|N·m/rad²'],[1e-3,'mJ/rad²'])
add('reciprocal area',[1,'m⁻²|1/m²'],[1e6,'mm⁻²|1/mm²'],[1e4,'cm⁻²|1/cm²'])
add('reciprocal length',[1,'m⁻¹|1/m|m²/m³'],[1e3,'mm⁻¹|1/mm|mm²/mm³'],[100,'cm⁻¹|1/cm|cm²/cm³'])
add('pressure per cubed flow rate',[1,'Pa/(m³/s)³'],[1e3/litersPerMinute**3,'kPa/(L/min)³'],[1/litersPerMinute**3,'Pa/(L/min)³'],[1e9,'Pa/(L/s)³'])
add('squared force',[1,'N²'],[1e6,'kN²'],[1e-6,'mN²'])
add('area',[1e-12,'μm²'])
add('resistance per squared current',[1,'Ω/A²|ohm/A²'],[1e6,'Ω/mA²|ohm/mA²'])
add('energy per length',[1,'J/m|mJ/mm'],[1e3,'J/mm|kJ/m'])
add('time per area',[1,'s/m²'],[1e4,'s/cm²'],[1e6,'s/mm²'])
add('thermal resistance times area',[1,'m²·K/W|K·m²/W|m²·°C/W'],[1e-4,'cm²·K/W'],[1e-6,'mm²·K/W'])
add('displacement per mass moment',[1,'μm/(g·mm)|m/(kg·m)|mm/(kg·mm)'],[1e3,'mm/(g·mm)'])
add('inverse time squared',[1,'s⁻²|1/s²'],[1/3600,'min⁻²|1/min²'],[1e6,'ms⁻²|1/ms²'])
add('logarithmic gain',[1,'dB|decibels|decibel'])
add('torque per angular speed',[1,'N·m·s/rad|N·m/(rad/s)'],[.001,'N·mm·s/rad'])
add('change in current per time',[1,'A/s|mA/ms'],[.001,'mA/s'],[1000,'A/ms'])
add('squared displacement per squared angle',[1,'m²/rad²'],[1e-6,'mm²/rad²'],[1e-4,'cm²/rad²'])
add('displacement per angle',[1,'m/rad'],[1e-3,'mm/rad'],[1e-6,'μm/rad'])
add('pressure gradient',[1,'Pa/m'],[1e3,'kPa/m|Pa/mm'],[1e6,'MPa/m|kPa/mm'])
add('processing time per part',[1,'s/part|s/piece'],[60,'min/part'],[1e-3,'ms/part'])
add('part rate',[1,'parts/s|pieces/s'],[1/60,'parts/min|pieces/min'],[1/3600,'parts/h|pieces/h|parts/hr'])
add('start rate',[1,'starts/s'],[1/60,'starts/min'],[1/3600,'starts/h|starts/hr'])
add('block rate',[1,'blocks/s'],[1/60,'blocks/min'],[1/3600,'blocks/h'])
// Track bits per second and storage bits separately. NIST distinguishes
// decimal and binary prefixes at https://physics.nist.gov/cuu/Units/binary.html
add('data size',[1,'bit|bits'],[8,'byte|bytes|B'],[8e3,'kB'],[8e6,'MB'],[8e9,'GB'],
  [8*2**10,'KiB'],[8*2**20,'MiB'],[8*2**30,'GiB'],[1e3,'kbit'],[1e6,'Mbit'],[1e9,'Gbit'])
add('data rate',[1,'bit/s|bits/s|bps'],[8,'B/s|byte/s|bytes/s'],[1e3,'kbit/s|kbps'],[1e6,'Mbit/s|Mbps'],[1e9,'Gbit/s|Gbps'],
  [8e3,'kB/s'],[8e6,'MB/s'],[8e9,'GB/s'],[8*2**10,'KiB/s'],[8*2**20,'MiB/s'],[8*2**30,'GiB/s'])
add('voltage gain',[1,'V/V|mV/mV'],[.001,'mV/V'])
add('percentage point change',[.01,'percentage points|percentage point|pp'])
add('command integral',[1,'command-seconds|command-second|command·s'],[.001,'command·ms'])
add('carbon dioxide equivalent',[1,'kg CO₂e|kg CO₂eq'],[.001,'g CO₂e|g CO₂eq'],[1e3,'t CO₂e'])
add('labor time per day',[60/86400,'person-minutes/day|person-min/day'],[3600/86400,'person-hours/day|person-h/day'])

// Keep the menus short. Spelling variants belong in the input vocabulary.
// The requested unit always stays first, including the empty ratio unit.
const menus:Record<string,string[]> = {
  'US currency':['USD','cents'],'annual cash flow':['USD/yr','cents/yr'],'cost per project day':['USD/day','cents/day'],
  'ratio':['ratio','%'],
  'fraction of rated speed':['% rated','fraction of rated speed'],
  'fraction of movement':['% of move','fraction of move'],
  'length':['mm','cm','m','μm','in','ft'],
  'area':['mm²','cm²','m²','in²','ft²'],
  'volume':['L','mL','cm³','m³','in³','ft³','US gal'],
  'volume per time':['L/min','L/s','m³/s','m³/h','US gal/min','ft³/min'],
  'flexural rigidity':['N·m²','N·mm²','kN·m²','kN·mm²'],
  'second moment of area':['mm⁴','cm⁴','m⁴','in⁴','ft⁴'],
  'time':['s','ms','μs','min','h'],
  'angle':['°','rad','rev'],
  'angular speed':['rpm','rad/s','°/s','rev/s'],
  'angular acceleration':['rpm/s','rad/s²','°/s²','rev/s²'],
  'viscous coefficient':['N·s/m','kN·s/m'],
  'dynamic viscosity':['Pa·s','mPa·s','μPa·s','cP','P'],
  'kinematic viscosity':['m²/s','mm²/s','cSt','St'],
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
  'energy':['J','kJ','MJ','W·h','kW·h','MW·h'],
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
  'specific heat capacity':['J/(kg·K)','kJ/(kg·K)','J/(g·K)','Btu/(lb·°F)'],
  'amount of substance':['mol','mmol'],
  'molar mass':['kg/mol','g/mol'],
  'amount concentration':['mol/L','mmol/L','mol/m³','μmol/L'],
  'specific energy':['J/kg','kJ/kg','J/g','MJ/kg'],
  'molality':['mol/kg','mmol/kg'],
  'molar energy':['kJ/mol','J/mol'],
  'molar heat capacity':['J/(mol·K)','kJ/(mol·K)'],
  'molar volume':['L/mol','m³/mol'],
  'molar flow':['mol/s','mol/min','kmol/s'],
  'electric potential':['V','mV','kV','μV'],
  'electric current':['A','mA','μA','nA'],
  'electric charge':['coulomb','mC','μC','nC','A·h'],
  'capacitance':['farad','mF','μF','nF','pF'],
  'electrical resistance':['Ω','kΩ','MΩ','mΩ'],
  'electrical conductance':['S','mS','μS'],
  'resistivity':['Ω·m','Ω·cm','μΩ·cm'],
  'electric field':['V/m','kV/m'],
  'magnetic flux density':['T','mT','μT'],
  'magnetic flux':['Wb','mWb','μWb'],
  'inductance':['H','mH','μH'],
  'stress intensity':['MPa·√m','MPa·√mm','kPa·√m','Pa·√m'],
  'energy per area':['J/m²','kJ/m²','J/cm²'],
  'crack extension per cycle':['m/cycle','mm/cycle','μm/cycle','nm/cycle'],
  'torsional stiffness':['N·m/rad','N·mm/rad','N·m/°','kN·m/rad'],
  'compliance':['m/N','mm/N','mm/kN','μm/N','μm/kN'],
  'mass times eccentricity':['kg·m','kg·mm','g·mm','mg·mm'],
  'mass ratio':['kg/kg','g/kg','mg/kg'],
  'molar flux':['mol/(m²·s)','mmol/(m²·s)','μmol/(m²·s)'],
  'mass flux':['kg/(m²·s)','g/(m²·s)','mg/(m²·s)'],
}
export function unitChoices(unit:string):string[] {
  const key=normalize(unit)
  const entry=convert.get(key)
  if(!entry)return [unit]
  if(!key)return [unit,'%']
  const options=entry.dimension==='ratio' && !['ratio','%','percent'].includes(key)
    ? ['strain','%','με']
    : entry.dimension==='frequency' && !['Hz','kHz','mHz','MHz','cycles/s'].includes(key)
      ? ['s⁻¹','min⁻¹','h⁻¹']
      : menus[entry.dimension]??[]
  return [unit,...options.filter(other=>normalize(other)!==key)]
}

/** The handbook can recognize aliases without owning another conversion table.
 * Return a copy so callers can never modify the shared grading vocabulary. */
// The ordinary parser and the exact comparison must read an ambiguous
// symbol alike. Resolve C and F using the requested electrical quantity
// before using the table's Celsius or Fahrenheit aliases.
function reportedUnit(key:string,target:string,context?:ReportingContext):Unit|undefined{
  if(key==='C'&&convert.get(normalize(target))?.dimension==='electric charge')return convert.get('coulomb')
  if(key==='F'&&convert.get(normalize(target))?.dimension==='capacitance')return convert.get('farad')
  // Micrometres per second express the encoder pitch directly. Keep the
  // accepted spellings on older questions which lack this convention.
  if(context==='specified limit'&&target==='mm/s'&&(key==='um/s'||key==='um·s-1'))
    return {dimension:'velocity',scale:1e-6,offset:0}
  return convert.get(key)
}

export function unitDetails(unit:string,target='',context?:ReportingContext) {
  const key=normalize(unit)
  const entry=reportedUnit(key,target,context)
  return entry ? {key,...entry} : undefined
}

// Apply the scale offsets to the input's round-trip decimal before converting
// back to a number. A binary offset subtraction alone would give 527.67 °R
// and 20 °C different readings, enough to reverse a heat-flow explanation.
function temperatureValue(value:number,from:Unit,to:Unit) {
  // 0 °F repeats in Celsius and kelvin. Preserve that one round-trip value
  // in each scale, without treating either neighboring input as zero.
  if(to.offset && to.scale!==1 && from.scale===1 && value===(from.offset?-160/9:45967/180))return 0

  const [decimal,exponent='0']=String(value).split('e')
  const dot=decimal.indexOf('.')
  const power=Number(exponent)-(dot<0?0:decimal.length-dot-1)
  const places=Math.max(2,-power)
  const input=BigInt(decimal.replace('.',''))*10n**BigInt(places+power)
  const hundredth=10n**BigInt(places-2)
  const offset=(unit:Unit)=>unit.offset?(unit.scale===1?27315n:45967n)*hundredth:0n
  const degrees=(unit:Unit)=>unit.scale===1?5n:9n
  const numerator=(input+offset(from))*degrees(to)-offset(to)*degrees(from)
  // Only division by 9 can repeat. Keep 25 extra decimal places through the
  // division, even for a one-unit numerator after cancellation.
  return Number(`${numerator*10n**25n/degrees(from)}e-${places+25}`)
}
function scaledValue(value:number,from:Unit,to:Unit):number {
  if(from.offset===to.offset&&from.scale===to.scale)return value
  // All current length factors are exact integer counts of nanometers.
  // Divide once at the end when the count fits. This keeps a load at
  // 12 inches on the same coordinate as a support at 1 foot. Precision
  // of the input is never clipped to a nanometer.
  if(from.dimension==='length' && to.dimension==='length'){
    const a=Math.round(from.scale*1e9),b=Math.round(to.scale*1e9)
    if(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&a/1e9===from.scale&&b/1e9===to.scale){
      const count=value*a
      return Number.isSafeInteger(count)?count/b:value*(a/b)
    }
  }
  if(from.dimension==='temperature'||from.dimension==='temperature difference')return temperatureValue(value,from,to)
  // Applying a direct factor avoids overflow in an unnecessary SI intermediate.
  if(from.offset===to.offset)return value*(from.scale/to.scale)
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

const formatError=()=>({error:'Enter one finite decimal or scientific notation value with an optional unit.',pattern:'format'})

/** Split one reading before resolving its unit in the context of a problem.
 * The original coefficient is retained for editable handbook fields. */
export function quantityParts(raw:string,unit='') {
  // Only US currency prompts accept leading currency notation. Keep the
  // same decimal, range and separator rules as every engineering value.
  if(unit.startsWith('USD')&&typeof raw==='string'&&raw.length<=100){
    const money=/^([+−-]?)(?:US\$|USD|\$)\s*([+−-]?)([0-9.][0-9.eE+−-]*)(?:\s*(?:\/\s*|per\s+)(yr|year|day))?$/u.exec(raw.trim())
    if(money){
      if(money[1]&&money[2])return formatError()
      raw=(money[1]||money[2])+money[3]+(money[4]?' USD/'+money[4]:' USD')
    }
  }
  if (typeof raw !== 'string' || !raw.trim() || raw.length>100) return formatError()
  const text = raw.trim().replace(/−/gu,'-')
  // An integer thousands separator is deliberately ambiguous. Never silently
  // reinterpret 1,000 as either one or one thousand.
  if (/[0-9],[0-9]/u.test(text)) return {error:'Use a decimal point and omit thousands separators.', pattern:'format'}
  const match = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(.*)$/u.exec(text)
  if (!match || /^[+\-.,]/u.test(match[2])) return formatError()
  const given = Number(match[1])
  if (!Number.isFinite(given) || (given===0 && /[1-9]/.test(match[1].split(/[eE]/)[0]))) return formatError()
  return {literal:match[1],given,suffix:match[2].trim()}
}

/** A saved assessment retains the unit rules it had when first issued. */
export type ReportingContext='length ratio'|'revolutions'|'nonperiodic rate'|'length limit'|'specified limit'

// The three workshop projects use an explicit set of additional spellings.
// Issued papers and earlier weeks keep their own word and symbol rules.
const projectReadings=new Map<string,Unit>()
function projectUnits(base:string,aliases:string,factor=1) {
  const known=convert.get(normalize(base))!
  for(const alias of aliases.split('|')){
    const key=normalize(alias)
    if(projectReadings.has(key)||convert.has(key))throw new Error('Ambiguous project unit '+alias)
    projectReadings.set(key,{...known,scale:known.scale*factor})
  }
}
projectUnits('Hz','cycle/s|hertz|Hertz|cycles per second|cycle per second')
projectUnits('W','kN·mm/s|kg·m²/s³|kN·mm·s⁻¹|kNmm/s')
projectUnits('kW','kilowatt|kilowatts|kN·m/s|kN·m·s⁻¹|kNm/s')
projectUnits('mW','N·mm/s|N·mm·s⁻¹|Nmm/s')
projectUnits('K/W','ΔK/W|Δ°C/W|degC/W|ΔC/W|ΔK·W⁻¹|Δ°C·W⁻¹|kelvin per watt|kelvins per watt')
projectUnits('K/kW','ΔK/kW|Δ°C/kW|degC/kW|ΔC/kW|K·kW⁻¹|°C·kW⁻¹|ΔK·kW⁻¹|Δ°C·kW⁻¹')
// A temperature rise per watt is an interval and has no temperature offset.
projectUnits('K/W','°F/W|Δ°F/W|degF/W|°F·W⁻¹|Δ°F·W⁻¹',5/9)
projectUnits('K/kW','°F/kW|Δ°F/kW|°F·kW⁻¹|Δ°F·kW⁻¹',5/9)

export function parseProjectQuantity(raw:string,unit:string):Parsed {
  return readQuantity(raw,unit,undefined,projectReadings)
}

export function parseQuantity(raw: string, unit: string,context?: ReportingContext): Parsed {
  return readQuantity(raw,unit,context)
}
function readQuantity(raw:string,unit:string,context?:ReportingContext,extra?:ReadonlyMap<string,Unit>):Parsed {
  const parts=quantityParts(raw,unit)
  if ('error' in parts) return parts
  const {given,suffix}=parts
  const target = convert.get(normalize(unit))
  if (!target) throw new RangeError('Unknown requested unit ' + unit)
  if (!suffix) return { value: given }
  const key=normalize(suffix)
  let from = reportedUnit(key,unit,context)??extra?.get(key)
  if(context==='length ratio'&&target.dimension==='ratio'&&from?.dimension==='length slope')
    from={...from,dimension:'ratio'}
  if(context==='revolutions'&&unit==='rev'&&/^(revolution|revolutions)$/i.test(key))
    from=target
  if(context==='nonperiodic rate'&&target.dimension==='frequency'&&from?.dimension==='frequency'
     &&!['1/s','s-1','min-1','1/min','h-1','1/h'].includes(key))
    return {error:'Hertz counts cycles per second. This rate describes change over time. Use 1/s, 1/min or 1/h.',pattern:'unit'}
  if((target.dimension==='teaching cost per year'||target.dimension==='teaching cost per part')&&from?.dimension==='teaching cost')from=target
  if(target.dimension==='length slope'&&from?.dimension==='ratio'&&['m/m','mm/mm','ratio','%','percent'].includes(normalize(suffix)))
    from={...from,dimension:target.dimension}
  if(target.dimension==='voltage gain'&&from?.dimension==='ratio'&&['ratio','%','percent'].includes(suffix))
    from={...from,dimension:target.dimension}
  if(target.dimension==='effective coil turns'&&['turn','turns','count','counts'].includes(suffix))from=target
  if((target.dimension==='expected units'||target.dimension==='missed flaws')&&['count','counts'].includes(suffix))from=target
  if(target.dimension==='accepted production'&&suffix==='parts')from=target
  if(target.dimension==='load cycles'&&['cycles','count','counts'].includes(suffix))from=target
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
    error: target.dimension==='kinematic viscosity'&&['m2/s','mm2/s','cm2/s'].includes(normalize(unit))
      ? 'Check the dimensions. Use '+unit+' or an equivalent area per time.'
      : unit ? 'Check the unit for ' + target.dimension + '. Use ' + unit + ' or an equivalent unit.' : 'Enter a dimensionless ratio or a percentage.',
    pattern:'unit'
  }
  const value=scaledValue(given,from,target)
  if (!Number.isFinite(value) || (value===0 && given!==0 && from.offset===target.offset))return formatError()
  return { value }
}

export function close(value: number, wanted: number, field: Pick<Field,'abs'|'rel'>) {
  return Math.abs(value - wanted)<=Math.max(field.abs, Math.abs(wanted)*field.rel) + 8*Number.EPSILON*Math.max(1,Math.abs(wanted))
}
