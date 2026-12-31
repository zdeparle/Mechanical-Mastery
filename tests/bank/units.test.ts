
import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { convertQuantity as convert, getItem, parseQuantity, slots, unitChoices } from '../../src/bank'
import { parseProjectQuantity } from '../../src/bank/units'
import { skills } from '../../src/course/catalog'
import { loadRig } from '../../src/rigs'

function near(n:number,expected:number,note:string) {
  assert.ok(Number.isFinite(n) && Math.abs(n-expected)<=1e-11*Math.max(1,Math.abs(expected)),
    note+' gave '+n+', expected '+expected)
}
function read(text:string,unit:string):number {
  const q=parseQuantity(text,unit)
  assert.ok('value' in q,'could not parse '+JSON.stringify(text)+' as '+unit)
  return q.value
}

test('every scalar control, reported metric and plotted unit has a reversible menu and an explicit input spelling',async t=>{
  const units=new Set<string>(),metrics=new Set<string>(),controls=new Set<string>(),menus=new Map<string,string[]>()
  let routes=0
  function inspect(unit:string,value:number,where:string) {
    units.add(unit)
    if(!menus.has(unit)){
      const options=unitChoices(unit)
      assert.equal(options[0],unit,where)
      assert.equal(new Set(options).size,options.length,where)
      menus.set(unit,options)
    }
    for(const option of menus.get(unit)!) {
      const display=convert(value,unit,option)
      near(convert(display,option,unit),value,where+' via '+option)
      near(read(String(display)+' '+(option||'ratio'),unit),value,where+' explicit '+option)
      routes++
    }
  }
  for(const {id} of skills) {
    const rig=await loadRig(id)
    const settings=[rig.defaults,...rig.presets.map(p=>p.values)]
    if(rig.challenge)settings.push(rig.challenge.answer,rig.challenge.alternate)
    for(const c of rig.controls) {
      if(c.options) {
        for(let j=0;j<c.options.length;j++)settings.push({...rig.defaults,[c.key]:j})
        continue
      }
      controls.add(id+' '+c.key)
      for(const value of new Set([c.min,c.max,rig.defaults[c.key]]))inspect(c.unit,value,id+' '+c.key)
      if(c.integer) assert.throws(()=>rig.normalize({[c.key]:c.min+.5}),RangeError)
    }
    for(const v of settings) {
      const result=rig.solve(v)
      for(const m of result.metrics) {
        const key=id+' '+m.key
        // A rig can label both readings and intervals K. Use its physical
        // meaning when exercising the temperature drop and residual menus.
        const unit=m.unit==='K' && ['11-01 joint','11-01 pad','11-02 rise','11-04 error'].includes(key) ? 'ΔK' : m.unit
        metrics.add(key)
        inspect(unit,m.value,key)
      }
      for(const p of result.plots) {
        const [x,y]=p.series[0].points[0]
        inspect(p.xUnit,x,id+' '+p.xLabel)
        inspect(p.yUnit,y,id+' '+p.yLabel)
      }
    }
  }
  assert.equal(controls.size,202)
  assert.ok(metrics.size>=240)
  for(const u of ['% rated','% of move','×','teeth','paths','rpm/s','µm/(m·K)','K','ΔK','°C'])assert.ok(units.has(u),u)
  t.diagnostic(controls.size+' scalar controls, '+metrics.size+' metric names, '+units.size+' unit labels and '+routes+' conversion checks')
})

test('all field and design units in both bank forms can enter the same unit library',async()=>{
  const used=new Set<string>()
  for(const {id} of skills) for(const slot of slots) for(const form of ['A','B'] as const) {
    const i=await getItem(id,slot,0,form)
    const fields=i.kind==='number'||i.kind==='sketch'?[i.field]:i.kind==='vector'?i.fields:i.kind==='design'?i.controls:[]
    for(const field of fields) used.add(field.unit)
  }
  for(const unit of used)for(const other of unitChoices(unit)) {
    const example=convert(2,unit,other)
    near(convert(example,other,unit),2,unit+' via '+other)
    near(read(String(example)+' '+(other||'ratio'),unit),2,unit+' via '+other)
  }
})

test('the original spelling is first, selectors distinguish ratios by their references and counts keep their objects',()=>{
  assert.deepEqual(unitChoices(''),['','%'])
  assert.deepEqual(unitChoices('%'),['%','ratio'])
  assert.deepEqual(unitChoices('% rated'),['% rated','fraction of rated speed'])
  assert.deepEqual(unitChoices('% of move'),['% of move','fraction of move'])
  assert.deepEqual(unitChoices('s⁻¹'),['s⁻¹','min⁻¹','h⁻¹'])
  assert.ok(!unitChoices('µm').includes('μm')) // already offered as a micro sign
  for(const u of ['×','teeth','paths','bolts','counts','unrecognized']) assert.deepEqual(unitChoices(u),[u])
  near(convert(.9,'fraction of rated speed','% rated'),90,'rated speed')
  near(convert(25,'% of move','fraction of move'),.25,'fraction through move')
  near(read('12.5%','% rated'),12.5,'explicit percent')
  near(read('0.2 ratio','% of move'),20,'explicit fraction')
  near(read('4×','×'),4,'magnification')
  near(read('4 N × m','N·m'),4,'product sign')
  near(read('15 teeth','teeth'),15,'tooth count')
  near(read('3 paths','paths'),3,'printed paths')
  near(read('5 teeth','count'),5,'old generic count')
  const choices=unitChoices('m')
  choices[0]='changed'
  assert.equal(unitChoices('m')[0],'m')
})

