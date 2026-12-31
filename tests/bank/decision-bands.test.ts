import test from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,slots,variationWindow,setupId,scenarioId,convertQuantity,unitChoices,type Item} from '../../src/bank'
import {inspectFields} from '../../src/bank/grade'
import {skills} from '../../src/course/catalog'
import {parseArchive} from '../../src/core/records'
import {withPrior} from '../../src/core/study'
import {answer} from '../recovery/examples'

test('a rounded number cannot lie in both the correct and the diagnostic error intervals',async t=>{
  let comparisons=0
  for(const {id} of skills)for(const slot of slots)for(const form of ['A','B'] as const)
  for(let seed=0;seed<variationWindow;seed++){
    const q=await getItem(id,slot,seed,form)
    if(q.kind!=='number'&&q.kind!=='sketch'&&q.kind!=='vector')continue
    const alternatives=q.errors.map(e=>(Array.isArray(e.answer)?e.answer:[e.answer]).map(Number))
    const correct=q.kind==='number'?q.values.map(v=>[v]):[q.values]
    for(const right of correct)for(const other of alternatives){
      const different=right.some((x,i)=>{
        const f=q.kind==='vector'?q.fields[i]:q.field,y=other[i]
        return Math.abs(x-y)>Math.max(f.abs,f.rel*Math.abs(x))+Math.max(f.abs,f.rel*Math.abs(y))
      })
      assert.ok(different,q.id+' '+form+' '+seed)
      comparisons++
    }
  }
  t.diagnostic(comparisons+' numeric response pairs')
})

test('a hollow rung separates wall and void fractions without regrading the earlier sheet',async()=>{
  const q=await getItem('06-02','transfer',4)
  assert.equal(q.version,4)
  assert.ok(q.kind==='number')
  const kept=(1-(18/24)*(42/48)**3)*100
  for(const v of ['49.8%','0.49755859375 ratio',String(kept)])assert.ok(grade(q,v).correct,v)
  assert.equal(grade(q,'50%').correct,false)
  for(const v of ['50.2%',String(100-kept)])assert.equal(grade(q,v).pattern,'difference')
  assert.match(q.solution,/49\.8%.*50\.2%/)
  const old={...q,version:1,stem:q.stem.split(' Report the percentage')[0],field:{...q.field,abs:1e-8,rel:.005}}
  assert.equal(setupId(q),setupId(old))
  assert.equal(scenarioId(q),scenarioId(old))
  const a=answer(old,0,{answer:'50%'})
  assert.equal(a.grade.score,1)
  assert.equal(withPrior(answer(q,1),[a]).prior,'question')
  for(const schema of [1,2]){
    const entries=[{key:'answer:'+a.id,at:a.at,rev:'earlier',value:a}]
    const [saved]=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries}))
    assert.deepEqual(saved.value,a)
  }
  assert.equal((await getItem('06-02','transfer',0)).version,1)
  assert.equal((await getItem('06-02','transfer',1)).version,2)
})

test('a maximum or minimum is a boundary, not every feasible alternative or a nearby failing setting',async()=>{
  const cases:[Item,string[],string[]][]=[
    [await getItem('05-01','test2'),['30','0.3 cm²','3e-5 m²'],['29.9','30.1','0.300000000000000001 cm²']],
    [await getItem('11-01','test2'),['1.7 K/W','1700 K/kW'],['1.692','1.708','1.700000000000000001 K/W']],
    [await getItem('12-01','exit'),['19.87','19870 μm'],['19.86999','19.87001','19870.0000000000001 μm']],
    [await getItem('12-02','exit'),['20','±20 μm','+/-0.020 mm'],['±19.99','±20.01','±20.000000000000001 μm']],
    [await getItem('06-03','test1'),['2','200%'],['1.999','200.001%']],
    [await getItem('04-04','exam'),['60 cm','600 mm','0.60 m'],['60.00000000000001 cm','0.59999999999999999']],
  ]
  for(const [q,correct,miss] of cases) {
    assert.ok(q.kind==='number')
    assert.equal(q.field.boundary,'exact-v1')
    for(const s of correct)assert.ok(grade(q,s).correct,q.id+' '+s)
    for(const s of miss){
      assert.deepEqual(inspectFields(q,s),[],q.id+' '+s)
      const g=grade(q,s)
      assert.equal(g.status,'incorrect',q.id+' '+s)
      assert.match(g.feedback,/exact/)
    }
  }
  // The depth control asks for a feasible setting instead. Both work.
  const design=await getItem('06-03','test2')
  for(const s of ['25','30'])assert.ok(grade(design,[s]).correct)
})

