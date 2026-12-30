import {test} from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'
import {investigations} from '../../src/degree/investigations'
import {papers} from '../../src/degree/papers'
import {extended} from '../../src/degree/extended'
import {readiness} from '../../src/degree/readiness'
import {recallSets} from '../../src/degree/returns'
import {convertedReading,evaluate} from '../../src/degree/mark'
import {syntax} from '../../src/degree/paper'
import type {Exercise} from '../../src/degree/types'

const numbers=new Map<string,Extract<Exercise,{kind:'number'}>>()
function field(key:string,q:Exercise){
  if(q.kind==='number')numbers.set(key,q)
}
for(const w of weeks)(await w.read()).practice.forEach((q,i)=>field(w.course+'/'+w.id+'#'+(i+1),q))
for(const p of papers.filter(p=>p.current))(await p.read()).questions.forEach(({task},i)=>field(p.course+'/'+p.id+'#'+(i+1),task))
for(const l of investigations)(await l.read()).tasks.forEach((q,i)=>field(l.course+'/lab-'+l.week+'#'+(i+1),q))
for(const e of extended){
  const study=await e.read()
  for(const part of ['main','transfer'] as const)study[part].tasks.forEach((q,i)=>field(e.course+'/case-'+e.week+'/'+part+'#'+(i+1),q))
}
for(const r of readiness)(await r.read()).forEach((item,i)=>item.checks.forEach((q,j)=>field(r.course+'/entry#'+(i+1)+(j?'b':'a'),q)))
for(const s of recallSets)(await s.read()).forEach(item=>item.checks.forEach((q,j)=>field(s.course+'/recall-'+item.week+'#'+(j?'b':'a'),q)))

function item(key:string){
  const q=numbers.get(key)
  assert(q,key)
  return q
}

test('an equivalent energy, gain or uncertainty survives conversion without accepting the wrong quantity',()=>{
  for(const [key,valid,invalid] of [
    ['linear/final-a#6',['−10 mJ','−10 N·mm','−0.010 J'],['−10 W']],
    ['linear/final-b#6',['42 mJ','42 N·mm','0.042 J'],['42 kg·m/s']],
    ['measure/14#5',['4 percentage points','4 pp'],['4%','4 strain']],
    ['circuits/09#2',['0.4472 V/V','447.2 mV/V','44.72%'],['.4472 V','0.4472 dB']],
    ['circuits/14#2',['135 V/V','135000 mV/V'],['135 V','135 dB']],
    ['circuits/case-14/transfer#1',['13.47826 V/V','13478.26 mV/V'],['13.47826 V','13.47826 dB']],
    ['chemistry/mid-b#3',['2.64575 model units','2.64575 dipole units'],['264.575%']],
    ['statistics/mid-b#3',['.0536338125 requests/test','.0536338125 request per test'],['5.36338125%']],
    ['statistics/lab-02#3',['68 jobs','68 completions per 1000 jobs'],['6800%']],
    ['machine/03#4',['6 turns','6 active turns','6 coils'],['6 teeth','6 radians']],
  ] as const){
    const q=item(key)
    for(const entry of valid){
      assert.equal(syntax(q,entry),'',key+' '+entry)
      assert.equal(evaluate(q,entry).state,'correct',key+' '+entry)
    }
    for(const entry of invalid){
      assert(syntax(q,entry),key+' '+entry)
      assert.equal(evaluate(q,entry).state,'invalid',key+' '+entry)
    }
  }
})

test('engineering decisions distinguish a nearby value from a setting that meets the specification',()=>{
  for(const [key,correct,wrong] of [
    ['graphics/final-a#9','12.05 mm','12.06 mm'],
    ['graphics/final-b#16','62.4 mm','62.35 mm'],
    ['controls/final-a#6','2','2.001'],
    ['numerical/final-b#11','0','−0.00009'],
    ['thermo/lab-02#3','0 kJ/kg','−.04 kJ/kg'],
    ['circuits/case-14/transfer#1','13.47826 V/V','13.479 V/V'],
    ['capstone2/final-a#13','.397 s','396.99995 ms'],
    ['capstone2/mid-b#9','13 ms','13.00009 ms'],
    ['mechanisms/final-b#18','0.03 m','29.999 mm'],
    ['materials/final-b#20','1.1 cm²','109.999 mm²']
  ]){
    const q=item(key)
    assert.equal(evaluate(q,correct).state,'correct',key+' '+correct)
    assert.equal(evaluate(q,wrong).state,'miss',key+' '+wrong)
  }
})

