import test from 'node:test'
import assert from 'node:assert/strict'
import { angular,axial,cooling,euler,ideal,ix,joint,loadRig,projectileY,reactions,shaft,torque } from '../../src/rigs'
import { conveyor,drop } from '../../src/rigs/motion'
import { beamCut,mast,tee } from '../../src/rigs/beams'
import { stage,triangle } from '../../src/rigs/statics'
import { advanceThermal,contactPad,heatTrace } from '../../src/rigs/heat'

function near(actual:number,expected:number,tolerance=1e-9) {
  assert.ok(Math.abs(actual-expected)<=tolerance*Math.max(1,Math.abs(expected)),actual+' vs '+expected)
}

test('Motion • an encoder unit swap differs by 1000, even when time is fractional',async()=>{
  const line=await loadRig('01-01')
  const [x,count,display]=line.solve({}).metrics
  near(x.value,1.8)
  near(count.value,1800)
  near(display.value/x.value,1000)
  near(line.solve({sensor:1},.45).metrics[2].value,.81)
})
test('Motion • orthogonal components preserve magnitude through all quadrants',async()=>{
  const sorter=await loadRig('01-02')
  for(let angle=-180;angle<=180;angle+=5){
    const [x,y]=sorter.solve({angle,speed:1.3}).metrics
    near(Math.hypot(x.value,y.value),1.3)
    if(Math.abs(angle)===90)assert.equal(x.value,0)
    if(angle%180===0)assert.equal(y.value,0)
    if(Math.abs(angle)===90||angle%180===0){
      const s=sorter.solve({angle,speed:1.3}).plots[0].series[Math.abs(angle)===90?0:1]
      assert.ok(s.points.every(([,d])=>d===0))
    }
    if(Math.abs(angle)>90)assert.ok(x.value<0)
  }
})
test('Motion • return to zero, reversal continuity and a simulated drop',async()=>{
  const tray={reverse:3,out:1,back:.5}
  near(conveyor(tray,9).x,0);near(conveyor(tray,9).distance,6)
  near(conveyor(tray,3-1e-10).x,conveyor(tray,3).x)
  const catchRig=await loadRig('01-04')
  const r=drop(catchRig.defaults)
  near(r.arrival,3.5)
  near(r.tray.x,2.75);near(r.tray.distance,3.25)
  near(r.impactSpeed**2,2*9.81*1.22625)
  near(projectileY(1.22625,0,r.fall),0)
  assert.ok(drop({...catchRig.defaults,release:2.8}).caught)
  assert.ok(!drop({...catchRig.defaults,release:2.79}).caught)
})
test('Statics • two angle solutions, signs and a free couple',async()=>{
  near(torque(.3,100,30),15)
  near(torque(.3,100,150),15)
  near(torque(.3,100,-30),-15)
  near(torque(.3,100,180),0)
  const wrench=await loadRig('04-01')
  near(wrench.solve({couple:-15}).metrics[0].value,0)
  near(wrench.solve({couple:11,force:0}).metrics[0].value,11)
})
test('Statics • anchored overhang reactions and nodal force closure',()=>{
  const f=reactions(600,4,5)
  near(f.left,-150);near(f.right,750)
  for(const h of [.5,1,2,2.5]) {
    const t=triangle(600,4,h)
    near(t.chord,600/h)
    near(t.chord+t.rafter*Math.cos(t.angle),0)
    near(2*t.rafter*Math.sin(t.angle),-600)
  }
})
test('Statics • simultaneous limit and a unilateral contact never in tension',async()=>{
  const r=await loadRig('04-04')
  const v={...r.defaults,position:3.6,push:500}
  const both=stage(v)
  near(both.slide,320);near(both.tip,320)
  assert.equal(both.mode,2);near(both.left,0)
  for(let i=0;i<=40;i++){
    const a:Record<string,number>={...v,position:i/10},d=stage(a)
    near(d.left+d.right,800)
    near(4*d.right,400+a.position*a.load+d.force*a.height)
    assert.ok(d.left>=0&&d.right>=0&&d.force<=320)
  }
})
test('Beams • shear jump, continuous moment and equilibrium area',()=>{
  for(let i=1;i<20;i++){
    const x=i/20,before=beamCut(100,x,x-1e-10),after=beamCut(100,x,x)
    near(before.V-after.V,100)
    near(before.M,after.M,1e-7)
    near(before.V*x+after.V*(1-x),0)
    near(after.peak,100*x*(1-x))
  }
})
test('Beams • tee centroid, exact rectangle limit, equal-area reorientation',()=>{
  const d=tee({flange:40,web:4,thickness:5,depth:50})
  near(d.y,.03875)
  near(d.Af*(d.yf-d.y)+d.Aw*(d.yw-d.y),0)
  const rectangle=tee({flange:10,web:10,depth:50,thickness:5})
  near(rectangle.I*1e12,10*55**3/12)
  const v={height:10,load:3,length:2,ends:0}
  near(mast(v).critical,mast({...v,height:40}).critical)
  near(mast({...v,height:20}).critical,4*mast(v).critical)
  near(mast({...v,ends:1}).critical,mast(v).critical/4)
  near(mast(v).critical,Math.PI**2*200e9*ix(.04,.01)/4)
})
test('Beams • camera benchmark on both principal axes and off center',async()=>{
  const rail=await loadRig('06-03')
  const [a,b]=[0,1].map(edge=>rail.solve({edge}).metrics)
  near(a[0].value,3.125);near(b[0].value,.1953125)
  near(a[1].value,37.5);near(b[1].value,9.375)
  near(a[2].value,40000/12);near(b[2].value,640000/12)
  near(a[3].value,25);near(b[3].value,25)
  for(const r of [a,b]){near(r[4].value,50);near(r[5].value,50)}
  for(const position of [0,.01,.05,.3,.7,.95,.99,1]) {
    const r=rail.solve({position}).metrics
    near(r[0].value,100*position**2*(1-position)**2/(3*200e9*ix(.04,.01))*1000)
    near(r[4].value+r[5].value,100)
  }
})
test('Beams • both encounter endpoints round-trip through saved lab runs and keep the center requirement',async()=>{
  const rail=await loadRig('06-03')
  for(const position of [0,1])for(const edge of [0,1])for(const flip of [0,1])for(const magnification of [1,10]){
    const saved={edge,flip,position,magnification}
    assert.deepEqual(rail.normalize(saved),saved)
    const report=rail.solve(saved)
    const m=Object.fromEntries(report.metrics.map(item=>[item.key,item.value]))
    near(m.left,100*(1-position));near(m.right,100*position)
    near(m.sag,0);near(m.M,0);near(m.stress,0)
    assert.ok(report.plots[1].series[0].points.every(([,d])=>d===0))
    assert.ok(report.feedback.includes('0.50 m'))
    assert.ok(!report.feedback.includes('passes'))
  }
  for(const position of [-.01,1.01])assert.throws(()=>rail.solve({position}),RangeError)
})
test('Heat • steady resistance and emission limits',async()=>{
  const pad=await loadRig('11-01'),fins=await loadRig('11-02'),rays=await loadRig('11-03')
  near(contactPad(pad.defaults).bulk,.25)
  near(pad.solve({}).metrics[0].value,50)
  near(fins.solve({}).metrics[0].value,25+20/1.2)
  near(fins.solve({power:0}).metrics[0].value,25)
  near(rays.solve({surface:25}).metrics[0].value,0)
  const a=rays.solve({}).metrics,b=rays.solve({surface:25,surroundings:80}).metrics
  near(a[0].value,-b[0].value)
  near(a[1].value-a[2].value,a[0].value)
})
test('Heat • exponential limit, nonlinear convergence and an independent small-step check',async()=>{
  near(cooling(80,20,60,60),42.07276647028654)
  const c=await loadRig('11-04')
  near(c.solve({}).metrics[0].value,42.07276647028654)
  const v=c.challenge!.alternate
  const full=advanceThermal(v,35,180),split=heatTrace(v)
  near(full,split[60][1],1e-7)
  // Explicit midpoint integration using the independently substituted challenge coefficients.
  let y=35
  const f=(T:number)=>(20-.9*(T-35)-.9*.02*5.670374419e-8*((T+273.15)**4-308.15**4))/60
  for(let i=0;i<18000;i++)y+=.01*f(y+.005*f(y))
  near(full,y,1e-7)
  near(full,53.537,1e-5)
})
test('Core • circular shaft, two springs, oscillator and rejected singular limits',()=>{
  const q=shaft(100,1,80e9,.02)
  near(q.stress,16*100/(Math.PI*.02**3))
  near(q.twist,q.stress/(.01*80e9))
  near(angular(100,2)/angular(100,1),1/Math.sqrt(2))
  const j=joint(12000,.25,8000)
  near(j.bolt,14000);near(j.clamp,6000);near(j.threshold,16000)
  assert.ok(joint(12000,.25,16000).separated)
  near(joint(12000,.25,17000).clamp,0)
  near(axial(10e9,.0001,1),1e6)
  near(ideal(1,300,.01),249433.8785445972)
  for(const fail of [()=>ideal(1,0,.01),()=>joint(1,1,1),()=>euler(1,1,0,1),()=>shaft(1,1,1,0),()=>angular(1,0),()=>reactions(1,0,1),()=>cooling(1,0,1,0)])
    assert.throws(fail,RangeError)
})
