import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {convertQuantity,parseQuantity,quantityParts,unitChoices,unitDetails} from '../../src/bank/units'
import {lessonLinks,quantities} from '../../src/tools/conversion/catalog'
import {explain,format,otherUnits} from '../../src/tools/conversion/display'
import {chooseQuantity,chooseSource,editValue,evaluate,fromQuery,loadExample,resolveUnit,startReading,swap} from '../../src/tools/conversion/model'
import type {Reading} from '../../src/tools/conversion/model'
import {skills} from '../../src/course/catalog'

function select(id:string){return quantities.find(q=>q.id===id)!}
function read(unit:string,to?:string,raw='1'):Reading{
  return {...fromQuery(new URLSearchParams(to ? {unit,to} : {unit})),raw}
}
function result(reading:Reading) {
  const answer=evaluate(reading)
  assert.ok('result' in answer,reading.raw+' for '+reading.quantity.id)
  return answer
}
function invalid(reading:Reading,match:RegExp) {
  const answer=evaluate(reading)
  assert.ok('error' in answer,reading.raw+' must be invalid')
  assert.match(answer.error,match)
  assert.ok(!('result' in answer))
  assert.equal(swap(reading),reading)
  return answer
}

test('the legacy twelve quantity types and their readings are present with explicit work and gallon systems',()=>{
  const original={
    length:'m mm cm km in ft yd mi',area:'m² mm² cm² in² ft²',volume:'m³ L mL in³ ft³',mass:'kg g t lbm oz slug',
    force:'N kN MN lbf kip kgf',pressure:'Pa kPa MPa GPa bar atm psi ksi mmHg',
    energy:'J kJ MJ Wh kWh MWh cal kcal Btu',power:'W kW MW hp Btu/h ft·lbf/s',
    torque:'N·m kN·m lbf·ft lbf·in kgf·m',speed:'m/s km/h mph ft/s knot',flow:'m³/s L/s L/min ft³/s',temperature:'°C °F K °R'
  }
  for(const [id,list] of Object.entries(original))for(const unit of list.split(' ')){
    assert.ok(select(id).units.includes(unit),unit)
  }
  assert.ok(select('volume').units.includes('US gal'))
  assert.ok(select('flow').units.includes('US gal/min'))
  assert.ok(select('energy').units.includes('ft·lbf (work)'))
  assert.equal(result(fromQuery(new URLSearchParams())).result,1000)
})

test('each authored example opens its stated lesson and reproduces its engineering benchmark',()=>{
  const checks:Record<string,number>={
    length:12.7,area:2580.64,volume:18.92705892,mass:24.94758035,'area-inertia':832462.8512,inertia:.000045,
    time:.00025,speed:.4572,acceleration:-5.88399,angle:Math.PI/12,'angular-speed':60*Math.PI,
    'angular-acceleration':4*Math.PI,frequency:125,rated:.8,travel:40,force:200.16997268672247,
    torque:24.4047230699652,impulse:2.4,pressure:206.84271879505,'pressure-rate':-.8273708751802,energy:2.7,
    power:3.72849935791135,stiffness:32000,damping:350.25367049295,ratio:.075,flow:30.283294272,
    'mass-flow':5,density:2700,'specific-volume':.8,'dynamic-viscosity':.045,'kinematic-viscosity':.000032,
    'loss-coefficient':7.2,temperature:176+2/3,'temperature-change':10,'temperature-rate':-1/12,
    expansion:10,'thermal-resistance':.035,'thermal-conductance':40,'thermal-conductivity':.036,'heat-flux':1200,
    convection:25,'heat-capacity':1800,'specific-heat':4180,amount:25
  }
  assert.equal(new Set(quantities.map(q=>q.example.name)).size,quantities.length)
  assert.equal(new Set(quantities.map(q=>q.caution)).size,quantities.length)
  for(const q of quantities){
    const demo=loadExample(q),answer=result(demo)
    for(const id of lessonLinks(q))assert.ok(skills.some(skill=>skill.id===id),q.id+' '+id)
    assert.equal(new Set(lessonLinks(q)).size,2)
    assert.ok(q.example.prompt.length>40 && q.example.check.length>30,q.id)
    assert.equal(demo.to,q.example.to)
    assert.equal(answer.from,q.example.from)
    assert.notEqual(demo.from,demo.to)
    assert.ok(Math.abs(answer.result/checks[q.id]-1)<1e-11,q.id+' example')
  }
})