test('thermometers, increments, slopes and expansion coefficients keep distinct references',()=>{
  assert.equal(convert(32,'°F','°C'),0)
  assert.equal(convert(0,'°C','°F'),32)
  assert.equal(convert(0,'°C','K'),273.15)
  assert.equal(convert(-40,'°F','°C'),-40)
  near(convert(540,'°R','K'),300,'absolute temperature')
  near(convert(18,'Δ°F','ΔK'),10,'Fahrenheit rise')
  near(convert(-20,'ΔK','Δ°F'),-36,'cooling interval')
  near(convert(-.25,'K/s','°F/min'),-27,'cooling slope')
  near(convert(80,'µm/(m·K)','K⁻¹'),80e-6,'expansion coefficient')
  near(convert(18,'µm/(m·K)','μin/(in·°F)'),10,'expansion per Fahrenheit degree')
  near(read('18 ppm/K','µm/(m·K)'),18,'parts per million per kelvin')
  near(read('18 °F','ΔK'),10,'a written answer to a temperature difference prompt')
  near(read('18 °F','K'),273.15-14/1.8,'a written thermometer reading')
  assert.ok(!unitChoices('K').includes('ΔK'))
  assert.ok(!unitChoices('ΔK').includes('°F'))
})

test('handbook conversions agree with reference identities including rates, resistance curves and shop units',()=>{
  const references:[number,string,string,number][]=[
    [60,'rpm/s','rad/s²',2*Math.PI],
    [1,'rev/s²','rpm/s',60],
    [1,'rpm/s','°/s²',6],
    [1,'s⁻¹','min⁻¹',60],
    [3000,'rpm','rad/s',100*Math.PI],
    [1,'m/(L/min)²','m/(L/s)²',3600],
    [1,'m/(L/min)²','m/(m³/s)²',3.6e9],
    [1,'kg·mm²','g·cm²',10],
    [1,'kN/mm','N/m',1e6],
    [1,'K/W','K/kW',1000],
    [1,'W/(m·K)','mW/(m·K)',1000],
    [1,'kW/(m²·K)','W/(m²·K)',1000],
    [1,'lb','kg',.45359237],
    [1,'lbf','N',4.4482216152605],
    [1,'ft·lbf','N·m',1.3558179483314],
    [1,'US gal','in³',231],
    [1,'US gal/min','L/min',3.785411784],
    [1,'hp','W',745.6998715822702],
    [1000,'µε','%',.1],
    [1,'mm⁴','m⁴',1e-12],
  ]
  for(const [value,from,to,expected] of references) {
    near(convert(value,from,to)/expected,1,from+' → '+to)
    near(convert(expected,to,from),value,to+' → '+from)
    near(read(value+' '+from,to)/expected,1,from+' read as '+to)
    near(read(expected+' '+to,from),value,to+' read as '+from)
  }
})

test('selectors reject an unqualified gallon, incompatible quantities, overflow and lost nonzero readings',()=>{
  const pairs=[
    ['K','ΔK'],['Δ°F','°C'],['°F','Δ°F'],['K/s','K'],['1/K','K'],
    ['lb','lbf'],['kg','N'],['ft-lb','N·m'],['J','N·m'],['N·m','J'],
    ['gal','L'],['gpm','L/min'],['gal/min','L/min'],['L','L/min'],['m³','kg'],
    ['rpm/s','rpm'],['°','°C'],['teeth','paths'],['paths','bolts'],['counts','teeth'],
    ['% rated','% of move'],['×','m'],['radius','radius'],
  ]
  for(const [from,to] of pairs) assert.throws(()=>convert(1,from,to),RangeError,from+' → '+to)
  for(const value of [Infinity,-Infinity,NaN])assert.throws(()=>convert(value,'m','m'),RangeError)
  assert.throws(()=>convert(Number.MAX_VALUE,'m','mm'),RangeError)
  assert.throws(()=>convert(Number.MIN_VALUE,'mm','m'),RangeError)
  assert.equal(convert(Number.MAX_VALUE,'kN','kN'),Number.MAX_VALUE)
  assert.equal(convert(0,'mm','m'),0)
  for(const [text,unit] of [['1 gal','L'],['2 lb','N'],['3 paths','teeth'],['4 % rated','% of move'],['1 × m','m']]) {
    assert.ok('error' in parseQuantity(text,unit),text)
  }
})

test('the project reader accepts equivalent spellings without revising issued exams',()=>{
  const cases:[string,string,number][]=[
    ['1.8 °F/W','K/W',1],['1000 cycles per second','kHz',1],['1 hertz','min⁻¹',60],
    ['1 cycle/s','min⁻¹',60],['1 kilowatts','kW',1],['0.7 kelvins per watt','K/kW',700],
    ['2.25 kN·m/s','W',2250],['700 Δ°C kW^-1','K/W',.7]
  ]
  for(const [input,unit,expected] of cases){
    assert.ok('error' in parseQuantity(input,unit),input)
    const parsed=parseProjectQuantity(input,unit)
    assert.ok('value' in parsed,input)
    near(parsed.value,expected,input)
  }
})
