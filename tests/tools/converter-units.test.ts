import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {convertQuantity,parseQuantity,unitChoices,unitDetails} from '../../src/bank/units'
import {quantities} from '../../src/tools/conversion/catalog'
import {explain,otherUnits,unitName} from '../../src/tools/conversion/display'
import {evaluate,fromQuery,resolveUnit,startReading,swap} from '../../src/tools/conversion/model'

// Reference values in the catalog's SI scale. Customary factors are also
// checked against NIST SP 811 estimates below. Nothing here reads bank scales.
const inch=.0254,foot=.3048,lb=.45359237,lbf=4.4482216152605,ftlb=1.3558179483314004
const gallon=.003785411784,imperial=.00454609,btu=1055.05585262
const factors:Record<string,number>={
  m:1,mm:.001,μm:1e-6,nm:1e-9,cm:.01,km:1e3,in:inch,thou:2.54e-5,ft:foot,yd:.9144,mi:1609.344,nmi:1852,
  'm²':1,'mm²':1e-6,'cm²':1e-4,'km²':1e6,'in²':.00064516,'ft²':.09290304,'yd²':.83612736,ha:1e4,
  'm³':1,L:.001,mL:1e-6,'cm³':1e-6,'mm³':1e-9,'in³':.000016387064,'ft³':.028316846592,'yd³':.764554857984,
  'US gal':gallon,'imp gal':imperial,'US fl oz':.0000295735295625,'imp fl oz':.0000284130625,
  kg:1,lbm:lb,g:.001,mg:1e-6,t:1e3,oz:.028349523125,slug:14.59390293720636,
  'm⁴':1,'mm⁴':1e-12,'cm⁴':1e-8,'in⁴':inch**4,'ft⁴':foot**4,
  'kg·m²':1,'kg·mm²':1e-6,'g·cm²':1e-7,'lbm·in²':lb*inch**2,'lbm·ft²':lb*foot**2,'slug·ft²':ftlb,
  s:1,ms:1e-3,μs:1e-6,ns:1e-9,min:60,h:3600,day:86400,
  'm/s':1,'km/h':1/3.6,mph:.44704,knot:1852/3600,'mm/s':.001,'cm/s':.01,'m/min':1/60,
  'cm/min':1/6000,'mm/min':1/60000,'ft/s':foot,'in/s':inch,'ft/min':.00508,'in/min':inch/60,
  'm/s²':1,'g₀':9.80665,'ft/s²':foot,'in/s²':inch,'mm/s²':.001,'cm/s²':.01,
  rad:1,'°':Math.PI/180,rev:2*Math.PI,arcmin:Math.PI/(60*180),arcsec:Math.PI/(3600*180),
  'rad/s':1,rpm:Math.PI/30,'°/s':Math.PI/180,'rev/s':2*Math.PI,
  'rad/s²':1,'rpm/s':Math.PI/30,'°/s²':Math.PI/180,'rev/s²':2*Math.PI,
  Hz:1,kHz:1e3,mHz:.001,MHz:1e6,'s⁻¹':1,'min⁻¹':1/60,'h⁻¹':1/3600,
  '% rated':.01,'fraction of rated speed':1,'% of move':.01,'fraction of move':1,
  N:1,lbf,kN:1e3,MN:1e6,mN:1e-3,kip:4448.2216152605,kgf:9.80665,ozf:.27801385095378125,
  'N·m':1,'lbf·ft':ftlb,'lbf·in':.1129848290276167,'N·mm':1e-3,'N·cm':.01,'kN·m':1e3,'mN·m':1e-3,
  'μN·m':1e-6,'kip·ft':ftlb*1000,'kgf·m':9.80665,'kgf·cm':.0980665,
  'N·s':1,'kg·m/s':1,'kN·s':1e3,'N·ms':.001,'lbf·s':lbf,
  Pa:1,psi:6894.757293168361,kPa:1e3,hPa:100,mPa:.001,MPa:1e6,GPa:1e9,'N/mm²':1e6,bar:1e5,
  mbar:100,atm:101325,ksi:6894757.293168361,'kgf/cm²':98066.5,Torr:101325/760,mmHg:133.322387415,inHg:3386.388640341,
  'Pa/s':1,'kPa/s':1e3,'psi/s':6894.757293168361,'MPa/s':1e6,
  J:1,MWh:1e6*60*60,kWh:3.6e6,MJ:1e6,mJ:.001,kJ:1e3,Wh:3600,cal:4.184,kcal:4184,Btu:btu,'ft·lbf (work)':ftlb,'N·m (work)':1,
  W:1,hp:745.6998715822702,kW:1e3,mW:.001,MW:1e6,PS:735.49875,'Btu/h':.2930710701722222,'ft·lbf/s':ftlb,
  'N/m':1,'N/mm':1000,'kN/m':1e3,'kN/mm':1e6,'lbf/in':lbf/inch,'lbf/ft':lbf/foot,
  'N·s/m':1,'lbf·s/in':lbf/inch,'kN·s/m':1e3,'lbf·s/ft':lbf/foot,
  ratio:1,με:1e-6,'%':.01,'mm/mm':1,ppm:1e-6,
  'm³/s':1,'L/min':1/60000,'US gal/min':gallon/60,'imp gal/min':imperial/60,'m³/min':1/60,'m³/h':1/3600,
  'L/s':.001,'L/h':1/36e5,'mL/s':1e-6,'mL/min':1/6e7,'ft³/s':.028316846592,'ft³/min':.0004719474432,
  'kg/s':1,'kg/h':1/3600,'g/s':.001,'kg/min':1/60,'lbm/s':lb,'lbm/min':lb/60,'lbm/h':lb/3600,
  'kg/m³':1,'g/cm³':1000,'kg/L':1e3,'lbm/ft³':lb/foot**3,'lbm/in³':lb/inch**3,'slug/ft³':lbf/foot**4,
  'm³/kg':1,'L/kg':.001,'cm³/kg':1e-6,'ft³/lbm':foot**3/lb,
  'Pa·s':1,cP:.001,'mPa·s':.001,'μPa·s':1e-6,P:.1,'lbf·s/ft²':47.88025898033584,
  'm²/s':1,cSt:1e-6,'mm²/s':1e-6,St:.0001,'cm²/s':.0001,'ft²/s':.09290304,
  'm/(m³/s)²':1,'m/(L/min)²':3.6e9,'m/(L/s)²':1e6,
  K:1,'°C':1,'°F':5/9,'°R':5/9,'ΔK':1,'Δ°C':1,'Δ°F':5/9,'Δ°R':5/9,
  'K/s':1,'°F/min':1/108,'K/min':1/60,'°C/min':1/60,'°C/s':1,'°F/s':5/9,
  'K⁻¹':1,'μm/(m·K)':1e-6,'μin/(in·°F)':1.8e-6,'ppm/K':1e-6,'ppm/°F':1.8e-6,'1/°F':1.8,
  'K/W':1,'K/kW':.001,'°C/W':1,'h·°F/Btu':2000/btu,
  'W/K':1,'Btu/(h·°F)':btu/2000,'kW/K':1e3,'W/°C':1,
  'W/(m·K)':1,'mW/(m·K)':.001,'Btu/(h·ft·°F)':btu/(2000*foot),
  'W/m²':1,'kW/m²':1e3,'Btu/(h·ft²)':btu/(3600*foot**2),
  'W/(m²·K)':1,'Btu/(h·ft²·°F)':btu/(2000*foot**2),'kW/(m²·K)':1e3,
  'J/K':1,'kJ/K':1e3,'Btu/°F':btu*1.8,
  'J/(kg·K)':1,'kJ/(kg·K)':1000,'J/(g·K)':1000,'Btu/(lb·°F)':btu*1.8/lb,
  mol:1,mmol:1e-3,kmol:1e3
}
const offset:Record<string,number>={'°C':273.15,'°F':459.67/1.8}
function expected(value:number,from:string,to:string){
  return (value*factors[from]+(offset[from]||0)-(offset[to]||0))/factors[to]
}
function close(actual:number,wanted:number,note:string){
  assert.ok(Number.isFinite(actual)&&Math.abs(actual-wanted)<=2e-12*Math.max(Math.abs(wanted),1e-14),
    note+' gave '+actual+' instead of '+wanted)
}

