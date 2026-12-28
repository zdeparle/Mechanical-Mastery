import assert from 'node:assert/strict'
import {test} from 'node:test'
import chapter from '../../src/course/guides/08'
import {loadRig} from '../../src/rigs'
import {parseQuantity} from '../../src/bank/units'

function near(a:number,b:number,tolerance=1e-9){
  assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=tolerance,`${a} differs from ${b}`)
}

async function at(id:string,input:Record<string,number>){
  const rig=await loadRig(id)
  for(const [key,x] of Object.entries(input)){
    const c=rig.controls.find(c=>c.key===key)
    assert.ok(c,key)
    assert.ok(x>=c.min&&x<=c.max,key)
    near((x-c.min)/c.step,Math.round((x-c.min)/c.step))
  }
  return Object.fromEntries(rig.solve(input).metrics.map(m=>[m.key,m.value]))
}

test('08-01 • one more mesh reverses direction, consumes another 10% of remaining power',async()=>{
  const input={driver:20,driven:60,speed:1200,torque:3,efficiency:.9}
  const first=await at('08-01',{...input,idler:0})
  const second=await at('08-01',{...input,idler:1})
  near(first.speed,-400)
  near(second.speed,400)
  near(first.torque,8.1)
  near(second.torque,7.29)
  near(first.power,339.3,.05)
  near(second.power,305.4,.05)
  near(first.input,120*Math.PI)
  near(second.power,first.input-second.loss)
  near(7.5-second.torque,.21)
  near(second.torque*Math.abs(second.speed),.81*3*1200)
})

test('08-02 • force and extension bounds independently checked by stiffness and torque',async()=>{
  const bolt=await at('08-02',{torque:29,factor:.2,scatter:25,length:50})
  near(bolt.low,11.6)
  near(bolt.nominal,14.5)
  near(bolt.high,19.3333333333)
  near(bolt.lowStretch,50)
  near(bolt.extension,62.5)
  near(bolt.highStretch,83.3333333333)
  for(const [K,stretch] of [[.25,bolt.lowStretch],[.2,bolt.extension],[.15,bolt.highStretch]]){
    const strain=stretch/50000
    const stress=200000*strain
    const tension=58*stress
    near(K*.010*tension,29)
  }
})

test('08-03 • bolt and member spring compatibility, opening, and post-opening equilibrium',async()=>{
  for(const [load,tension,compression] of [[5,11,6],[11.5,12.3,.8],[12.5,12.5,0],[13.5,13.5,0],[15,15,0]]){
    const trial=await at('08-03',{preload:10,fraction:.20,load})
    near(trial.bolt,tension)
    near(trial.clamp,compression)
    near(trial.threshold,12.5)
    near(trial.bolt-trial.clamp,load)
    if(load<=trial.threshold) near((trial.bolt-10)/100,(10-trial.clamp)/400)
  }
})

test('08-04 • preload bounds and transition checked by tabulated force pairs and direct service sweep',async()=>{
  const cycle=await at('08-04',{torque:21,scatter:20,fraction:.25,minimum:2,maximum:14})
  near(cycle.clamp,0)
  near(cycle.critical,8.75)
  near(cycle.peak,286.64,.005)
  near(cycle.mean,200.43,.005)
  near(cycle.amplitude,40.95,.005)
  near(cycle.index,.660,.0005)
  const index=(lo:number,hi:number)=>(hi-lo)/11.6+(hi+lo)/92.8
  near(index(9.25,14),cycle.index)
  near(index(11,14),.528,.0005)
  near(index(13.625,16.625),.585,.0005)
  // Independent sampled force balances in kN. Nonnegative clamp follows
  // preload less the share released by unloading the two spring faces.
  for(let i=0;i<=1000;i++){
    const preload=8.75+i*(13.125-8.75)/1000
    const force=(load:number)=>load+Math.max(0,preload-.75*load)
    assert.ok(index(force(2),force(14))<=cycle.index+1e-10)
  }
})

test('08 • all four completion steps, signed unit conversions and dimensionless ratio',async()=>{
  const expected=[(await at('08-01',{driver:20,driven:50,efficiency:.95,idler:1,torque:4})).torque,
    10e3/(232e6)*1e6,(await at('08-03',{preload:16,fraction:.3,load:10})).clamp,24/100+208/800]
  const alternate=['9025 N·mm','0.0431034482759 mm','9000 N','50%']
  for(const [i,{finish}] of chapter.entries()){
    near(finish.answer,expected[i])
    for(const s of [String(finish.answer)+' '+finish.unit,alternate[i]]){
      const measured=parseQuantity(s,finish.unit)
      assert.ok('value' in measured,s)
      near(measured.value,expected[i])
    }
  }
})
test('08 • investigation readings across a full gear change, bolt stretch and a full pull cycle',async()=>{
  const pair=(await loadRig('08-01')).presets.find(p=>p.name==='Lossless pair')!.values
  for(const efficiency of [1,.9]){
    const direct=await at('08-01',{...pair,efficiency,idler:0})
    const idler=await at('08-01',{...pair,efficiency,idler:1})
    near(idler.speed,-direct.speed)
    near(idler.power,direct.power*efficiency)
  }
  const bolt=(await loadRig('08-02')).presets.find(p=>p.name==='No scatter')!.values
  const short=await at('08-02',{...bolt,scatter:25})
  const longer=await at('08-02',{...bolt,scatter:25,length:80})
  near(short.low,9.6)
  near(short.high,16)
  near(longer.highStretch,2*short.highStretch)
  near(longer.lowStretch,2*short.lowStretch)
  const rig=await loadRig('08-04')
  const inputs={torque:21,scatter:20,fraction:.25,minimum:2,maximum:14}
  const stress=(progress:number,key:string)=>rig.solve(inputs,progress).metrics.find(m=>m.key===key)!.value
  near(stress(.5,'current'),14)
  near(stress(0,'current'),2)
  near(stress(.5,'weak')-stress(0,'weak'),4750/58)
  near(stress(.5,'strong')-stress(0,'strong'),3000/58)
  near((await at('08-04',{...inputs,maximum:12})).clamp,0)
  near((await at('08-04',{...inputs,maximum:11.5})).clamp,.125)
})