test('a guaranteed interval tests the exact low and high limits independently, after hand-in only',async()=>{
  const torque=await getItem('08-02','test2')
  assert.ok(torque.kind==='vector')
  assert.ok(26.3/(.22*10)<12&&32.1/(.16*10)>20)
  assert.ok(grade(torque,['26400 N·mm','0.032 kN·m']).correct)
  assert.equal(grade(torque,['26.4','32.00000000000000001']).score,.5)
  assert.equal(grade(torque,['26.39999999999999999','32']).score,.5)
  assert.equal(grade(torque,['26.41','31.99']).score,0)
  const gap=await getItem('12-02','transfer',1)
  assert.ok(gap.kind==='vector')
  assert.ok(grade(gap,['.135 mm','0.000185 m']).correct)
  for(const [q,response] of [[torque,['26.3','32.1']],[gap,['134.99','185.01']]] as const){
    assert.deepEqual(inspectFields(q,[...response]),[])
    assert.equal(grade(q,[...response]).score,0)
    const old=structuredClone(q)
    for(const f of old.fields)delete f.boundary
    const previous=answer(old,0,{answer:[...response]})
    assert.equal(previous.grade.score,1)
    assert.equal(scenarioId(old),scenarioId(q))
    assert.equal(withPrior(answer(q,1),[previous]).prior,'question')
    const attempts=[previous,answer(q,1,{answer:[...response]})]
    const entries=attempts.map(a=>({key:'answer:'+a.id,at:a.at,rev:'earlier',value:a}))
    for(const schema of [1,2]) {
      const restored=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries}))
      assert.deepEqual(restored.map(r=>r.value),attempts)
    }
  }
})

test('cooling limits preserve finite SI decimals and allow rounding only for repeating conversions',async()=>{
  const h=await getItem('11-02','exit',1)
  // 24 W, available rise 20 K, exposed area 0.08 m².
  const coefficient=24/(20*.08)
  const imperial=coefficient*3600*.3048**2/(4186.8*.45359237)
  assert.equal(coefficient,15)
  for(const value of ['15','15 W/(m²·K)','0.015 kW/(m²·K)','15 W/(m²·°C)',
    imperial.toPrecision(12)+' Btu/(h·ft²·°F)',imperial.toPrecision(12)+' Btu/(hft²°F)'])
    assert.ok(grade(h,value).correct,value)
  for(const value of ['14.99999999999999999','15.00000000000000001','0.0150000000000000001 kW/(m²·K)',
    '0.0149999999999999999 kW/(m²·K)',(imperial-1e-8)+' Btu/(h·ft²·°F)',(imperial+1e-8)+' Btu/(h·ft²·°F)',
    (imperial-1e-8)+' Btu/(hft²°F)',(imperial+1e-8)+' Btu/(hft²°F)'])
    assert.equal(grade(h,value).status,'incorrect',value)
  const repeating=await getItem('11-02','exit')
  assert.ok(repeating.kind==='number')
  assert.equal(repeating.field.boundary,'minimum-v1')
  assert.ok(grade(repeating,'13.333').correct)
  assert.ok(!grade(repeating,'13.3').correct)
  const spacing=await getItem('06-03','transfer')
  assert.ok(spacing.kind==='number')
  assert.equal(spacing.field.boundary,'maximum-v1')
  const limit=Math.cbrt(.5/.32)
  for(const value of [limit,limit*.9995,limit*1.0005,1.1604])assert.ok(grade(spacing,String(value)).correct)
  for(const value of [limit*.99949,limit*1.00051])assert.equal(grade(spacing,String(value)).status,'incorrect')
})

