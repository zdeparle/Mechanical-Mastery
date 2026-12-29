import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig } from '../../src/rigs'
import { heatLoss } from '../../src/rigs/heat'
import type { Result } from '../../src/rigs/types'

function meter(z:Result,key:string) {
  const m=z.metrics.find(item=>item.key===key)
  assert.ok(m,key)
  return m.value
}

test('07 · at either endpoint the inertia match has just one available neighbor',async()=>{
  const r=await loadRig('07-02')
  for(const [mass,rotor,radius,next] of [[.2,5,5,5.5],[.12,75,25,24.5]]){
    const peak=r.solve({mass,rotor,radius})
    assert.match(peak.feedback,radius===5?/larger pulley/:/smaller pulley/)
    assert.ok(meter(peak,'a')>meter(r.solve({mass,rotor,radius:next}),'a'))
  }
  assert.match(r.solve({}).feedback,/each side/)
})

test('08 · reaching zero clamp at the peak differs from opening earlier in a cycle',async()=>{
  const r=await loadRig('08-04')
  const run=(maximum:number)=>r.solve({torque:24,fraction:.375,maximum})
  assert.ok(meter(run(15.5),'clamp')>0)
  const peak=run(16)
  assert.equal(meter(peak,'clamp'),0)
  assert.match(peak.feedback,/zero at peak pull/)
  assert.match(peak.warning??'',/loses clamp.*360 MPa/)
  const span=(z:Result,i:number)=>{
    const series=z.plots[0].series[i].points
    const y=series.map(([,value])=>value)
    return (Math.max(...y)-Math.min(...y))/2
  }
  // Multiplying kN by 1000/58 gives MPa at the 58 mm² tensile section.
  for(const i of [0,1])assert.ok(Math.abs(span(peak,i)-.375*(16-2)*1000/(2*58))<1e-9)
  const open=run(16.5)
  assert.match(open.feedback,/zero before peak/)
  assert.ok(span(open,0)>span(open,1))
  assert.match(r.solve({torque:10,scatter:30,fraction:.1,minimum:5}).feedback,/even at minimum pull/)
})

test('09 · the exact handoff reports work and heat accumulated on the first leg',async()=>{
  const r=await loadRig('09-03')
  const volume=/constant temperature/,thermal=/constant volume/
  const nR=.05*8.31446261815324
  for(const order of [0,1]){
    const mid=r.solve({order},.5)
    const work=order?nR*300*Math.log(1.5):0,stored=order?0:nR*2.5*150
    assert.ok(Math.abs(meter(mid,'work')-work)<1e-10)
    assert.ok(Math.abs(meter(mid,'stored')-stored)<1e-10)
    assert.ok(Math.abs(meter(mid,'heat')-(work+stored))<1e-10)
    assert.match(mid.feedback,/End of the first leg/)
    assert.match(mid.feedback,order?volume:thermal)
    assert.match(r.solve({order},.499).feedback,order?volume:thermal)
    assert.match(r.solve({order},.501).feedback,order?thermal:volume)
    const flat=r.solve({order,temperature:300,ratio:1})
    assert.equal(meter(flat,'heat'),0)
    assert.match(flat.feedback,/Neither run/)
  }
  for(const [order,ratio,temperature] of [[1,1,450],[0,1.5,300]]){
    const mid=r.solve({order,ratio,temperature},.5)
    assert.equal(meter(mid,'work'),0)
    assert.equal(meter(mid,'stored'),0)
    assert.match(mid.feedback,/No energy crosses/)
  }
})

test('10 · depth zero leaves only cover pressure, including at the start of a descent',async()=>{
  const r=await loadRig('10-01')
  for(const cover of [-10,0,20])for(const density of [750,1200]){
    for(const z of [r.solve({cover,density,depth:0}),r.solve({cover,density},0)]){
      assert.equal(meter(z,'column'),0)
      assert.equal(meter(z,'gauge'),cover)
      assert.match(z.feedback,/at the surface/i)
    }
  }
})

test('11 · equal joint and pad resistances divide the temperature drop equally on the entire control grid',async()=>{
  const r=await loadRig('11-01')
  let ties=0
  // d and k count tenths, contact counts twentieths. Do the equality
  // check with integers so the reference is independent of SI roundoff.
  for(let d=5;d<=50;d++)for(let k=5;k<=100;k++)for(let area=50;area<=200;area+=5){
    if((200*d)%(k*area))continue
    const ticks=200*d/(k*area)
    if(ticks>30)continue
    const z=r.solve({thickness:d/10,k:k/10,area,contact:ticks/20,power:20})
    assert.ok(Math.abs(meter(z,'joint')-ticks)<1e-10&&Math.abs(meter(z,'pad')-ticks)<1e-10)
    assert.match(z.feedback,/equal resistance/)
    ties++
  }
  assert.equal(ties,1364)
  const inputs={thickness:.6,k:.5,area:60,contact:.2}
  assert.match(r.solve(inputs,0).feedback,/no drop/)
  assert.match(r.solve({...inputs,contact:.2+1e-10}).feedback,/larger drop is in the joint/)
  assert.match(r.solve({...inputs,contact:.2-1e-10}).feedback,/larger drop is in the pad/)
})

test('11 · a colder enclosure, hotter hood and equal temperatures give opposite signs and zero',async()=>{
  const r=await loadRig('11-03')
  assert.match(r.instruction,/80 °C.*25 °C/)
  for(const emissivity of [.3,.75]){
    assert.ok(meter(r.solve({emissivity}),'net')>0)
    const hood={surface:45,area:350,surroundings:92,emissivity}
    const z=r.solve(hood)
    assert.ok(meter(z,'net')<0)
    const balanced=r.solve({...hood,surroundings:45})
    assert.equal(meter(balanced,'net'),0)
    assert.ok(meter(balanced,'absorb')>0)
    assert.match(r.solve({...hood,emissivity:1e-12}).feedback,/hotter/)
  }
})

test('11 · exact energy balance stays steady without suppressing small real heat flows',async()=>{
  const r=await loadRig('11-04')
  let equilibria=0
  for(let fins=0;fins<=800;fins+=25)for(let h=5;h<=60;h+=.5)for(let power=1;power<=30;power++){
    const delta=power*10000/(h*(200+4*fins/5))
    if(!Number.isInteger(delta)||delta>100)continue
    const v={...r.defaults,h,fins,power,start:20+delta}
    assert.equal(heatLoss(v,v.start).net,0)
    const z=r.solve(v)
    assert.equal(meter(z,'net'),0)
    assert.match(z.description,/energy is steady/)
    equilibria++
  }
  assert.equal(equilibria,1475)
  const setup={h:7,fins:0,start:70,ambient:20}
  for(const sign of [-1,1]){
    const z=r.solve({...setup,power:7+sign*1e-10},0)
    assert.equal(Math.sign(meter(z,'net')),sign)
    assert.match(z.description,sign<0?/decreasing/:/increasing/)
  }
})