test('every multi-scale lab control, measurement and engineering tool has a compatible converter reading',async t=>{
  const {loadRig}=await import('../../src/rigs')
  const {allTools,converterPath}=await import('../../src/tools/catalog')
  const symbols=new Set<string>()
  function check(unit:string,id:string){
    if(['×','teeth','paths'].includes(unit))return
    const physical=unit||'ratio'
    const match=resolveUnit(physical)
    assert.ok(match,id+' '+physical)
    symbols.add(physical)
    for(const alternative of unitChoices(physical)){
      assert.equal(resolveUnit(alternative)?.quantity,match.quantity,id+' '+alternative)
    }
    if(unit==='% rated'||unit==='% of move')assert.equal(match.quantity.lesson,id)
  }
  for(const {id} of skills){
    const rig=await loadRig(id)
    for(const input of rig.controls)if(!input.options)check(input.unit,id)
    const report=rig.solve(rig.defaults)
    for(const item of report.metrics)check(item.unit,id)
    for(const plot of report.plots){
      check(plot.xUnit,id)
      check(plot.yUnit,id)
    }
  }
  const cases=(await allTools()).flatMap(tool=>tool.cases)
  for(const c of cases){
    const source=c.inputs[0].unit
    const initial=fromQuery(new URL(converterPath(source),'https://example.invalid').searchParams)
    assert.equal(initial.notice,undefined,c.id)
    assert.equal(initial.quantity,resolveUnit(source)?.quantity,c.id)
    const values=Object.fromEntries(c.inputs.map(i=>[i.key,i.initial]))
    for(const item of [...c.inputs,...c.solve(values).readings])check(item.unit,c.id)
  }
  const timer=select('travel'),shutter=await loadRig(timer.lesson)
  const report=shutter.solve({...shutter.defaults,shutter:result(loadExample(timer)).result,duration:4})
  assert.equal(report.metrics.find(m=>m.key==='time')?.value,1.6)
  assert.equal(skills.length,48)
  t.diagnostic(symbols.size+' unit spellings across '+skills.length+' labs and '+cases.length+' calculator cases.')
})