test('the seal uses gauge pressure and the stress exercise still accepts no pressure datum',async()=>{
  const lid=await getItem('08-03','transfer')
  const psi=1.5e6*.0254**2/(.45359237*9.80665)
  for(const s of ['1.5 MPa gauge','15 bar (g)','15 barg','1.5 MPaG','1500000 Pa(g)',psi.toPrecision(12)+' psig']){
    assert.ok(grade(lid,s).correct,s)
    assert.deepEqual(inspectFields(lid,s),[])
  }
  assert.equal(grade(lid,'1.5000000000000001 MPa gauge').status,'incorrect')
  for(const s of ['1.5 MPa(a)','1.5 MPa absolute',psi+' psia']){
    assert.equal(grade(lid,s).status,'invalid')
    assert.deepEqual(inspectFields(lid,s),[0])
  }
  const stress=await getItem('08-04','test1')
  assert.ok(grade(stress,'135 MPa').correct)
  assert.equal(grade(stress,'135 MPa gauge').status,'invalid')
})

test('clarifying a sensor, a base temperature or a distractor preserves the earlier exposure',async()=>{
  const water=await getItem('10-01','concept',6)
  assert.match(water.stem,/1\.50 m below the same surface/)
  const sink=await getItem('11-02','debug')
  assert.match(sink.stem,/base stays at 60 °C/)
  assert.ok(grade(sink,'108 W').correct)
  const engine=await getItem('09-04','debug',6)
  assert.ok(engine.kind==='single')
  const before=structuredClone(engine)
  const chosen=before.choices.find(c=>c.id===before.key)!
  assert.match(chosen.label,/impossible/)
  assert.ok(chosen.label.length<1.5*Math.max(...before.choices.filter(c=>c.id!==before.key).map(c=>c.label.length)))
  chosen.label='Energy balances but the two reservoirs would lose entropy in total. The figures are impossible.'
  const pairs:[Item,Item][]=[
    [water,{...water,stem:water.stem.replace('below the same surface','below it')}],
    [sink,{...sink,stem:sink.stem.replace('The base stays at 60 °C. A worksheet assumes the fins stay at that temperature too.','A worksheet treats the whole sink as 60 °C.')}],
    [engine,before],
  ]
  for(const [q,old] of pairs){
    assert.equal(scenarioId(q),scenarioId(old))
    assert.equal(withPrior(answer(q,1),[answer(old,0)]).prior,'question')
  }
})

test('every issued limit and equivalent unit works on all forms, including the 20-seed window',async t=>{
  const seen=new Set<string>(),tags=new Set<string>()
  let exact=0,estimates=0,units=0
  for(const {id} of skills)for(const slot of slots)for(const form of ['A','B'] as const)for(let i=0;i<variationWindow;i++){
    const q=await getItem(id,slot,i,form)
    if(q.kind!=='number'&&q.kind!=='vector')continue
    const fields=q.kind==='number'?[q.field]:q.fields
    if(!fields[0].boundary)continue
    tags.add(setupId(q))
    if(fields[0].boundary==='exact-v1')exact++
    else estimates++
    assert.ok(grade(q,q.key).correct,q.id)
    if(seen.has(scenarioId(q)))continue
    seen.add(scenarioId(q))
    const keys=Array.isArray(q.key)?q.key:[q.key]
    for(const [i,f] of fields.entries()){
      for(const u of unitChoices(f.unit)){
        const value=convertQuantity(q.values[i],f.unit,u)
        const text=Number(value.toPrecision(12))+' '+u
        assert.ok(grade(q,q.kind==='number'?text:keys.with(i,text)).correct,q.id+' '+text)
        units++
      }
    }
  }
  assert.equal(tags.size,74)
  assert.equal(seen.size,226)
  t.diagnostic(exact+' exact and '+estimates+' estimated limits, '+units+' unit checks')
})

