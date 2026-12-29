/** Cross-check the printed student settings against the same end-of-run numbers as the live Lab. */
import {strict as assert} from 'node:assert'
import {loadRig,type Rig,type Values} from '../../src/rigs/index'
import {fixed} from '../../src/rigs/format'
import type {Activity,Example} from '../../src/degree/field/analysis'
import {analyze,methods} from '../../src/degree/field/analysis'
type Display=(overrides?:Values)=>Values
const round=(x:number,d=6)=>Number(x.toFixed(d))
type Spec={key:string,fixed:Values,metrics:[string,string,string][],read:(value:number,read:Display)=>number[]}
const specs:Record<string,Spec>={
 physics1:{key:'speed',fixed:{mass:12,brake:36,record:2},
  metrics:[['stroke','Stopping stroke','m']],
  read:(v,r)=>[v,.5*v,r().stroke]},
 statics:{key:'height',fixed:{span:3,load:500},
  metrics:[['support','Each foot','N'],['chord','Tie','N']],
  read:(h,r)=>[h,r().support,r().chord]},
 diffeq:{key:'duration',fixed:{start:40,ambient:20,h:20,fins:375,emissivity:0,power:0,trace:0},
  metrics:[['T','Temperature','°C']],
  read:(t,r)=>{const off=r().T;return[t,off,round(20+.5*off,3),r({power:10}).T]}},
 solids:{key:'load',fixed:{slack:.10,areaA:80,areaB:160,length:500},
  metrics:[['extension','Plate travel','mm']],
  read:(P,r)=>[P,round(P/54.4,5),r().extension]},
 dynamics:{key:'rotor',fixed:{radius:8,mass:.25,torque:.08,drag:.02,duration:20},
  metrics:[['a','Head acceleration','m/s²']],
  read:(J,r)=>[J,r().a,r({radius:16}).a]},
 thermo:{key:'recovery',fixed:{hot:600,cold:300,ratio:2},
  metrics:[['heatIn','Heat from hot side per cycle','J'],['heatOut','Heat to cold side per cycle','J'],['cycle','Net work per cycle','J']],
  read:(k,r)=>{const q=r();return[k,q.heatIn,q.heatOut,q.cycle]}},
 fluids:{key:'share',fixed:{boreA:8,boreB:16,flow:12},
  metrics:[['A','Flow A','L/min'],['B','Flow B','L/min']],
  read:(p,r)=>{const z=r();return[p,z.A,round(2*z.A),round(z.A+z.B)]}},
 mechanisms:{key:'speed',fixed:{driver:18,driven:54,torque:4,efficiency:.9,idler:1},
  metrics:[['power','Delivered power','W'],['speed','Output speed','rpm']],
  read:(n,r)=>{const a=r(),b=r({idler:0});assert(a.speed===-b.speed&&a.speed>0);return[n,a.power,b.power]}},
 heat:{key:'fins',fixed:{h:20,power:20,efficiency:.80,ambient:25},
  metrics:[['fins','Heat through fins','W']],
  read:(A,r)=>[A,20,round(20-r().fins)]},
 vibrations:{key:'frequency',fixed:{profile:0,force:2,mass:.2,stiffness:80,damping:.020,delay:5},
  metrics:[['steady','Steady amplitude','mm']],
  read:(f,r)=>[f,2,r().steady]},
 machine:{key:'load',fixed:{preload:12,fraction:.20},
  metrics:[['clamp','Remaining clamp','kN']],
  read:(P,r)=>[P,r().clamp,r({fraction:.4}).clamp]}
}

export async function verifyRigs(activities:Activity[],fixtures:Example[]){
 let runs=0,points=0,n=0
 const summary:Record<string,{points:number,within:number,outside:number}>={}
 for(const a of activities.filter(a=>a.origin==='simulation')){
  const s=specs[a.course];assert(s&&a.rig)
  const rig:Rig=await loadRig(a.rig.slice(5)),c=rig.controls.find(c=>c.key===s.key)!
  const name=a.course
  const result=summary[name]={points:0,within:0,outside:0}
  const display=(x:number):Display=>(patch={})=>{
   const v={...s.fixed,[s.key]:x,...patch}
   assert.deepEqual(Object.keys(v).sort(),Object.keys(rig.defaults).sort(),name+' missing control')
   for(const q of rig.controls){
    const k=(v[q.key]-q.min)/q.step
    assert(v[q.key]>=q.min&&v[q.key]<=q.max&&Math.abs(k-Math.round(k))<1e-7,name+' unreachable input '+q.key)
   }
   const model=rig.solve(v,1)
   runs++
   const values:Values={}
   for(const [key,label,unit]of s.metrics){
    const m=model.metrics.find(m=>m.key===key)
    assert(m&&m.label===label&&m.unit===unit,name+' '+key)
    values[key]=Number(fixed(m.value,m.digits))
   }
   return values
  }
  if(name==='physics1')assert.equal(display(3)().stroke,1.5)
  const seen=new Set<number>()
  const actual=fixtures.find(f=>f.course===name)!
  for(let i=0;i<=Math.round((c.max-c.min)/c.step);i++){
   const x=round(c.min+i*c.step)
   const row=s.read(x,display(x))
   seen.add(x)
   const matching=actual.rows.find(r=>r[0]===x)
   if(matching){assert.deepEqual(row,matching,name+' '+x);n++}
   const probe=analyze(a,Array.from({length:a.size},()=>row))
   assert(probe.outcome!=='open')
   result[probe.outcome]++
   result.points++;points++
   assert.equal(probe.readings.length,a.size)
   assert.equal(probe.readings[0].length,methods[a.analysis].row.length)
   if(name==='diffeq'||name==='thermo')assert.equal(probe.outcome,'within',name+' rounding at '+x)
  }
  for(const [x] of actual.rows)assert(seen.has(x),name+' untested fixture setting')
  if(!['diffeq','thermo'].includes(name)){
   assert(result.within&&result.outside,name+' threshold does not discriminate')
   // Either outcome is attainable with distinct rows under each stated sample size.
   assert(result.within>=a.size,name+' cannot make a wholly favorable set')
  }
 }
 assert.deepEqual(Object.keys(summary).sort(),Object.keys(specs).sort())
 return {models:Object.keys(summary).length,points,modelEvaluations:runs,reproducedRows:n,summary}
}