test('URL spelling, suffix grammar, inherited units, named ratios and scientific notation are explicit',()=>{
  const queries:[string,string,string][]=[
    ['mm%5E4&to=in%5E4','mm⁴','in⁴'],['mm','mm','in'],['%C2%B5m','μm','in'],
    ['kg%20m%5E2','kg·m²','kg·mm²'],['W%2F%28m%5E2%C2%B7K%29','W/(m²·K)','Btu/(h·ft²·°F)'],
    ['%C2%B0C&to=degF','°C','°F'],['rev%2Fmin','rpm','rad/s'],['US%20gpm&to=L%2Fmin','US gal/min','L/min'],
    ['BTU&to=kJ','Btu','kJ'],['%25%20rated','% rated','fraction of rated speed']
  ]
  for(const [query,from,to] of queries){
    const setup=fromQuery(new URLSearchParams('unit='+query))
    assert.deepEqual([setup.from,setup.to],[from,to],query)
    assert.equal(setup.notice,undefined)
  }
  assert.equal(fromQuery(new URLSearchParams('to=psi')).to,'psi')
  const typed:[string,string,string,string,number][]=[
    ['in','m','−2.5e+3 mm','mm',-2.5],['m','mm','+1.25E−2in','in',.3175],
    ['mm','in','25400 um','μm',1],['m²','in²','645.16 mm^2','mm²',1],
    ['K','°C','32 deg F','°F',0],['°R','K','0 Celsius','°C',273.15],['K','°F','273.15 kelvin','K',32],
    ['ΔK','Δ°C','18 delta F','Δ°F',10],['ΔK','Δ°C','−18 Δ °F','Δ°F',-10],
    ['Pa·s','mPa·s','2.5 cP','cP',2.5],['mPa·s','Pa·s','2500 uPa*s','μPa·s',.0025],
    ['J/(kg·K)','kJ/(kg·K)','750 J/(kg*K)','J/(kg·K)',.75],
    ['K⁻¹','μin/(in·°F)','18 µm/(m·K)','μm/(m·K)',10],
    ['lbm','kg','2 lb','lbm',.90718474],['US gal','L','3 imperial gallons','imp gal',13.63827],
    ['L','US gal','2 US gallons','US gal',2],['L/min','US gal/min','2 US gpm','US gal/min',2],
    ['kN·m','N·m','1000 N mm','N·mm',1],['kJ','J','1 ft-lbf','ft·lbf (work)',1.3558179483314],
    ['MJ','J','35 N*m','N·m (work)',35],['N·s/m','kN·s/m','5 kg/s','N·s/m',.005],
    ['% rated','fraction of rated speed','27.5%','% rated',.275],
    ['% of move','fraction of move','.75 ratio','fraction of move',.75]
  ]
  for(const [from,to,raw,source,expected] of typed){
    const answer=result(read(from,to,raw))
    assert.equal(answer.from,source,raw)
    assert.ok(Math.abs(answer.result-expected)<1e-10,raw)
    assert.ok(answer.explicit)
  }
  assert.deepEqual(quantityParts(' −.650E−2 mm '),{literal:'-.650E-2',given:-.0065,suffix:'mm'})
  const details=unitDetails('mm')!
  details.scale=9999
  assert.equal(convertQuantity(1,'mm','m'),.001)
})

test('mistaken quantity and ambiguous symbol feedback protects each physical reference',()=>{
  const bad:[string,string,RegExp][]=[
    ['L','2 gal',/US and imperial/],['L/min','1 gpm',/US and imperial/],['m³','3 fl oz',/US and imperial/],
    ['N','2 lb',/gravity/],['lb','2 lbf',/gravity/],['m/s²','1 g',/g₀/],
    ['N·m','9 J',/energy/],['N·m','3 ft-lb',/pound-force/],['N·m','1 mN',/millinewton/],
    ['kWh','3 kW',/time/],['kW','2 kWh',/time/],['kg/s','2 L/min',/density/],['L/min','2 g/s',/density/],
    ['m²/s','1 cP',/density/],['cP','1 cSt',/density/],['°F','20 Δ°F',/temperature change/],
    ['ΔK','18 °F',/delta F/],['Hz','60 rpm',/cycle per turn/],['rpm','60 Hz',/cycle per turn/],
    ['% rated','10 % of move',/move/],['Pa','3 mPa·s',/viscosity/],['K/s','2 K',/Temperature reading/]
  ]
  for(const [unit,raw,error] of bad)invalid(read(unit,undefined,raw),error)
  // A scored prompt can supply the missing delta context. A standalone
  // calculator requires the user to choose it, without changing grading.
  assert.deepEqual(parseQuantity('18 °F','ΔK'),{value:10})
  assert.throws(()=>convertQuantity(1,'J','N·m'))
  assert.throws(()=>convertQuantity(1,'N·m','J'))
  assert.throws(()=>convertQuantity(1,'cSt','cP'))
  for(const [unit,limit] of [['K',0],['°C',-273.15],['°F',-459.67],['°R',0]] as const){
    assert.equal(result(read(unit,'K',String(limit))).result,0)
    invalid(read(unit,'K',String(limit-.001)),/absolute zero/)
    assert.ok(result(read(unit,'K',String(limit+.001))).result>0)
  }
  assert.equal(result(read('Δ°F','ΔK','-900')).result,-500)
})

