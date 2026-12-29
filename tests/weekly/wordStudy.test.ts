import test from 'node:test'
import assert from 'node:assert/strict'
import {evaluate,fresh,record} from '../../src/degree/mark'
import {syntax} from '../../src/degree/paper'
import type {Exercise} from '../../src/degree/types'
import orbit from '../../src/degree/physics1/11'
import edge from '../../src/degree/physics2/14'
import poles from '../../src/degree/controls/03'
import current from '../../src/degree/mechatronics/10'
import fit from '../../src/degree/machine/08'
import cart from '../../src/degree/connections/problems/mechatronics-to-robotics'
import chemistry from '../../src/degree/cases/chemistry/07'
import signals from '../../src/degree/labs/computing/08'
import density from '../../src/degree/entry/calc3'
import production from '../../src/degree/recall/manufacture'
import radial from '../../src/degree/recall/graphics'

function compare(q:Exercise,n:number,word:string,wrong:string[]){
  assert(q.kind==='number'&&q.unitWords)
  const input=n+' '+word
  const original={...q}
  delete original.unitWords
  assert.equal(evaluate(original,input).state,'invalid',input)
  const previous=evaluate(original,n+' '+q.unit)
  assert.equal(previous.state,'correct')
  assert.equal(syntax(q,input),'')
  assert.deepEqual(evaluate(q,input),previous)
  const saved=record({...fresh,entry:input},previous)
  assert.equal(saved.first,'met')
  assert.equal(saved.submitted,input)
  for(const u of wrong){
    assert(syntax(q,n+' '+u),u)
    assert.equal(evaluate(q,n+' '+u).state,'invalid',u)
  }
}

test('spelled units preserve signed motion, cyclic frequency, and counts per cycle',()=>{
  compare(orbit.practice[4],4000*5/10000*3600,'kilometers per hour',['kilometers','hertz'])
  const encoder=edge.practice[4]
  const cycles=.20/.000020
  compare(encoder,Math.round(cycles*4),'events per second',['cycles per second','radians per second'])
  assert.equal(evaluate(encoder,'40000 edges per second').state,'correct')
  assert.equal(evaluate(encoder,'10000 events per second').state,'miss')
  compare(poles.practice[2],-(4+5),'reciprocal seconds',['cycles per second','hertz','radians per second'])
  compare(current.practice[0],30*.20*2,'milliamperes',['millivolts','mV'])
  compare(fit.practice[0],24998-25004,'micrometres',['milliseconds','μm/mm'])
})

test('the signed 8-bit ambiguity threshold survives exact decimal conversions',()=>{
  const q=cart.recall
  const safe=Math.ceil(128/360*1000)-1
  compare(q,safe,'milliseconds',['millivolts','micrometers'])
  assert.equal(evaluate(q,'355000 microseconds').state,'correct')
  assert.equal(evaluate(q,'355000.0000000000000001 microseconds').state,'miss')
  assert.equal(evaluate(q,'356 milliseconds').state,'miss')
})

test('the quantity being counted survives the name of the unit',()=>{
  const throughput=production.find(r=>r.week==='13')!.checks[0]
  compare(throughput,Math.min(100*.80,70)*.90,'accepted parts per hour',['starts per hour','accepted blocks per minute','parts'])
  assert.equal(evaluate(throughput,'70 accepted parts per hour').state,'miss')
  const minimum=radial.find(r=>r.week==='06')!.checks[1]
  compare(minimum,(16040-16010)/2,'micrometers',['degrees Celsius','microseconds'])
  const centroid=(6**2+6**3/3)/(2*6+6**2/2)
  compare(density[2].checks[0],centroid,'centimeters',['centimeters per second','cm²'])
  // At fixed temperature and pressure only 2A → D reduces the amount of gas.
  compare(chemistry.main.tasks[0],(0.9+0.3)*(1-0.80),'moles',['mol/L','kilowatts'])
  const offset=signals.record.rows.slice(0,8).reduce((sum,r)=>sum+r[2]-r[1],0)/8
  compare(signals.tasks[0],offset,'nanoseconds',['nanometers','nanometres'])
})
