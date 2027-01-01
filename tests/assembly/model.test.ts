import test from 'node:test'
import assert from 'node:assert/strict'
import {
  bearings,conditions,defaultSelection,drives,inspect,isSelection,observe,shafts,solve,spec,
  type Condition,type Selection,
} from '../../src/degree/project/assembly/model'

const variants:Selection[]=shafts.flatMap(shaft=>drives.flatMap(drive=>bearings.map(bearing=>({shaft,drive,bearing}))))
function near(actual:number,expected:number){
  assert.ok(Math.abs(actual-expected)<=1e-10*Math.max(1,Math.abs(expected)),actual+' differs from '+expected)
}

/** Independent SI check. Integrate the three point loads twice, then solve
 * for the two constants by enforcing zero displacement at both bearings.
 * This checks the strain-energy formula without using its closed form. */
function overhang(q:number,diameter:number){
  const EI=200e9*Math.PI*diameter**4/64
  const a=.030,c=.090
  const left=c*q/(c-a),right=q-left
  const cube=(s:number)=>Math.max(0,s)**3
  const primitive=(s:number)=>(-q*cube(s)+left*cube(s-a)+right*cube(s-c))/(6*EI)
  const slope=(primitive(a)-primitive(c))/(c-a)
  const intercept=-primitive(a)-slope*a
  const y=(s:number)=>intercept+slope*s+primitive(s)
  near(y(a),0)
  near(y(c),0)
  assert(y(0)<0)
  return {left,right,tip:y(0)}
}

function audit(selection:Selection,condition:Condition){
  const result=solve(selection,condition)
  const pull=condition==='scan'?30:36
  const diameter=selection.shaft*.001
  const pitchLength=selection.drive*.005
  const turnsPerSecond=.05/pitchLength
  // Over one output turn the head advances pitchLength and the motor
  // makes eight revolutions. All the following work quantities are joules.
  const outputWork=pull*pitchLength
  const motorWork=outputWork/.8
  const motorW=motorWork*turnsPerSecond
  const motorTorque=motorWork/(16*Math.PI)
  const outputTorque=outputWork/(2*Math.PI)
  near(result.pulleyRpm,turnsPerSecond*60)
  near(result.motorRpm,turnsPerSecond*480)
  near(result.radiusMm,1000*outputTorque/pull)
  near(result.shaftTorqueNm,outputTorque)
  near(result.motorTorqueNm,motorTorque)
  near(result.carriageW,outputWork*turnsPerSecond)
  near(result.motorW,motorW)
  near(result.motorW,result.motorTorqueNm*result.motorRpm*Math.PI/30)

  const Q=100+pull
  const {left,right,tip}=overhang(Q,diameter)
  near(result.tightN,50+pull)
  near(result.slackN,50)
  near(result.radialN,Q)
  near(result.reactionAN,left)
  near(result.reactionBN,right)
  near(result.reactionAN*30+result.reactionBN*90,0)
  near(result.momentNmm,-right*60)
  assert(result.reactionBN<0)
  near(result.bendUm,-tip*1e6)

  // Integrate a linearly varying torsional shear over a round section.
  // Simpson integration of 2πρ³ from the center to the edge is exact.
  const radius=diameter/2
  const ring=(rho:number)=>2*Math.PI*rho**3
  const J=radius*(ring(0)+4*ring(radius/2)+ring(radius))/6
  near(result.J_mm4,J*1e12)
  near(result.I_mm4,J*.5e12)
  const twist=outputTorque*.160/(77e9*J)
  const twistRim=twist*pitchLength/(2*Math.PI)
  const extension=pull/1.5e6
  near(result.twistRad,twist)
  near(result.twistUm,twistRim*1e6)
  near(result.beltUm,extension*1e6)
  const lag=1e6*(-tip+twistRim+extension)
  near(result.lagUm,lag)
  // Evaluate every adverse sign combination independently, including
  // the observation error only on the guarded design comparison.
  const residuals=[-14,14].flatMap(datum=>[-12,12].map(trigger=>-lag+datum+trigger))
  near(result.predictedLowUm,Math.min(...residuals))
  near(result.predictedHighUm,Math.max(...residuals))
  const guard=Math.max(...residuals.flatMap(e=>[Math.abs(e-6),Math.abs(e+6)]))
  near(result.guardUm,guard)
  near(result.marginUm,80-guard)

  // Recover stresses independently from strain and from principal stresses.
  const curvature=-right*.06/(.5*J*200e9)
  const bending=200000*curvature*radius
  const shear=77000*radius*twist/.160
  near(result.bendingMPa,bending)
  near(result.shearMPa,shear)
  const dr=Math.hypot(bending/2,shear)
  const s1=bending/2+dr,s2=bending/2-dr
  const mises=Math.sqrt(((s1-s2)**2+s1**2+s2**2)/2)
  near(result.misesMPa,mises)
  near(result.yieldFactor*mises,240)
  near(result.fatigueFactor*(bending/100+Math.sqrt(3)*shear/450),1)
  const rating=selection.bearing==='light'?550:850
  for(const [life,load] of [[result.lifeAH,left],[result.lifeBH,right]]){
    const turns=life*3600*turnsPerSecond
    near(Math.abs(load)*Math.cbrt(turns/1e6),rating)
  }
  near(result.lifeH,result.lifeAH)
  near(result.lifeBH/result.lifeAH,27)
  const screens={
    power:motorW<=2.4,torque:motorTorque<=.115,yield:mises*2<=240,
    fatigue:1.5*(bending/100+Math.sqrt(3)*shear/450)<=1,
    life:rating>=Math.abs(left)*Math.cbrt(12000*3600*turnsPerSecond/1e6),position:guard<=80,
  }
  assert.deepEqual(result.checks,screens)
  assert.deepEqual(result.failed,Object.entries(screens).filter(([,pass])=>!pass).map(([name])=>name))
  assert.equal(result.passes,Object.values(screens).every(Boolean))
}

