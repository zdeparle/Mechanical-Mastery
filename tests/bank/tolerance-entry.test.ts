import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {answerText,getItem,grade,parseQuantity,scenarioId,variationWindow,type Item} from '../../src/bank'
import {inspectFields} from '../../src/bank/grade'

test('the ± deviation is a half-width, including on a mixed-unit answer',async()=>{
  const a=await getItem('12-02','test1')
  const b=await getItem('12-02','test1',0,'B')
  const pad=await getItem('12-02','exit')
  // Worst case has the largest opening and both inserts at their minima.
  const widthsA=50+30+25, widthsB=50+20+40
  assert.ok(grade(a,['20 mm','±'+widthsA+' µm']).correct)
  assert.ok(grade(b,['8 mm','±'+widthsB+' μm']).correct)
  assert.ok(grade(a,['2 cm','+/-1.05e−1 mm']).correct)
  assert.ok(grade(a,['20','+ / − .105']).correct)
  assert.ok(grade(pad,'±'+(90-15-35)/2+' μm').correct)
  assert.match(answerText(a,['20','±0.105']),/20 mm.*±0\.105 mm/)
  assert.match(answerText(b,['8 mm','±110 μm']),/8 mm.*±110 μm$/)
  assert.equal(answerText(pad,'+/-20'),'+/-20 μm')
  const partial=grade(a,['20','±0.21 mm'])
  assert.equal(partial.score,.5)
  assert.deepEqual(partial,grade(a,['20','0.21']))
  assert.deepEqual(inspectFields(a,['20','±0.21 mm']),[])
})

test('the new spelling leaves signed values, other tolerances and the unit parser strict',async()=>{
  const a=await getItem('12-02','test1')
  for(const text of ['±−.105','±+0.105','-0.105','±±0.105','±.1 ±.005','±105 kg','±1e-9999','±','±'+'0'.repeat(100)]){
    assert.deepEqual(inspectFields(a,['20',text]),[1],text)
    assert.equal(grade(a,['20',text]).status,'invalid',text)
  }
  assert.deepEqual(inspectFields(a,['±20 mm','±.105 mm']),[0])
  assert.ok('error' in parseQuantity('±0.105 mm','mm'))
  const alternate=await getItem('12-02','exit',2)
  const signed=await getItem('12-01','diagnostic')
  const whole=await getItem('12-02','diagnostic')
  for(const item of [alternate,signed,whole]){
    assert.equal(grade(item,'±'+item.key).status,'invalid')
    const legacy={...item}
    delete legacy.setup
    assert.equal(grade(legacy,'±'+item.key).status,'invalid')
  }
})

test('saved openings and all nine tolerance cases retain their grading and partial credit',async()=>{
  const seen=new Set<string>()
  for(const slot of ['exit','test1']as const)for(const form of ['A','B']as const)for(let i=0;i<variationWindow;i++){
    const item=await getItem('12-02',slot,i,form)
    if(item.setup==='alternate'||seen.has(scenarioId(item)))continue
    seen.add(scenarioId(item))
    const legacy:Item=JSON.parse(JSON.stringify(item))
    delete legacy.setup
    const before=JSON.stringify(legacy)
    for(const original of [item.key,...item.errors.map(e=>e.answer)]){
      const marked=Array.isArray(original)?[original[0],'±'+original[1]]:'±'+original
      for(const q of [legacy,item]){
        assert.deepEqual(inspectFields(q,marked),[])
        assert.deepEqual(grade(q,marked),grade(item,original))
      }
    }
    assert.equal(JSON.stringify(legacy),before)
  }
  assert.equal(seen.size,9)
})