test('an invalid link, incompatible menu, malformed decimal or unrepresentable number cannot provide an answer',()=>{
  for(const query of ['unit=mm&to=lbf','unit=K&to=%CE%94K','unit=__proto__','unit=in&unit=ft',
    'unit=m&to=cm&to=cm','unit=bogus','unit=%00','unit=kg&to=','unit=paths','unit=%3Cscript%3E']){
    const attempt=fromQuery(new URLSearchParams(query))
    assert.ok(attempt.notice,query)
    assert.equal(attempt.raw,'')
    invalid(attempt,/Enter a value/)
  }
  assert.equal(resolveUnit('constructor'),undefined)
  assert.equal(fromQuery(new URLSearchParams('unit=m&value=8342')).raw,'1')
  invalid({...read('m'),to:'kg'},/same quantity/)
  for(const raw of ['  ','1.2.3','+','NaN','−Infinity','1,000','34e-','1e+','1/0','0x1','2 m + 1',
    '0;alert(1)','7'.repeat(101),'1e-999','3e400','1.2 kg m','2<script>']){
    invalid(read('m','cm',raw),/./)
  }
  invalid(read('km','nm','1e308'),/numerical range/)
  invalid(read('nm','km','5e-324'),/numerical range/)
  const nearLimit=read('m','km','1e308'),reply=result(nearLimit)
  assert.ok(Number.isFinite(reply.result))
  assert.ok(otherUnits(nearLimit,reply).some(row=>row.value===null))
  const direct=read('km','mi','1e308')
  assert.match(explain(direct,result(direct))[0].instruction,/direct factor/)
})

test('switching, editing, swapping twice and changing the display retain exactly the intended information',()=>{
  const original=read('mm','in','+2.735e-3 ft')
  const reverse=swap(original)
  assert.equal(reverse.raw,String(result(original).result))
  assert.equal(reverse.from,'in')
  assert.equal(reverse.to,'ft')
  const restored=swap(reverse)
  assert.deepEqual(restored,original)
  assert.equal(swap(editValue(reverse,'2')).raw,String(2/12))
  const typed=editValue(read('m','mm'),'1.2 in')
  assert.equal(typed.from,'in')
  assert.equal(result(editValue(typed,'2')).result,50.8)
  assert.equal(chooseSource(typed,'ft').raw,'1.2')
  assert.equal(chooseSource(editValue(typed,'3e-'),'cm').raw,'3e-')
  const different=editValue(typed,'3.25 lbf')
  const force=chooseQuantity(different,select('force'))
  assert.equal(force.raw,different.raw)
  assert.equal(force.from,'lbf')
  assert.equal(force.to,'N')
  assert.equal(chooseQuantity(read('m','cm','45'),select('angle')).raw,'45')
  const direct=result(read('mm','in','2.4'))
  const preview=format(direct.result,{digits:4,scientific:false})
  assert.equal(preview,'0.09449')
  assert.notEqual(String(direct.result),preview)
  assert.equal(format(1e-17),'1e-17')
  assert.equal(format(-0),'0')
  assert.equal(format(250,{digits:9,scientific:true}),'2.5e2')
  assert.equal(format(0,{digits:4,scientific:true}),'0e0')
  assert.doesNotMatch(format(Number.MAX_VALUE),/Infinity/)
  assert.throws(()=>format(NaN))
  assert.equal(startReading(select('temperature')).to,'°F')
})

test('reversing an unchanged extreme value loses neither a low temperature nor the largest finite reading',()=>{
  for(const raw of ['0','1e-18','1e-12','1e-4']){
    const a=read('°F','K',raw)
    assert.equal(result(swap(a)).result,Number(raw))
    const b=read('K','°C',raw)
    assert.equal(result(swap(b)).result,Number(raw))
    assert.equal(result(editValue(swap(b),'0')).result,273.15)
  }
  for(const q of quantities)for(const from of q.units)for(const to of q.units){
    const original={quantity:q,from,to,raw:String(Number.MAX_VALUE)}
    const a=evaluate(original)
    if('error' in a)continue
    assert.equal(result(swap(original)).result,Number.MAX_VALUE)
    for(const digits of [4,6,9,12]){
      const rendered=format(a.result,{digits,scientific:true})
      assert.ok(Number.isFinite(Number(rendered)),from+' → '+to+' '+rendered)
    }
  }
})
