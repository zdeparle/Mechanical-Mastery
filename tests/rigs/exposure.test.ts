import {test} from 'node:test'
import assert from 'node:assert/strict'
import {firstExposure} from '../../src/views/firstExposure'
import {digits} from '../../src/rigs/format'
import {lens} from '../../src/core/take'
import {centerPose} from '../../src/views/railPose'
import frames from '../../src/views/centerShots.json'

test('A film hold uses the same pose, rail and point of measurement as the moving camera',()=>{
  const paths=new Set<string>()
  for(const frame of frames){
    const {position,edge,flip,ghost,magnification}=frame.pose
    const snap=(w:number,h:number,x=position,mag=magnification)=>firstExposure(w,h,x,edge,flip,mag,ghost)
    assert.equal(position,.5)
    assert.deepEqual(frame.pose,centerPose(.5,edge,flip,magnification,ghost))
    assert.deepEqual(snap(frame.width,frame.height),frame)
    assert.equal(frame.sag,lens(edge,position).sag)
    assert.equal(digits(frame.sag),edge?'0.20':'3.13')
    assert.ok(Math.abs(frame.cut[0]-.5)<1e-9)
    assert.equal(snap(frame.width,frame.height,.499),undefined)
    assert.equal(snap(frame.width,frame.height,.501),undefined)
    assert.equal(snap(frame.width,frame.height,.5,4),undefined)
    assert.equal(snap(720,720),undefined)
    assert.equal(snap(0,0),undefined)
    assert.ok(!paths.has(frame.src));paths.add(frame.src)
  }
  assert.equal(paths.size,12)
  for(const [w,h] of [[390,310],[360,286],[1440,556],[768,297],[320,254]]){
    for(const [edge,ghost,flip,mag] of [[false,false,false,1],[true,true,false,1],[false,true,true,1],[false,false,false,10],[true,false,false,10],[true,false,false,1]] as const)
      assert.ok(firstExposure(w,h,.5,edge,flip,mag,ghost))
    assert.equal(firstExposure(w,h,.5,true,true,1,true),undefined)
  }
})

test('Enlargement shifts the measurement mark without multiplying the reported sag',()=>{
  for(const [w,h] of [[1440,556],[390,310]]){
    for(const edge of [false,true]){
      const a=firstExposure(w,h,.5,edge,false,1,false)!
      const b=firstExposure(w,h,.5,edge,false,10,false)!
      assert.ok(a.cut[1]<b.cut[1])
      assert.equal(a.sag,b.sag)
      assert.notEqual(a.src,b.src)
    }
  }
})
