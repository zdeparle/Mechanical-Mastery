import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig } from '../../src/rigs'
import { carriageTrial, fitLimits, printBudget, toleranceStack, trialEvidence } from '../../src/rigs/judgment'

const near=(x:number,z:number,e=1e-9)=>assert.ok(Math.abs(x-z)<=e*Math.max(1,Math.abs(z)),x+' vs '+z)

test('Fits • direct corner checks and equal-coefficient scaling',()=>{
  for(const T of [0,20,60,80]){
    const z=fitLimits(.040,.00002,.03995,.00008,T)
    const corners=[39.98,40.02].flatMap(a=>[39.87,40.03].map(b=>a-b+(a*23-b*80)*(T-20)*1e-6))
    near(z.min*1e3,Math.min(...corners))
    near(z.max*1e3,Math.max(...corners))
    const match=fitLimits(.040,.00002,.03995,.00008,T,23e-6)
    near(match.nominal*1000,.05*(1+23e-6*(T-20)))
  }
  assert.throws(()=>fitLimits(.010,.011,.008,.001,20),RangeError)
})

test('Stack • frame and two independent strips, separate gauge correction',async()=>{
  const v=(await loadRig('12-02')).defaults
  const z=toleranceStack(v)
  near(z.min*1e3,.1);near(z.max*1e3,.42)
  near(z.corrected*1e3,.11)
  near(z.lower*1e3,.09);near(z.upper*1e3,.13)
  assert.equal(z.lot,'within');assert.equal(z.part,'overlap')
  assert.equal(toleranceStack({...v,uncertainty:.005}).part,'within')
  assert.equal(toleranceStack({...v,strip:.05}).lot,'overlap')
  assert.ok(!toleranceStack({...v,reading:.54}).consistent)
  assert.equal(toleranceStack({...v,reading:.56}).part,'outside')
})

test('Print • independent wall and clearance budgets, full pitches only',async()=>{
  const r=await loadRig('12-03'),z=printBudget(r.defaults)
  near(z.width*1e3,39.7005)
  near(z.gap.min*1e3,.1995);near(z.gap.max*1e3,.3995)
  near(z.wall*1e3,1.71025);near(z.margin*1e3,-.08975)
  near(printBudget({...r.defaults,bead:.4}).margin*1e3,.11025)
  assert.throws(()=>r.solve({paths:4.2}),RangeError)
})

test('Validation • hold fixture data fixed, screen the proposal and sweep uncertainty corners',async()=>{
  const r=await loadRig('12-04'),a=r.challenge!.answer,b=r.challenge!.alternate
  assert.ok(!trialEvidence(r.defaults).consistent)
  near(trialEvidence(a).maxError*1000,.001224)
  near(trialEvidence({...a,cad:40.4,tolerance:.15}).maxError,trialEvidence(a).maxError)
  assert.ok(!r.challenge!.check({...r.defaults,cad:39.9}).pass)
  near(carriageTrial(a).min*1000,.10421034)
  near(carriageTrial(b).min*1000,.10860908925)
  for(const v of [a,b]){
    const z=carriageTrial(v)
    const gaps:number[]=[]
    for(const temperature of [20,v.hot])for(const frame of [39.98,40.02]){
      for(const sign of [-1,1])for(const rate of [77,83]){
        const printed=v.cad*(1-.005)+v.tolerance*sign
        gaps.push(frame-printed+(frame*23-printed*rate)*(temperature-20)/1e6)
      }
    }
    near(z.min*1000,Math.min(...gaps))
    near(z.max*1000,Math.max(...gaps))
  }
  assert.ok(!r.challenge!.check({...b,cad:39.90},true).pass)
  assert.ok(r.solve(b).warning?.includes('extrapolation'))
})
