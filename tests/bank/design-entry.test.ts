import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {convertQuantity,getItem,grade,scenarioId,simulate,unitChoices,variationWindow,type Item,type Slot} from '../../src/bank'
import {inspectFields,selectedSetting} from '../../src/bank/grade'
import {reviewEntry} from '../../src/core/entryReview'
import {parseArchive,transferable} from '../../src/core/records'
import {withPrior} from '../../src/core/study'
import {answer} from '../recovery/examples'

const families:[string,Slot][]=[
  ['02-04','apply'],['05-04','exit'],['06-03','exit'],['06-03','test2'],
  ['08-03','apply'],['08-03','test2'],['10-04','apply'],['10-04','test2'],
  ['11-02','exit'],['11-02','test2'],
]

test('all allowed settings keep the same measurements, score and correction in every menu unit',async t=>{
  const seen=new Set<string>()
  let settings=0,routes=0,passes=0,misses=0,offGrid=0,pasted=0
  for(const [skill,slot]of families)for(const form of ['A','B']as const)for(let seed=0;seed<variationWindow;seed++){
    const item=await getItem(skill,slot,seed,form)
    if(item.kind!=='design'||seen.has(scenarioId(item)))continue
    seen.add(scenarioId(item))
    assert.equal(item.grid,'whole-v1')
    assert.equal(item.controls.length,1)
    const c=item.controls[0]
    for(let x=c.min;x<=c.max;x+=c.step){
      const original=[String(x)]
      const expected=grade(item,original)
      const readings=simulate(item,original)
      assert.notEqual(expected.status,'invalid')
      assert.ok(readings.length)
      settings++
      // Both values round to x when passed to Number. They must not
      // acquire a tick, a simulation, a score or a diagnosis.
      for(const delta of [-1n,1n]){
        const literal=(BigInt(x)*10n**20n+delta)+'e-20'
        assert.equal(Number(literal),x)
        const text=literal+' '+c.unit
        assert.equal(selectedSetting(item,0,text),undefined)
        assert.deepEqual(inspectFields(item,[text]),[0])
        assert.deepEqual(simulate(item,[text]),[])
        assert.equal(grade(item,[text]).status,'invalid')
        pasted++
      }
      for(const unit of unitChoices(c.unit)){
        const value=convertQuantity(x,c.unit,unit)
        const input=[Number(value.toPrecision(15))+' '+unit]
        const label:string=item.id+' '+input[0]
        assert.deepEqual(inspectFields(item,input),[],label)
        assert.equal(selectedSetting(item,0,input[0]),x,label)
        assert.deepEqual(simulate(item,input),readings,label)
        assert.deepEqual(grade(item,input),expected,label)
        if(expected.correct)passes++
        else misses++
        routes++
        // An actual change of a hundred millionth of one increment
        // is distinct from rounding a repeating conversion.
        for(const change of [-1e-8,1e-8]){
          const nearby=[convertQuantity(x+c.step*change,c.unit,unit)+' '+unit]
          assert.deepEqual(inspectFields(item,nearby),[0],label)
          assert.equal(grade(item,nearby).status,'invalid',label)
          assert.deepEqual(simulate(item,nearby),[],label)
          offGrid++
        }
      }
    }
  }
  // Two new bench calibrations at 36 settings. The six finned plates
  // each have four more available settings than their predecessors.
  assert.equal(seen.size,40)
  assert.equal(settings,1044)
  assert.equal(passes,398)
  assert.equal(misses,3466)
  t.diagnostic(settings+' settings, '+routes+' readings ('+passes+' passing, '+misses+' failing), '+offGrid+' off-grid neighbors, '+pasted+' pasted fractions')
})

test('equality at the width and speed limits survives conversion without moving the next design',async()=>{
  const paper=await getItem('06-03','test2',0,'B')
  assert.ok(paper.kind==='design')
  const saved:Item=JSON.parse(JSON.stringify(paper))
  delete saved.setup
  const archived=JSON.stringify(saved)
  for(const item of [paper,saved]){
    // At depth 24 mm the fixed 600 mm² area leaves exactly 25 mm of seat.
    const near=['0.94488188976378 in']
    assert.equal(simulate(item,near)[0].value,25)
    assert.ok(grade(item,near).correct)
    assert.equal(grade(item,['25']).score,2/3)
    assert.equal(grade(item,['0.984251968503937 in']).score,2/3)
    for(const text of ['24.000000000000004','24.000000000000004 mm','24.001','23.999','0.94488 in']){
      assert.equal(grade(item,[text]).status,'invalid',text)
    }
  }
  assert.equal(JSON.stringify(saved),archived)
  // The old rail drawing had no seating constraint. Its feasible window
  // has to follow the stored two-check simulator, even in another unit.
  const old={...paper,version:1,params:paper.params.slice(0,5)}
  assert.ok(grade(old,['0.984251968503937 in']).correct)
  const triangle=await getItem('02-04','apply')
  assert.ok(grade(triangle,['0.0666666666666667 min']).correct)
  assert.equal(grade(triangle,['5000 ms']).status,'partial')
  assert.equal(grade(triangle,['3000 ms']).status,'incorrect')
  assert.equal(grade(triangle,['0.0333333333333333 min']).status,'incorrect')
})

