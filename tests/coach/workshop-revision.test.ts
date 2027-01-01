import assert from 'node:assert/strict'
import test from 'node:test'
import {guideFor} from '../../src/course/coach'

async function comparison(id:string){
  const guide=await guideFor(id.slice(0,5))
  const probe=guide?.probes.find(p=>p.id===id)
  assert.ok(probe,id)
  return probe
}

test('the new motion and sampling comparisons preserve signed frame, time and phase information',async()=>{
  const camera=await comparison('01-04-observer')
  const relative=-4-(-6)
  assert.equal(camera.right,'+'+relative+' m/s')
  const stage=await comparison('02-02-slowing')
  assert.equal(stage.right,-.7+.2*2<0?'Left':'Right')
  const join=await comparison('02-02-rate-order')
  assert.equal(join.right,String(3-5).replace('-','−')+' V/s')
  const slider=await comparison('03-04-last-pulse')
  const total=14-19+2
  assert.ok(total<0)
  assert.equal(slider.right,'No. The remaining momentum is −'+Math.abs(total)+' kg·m/s.')
  const wave=await comparison('07-04-ridge-count')
  assert.equal(wave.right,(5-1)/.040+' Hz')
  const head=await comparison('07-04-step-decay')
  const remaining=.60*(2/3)
  assert.equal(head.right,remaining.toFixed(2)+' mm')
  assert.ok(Math.abs(remaining*Math.cos(Math.PI)+Number.parseFloat(head.right))<1e-12)
})

test('the mechanics comparisons use the correct arm, radius, polar moment and surface distance',async()=>{
  const bracket=await comparison('04-01-couple-origin')
  // A 20 N force at x = 1 m gives different moments about x = 0 and 1.
  const moment=(x:number)=>20*(1-x)
  assert.equal(moment(1),0)
  assert.notEqual(moment(0),moment(1))
  assert.equal(bracket.right,'No. A point on the force line gives zero moment.')
  const ring=await comparison('05-04-rim-length')
  assert.equal(ring.right,200/8+'π mm')
  const shafts=await comparison('05-04-twist-power')
  const polar=(d:number)=>Math.PI*d**4/32
  assert.equal(8*polar(20)/polar(40),.5)
  assert.equal(shafts.right,'Half as large')
  const beams=await comparison('06-03-section-pair')
  // Equal I, unequal c. The widths of 80 and 10 mm keep I fixed.
  const section=(b:number,h:number)=>({I:b*h**3/12,c:h/2})
  const a=section(80,10),b=section(10,20)
  assert.equal(a.I,b.I)
  assert.ok(a.c/a.I<b.c/b.I)
  assert.equal(beams.right,'Peak bending stress only')
})

test('the new fan and fin comparisons separate duty readings, changes and service limits',async()=>{
  const shift=await comparison('10-04-shift')
  const S=(H:number,a:number,Q:number)=>H+a*Q*Q
  assert.equal(shift.right,'It rose by '+(S(17.5,.02,10)-S(14,.02,10))+' m.')
  const pumps=await comparison('10-04-curve-gap')
  assert.equal(pumps.right,S(6,.2,5)>S(6,.1,5)?'Pump B':'Pump A')
  const cooler=await comparison('11-02-film-limit')
  const capacity=42*.040*10
  assert.ok(capacity<16.9&&43*.040*10>=16.9)
  assert.equal(cooler.right,'No. It can carry only '+capacity.toFixed(1)+' W at that rise.')
})