test('context-specific aliases respect old scores, signs and the distinction between decay and oscillation',()=>{
  const seen=new Map<string,number>()
  for(const [key,q] of numbers){
    const {context,unit,value}=q
    if(!context||context==='length limit'||context==='specified limit')continue
    seen.set(context,(seen.get(context)??0)+1)
    const previous={...q,context:undefined}
    if(context==='nonperiodic rate'){
      for(const entry of [value+' s⁻¹',value+' 1/s',60*value+' min⁻¹',3600*value+' 1/h'])
        assert.equal(evaluate(q,entry).state,'correct',key+' '+entry)
      for(const entry of [value+' Hz',value+' cycles/s',value/1e3+' kHz']){
        assert.equal(evaluate(q,entry).state,'invalid',key+' '+entry)
        assert.equal(evaluate(previous,entry).state,'correct',key+' earlier '+entry)
      }
    }else{
      const entries=context==='revolutions'?[value+' revolution',value+' revolutions']:
        unit==='με'?[value+' μm/m',value/1e3+' mm/m']:[value*1000+' mm/m']
      for(const entry of entries){
        assert.equal(evaluate(q,entry).state,'correct',key+' '+entry)
        assert.equal(evaluate(previous,entry).state,'invalid',key+' earlier '+entry)
      }
    }
  }
  assert.deepEqual(Object.fromEntries(seen),{'length ratio':24,revolutions:3,'nonperiodic rate':9})
})

test('an exact web limit accepts a repeating inch conversion and rejects a rounded-up metric depth',()=>{
  const q=item('graphics/final-a#9')
  for(const reply of ['12.05 mm','0.474409448819 in','0.0395341207349 ft'])
    assert.equal(evaluate(q,reply).state,'correct',reply)
  for(const reply of ['12.05000001 mm','0.47441 in','.0395342 ft'])
    assert.equal(evaluate(q,reply).state,'miss',reply)
})

test('decimal drawing limits distinguish a repeated conversion from a change smaller than a floating point step',()=>{
  for(const [key,nm] of [['graphics/final-a#9',12_050_000],['graphics/final-b#16',62_400_000]] as const){
    const q=item(key)
    for(const [unit,scale] of [['in',25_400_000],['foot',304_800_000],['yd',914_400_000],['thou',25_400],['mi',1_609_344_000_000],['nmi',1_852_000_000_000]] as const){
      const exact=nm/scale
      assert.equal(evaluate(q,exact.toPrecision(12)+' '+unit).state,'correct',key+' '+unit)
      assert.equal(evaluate(q,(exact*1.000000001)+' '+unit).state,'miss',key+' '+unit)
    }
    assert.equal(evaluate(q,nm+'.00000000000000000001 nm').state,'miss')
    assert.equal(evaluate(q,nm+'e-6 mm').state,'correct')
    assert.equal(evaluate(q,'0e+999999999999999999 mm').state,'miss')
  }
  const q=item('graphics/final-a#9')
  assert.equal(evaluate(q,'12.05000000000000000000000001 mm').state,'miss')
  assert.equal(evaluate(q,'12.0499999999999999999999 mm').state,'miss')
  assert.equal(evaluate(q,'+0.01205 m').state,'correct')
})

test('conversions read the submitted value, respect offsets and leave invalid or off-grid entries unrounded',()=>{
  const strain=item('solids/02#1')
  assert.deepEqual(convertedReading(strain,'0.45 mm/m'),{per:'To convert mm/m to με, multiply by 1000.',reading:'450 με'})
  assert.equal(convertedReading(strain,'12 N'),undefined)
  const other={...strain,unit:'°C',context:undefined}
  assert.deepEqual(convertedReading(other,'68 °F'),{per:'0 °F ≈ −17.7777777778 °C.',reading:'20 °C'})
  assert.equal(convertedReading(item('controls/03#3'),'−540 min⁻¹')?.reading,'−9 s⁻¹')
  assert.equal(convertedReading(item('controls/03#3'),'9 Hz'),undefined)
  assert.equal(convertedReading(item('physics1/08#2'),'3240 degrees')?.reading,'9 rev')
  assert.equal(convertedReading(item('capstone2/final-a#13'),'.39699999999999 s')?.reading,undefined)
  assert.equal(convertedReading(item('graphics/final-a#9'),'+0.012049999999999999999 m')?.reading,undefined)
})

test('a score, expected number of misses and load cycles retain their own units',()=>{
  const seen=new Map<string,number>()
  for(const [key,q] of numbers){
    const unit=q.unit
    if(!['score points','load cycles','misses','units','active turns','blocks','accepted parts','attempts','jobs'].includes(unit))continue
    seen.set(unit,(seen.get(unit)??0)+1)
    for(const entry of [String(q.value),q.value+' '+unit])
      assert.equal(evaluate(q,entry).state,'correct',key)
    for(const entry of [100*q.value+'%',q.value+' teeth',q.value+' pp'])
      assert.equal(evaluate(q,entry).state,'invalid',key+' '+entry)
  }
  assert.deepEqual(Object.fromEntries(seen),{'score points':7,'load cycles':11,misses:1,units:2,'active turns':3,blocks:1,'accepted parts':2,attempts:1,jobs:1})
})