test('all 44 quantities and 270 unit labels have independently specified reference scales',()=>{
  const labels=quantities.flatMap(q=>q.units)
  assert.equal(quantities.length,44)
  assert.equal(new Set(quantities.map(q=>q.id)).size,44)
  assert.equal(new Set(quantities.map(q=>unitDetails(q.si)!.dimension)).size,44)
  assert.equal(labels.length,270)
  assert.deepEqual(new Set(labels),new Set(Object.keys(factors)))
  for(const q of quantities){
    assert.equal(factors[q.si],1)
    assert.ok(q.units.includes(q.si))
    for(const unit of q.units){
      const first=startReading(q,unit)
      assert.notEqual(first.from,first.to)
      assert.ok(q.units.includes(first.to),unit)
      assert.deepEqual(resolveUnit(unit),{quantity:q,unit})
      assert.equal(unitDetails(unit)?.dimension,unitDetails(q.si)!.dimension,unit)
      assert.doesNotMatch(unitName(unit),/undefined|[⁻²³⁴Δ°μ]/)
      assert.match(unitName(unit),/^[a-zA-Z]/)
      if(q.id==='temperature')continue
      close(convertQuantity(1,unit,q.si),factors[unit],unit)
    }
  }
})

test('each of 2,120 ordered pairs supports starting links, input with unit, swaps and consistent alternate readings',t=>{
  let pairs=0
  for(const q of quantities)for(const from of q.units)for(const to of q.units){
    const label=from+' to '+to
    const initial=fromQuery(new URLSearchParams({unit:from,to}))
    assert.deepEqual(initial,{quantity:q,from,to,raw:'1'},label)
    for(const value of q.id==='temperature'?[22.375,267.75,525]:[-23.25,.001,13.5]){
      const target=expected(value,from,to)
      close(convertQuantity(value,from,to),target,label)
      const raw=String(value)+' '+from
      const parsed=parseQuantity(raw,to)
      assert.ok('value' in parsed,label)
      close(parsed.value,target,label)
      // Force the explicit suffix to override a different default source.
      const reading={...initial,from:q.units.find(unit=>unit!==from)!,raw}
      const answer=evaluate(reading)
      assert.ok('result' in answer,label)
      assert.equal(answer.from,from)
      assert.equal(answer.amount,value)
      close(answer.result,target,label)
      const reverse=evaluate(swap(reading))
      assert.ok('result' in reverse)
      close(reverse.result,value,label+' reversed')
      assert.deepEqual(swap(swap(reading)),reading,label+' restored')
      const lines=explain(reading,answer)
      assert.ok(lines.length>=1&&lines.length<=2)
      for(const line of lines)assert.doesNotMatch(line.instruction+line.reading,/undefined|NaN|Infinity/)
      for(const row of otherUnits(reading,answer)){
        assert.notEqual(row.unit,from)
        assert.notEqual(row.unit,to)
        assert.notEqual(row.value,null)
        close(row.value!,expected(value,from,row.unit),label+' via '+row.unit)
      }
    }
    pairs++
  }
  t.diagnostic(pairs+' ordered pairs × 3 reference values')
  assert.equal(pairs,2120)
})

