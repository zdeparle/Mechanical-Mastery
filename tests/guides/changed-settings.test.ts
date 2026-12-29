import {test} from 'node:test'
import assert from 'node:assert/strict'
import {loadRig,type Result} from '../../src/rigs'
import {digits} from '../../src/rigs/format'
import {checkStep} from '../../src/course/stepFeedback'
import motion from '../../src/course/guides/01'
import shaft from '../../src/course/guides/05'

const read=(q:Result,key:string)=>q.metrics.find(m=>m.key===key)!
const near=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-10, a+' vs '+b)

test('Displacement fixes average velocity even when the trip counter differs',async()=>{
  const r=await loadRig('01-03')
  const q=r.solve({out:.5,reverse:2,back:.55,seconds:6})
  near(read(q,'avgV').value,-.2)
  near(read(q,'avgS').value,3.2/6)
  const feedback=checkStep(motion[2],'+0.20 m/s')
  assert.equal(feedback.status,'check')
  assert.match(feedback.message,/magnitude of the average velocity/)
})

test('A centered outbound catch, a turn and a return have distinct timing advice',async()=>{
  const r=await loadRig('01-04')
  for(const sensor of [0,1]){
    assert.match(r.solve({release:2.25,sensor}).feedback,/outbound/)
    assert.match(r.solve({reverse:2.75,release:2.25,sensor}).feedback,/coincides with the turn/)
    assert.match(r.solve({release:3,sensor}).feedback,/on the return/)
    assert.match(r.solve({release:2.79,sensor}).feedback,/later release/)
    assert.match(r.solve({release:3.21,sensor}).feedback,/Release earlier/)
  }
})

test('A return catch must be reachable within the gate control range',async()=>{
  const r=await loadRig('01-04')
  assert.match(r.solve({reverse:2.65}).feedback,/just touches/)
  assert.match(r.solve({reverse:2.64}).feedback,/turns before/)
  const late=r.solve({reverse:4,release:4})
  near(read(late,'arrival').value,4.5)
  near(read(late,'x').value,3.75)
  assert.match(late.feedback,/Even a 4 s release/)
  // At the last release, contact is exactly 0.5 s into the return.
  const v={out:.775,reverse:4,release:4,sensor:1}
  near(read(r.solve(v),'x').value,2.85)
  assert.match(r.solve(v).feedback,/Aligned on the return/)
  assert.match(r.solve({...v,out:.7751}).feedback,/Even a 4 s release/)
})

test('The displayed error distinguishes alignment at both window edges from a narrow miss',async()=>{
  const r=await loadRig('01-04')
  // The neighboring height slider tick produces a small, nonzero error.
  const tick=r.solve({release:3.1,height:.785})
  assert.match(tick.description,/0\.0000[0-9]+ m left/)
  assert.match(r.solve({release:3.1,height:.7848}).description,/centered on the target/)
  for(const twist of [false,true]){
    const task=r.challenge!,v=twist?task.alternate:task.answer
    const fall=Math.sqrt(2*v.height/9.81)
    for(const direction of [-1,1]){
      const release=3.5+direction*.2-fall
      const aligned={...v,release},outside={...v,release:release+direction*.0008}
      assert.ok(task.check(aligned,twist).pass)
      assert.ok(!task.check(outside,twist).pass)
      const m=read(r.solve(outside),'miss')
      assert.equal(digits(Math.abs(m.value),m.digits),'0.1004')
      assert.match(r.solve(outside).description,/0\.1004 m.*Outside/)
      assert.match(r.solve({...v,release:release+direction*1e-8}).description,/less than 0\.001 mm/)
    }
  }
})

test('Speed feedback accounts for signed displacement after bounding each marker',async()=>{
  const r=await loadRig('02-04')
  for(const [v1,v2,v3,stop,advice] of [
    [1.2,1.2,1.2,2.1,'Remove'],[-1.2,-1.2,-1.2,-2.1,'Add'],
    [.8,.8,.4,1.8,'Add'],[.65,.9,.65,2,'fits the stop band'],
  ] as const){
    const q=r.solve({v1,v2,v3})
    assert.ok(q.feedback.includes(stop+' m')&&q.feedback.includes(advice),q.feedback)
  }
  const short=(v1:number)=>r.solve({duration:3,v1,v2:.7,v3:v1})
  near(read(short(.52),'stop').value,1.305)
  near(read(short(.525),'stop').value,1.3125)
  near(read(short(.525),'acceleration').value,.7)
  near(read(short(.525),'capacity').value,1.3125)
})

test('The socket balances a pull and a cancelling couple through the pivot',async()=>{
  const r=await loadRig('04-01')
  const z=r.solve({force:100,length:.3,angle:30,couple:-15})
  near(read(z,'arm').value,.15)
  near(read(z,'M').value,0)
  const sx=-read(z,'parallel').value,sy=-read(z,'perpendicular').value
  near(Math.hypot(sx,sy),100)
  // About the grip, the hand force has no moment. The socket has a 0.30 m horizontal arm.
  near(-.3*sy-15,0)
})

test('Equal limits remain simultaneous for either incorrect prediction and at onset',async()=>{
  const r=await loadRig('04-04')
  for(const prediction of [1,2,3]){
    const q=r.solve({prediction,position:3.6,push:500})
    near(read(q,'force').value,320)
    near(read(q,'left').value,0)
    assert.match(q.feedback,/Both limits coincide at 320 N/)
  }
  for(const [mu,force,left] of [[.30,240,40],[.50,320,0]]){
    const q=r.solve({position:3.6,push:500,mu})
    near(read(q,'force').value,force)
    near(read(q,'left').value,left)
  }
  assert.doesNotMatch(r.solve({prediction:1,position:4,mu:.15}).feedback,/move the lamp right/i)
})

test('The shaft answer accepts both declared edges around the supplied angle',()=>{
  const g=shaft[3],center=2.609*.70/.95
  near(g.finish.answer,center)
  for(const sign of [-1,1]){
    assert.equal(checkStep(g,String(center+sign*.001)+'°').status,'correct')
    assert.notEqual(checkStep(g,String(center+sign*.00101)+'°').status,'correct')
  }
  assert.equal(checkStep(g,'1.92145°').status,'correct')
  assert.notEqual(checkStep(g,'1.92345°').status,'correct')
})
