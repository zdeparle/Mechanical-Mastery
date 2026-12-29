import assert from 'node:assert/strict'
import test from 'node:test'
import {convertQuantity as convert,parseQuantity} from '../../src/bank/units'
import {evaluate,starting} from '../../src/tools/engine'
import {thermal} from '../../src/tools/thermal'

const scales=['K','°C','°F','°R']

// Move one IEEE-754 value without imposing a tolerance or choosing a decimal step.
function neighbor(x:number,side:-1|1){
  if(x===0)return side*Number.MIN_VALUE
  const storage=new Float64Array([x])
  const bits=new BigUint64Array(storage.buffer)
  bits[0]+=BigInt(side*Math.sign(x))
  return storage[0]
}

test('a millikelvin reference grid gives the same absolute temperature on every pair of scales',()=>{
  // The reference readings are independently counted in mK, m°C, and
  // fifths of a millidegree on the two customary scales.
  const values=[0,1,233150,273150,293150,373150,273150123]
  for(let m=7;m<1000000;m+=4019)values.push(m)
  for(const m of values){
    const row=[m/1000,(m-273150)/1000,(9*m-2298350)/5000,9*m/5000]
    for(const [i,from] of scales.entries())for(const [j,to] of scales.entries()){
      const label=row[i]+' '+from
      assert.equal(convert(row[i],from,to),row[j],label+' in '+to)
      assert.deepEqual(parseQuantity(label,to),{value:row[j]})
    }
  }
})

test('a native entry passes through unchanged, including one step either side of a reference value',()=>{
  for(const unit of scales)for(const value of [-459.67,-273.15,0,20,32,68,273.15,293.15,491.67,527.67,1e-140,1e280]){
    for(const x of [neighbor(value,-1),value,neighbor(value,1)]){
      assert.equal(convert(x,unit,unit),x)
      assert.deepEqual(parseQuantity(x+' '+unit,unit),{value:x})
    }
  }
  assert.equal(convert(1e-250,'K','°R'),1.8e-250)
  assert.equal(convert(9e-250,'°R','K'),5e-250)
  assert.equal(convert(9e307,'°R','K'),5e307)
  assert.throws(()=>convert(1e308,'K','°R'),RangeError)
})

test('the exact zero of each thermometer stays distinct from the nearest lower and higher readings',()=>{
  // Columns are the four inputs that represent zero on the target scale.
  const reference=[
    [0,-273.15,-459.67,0],
    [273.15,0,32,491.67],
    [45967/180,-160/9,0,459.67],
    [0,-273.15,-459.67,0],
  ]
  for(const [i,to] of scales.entries())for(const [j,from] of scales.entries()){
    const input=reference[i][j]
    assert.equal(convert(0,to,from),input)
    assert.equal(convert(input,from,to),0)
    for(const side of [-1,1] as const){
      const adjacent=neighbor(input,side)
      assert.equal(Math.sign(convert(adjacent,from,to)),side,adjacent+' '+from+' in '+to)
    }
  }
})

test('signed intervals scale without offsets, including bare degrees in a difference prompt',()=>{
  for(const [c,f] of [[-5,-9],[0,0],[.02,.036],[5e-22,9e-22],[1e-250,1.8e-250]]){
    const row=[c,c,f,f]
    for(const [i,from] of scales.entries())for(const [j,to] of scales.entries()){
      assert.equal(convert(row[i],'Δ'+from,'Δ'+to),row[j])
      assert.deepEqual(parseQuantity(row[i]+' '+from,'Δ'+to),{value:row[j]})
      assert.throws(()=>convert(row[i],from,'Δ'+to),RangeError)
    }
  }
})

test('all four heat models balance at equal temperatures and preserve the direction of tiny real differences',()=>{
  const cases=thermal.find(q=>q.id==='heat')!.cases
  assert.equal(cases.length,4)
  for(const c of cases){
    const [a,b]=c.inputs.filter(f=>f.unit==='°C')
    const draft=starting(c)
    for(const [i,unit] of scales.entries()){
      const value=[293.15,20,68,527.67][i]
      draft.values[b.key]={text:'20 °C',unit:'°C'}
      for(const x of [neighbor(value,-1),value,neighbor(value,1)]){
        draft.values[a.key]={text:String(x),unit}
        const result=evaluate(c,draft).result
        assert.ok(result)
        const rate=result.readings.find(r=>r.key==='rate')?.value
        assert.ok(typeof rate==='number')
        assert.equal(Math.sign(rate),Math.sign(x-value),c.id+' '+x+' '+unit)
      }
    }
  }
})
