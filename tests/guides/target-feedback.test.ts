import {test} from 'node:test'
import assert from 'node:assert/strict'
import {targets} from '../../src/course/targets'
import {loadRig} from '../../src/rigs'
import {probeFor,seek,targetTolerance} from '../../src/core/inverse'
import {contrastFor,reviewSearch,trialNote} from '../../src/core/inverseFeedback'
import {readSetting} from '../../src/core/measurement'

test('A different observation distinguishes the states in each two-solution case',async()=>{
  const alpha=(r:number)=>.060/(20e-6+.20*r*r)
  const alternatives:Record<string,[string,string,number,number]>={
    '01-02':['vy','m/s',-.6*Math.sqrt(3),.6*Math.sqrt(3)],
    '01-04':['arrival','s',2.7,3.6],
    '02-02':['aLeft','m/s²',.8,-.4],
    '04-01':['parallel','N',100/Math.SQRT2,-100/Math.SQRT2],
    '06-01':['V','N',50,-50],
    '06-03':['left','N',90,10],
    '06-04':['width','mm',400/16,400/25],
    '07-02':['alpha','rad/s²',alpha(.008),alpha(.0125)],
  }
  assert.deepEqual(Object.keys(targets).filter(id=>targets[id].contrast),Object.keys(alternatives))
  for(const [id,[key,unit,a,b]] of Object.entries(alternatives)){
    const r=await loadRig(id)
    const {input,metric,target,contrast}=targets[id]
    const {control,point}=probeFor(r,r.defaults,1,input,metric)
    const found=await seek(control,point,target,undefined,r.defaults[input])
    assert.equal(found.matches.length,2,id)
    const reading=contrastFor(r,r.defaults,1,input,metric,found.matches,contrast)
    assert.ok(reading,id)
    assert.equal(reading.key,key,id)
    assert.equal(reading.unit,unit,id)
    assert.ok(Math.abs(reading.values[0]-a)<1e-7,id)
    assert.ok(Math.abs(reading.values[1]-b)<1e-7,id)
    assert.equal(contrastFor(r,r.defaults,1,input,metric,[found.matches[0],found.matches[0]],contrast),undefined)
  }
})

test('Agreement at the stated precision is separate from the numerical search threshold',async()=>{
  let n=0
  for(const [id,g] of Object.entries(targets)){
    if(g.places===undefined)continue
    const r=await loadRig(id)
    const m=r.solve(r.defaults,1).metrics.find(m=>m.key===g.metric)!
    const rounded=Number(g.target.toFixed(g.places))
    assert.ok(g.prompt.includes(Math.abs(rounded).toFixed(g.places)),id)
    assert.ok(Math.abs(rounded-g.target)>targetTolerance(g.target),id)
    assert.match(trialNote(rounded,g.target,m.unit,g.places),/rounds to the reading/)
    assert.doesNotMatch(trialNote(rounded,g.target,m.unit),/rounds to the reading/)
    assert.match(trialNote(g.target,g.target,m.unit,g.places),/within the search tolerance/)
    assert.match(trialNote(rounded+10**-g.places,g.target,m.unit,g.places),/Above the target/)
    n++
  }
  assert.equal(n,16)
  const r=await loadRig('07-03')
  const probe=probeFor(r,r.defaults,1,'mass','frequency')
  // Invert the frequency printed in the question rather than the unrounded model target.
  const grams=1000*80000/(2*Math.PI*79.58)**2
  const estimate=readSetting(probe.control,grams+' g')
  assert.ok(estimate.value!==undefined)
  const actual=probe.point(estimate.value)!
  assert.match(trialNote(actual.y,targets[r.id].target,'Hz',2),/rounds to the reading/)
  assert.match(trialNote(38,45,'°C'),/7 Δ°C/)
  assert.match(trialNote(46,42,'%'),/4 percentage points/)
})

test('Rounded inputs and observations cannot conceal inadequate or discontinuous response',async()=>{
  const cases:[string,string,string,number,number,string,RegExp][]=[
    ['04-01','angle','M',45,1,'N·m',/full handle length/],
    ['06-01','cut','V',0,1,'N',/Shear jumps/],
    ['06-03','magnification','sag',1,1,'mm',/drawing alone/],
    ['06-03','position','sag',4,.3,'mm',/midspan/],
    ['08-01','driven','speed',-475,1,'rpm',/whole tooth/],
    ['08-03','load','clamp',-1,1,'kN',/contact cannot pull/],
    ['10-03','flow','f',1,0,'',/factor needs flow/],
  ]
  for(const [id,input,metric,target,t,unit,note] of cases){
    const r=await loadRig(id)
    const {control,point}=probeFor(r,r.defaults,t,input,metric)
    const found=await seek(control,point,target)
    const report=reviewSearch(found,id,control,metric,unit,target)
    assert.equal(report.heading,'No verified match found',id)
    assert.match(report.note,note,id)
    assert.equal(report.examples.length,found.above&&found.below?2:found.nearest?1:0)
    for(const a of report.examples){
      assert.ok(Math.abs(a.y-target)>found.tolerance)
      assert.deepEqual(point(a.x),a)
    }
  }
})

