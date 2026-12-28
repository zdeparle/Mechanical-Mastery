import assert from 'node:assert/strict'
import {test} from 'node:test'
import chapter from '../../src/course/guides/02'
import {loadRig} from '../../src/rigs'
import {parseQuantity} from '../../src/bank/units'

function near(a:number,b:number){
  assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=1e-9,`${a} differs from ${b}`)
}

async function at(id:string,values:Record<string,number>,progress=1){
  const rig=await loadRig(id)
  for(const name of Object.keys(values)) assert.ok(rig.controls.some(c=>c.key===name),name)
  return Object.fromEntries(rig.solve(values,progress).metrics.map(m=>[m.key,m.value]))
}

test('02-01 • camera window, independent turnaround and shifted marks',async()=>{
  const input={duration:4,v1:.9,v2:.3,v3:-.6,origin:-1.2,window:2}
  const edit=await at('02-01',input)
  near(edit.width,2)
  near(edit.first,-.75)
  near(edit.last,-.30)
  near(edit.average,.225)
  near(edit.speed,.425)
  // After t = 2 the speed falls from +0.3 m/s at 0.9 m/s². The turn is 1/3 s later.
  near((await at('02-01',input,(2+1/3-1)/2)).current,-.10)
  const shifted=await at('02-01',{...input,origin:1.8})
  near(shifted.first-edit.first,3)
  near(shifted.average,edit.average)
})

test('02-02 • local frame estimates agree with constant-acceleration kinematics on each side',async()=>{
  const input={duration:4,v1:.6,v2:-.2,v3:.1,shutter:25}
  for(const interval of [100,10]){
    const h=interval/1000
    const q=await at('02-02',{...input,interval})
    near(q.time,1)
    near(q.local,.6)
    near(q.aLeft,.6)
    near(q.aRight,-.8)
    near(q.before,.6-.3*h)
    near(q.after,.6-.4*h)
    if(interval===100){
      near(.30-h*q.before,.243)
      near(.30+h*q.after,.356)
    }
  }
})

test('02-03 • one interior zero on the second ramp, both triangles included',async()=>{
  const input={duration:6,v1:.6,v2:-.3,v3:-.3}
  const peak=await at('02-03',input,2.5/6)
  near(peak.positive,.75)
  near(peak.negative,0)
  const end=await at('02-03',input)
  near(end.positive,.75)
  near(end.negative,.075+.45+.225)
  near(end.distance,1.5)
  near(end.displacement,0)
})

test('02-04 • exact target, neighboring capacity and controller acceptance band',async()=>{
  const input={duration:4,v1:.55,v2:.90,v3:.55,limit:.90,accel:.55}
  const reached=await at('02-04',input)
  near(reached.stop,.275+.725+.725+.275)
  near(reached.acceleration,.55)
  near(reached.peak,.90)
  near(reached.capacity,2)
  const reduced=await at('02-04',{...input,v2:.89,limit:.89})
  near(reduced.capacity,1.99)
  near(reduced.error,-10)
  near((await at('02-04',{...input,limit:.85})).capacity,1.95)
})

test('02 • all completion checks, equivalent units and signs',()=>{
  const expected=[(.65-1.40)/(3.75-1.25),18/40,1.28-.43-.60,1.80-2*.5]
  const equivalent=['−300 mm/s','450 mm/s','250 mm','80 cm/s']
  for(const [i,{finish}] of chapter.entries()){
    near(finish.answer,expected[i])
    for(const s of [String(finish.answer)+' '+finish.unit,equivalent[i]]){
      const answer=parseQuantity(s,finish.unit)
      assert.ok('value' in answer,s)
      near(answer.value,expected[i])
    }
  }
})