test('the failed engine meter requires two independent readings beyond the old chapter calculation',async()=>{
  const familiar=new Set(['150','232','270'])
  for(const form of ['A','B']as const)for(let seed=0;seed<3;seed++){
    const paper=await getItem('09-04','test2',seed,form)
    familiar.add(String(paper.key))
  }
  const seen=new Set<string>()
  for(const form of ['A','B']as const)for(let seed=0;seed<variationWindow;seed++){
    const q=await getItem('09-04','transfer',seed,form)
    if(q.setup!=='alternate')continue
    assert.equal(q.version,4)
    assert.ok(q.kind==='vector'&&q.figure?.kind==='table')
    const [hot,cold]=[...q.stem.matchAll(/(\d+) K/g)].map(m=>Number(m[1]))
    const [cycles,rejected,shaft]=q.figure.rows[0].map(Number)
    const heat=(rejected+shaft)/cycles
    // Lost work is sink temperature times the two reservoirs’ total
    // entropy increase. Keep integer products until the last division.
    const lost=(rejected*hot-(rejected+shaft)*cold)/(cycles*hot)
    assert.ok(lost>0&&lost<rejected/cycles)
    assert.ok(grade(q,[heat/1000+' kJ',lost+' J']).correct)
    for(const copied of familiar){
      assert.equal(grade(q,[String(heat),copied]).score,.5)
      assert.equal(grade(q,copied).status,'invalid')
    }
    assert.equal(grade(q,[String(cycles*heat),String(cycles*lost)]).pattern,'cycle-count')
    seen.add(scenarioId(q))
  }
  assert.equal(seen.size,3)
  const base=await getItem('09-04','transfer')
  assert.ok(base.kind==='number')
  const earlier:Item={...base,version:2,seed:1,setup:'alternate',key:'232',values:[232],
    stem:'A waste-heat engine takes 1600 J per cycle from a 625 K source, rejects heat to a 300 K sink and delivers 600 J of work. How much additional work could a reversible engine deliver per cycle using the same heat input?',
    field:{label:'Additional work',unit:'J',abs:1e-8,rel:.005,min:0},
    hints:['First find the upper bound on the fraction of source heat that becomes work.',
      'Multiply the reversible efficiency 1 − Tcold/Thot by the supplied heat, then subtract the measured work.'],
    solution:'At best, 832 J becomes work. Relative to 600 J this leaves 232 J of possible improvement. The reversible engine must still reject 768 J per cycle.',
    errors:[
      {answer:'832',clue:'That is the total reversible work. The existing engine already delivers part of it.',pattern:'reference'},
      {answer:'1000',clue:'Even a reversible engine rejects some heat to the sink. The full rejected amount cannot become extra work.',pattern:'energy-limit'},
      {answer:'768',clue:'That is the minimum possible rejected heat. Compare the two work outputs to find the improvement.',pattern:'reference'},
    ]}
  const old=answer(earlier,0,{answer:'232 J'}),now=answer(await getItem('09-04','transfer',1),2)
  assert.ok(old.grade.correct&&now.grade.correct)
  assert.equal(setupId(old.item),setupId(now.item))
  assert.notEqual(scenarioId(old.item),scenarioId(now.item))
  const entries=[old,now].map(a=>({key:'answer:'+a.id,at:a.at,rev:'record',value:a}))
  for(const schema of [1,2]){
    const restored=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries}))
    assert.deepEqual(restored.map(r=>r.value),[old,now])
  }
})
