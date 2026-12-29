import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {convertQuantity,getItem,grade,scenarioId,simulate,unitChoices,variationWindow,type Item,type Slot} from '../../src/bank'
import {inspectFields} from '../../src/bank/grade'

const families:[string,Slot][]=[
  ['02-04','apply'],['05-04','exit'],['06-03','exit'],['06-03','test2'],
  ['08-03','apply'],['08-03','test2'],['10-04','apply'],['10-04','test2'],
  ['11-02','exit'],['11-02','test2'],
]

test('all allowed settings keep the same measurements, score and correction in every menu unit',async t=>{
  const seen=new Set<string>()
  let settings=0,routes=0,passes=0,misses=0,offGrid=0
  for(const [skill,slot]of families)for(const form of ['A','B']as const)for(let seed=0;seed<variationWindow;seed++){
    const item=await getItem(skill,slot,seed,form)
    if(item.kind!=='design'||seen.has(scenarioId(item)))continue
    seen.add(scenarioId(item))
    assert.equal(item.controls.length,1)
    const c=item.controls[0]
    for(let x=c.min;x<=c.max;x+=c.step){
      const original=[String(x)]
      const expected=grade(item,original)
      const readings=simulate(item,original)
      assert.notEqual(expected.status,'invalid')
      assert.ok(readings.length)
      settings++
      for(const unit of unitChoices(c.unit)){
        const value=convertQuantity(x,c.unit,unit)
        const input=[Number(value.toPrecision(15))+' '+unit]
        const label:string=item.id+' '+input[0]
        assert.deepEqual(inspectFields(item,input),[],label)
        assert.deepEqual(simulate(item,input),readings,label)
        assert.deepEqual(grade(item,input),expected,label)
        if(expected.correct)passes++
        else misses++
        routes++
        // An actual change, even a hundred millionth of one increment,
        // is distinct from the few ulps lost during a unit conversion.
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
  assert.equal(seen.size,38)
  assert.equal(settings,948)
  assert.ok(passes>=394 && misses>=3278)
  t.diagnostic(settings+' settings, '+routes+' readings ('+passes+' passing, '+misses+' failing), '+offGrid+' off-grid neighbors')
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
