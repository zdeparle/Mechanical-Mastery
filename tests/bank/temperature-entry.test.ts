import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {getItem,grade,parseQuantity,type Item} from '../../src/bank'
import {inspectFields} from '../../src/bank/grade'

test('a heater face and first contact both require absolute temperature readings',async()=>{
  for(const form of ['A','B']as const){
    const heater=await getItem('11-01','apply',6,form)
    const contact=await getItem('12-01','exit',2,form)
    for(const item of [heater,contact]){
      assert.ok(item.kind==='number' && item.setup==='alternate' && item.field.unit==='°C')
      const old:Item=JSON.parse(JSON.stringify(item))
      delete old.setup
      // A submitted grade is a fact about a previous hand-in. Rechecking
      // a draft must never turn that earlier miss into an empty attempt.
      const report={item:old,answer:'-1 K',grade:{status:'incorrect',correct:false,score:0,feedback:old.hints[0]}}
      const record=JSON.stringify(report)
      for(const q of [item,old]){
        for(const a of ['−1 K','-274.15 °C','-459.68 °F','-1 °R']){
          const g=grade(q,a)
          assert.equal(g.status,'invalid')
          assert.equal(g.pattern,'outside-model')
          assert.match(g.feedback,/0 K/)
          assert.deepEqual(inspectFields(q,a),[0])
        }
        for(const a of ['0 K','−273.15 °C','−459.67 °F','0 °R','-1 °C']){
          assert.equal(grade(q,a).status,'incorrect')
          assert.deepEqual(inspectFields(q,a),[])
        }
        for(const wrong of q.errors)assert.equal(grade(q,wrong.answer).pattern,wrong.pattern)
        assert.ok(grade(q,(Number(q.key)+273.15)+' K').correct)
      }
      assert.equal(JSON.stringify(report),record)
    }
  }
})

test('signed temperature changes and cooling rates keep their own conventions',async()=>{
  assert.deepEqual(parseQuantity('−1 K','ΔK'),{value:-1})
  assert.deepEqual(parseQuantity('−18 °F','ΔK'),{value:-10})
  const cooling=await getItem('11-04','exam',0,'B')
  const log=await getItem('02-01','transfer',0,'B')
  for(const [q,a]of [[cooling,'−15 K/min'],[log,'−0.1 °C/s']]as const){
    assert.ok(grade(q,a).correct)
    assert.deepEqual(inspectFields(q,a),[])
  }
  const pad=await getItem('11-01','apply')
  assert.ok(grade(pad,'21.6 °F').correct)
  assert.ok(grade(pad,'12 ΔK').correct)
})
