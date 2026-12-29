import assert from 'node:assert/strict'
import test from 'node:test'
import {loadRig} from '../../src/rigs'
import {fixed} from '../../src/rigs/format'

test('A planted stage asks for a prediction before naming the limiting event',async()=>{
  const r=await loadRig('04-04')
  for(const [position,mode,label] of [[3,1,'Sliding'],[3.8,2,'Left foot lift'],[3.6,3,'Simultaneous onset']] as const){
    const slide=.4*800,lift=(4*800-(2*200+600*position))/2
    const first=Math.min(slide,lift)
    for(const prediction of [0,1,2,3]){
      const v={position,prediction,push:500}
      const result=r.solve(v,.2)
      assert.equal(result.warning,undefined)
      assert.ok(result.description.includes(label)===(prediction===mode))
      assert.equal(result.metrics.find(m=>m.key==='force')!.value,100)
      assert.ok(Math.abs(result.metrics.find(m=>m.key==='left')!.value-(lift-100)/2)<1e-10)
      if(!prediction)assert.match(result.feedback,/Predict which/)
      if(prediction&&prediction!==mode)assert.match(result.feedback,/For sliding alone|At lift|For both/)
      const at=r.solve(v,first/500)
      assert.ok(at.description.includes(label))
      assert.ok(at.warning?.includes(label))
      assert.ok(Math.abs(at.metrics.find(m=>m.key==='force')!.value-first)<1e-10)
      assert.deepEqual(r.solve(v,1).metrics,at.metrics)
    }
  }
})

test('Changing the prediction never changes the readings, and close limits can still be distinguished',async()=>{
  const r=await loadRig('04-04')
  for(const [position,answer] of [[3.599999,1],[3.6,3],[3.600001,2],[3.6-1e-11,1],[3.6+1e-11,2]]){
    const v={...r.challenge!.answer,position,prediction:0}
    const result=r.solve(v)
    const labels=result.metrics.filter(m=>m.key==='slide'||m.key==='tip').map(m=>fixed(m.value,m.digits))
    if(answer===3)assert.equal(labels[0],labels[1])
    else if(labels[0]===labels[1])assert.match(result.description,/Slip threshold minus lift threshold/)
    for(const prediction of [0,1,2,3]){
      const input={...v,prediction}
      assert.deepEqual(r.solve(input).metrics,result.metrics)
      assert.equal(r.challenge!.check(input).pass,prediction===answer)
    }
  }
})