test('all twelve AX options close in SI units under both loads',()=>{
  assert.equal(variants.length,12)
  assert.deepEqual(conditions,['scan','drag'])
  assert.equal(spec.datumUm+spec.triggerUm,spec.otherUm)
  for(const variant of variants)for(const condition of conditions)audit(variant,condition)
})

test('the trial changes load on the same article and keeps its design record distinct',()=>{
  const ids=new Set<string>(),trials=new Set<string>()
  for(const s of variants){
    const {scan,drag}=inspect(s)
    assert.equal(scan.id,drag.id)
    assert.deepEqual(scan.selection,drag.selection)
    assert.notEqual(scan.trial,drag.trial)
    ids.add(scan.id)
    trials.add(scan.trial)
    trials.add(drag.trial)
    assert.deepEqual(solve(s),scan)
    assert.equal(observe(s).trial,drag.trial)
    near(scan.pulleyRpm,drag.pulleyRpm)
    near(scan.motorRpm,drag.motorRpm)
    near(drag.motorW/scan.motorW,1.2)
    near(drag.twistUm/scan.twistUm,1.2)
    near(drag.bendUm/scan.bendUm,136/130)
    near(drag.lifeH/scan.lifeH,(130/136)**3)
  }
  assert.equal(ids.size,12)
  assert.equal(trials.size,24)
  assert(![...ids].some(id=>/^(D1|B[123])/.test(id)))
})

test('stiffness, rating life and workshop effort lead to different recommendations',()=>{
  const decisions=variants.map(s=>inspect(s))
  const passing=decisions.filter(d=>d.scan.passes)
  assert.equal(passing.length,6)
  const starter=inspect(defaultSelection)
  assert.equal(starter.scan.id,'AX-12-20-L')
  assert.equal(starter.scan.cost,Math.min(...passing.map(d=>d.scan.cost)))
  assert.deepEqual(starter.drag.failed,['life','position'])
  assert.deepEqual(passing.filter(d=>d.drag.passes).map(d=>d.drag.id),['AX-14-20-H','AX-14-25-L','AX-14-25-H'])
  const small=solve({shaft:14,drive:20,bearing:'heavy'},'drag')
  const large=solve({shaft:14,drive:25,bearing:'light'},'drag')
  assert(small.marginUm>large.marginUm&&small.cost>large.cost)
  near(small.motorW,large.motorW)
  near(large.motorTorqueNm/small.motorTorqueNm,1.25)
  near(large.twistUm/small.twistUm,1.25**2)
  near(large.bendUm,small.bendUm)
  const changed=solve({...small.selection,bearing:'light'},'drag')
  assert.deepEqual(changed.failed,['life'])
  near(changed.lagUm,small.lagUm)
  near(changed.lifeH/small.lifeH,(550/850)**3)
})

test('an independent point never inherits the design margin or overrides life',()=>{
  const discrepant:string[]=[]
  for(const s of variants)for(const c of conditions){
    const r=solve(s,c),o=observe(s,c)
    assert.equal(o.id,r.id)
    assert.equal(o.trial,r.trial)
    assert.equal(o.condition,c)
    assert.equal(o.boundUm,6)
    const m0=o.readingUm-6,m1=o.readingUm+6
    assert(m1<0)
    near(o.lowerUm,-m1)
    near(o.upperUm,-m0)
    near(o.marginUm,m0+80)
    assert.equal(o.comparison,m0>=-80?'within':m1< -80?'outside':'overlap')
    const gap=Math.max(m0,r.predictedLowUm)-Math.min(m1,r.predictedHighUm)
    assert.equal(o.consistent,gap<=0)
    near(o.discrepancyUm,Math.max(0,gap))
    if(!o.consistent)discrepant.push(o.trial)
  }
  assert.deepEqual(discrepant,['AX-14-25-H-02'])
  const exact=observe({shaft:12,drive:25,bearing:'light'},'scan')
  assert.equal(exact.upperUm,80)
  assert.equal(exact.comparison,'within')
  assert.equal(observe(defaultSelection).comparison,'overlap')
  assert.equal(observe({shaft:10,drive:20,bearing:'light'}).comparison,'outside')
  const life={shaft:14,drive:20,bearing:'light'} as const
  assert.equal(observe(life).comparison,'within')
  assert.deepEqual(solve(life,'drag').failed,['life'])
  const pass=variants.filter(s=>inspect(s).drag.passes&&observe(s).comparison==='within'&&observe(s).consistent)
  assert.deepEqual(pass.map(s=>solve(s).id),['AX-14-20-H','AX-14-25-L'])
})

test('unknown parts and conditions cannot silently receive an AX reading',()=>{
  for(const s of [null,[],{},17,{...defaultSelection,shaft:11},{...defaultSelection,bearing:'small'},{...defaultSelection,drive:'20'}]){
    assert(!isSelection(s))
    assert.throws(()=>observe(s as Selection),RangeError)
  }
  assert.throws(()=>solve(defaultSelection,'B3' as Condition),RangeError)
})
