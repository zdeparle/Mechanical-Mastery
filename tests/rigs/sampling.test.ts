import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig } from '../../src/rigs'
import type { Plot } from '../../src/rigs/types'

function near(value:number,expected:number,tol=1e-11) {
  assert.ok(Math.abs(value-expected)<=tol*Math.max(1,Math.abs(expected)),value+' vs '+expected)
}

function fullRecord(plot:Plot,duration:number) {
  for(const {points,sampleLabels} of plot.series) {
    assert.equal(points[0][0],0)
    assert.equal(points.at(-1)![0],duration)
    assert(points.every(([s],i)=>!i||s>points[i-1][0]))
    if(sampleLabels)assert.equal(sampleLabels.length,points.length)
  }
}

test('03-02 • even a short braking pulse has a resolved moving interval and a shared release instant',async()=>{
  const rig=await loadRig('03-02')
  for(const v of [
    {mass:8,speed:.5,brake:120,record:10}, // rest in 1/30 s, well before an ordinary sample
    {mass:22,speed:1.9,brake:51,record:5.7},
    {mass:11,speed:3,brake:10,record:3.3}, // stop at the end
    {mass:12,speed:2,brake:36,record:.5}, // record too short
    {mass:18,speed:1,brake:20,record:.9-1e-10},
    {mass:18,speed:1,brake:20,record:.9+1e-10},
  ]) {
    const stop=v.mass*v.speed/v.brake
    const stroke=v.mass*v.speed**2/(2*v.brake)
    const [velocity,position]=rig.solve(v,.012).plots
    for(const plot of [velocity,position]) {
      fullRecord(plot,v.record)
      if(v.record<stop) {
        assert.equal(plot.landmark,undefined)
        continue
      }
      assert.equal(plot.landmark?.label,'Brake release')
      const [time,reading]=plot.series[0].points[plot.landmark!.index]
      near(time,stop)
      near(reading,plot===velocity?0:stroke)
    }
    const xs=position.series[0].points
    assert(xs.filter(([s])=>s>0&&s<Math.min(stop,v.record)).length>=10)
    for(const [t,x] of xs){
      const u=Math.min(t,stop)
      near(x,v.speed*u-.5*v.brake/v.mass*u*u)
    }
    for(const [t,speed] of velocity.series[0].points)near(speed,Math.max(0,v.speed-t*v.brake/v.mass))
    assert.deepEqual(rig.solve(v,1).plots.map(p=>p.landmark),[velocity.landmark,position.landmark])
  }
})

test('07-01 • capture both the positive excursion and return between two ordinary samples',async()=>{
  const rig=await loadRig('07-01')
  const v={speed:10,rate:-1000,duration:1,radius:25}
  const [x,w]=rig.solve(v).plots
  assert.equal(x.landmark?.index,1)
  assert.equal(w.landmark?.index,1)
  assert.deepEqual(w.series[0].points.slice(0,3),[[0,10],[.01,0],[.02,-10]])
  near(x.series[0].points[1][1],Math.PI/24)
  assert.deepEqual(x.series[0].points[2],[.02,0])
  assert.equal(x.series[0].sampleLabels?.[2],'Back at start')
  assert.match(rig.solve(v,.015).feedback,/remains to the right/)
  assert.match(rig.solve(v,.02).feedback,/returned to its starting mark/)
  assert.match(rig.solve(v,.021).feedback,/passed its starting mark/)
})

test('07-01 • distinguish a stop at the end, a reversal, a departure from rest and a steady shaft',async()=>{
  const rig=await loadRig('07-01')
  for(const [speed,rate,duration,stop,home] of [
    [15,-20,.75,.75,null], [300,-1200,.5,.25,.5], [180,-600,.4,.3,null],
    [180,-600,.7,.3,.6], [21.8,-175,.83,21.8/175,43.6/175],
    [0,-980,.7,null,null], [0,0,.1,null,null], [250,30,.5,null,null],
    [60,-60,.999999999,null,null], [90,-300,.599999999,.3,null],
  ] as const) {
    const plots=rig.solve({speed,rate,duration,radius:15},.21).plots
    for(const [i,plot] of plots.entries()){
      fullRecord(plot,duration)
      const {points,sampleLabels}=plot.series[0]
      if(stop===null)assert.equal(plot.landmark,undefined)
      else{
        assert.equal(plot.landmark?.label,stop===duration?'Zero speed at end':'Reversal')
        const [t,y]=points[plot.landmark!.index]
        near(t,stop)
        if(i===1)assert.equal(y,0)
        else near(y,Math.max(...points.map(p=>p[1])))
      }
      const returns=points.filter((_,j)=>sampleLabels?.[j]==='Back at start')
      assert.equal(returns.length,home===null?0:1)
      if(home!==null)near(returns[0][0],home)
      for(const [t,y] of points){
        // Mean shaft rate times duration gives signed revolutions.
        const rpm=speed+t*rate
        near(y,i===1?rpm:2*Math.PI*15*(speed+rpm)/2/60*t)
      }
    }
    assert.deepEqual(plots[0].series[0].points.map(p=>p[0]),plots[1].series[0].points.map(p=>p[0]))
  }
})

