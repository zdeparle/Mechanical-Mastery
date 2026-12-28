import test from 'node:test'
import assert from 'node:assert/strict'
import {beam,minimumHeight,stripMoment,flanged} from '../../src/rail/model'
const close=(actual:number,expected:number,relative=1e-10)=>assert.ok(Math.abs(actual-expected)<=relative*Math.max(1,Math.abs(expected)),actual+' ≠ '+expected)
test('Camera rail, bench measurements from independent closed forms',()=>{
  const flat=beam(), edge=beam(10,40)
  for(const m of [flat,edge]){
    close(m.left,50); close(m.right,50); close(m.M,25)
    close(m.deflection(0),0);close(m.deflection(1),0)
  }
  close(flat.sag,3.125);close(edge.sag,.1953125)
  close(flat.I,10000/3);close(edge.I,160000/3)
  close(flat.stress,37.5);close(edge.stress,9.375)
  close(beam(400/24,24).sag,.5425347222);close(minimumHeight(400,.5),25)
  close(beam(16,25).sag,.50)
  assert.ok(flanged(24,4,4).sag<.5)
  close(flanged(24,4,4).area,400)
})
test('Off center deflection satisfies unit-load virtual work and reciprocity',()=>{
  const n=2000
  for (const a of [0,.05,.2,.5,.77,.95,1]){
    const model=beam(40,10,a)
    close(model.right+model.left,100)
    close(model.right,100*a)
    close(model.sag,beam(40,10,1-a).sag)
    for (const x of [0,.1,.38,.5,.77,.9,1]){
      const moment=(load:number,u:number)=>(1-load)*u-Math.max(0,u-load)
      let work=0
      for(let i=0;i<n;i++){
        const u=(i+.5)/n
        work+=100*moment(a,u)*moment(x,u)/n
      }
      close(model.deflection(x),work/200e9/(1e-8/3)*1000,2e-6)
      close(model.deflection(x),beam(40,10,x).deflection(a))
    }
  }
})
test('Exact finite strips recover the central area moment',()=>{
  for(const [b,h] of [[40,10],[10,40],[2,100]]){
    for(const count of [2,8,20])close(stripMoment(b,h,count,0).total,beam(b,h).I)
    assert.ok(stripMoment(b,h,10,1).total>beam(b,h).I)
  }
})
test('Bounds and scaling',()=>{
  for (const args of [[1,0],[1,2,-.1],[1,2,1.1],[40,10,.5,-100],[Infinity],[1,1,0,1,1,0]]) assert.throws(()=>beam(...args),RangeError)
  close(beam(40,10,.5,0).sag,0); close(beam(40,10,1,100,2).sag,8*beam().sag)
  assert.throws(()=>beam().deflection(2))
})
import {projection,bendingAt} from '../../src/rail/model'
test('A fixed roof rises, with 1/depth parallax and zero drift at zero load',()=>{
  close(projection(0,1000),0);close(projection(3.125,1000),-31.25)
  close(projection(3.125,1000,100,30000),-.3125)
})
test('Signed fiber readings on one analytical scale',()=>{
  for (const m of [beam(),beam(10,40)]) {
    const h=m.sag>1?10:40
    close(bendingAt(m,.5,.5,h/2),-m.stress);close(bendingAt(m,.5,.5,-h/2),m.stress)
    close(bendingAt(m,0,.5,h/2),0);close(bendingAt(m,.5,.5,0),0)
  }
})