test('published reference values distinguish similar symbols and different systems',()=>{
  const values:[number,string,string,number][]=[
    [1,'MWh','kWh',1000],[.25,'MWh','MJ',900],
    [1,'cP','Pa·s',.001],[1,'cSt','m²/s',1e-6],[1,'Btu/(lb·°F)','J/(kg·K)',4186.8],
    [1,'Btu/(h·ft²·°F)','W/(m²·K)',5.678263],[1,'Btu/(h·ft·°F)','W/(m·K)',1.730735],
    [1,'Btu/(h·ft²)','W/m²',3.154591],[1,'slug','kg',14.5939],[1,'lbf·s/ft²','Pa·s',47.88026],
    [1,'knot','m/s',.5144444],[1,'US gal','in³',231],[1,'imp gal','L',4.54609],
    [1,'US gal','US fl oz',128],[1,'imp gal','imp fl oz',160],[1,'Btu','J',1055.056],
    [1,'hp','ft·lbf/s',550],[1,'PS','W',735.49875],[1,'cal','J',4.184],
    [1,'inHg','Pa',3386.389],[760,'Torr','Pa',101325],[1,'mmHg','Pa',133.3224],
    [1,'MPa','mPa',1e9],[1,'MN','mN',1e9],[1,'MHz','mHz',1e9]
  ]
  for(const [value,from,to,wanted] of values)
    assert.ok(Math.abs(convertQuantity(value,from,to)/wanted-1)<1e-6,from+' to '+to)
  assert.notEqual(convertQuantity(760,'mmHg','Pa'),101325)
  for(const [unit,other] of [['Pa·s','mPa·s'],['mPa·s','Pa·s'],['J/(kg·K)','kJ/(kg·K)'],['kJ/(kg·K)','J/(kg·K)']]){
    assert.equal(unitChoices(unit)[0],unit)
    assert.ok(unitChoices(unit).includes(other))
  }
})

test('common thermometer landmarks convert exactly in the shared library across 16 pairs',()=>{
  const zero=[-273.15,-459.67,0,0],ice=[0,32,273.15,491.67],units=['°C','°F','K','°R']
  for(const [i,from] of units.entries())for(const [j,to] of units.entries()){
    for(const landmark of [zero,ice]){
      assert.equal(convertQuantity(landmark[i],from,to),landmark[j])
      assert.deepEqual(parseQuantity(landmark[i]+' '+from,to),{value:landmark[j]})
    }
    assert.equal(convertQuantity(1e-12,from,from),1e-12)
  }
  assert.equal(convertQuantity(459.67,'°R','°F'),0)
  assert.equal(convertQuantity(convertQuantity(0,'°F','K'),'K','°F'),0)
  assert.equal(convertQuantity(-40,'°F','°C'),-40)
  assert.equal(convertQuantity(18,'Δ°F','ΔK'),10)
})

test('common inch and foot dimensions meet at a support without truncating fractional nanometers',()=>{
  for(const unit of ['m','mm','in','μm','ft']){
    const end=convertQuantity(1,'ft',unit)
    assert.equal(convertQuantity(12,'in',unit),end)
    assert.equal(convertQuantity(304.8,'mm',unit),end)
    assert.deepEqual(parseQuantity('12 in',unit),{value:end})
  }
  assert.equal(convertQuantity(1,'ft','in'),12)
  assert.equal(convertQuantity(12,'in','m'),.3048)
  assert.equal(convertQuantity(1,'in','thou'),1000)
  assert.equal(convertQuantity(.125,'nm','m'),1.25e-10)
  assert.equal(convertQuantity(1e-18,'m','nm'),1e-9)
  assert.ok(Number.isFinite(convertQuantity(1e308,'m','km')))
})
