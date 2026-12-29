import {test} from 'node:test'
import assert from 'node:assert/strict'
import {loadRig} from '../../src/rigs'
import {measurement,readSetting} from '../../src/core/measurement'
import {unitChoices} from '../../src/bank/units'

test('Changing the native encoder label between m and mm preserves a zero difference',async t=>{
  const rig=await loadRig('01-01')
  let cases=0
  for(const speed of [.1,.2,.3,.53,.6,.7352423123,1,1.1])for(const seconds of [1,2,3,3.1,4.321,5]){
    for(const frame of [.001,.047,.217,.5,.827,.999,1]){
      const [m,mm]=[1,2].map(sensor=>rig.solve({speed,seconds,sensor},frame).metrics.find(a=>a.key==='display')!)
      for(const unit of unitChoices('m'))for(const [old,now] of [[m,mm],[mm,m]]){
        const result=measurement(rig.id,now,unit,old)
        assert.equal(result.before,result.value)
        assert.equal(result.delta,0)
        assert.equal(result.deltaUnit,unit)
        cases++
      }
    }
  }
  t.diagnostic(cases+' native label, frame and menu comparisons')
})

test('A real speed change and an incorrect display label remain distinguishable',async()=>{
  const r=await loadRig('01-01')
  const panel=(sensor:number,speed=.6)=>r.solve({...r.defaults,speed,sensor}).metrics.find(m=>m.key==='display')!
  const previous=panel(1)
  const faster=measurement(r.id,panel(2,.7),'mm',previous)
  assert.ok(Math.abs(faster.delta!-300)<1e-9)
  assert.ok(Math.abs(faster.before!-1800)<1e-9)
  const faulty=measurement(r.id,panel(2),'m',panel(0))
  assert.ok(Math.abs(faulty.before!-1800)<1e-9)
  assert.ok(Math.abs(faulty.delta!+1798.2)<1e-9)
  const close=measurement(r.id,panel(2,.6+1e-11),'m',previous)
  assert.ok(Math.abs(close.delta!-3e-11)<1e-15)
  const increment=Number.EPSILON
  assert.equal(measurement(r.id,{...previous,value:1+increment},'m',{...previous,value:1}).delta,increment)
})

test('An incompatible, unrelated or missing prior reading is never used as a baseline',async()=>{
  const r=await loadRig('11-01')
  const now=r.solve(r.defaults).metrics.find(m=>m.key==='joint')!
  for(const prior of [undefined,{...now,key:'pad'},{...now,unit:'°C'},{...now,unit:'m'}]){
    const result=measurement(r.id,now,'Δ°F',prior)
    assert.equal(result.before,undefined)
    assert.equal(result.delta,undefined)
  }
})

test('camera travel respects a converted speed ceiling without granting a displayed-speed tolerance',async()=>{
  const rig=await loadRig('02-04')
  const marker=rig.controls.find(c=>c.key==='v2')!
  const limit=rig.controls.find(c=>c.key==='limit')!
  const convert=(c:typeof marker,reading:string)=>{
    const result=readSetting(c,reading)
    assert.ok(typeof result.value==='number',reading)
    return result.value
  }
  const speeds=['0.70 m/s','700 mm/s','70 cm/s','2.52 km/h','42 m/min']
  for(const ceiling of speeds)for(const reading of speeds){
    const trial={...rig.challenge!.answer,limit:convert(limit,ceiling),v2:convert(marker,reading)}
    assert.match(rig.solve(trial).feedback,/inside the drive limits/,reading+' vs '+ceiling)
    assert.equal(rig.challenge!.check(trial).pass,true,reading+' vs '+ceiling)
  }
  for(const reading of ['0.7000000001 m/s','700.0000001 mm/s','0.7001 m/s']){
    const trial={...rig.challenge!.answer,v2:convert(marker,reading)}
    assert.match(rig.solve(trial).feedback,/faster markers/,reading)
    assert.equal(rig.challenge!.check(trial).pass,false)
  }
})