test('a converted setting allows rounding only if the scaled decimal repeats',async()=>{
  const cases:[string,Slot,number,string[],string[]][]=[
    ['02-04','apply',3,['.05 min','3000 ms'],['0.050000000000000001 min','2.99999999999999999 s']],
    ['02-04','apply',4,['0.0666666666667 min','1.11111111111e−3 h'],['.0666666667 min','4000.00000000000001 ms']],
    ['06-03','test2',24,['2.4e1 mm','+0024.000000000000000000 mm','0.024 m','0.944881889764 in','0.0787401574803 ft'],
      ['23.9999999999999999999','24.000000000000000001 mm','0.0240000000000000001 m','0.944881890 in','0.0787401575 ft']],
    ['08-03','test2',14,['14000 N','3147.32520340 lbf','1427.60269817 kgf'],
      ['13999.99999999999999 N','3147.32520 lbf','1427.60270 kgf']],
    ['10-04','test2',77,['.77 ratio','77 percent','77.000000000000000000%'],['0.769999999999999999 ratio','77.0000000000000001 %']],
    ['11-02','test2',5,['.005 kW/(m²·K)','0.880550918412 Btu/(h·ft²·°F)','0.880550918412 Btu/(hft²°F)'],
      ['.0050000000000000001 kW/(m²·K)','0.880550918 Btu/(h·ft²·°F)','0.880550918 Btu/(hft²°F)']],
  ]
  for(const [skill,slot,tick,valid,invalid] of cases){
    const item=await getItem(skill,slot,0,'B')
    assert.ok(item.kind==='design')
    for(const text of valid){
      assert.equal(selectedSetting(item,0,text),tick,text)
      assert.deepEqual(reviewEntry({item,answer:[text],unsure:false}),[],text)
      assert.deepEqual(simulate(item,[text]),simulate(item,[String(tick)]),text)
      assert.deepEqual(grade(item,[text]),grade(item,[String(tick)]),text)
    }
    for(const text of invalid){
      assert.equal(selectedSetting(item,0,text),undefined,text)
      assert.equal(reviewEntry({item,answer:[text],unsure:false}).length,1,text)
      assert.deepEqual(simulate(item,[text]),[],text)
      assert.equal(grade(item,[text]).status,'invalid',text)
    }
  }
})

test('a whole number is required for the specific object, even when a pasted fraction rounds to an integer',async()=>{
  for(const [skill,valid,fractional,wrong] of [
    ['08-03',['4.0000000000000000 bolts','400e-2 count','04.00 fasteners'],['4.000000000000000001 bolts','3.999999999999999999','400.000000000000000001e-2 fasteners'],'3 bolts'],
    ['08-01',['−450.00000000000000 counts','-4.5e2 encoder counts','−450 ticks'],['−450.000000000000000001 ticks','-449.999999999999999999 counts'],'-449 ticks'],
  ] as const){
    const item=await getItem(skill,'transfer',0,'B')
    assert.ok(item.kind==='number'&&item.grid==='whole-v1')
    for(const text of valid){
      assert.deepEqual(inspectFields(item,text),[],text)
      assert.equal(grade(item,text).correct,true,text)
    }
    for(const text of fractional){
      assert.match(reviewEntry({item,answer:text,unsure:false})[0].message,/whole number/,text)
      assert.equal(grade(item,text).status,'invalid',text)
    }
    assert.deepEqual(inspectFields(item,wrong),[])
    assert.equal(grade(item,wrong).status,'incorrect')
    if(skill==='08-01')assert.equal(grade(item,'0e999999999999 counts').status,'incorrect')
  }
})

test('issued work retains its original entry checks, grades and exposure across both archive formats',async()=>{
  for(const [skill,slot,input] of [
    ['08-03','transfer','4.00000000000000001 bolts'],
    ['08-01','transfer','−449.99999999999999999 ticks'],
    ['06-03','test2',['24.000000000000000001 mm']],
    ['06-03','test2',['0.944881889764 in']],
  ] as [string,Slot,string|string[]][]){
    const current=await getItem(skill,slot,0,'B')
    const earlier={...current}
    delete earlier.grid
    assert.equal(scenarioId(current),scenarioId(earlier))
    const old=answer(earlier,0,{answer:input}),fresh=answer(current,1,{answer:input})
    const rounded=Array.isArray(input)&&input[0].endsWith(' in')
    assert.equal(old.grade.status,rounded?'invalid':'correct')
    assert.equal(fresh.grade.status,rounded?'correct':'invalid')
    // An entry rejected for format alone supplied no solution.
    assert.equal(withPrior(answer(current,1),[old]).prior,rounded?undefined:'question')
    assert.equal(withPrior(answer(current,1),[{...old,reveal:true}]).prior,'question')
    const entries=[old,fresh].map(value=>({key:'answer:'+value.id,at:value.at,rev:'test',value}))
    for(const schema of [1,2]){
      const saved=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries}))
      assert.deepEqual(saved,entries)
      for(const {value} of saved){
        const row=value as typeof old
        assert.deepEqual(JSON.parse(JSON.stringify(grade(row.item,row.answer))),row.grade)
      }
    }
    assert.ok(!transferable({...entries[1],value:{...fresh,item:{...fresh.item,grid:'unknown'}}}))
  }
})
