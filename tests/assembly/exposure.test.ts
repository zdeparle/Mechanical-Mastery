import test from 'node:test'
import assert from 'node:assert/strict'
import {renderToStaticMarkup} from 'react-dom/server'
import {createElement} from 'react'
import {strategies,sample,schedule,phaseResult,phaseWeek} from '../../src/degree/project/drive/exposure'
import {phasePlate,PhaseStudy} from '../../src/degree/project/drive/Phase'

test('6,000 independently indexed rows distinguish a constant bias from alternating pitch',()=>{
  for(const mode of strategies){
    const {demand,intervals,last}=schedule(mode)
    const alternating=mode==='alternate'
    const spans=new Set<number>()
    let prev=0
    for(let i=0;i<6000;i++){
      const upper=mode==='upper'||alternating&&i%2===1
      const tick=(upper?8:7)+25*i
      // 4 µm per count at 50 mm/s is 80 µs per count. Compute both
      // endpoints from the independent clock rather than adding distances.
      const start=tick*80+200
      const end=start+400
      const expected=(start+end)/40
      const result=sample(mode,i)
      assert.equal(result.tick,tick)
      assert.equal(result.open,start/20)
      assert.equal(result.close,end/20)
      assert.equal(result.center,expected)
      assert.equal(result.offset,upper?2:-2)
      if(i)spans.add(expected-prev)
      prev=expected
    }
    assert.equal(last.center,prev)
    assert.deepEqual([...spans],alternating?[104,96]:[100])
    assert.deepEqual(intervals,alternating?[104,96]:[100,100])
    assert(demand.every(hz=>hz<530))
    assert(Math.abs(Math.max(...demand)-(alternating?520.83333333:500))<.000001)
    const text=phaseResult(mode)
    assert(text.detail.includes('Count '+(mode==='upper'?8:7)))
    assert(text.last.includes(mode==='lower'?'599.948':'599.952'))
    assert(text.rows.includes(alternating?'104 µm':'500 requests per second'))
    assert(phasePlate(mode).description.includes(text.detail))
  }
})
test('the follow-up belongs to the change review, outside the original problem and submitted answers',()=>{
  assert(phaseWeek('capstone2','01'))
  assert(!phaseWeek('capstone1','09'))
  for(const n of [6000,1.5,-1,NaN])assert.throws(()=>sample('lower',n),RangeError)
  const staticStudy=renderToStaticMarkup(createElement(PhaseStudy))
  assert.equal(staticStudy.match(/role="img"/g)?.length,3)
  assert(staticStudy.includes('center is 599.948 mm'))
  const live=renderToStaticMarkup(createElement(PhaseStudy,{live:true}))
  assert(!live.includes('center is 599.948 mm'))
  assert.equal(live.match(/aria-pressed="false"/g)?.length,3)
})
