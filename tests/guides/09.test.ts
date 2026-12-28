import {test} from 'node:test'
import assert from 'node:assert/strict'
import guides from '../../src/course/guides/09'
import {loadRig} from '../../src/rigs'
import {parseQuantity} from '../../src/bank/units'

function near(actual:number,wanted:number,tolerance=1e-8){
  assert.ok(Number.isFinite(actual)&&Math.abs(actual-wanted)<=tolerance,actual+' vs '+wanted)
}
async function at(i:number,v:Record<string,number>,t=1) {
  const r=await loadRig(guides[i-1].id)
  return Object.fromEntries(r.solve(v,t).metrics.map(m=>[m.key,m.value]))
}

test('Gas inventory • a fixed charge and regulated cylinder give different final amounts',async()=>{
  const v={volume:1.80,temperature:375,surroundings:100}
  const z=await at(1,v),open=await at(1,{...v,valve:1})
  near(z.p,86.609,.0005);near(z.gauge,-13.391,.0005)
  near(z.p*1.8/375,open.p*1.2/300)
  near(open.n,.060);near(open.change,.010)
})
test('Compression • endpoint pressure ratio, work and a pressure bracket',async()=>{
  const v={ratio:.75,process:2},z=await at(2,v),start=await at(2,v,0)
  near(z.temperature,336.59,.005)
  near(z.pressure,155.47,.005)
  near(z.work,-38.025,.0005)
  near(z.work,(z.pressure*z.volume-start.pressure*start.volume)/(1-1.4))
  assert.ok(-z.work>.30*start.pressure&&-z.work<.30*z.pressure)
})
test('Path order • change in stored energy and extra heat account for the work',async()=>{
  const v={temperature:420,ratio:1.8}
  const hot=await at(3,v),cold=await at(3,{...v,order:1})
  near(hot.work,102.630,.0005);near(cold.work,73.307,.0005)
  near(hot.heat,227.347,.0005);near(cold.heat,198.024,.0005)
  near(hot.heat-cold.heat,29.323,.0005)
  near(hot.work/cold.work,420/300)
  near(hot.stored,cold.stored);near(hot.stored,124.717,.0005)
})
test('Regenerator • heat, entropy and the perfect-recovery bound',async()=>{
  const v={hot:575,cold:325,ratio:2.2,recovery:85}
  const z=await at(4,v),perfect=await at(4,{...v,recovery:100})
  near(z.cycle,81.945,.0005);near(z.heatIn,227.448,.0005);near(z.heatOut,145.503,.0005)
  near(z.heatIn-perfect.heatIn,38.974,.0005);near(z.heatOut-perfect.heatOut,38.974,.0005)
  near(z.efficiency,36.03,.005);near(z.entropy,.05214,.000005)
  near(z.entropy,z.heatOut/325-z.heatIn/575)
  near(perfect.efficiency,100*(1-325/575))
  near(perfect.cycle,z.cycle)
})

test('Chapter 09 • completion steps and accepted units',()=>{
  const expected=[.05*(1.8/1.2)*(300/375)-.05,0-(-16.8),49-64,126/300-240/600]
  assert.equal(guides.length,4)
  guides.forEach(({finish:f,id},i)=>{
    assert.equal(id,'09-0'+(i+1))
    near(f.answer,expected[i],f.tolerance)
    const value=parseQuantity(String(f.answer)+' '+f.unit,f.unit)
    assert.ok('value' in value)
    near(value.value,expected[i],f.tolerance)
  })
})