// Evaluate all four independently selectable size corners, without using
// the workshop's interval solver or its proposed continuous interval.
function fits(cad:number,bead:number,bound:number,shrink:number,t:number) {
  for(const slot of [39.98,40.02])for(const sign of [-1,1]) {
    const finished=cad*(1-shrink*t/100)+sign*bound
    if(slot-finished<.1-1e-10||slot-finished>.42+1e-10||finished<36.2+8*bead-1e-10)return false
  }
  return true
}

test('12-03 • changing the nominal size cannot narrow the spread, even with ample wall thickness',async()=>{
  const rig=await loadRig('12-03')
  for(const t of [0,.5,1])for(const cad of [39.5,39.94,40.4]){
    const trial=rig.solve({bead:.4,cad,tolerance:.15},t)
    assert.match(trial.feedback,/0\.34 mm.*0\.32 mm.*No CAD width.*±0\.14 mm/)
    for(let i=3950;i<=4040;i++)assert(!fits(i/100,.4,.15,.5,t))
  }
  assert.match(rig.solve({bead:.45,tolerance:.08}).feedback,/1\.76 mm.*1\.8 mm.*width alone/)
})

test('12-03 • a zero-margin width may be reachable only by typing between ticks',async()=>{
  const rig=await loadRig('12-03')
  const v={bead:.4,tolerance:.14,shrink:.5}
  const run=rig.solve(v)
  assert.match(run.feedback,/39\.74 mm.*no spare margin.*No 0\.01 mm slider/i)
  const manual=Number(run.feedback.match(/type ([\d.]+) mm/i)?.[1])
  near(manual,39.74/.995)
  assert(fits(manual,.4,.14,.5,1))
  const exact=rig.solve({...v,cad:manual})
  assert.match(exact.feedback,/both pass/)
  assert.doesNotMatch(exact.feedback,/type [\d.]+ mm/i)
  const p=exact.plots[0]
  for(const s of p.series) {
    const [x,margin]=s.points[p.landmark!.index]
    assert.equal(x,manual)
    assert(margin>=0)
  }
  assert.deepEqual(p.series.slice(1).map(s=>s.points[p.landmark!.index][1]),[0,0,0])
  assert(p.comparison?.note.includes(String(manual)))
  for(const shift of [-1e-7,1e-7]){
    const missed=rig.solve({...v,cad:manual+shift})
    assert.doesNotMatch(missed.feedback,/both pass/)
    const g=missed.plots[0]
    assert(g.series.some(s=>s.points[g.landmark!.index][1]<0))
  }
  assert.match(rig.solve(v,0).feedback,/Only the 39\.74 mm slider setting/)
  assert.match(rig.solve({...v,cad:39.74},0).feedback,/both pass.*no spare margin/)
  assert.match(rig.solve({...v,tolerance:.13}).feedback,/from 39\.93 to 39\.94 mm/)
})

test('12-03 • recommended slider widths agree with independent clearance and path checks throughout replay',async()=>{
  const rig=await loadRig('12-03')
  for(const t of [0,.371,1])for(const shrink of [0,.5,.93,1])
  for(const tolerance of [.03,.08,.13,.1399,.14])for(const bead of [.4,.424,.43,.44]){
    const v={tolerance,shrink,bead,cad:39.5}
    const trial=rig.solve(v,t)
    const p=trial.plots[0],xs=p.series[0].points.map(([x])=>x)
    assert.equal(xs.length,91)
    const feasible:number[]=[]
    for(let i=0;i<xs.length;i++) {
      const cad=(3950+i)/100
      near(xs[i],cad)
      const pass=fits(cad,bead,tolerance,shrink,t)
      if(pass)feasible.push(cad)
      assert.equal(p.series.every(s=>s.points[i][1]>=-1e-9),pass)
    }
    if(feasible.length){
      const word=feasible.length===1?'Only the '+feasible[0]+' mm slider setting':
        'from '+feasible[0]+' to '+feasible.at(-1)+' mm'
      assert(trial.feedback.includes(word),trial.feedback+' vs '+word)
    }else if(trial.feedback.includes('slider setting')){
      const typed=Number(trial.feedback.match(/type ([\d.]+) mm/i)?.[1])
      assert(Number.isFinite(typed))
      assert(fits(typed,bead,tolerance,shrink,t),trial.feedback)
    }else assert.match(trial.feedback,/width alone/)
  }
})