test('An invariant display scale and a zero-clamp interval have different explanations',async()=>{
  const rail=await loadRig('06-03')
  const scale=probeFor(rail,rail.defaults,1,'magnification','sag')
  const all=await seek(scale.control,scale.point,3.125)
  const report=reviewSearch(all,rail.id,scale.control,'sag','mm',3.125)
  assert.match(report.heading,/Every sampled setting matched/)
  assert.equal(contrastFor(rail,rail.defaults,1,'magnification','sag',report.examples),undefined)
  const joint=await loadRig('08-03')
  const pull=probeFor(joint,joint.defaults,1,'load','clamp')
  const flat=await seek(pull.control,pull.point,0)
  const plateau=reviewSearch(flat,joint.id,pull.control,'clamp','kN',0)
  assert.match(plateau.heading,/Several nearby/)
  assert.match(plateau.note,/bolt tension/i)
  assert.deepEqual(contrastFor(joint,joint.defaults,1,'load','clamp',plateau.examples)?.values,[16,32])
})

test('Opposite signs at the angle limits can name a single physical heading',async()=>{
  const r=await loadRig('01-02')
  for(const [metric,target,expected] of [['vx',-1.2,[-180,180]],['vy',0,[-180,0,180]]] as const){
    const {control,point}=probeFor(r,r.defaults,1,'angle',metric)
    const result=await seek(control,point,target)
    const review=reviewSearch(result,r.id,control,metric,'m/s',target)
    assert.deepEqual(result.matches.map(m=>m.x),expected)
    assert.match(review.note,/same westward heading/)
    assert.equal(contrastFor(r,r.defaults,1,'angle',metric,review.examples),undefined)
  }
})

test('Unreachable heat targets have distinct physical limits',async()=>{
  const cases=[
    ['09-04','recovery','efficiency',51,'%',1,100*(1-300/600),/Carnot/],
    ['11-01','k','source',44,'°C',1,35+20*(.5+.002/(10*.01)),/joint drop/],
    ['11-04','duration','T',19,'°C',.7,20+60*Math.exp(-300*.7/60),/steady temperature/]
  ] as const
  for(const [id,input,metric,target,unit,t,edge,explanation] of cases){
    const r=await loadRig(id)
    const {control,point}=probeFor(r,r.defaults,t,input,metric)
    const found=await seek(control,point,target)
    const review=reviewSearch(found,id,control,metric,unit,target)
    assert.equal(found.matches.length,0)
    assert.ok(Math.abs(review.examples[0].y-edge)<1e-9,id)
    assert.match(review.note,explanation)
  }
})

test('A range of answers can reflect timing, elastic recovery, spare travel or separation',async()=>{
  const cases=[
    ['01-03','reverse','x',.347,1.735,'m',1.735,4,/outward/],
    ['02-02','shutter','local',1,.8,'m/s',25,50,/constant speed/],
    ['02-04','accel','capacity',1,2.1,'m',.7,2,/speed limit/],
    ['05-02','peak','set',1,0,'mm',.01,100*250/200000,/first yield/],
    ['05-03','load','B',1,0,'kN',0,.05*32,/slack/],
    ['08-04','torque','clamp',1,0,'kN',10,12000*(1-.25)*.010*.24,/lowest preload/]
  ] as const
  for(const [id,input,metric,t,target,unit,min,max,explanation] of cases){
    const r=await loadRig(id)
    const {control,point}=probeFor(r,r.defaults,t,input,metric)
    const found=await seek(control,point,target)
    const review=reviewSearch(found,id,control,metric,unit,target)
    assert.equal(found.plateau,true,id)
    assert.match(review.note,explanation)
    for(const x of [min,(min+max)/2,max])assert.ok(Math.abs(point(x)!.y-target)<1e-9,id+' '+x)
    for(const match of review.examples)assert.ok(match.x>=min-1e-9&&match.x<=max+1e-9,id)
    if(min>control.min)assert.ok(Math.abs(point(min-.001)!.y-target)>1e-6,id)
    if(max<control.max)assert.ok(Math.abs(point(max+.001)!.y-target)>1e-6,id)
  }
})

test('A hand-entered setting remains discoverable at the current frame across the full handbook',async t=>{
  let checks=0
  for(const [id,{input,metric}] of Object.entries(targets)){
    const r=await loadRig(id),c=r.controls.find(c=>c.key===input)!
    const x=c.integer?Math.floor((c.max+c.min)/2):c.min+.312498*(c.max-c.min)
    for(const frame of [.347,1]){
      const fixed={...r.defaults,[input]:x}
      const {control,point}=probeFor(r,fixed,frame,input,metric)
      const sample=point(x)!
      const result=await seek(control,point,sample.y,undefined,x)
      assert.ok(!result.limited&&result.matches.length,id+' at '+frame)
      // A matching interval is represented by checked examples.
      if(!result.plateau)assert.ok(result.matches.some(m=>Math.abs(m.x-x)<1e-7*(c.max-c.min)),id)
      for(const m of result.matches){
        assert.deepEqual(point(m.x),m)
        assert.ok(Math.abs(m.y-sample.y)<=result.tolerance)
      }
      checks++
    }
  }
  assert.equal(checks,96)
  t.diagnostic(checks+' current settings at complete and partial run positions')
})

test('Tolerance never erases the direction of a near miss at a physical limit',async()=>{
  const engine=await loadRig('09-04')
  const {control,point}=probeFor(engine,engine.defaults,1,'recovery','efficiency')
  const target=50.000001
  const close=await seek(control,point,target)
  assert.equal(close.matches.length,1)
  assert.equal(close.matches[0].y,50)
  assert.match(reviewSearch(close,engine.id,control,'efficiency','%',target).note,/outside the sampled range/)
  const joint=await loadRig('08-03')
  const pull=probeFor(joint,joint.defaults,1,'load','clamp')
  const zero=await seek(pull.control,pull.point,-1e-8)
  assert.ok(zero.plateau)
  assert.match(reviewSearch(zero,joint.id,pull.control,'clamp','kN',-1e-8).note,/outside the sampled range/)
})
