import test from 'node:test'
import assert from 'node:assert/strict'
import {probeFor,trialReading} from '../../src/course/coach'
import {loadRig} from '../../src/rigs'
import {getItem,grade,type Slot} from '../../src/bank'

test('a wrong measurement opens a different experiment on that decision',async()=>{
  const rows:[string,Slot,string,string,string,number][]=[
    ['03-02','exit','component','component','N',Math.sqrt(25**2-15**2)+4],
    ['03-02','exit','initial-condition','component','N',Math.sqrt(25**2-15**2)+4],
    ['09-01','exit','balance','balance','J',90-18],
    ['11-02','mixed','balance','balance','W/K',(16-6)/20]
  ]
  for(const [skill,slot,pattern,topic,unit,value] of rows)for(const form of ['A','B'] as const){
    let checked=false
    for(let seed=0;seed<20;seed++){
      const item=await getItem(skill,slot,seed,form)
      const miss=item.figure?.kind==='table'&&item.figure.apparatus&&item.errors.find(e=>e.pattern===pattern)
      if(!miss)continue
      const g=grade(item,miss.answer)
      assert.equal(g.pattern,pattern)
      const probe=await probeFor({item,grade:g})
      assert(probe)
      assert.equal(probe.topic,topic)
      assert.equal(probe.right,(unit==='W/K'?value.toFixed(2):value)+' '+unit)
      const {reading}=trialReading(await loadRig(skill),probe)
      const expected=skill==='03-02'?(4-value)/10:skill==='09-01'?.05*8.31446261815324*360/1.2:10/value
      assert.ok(Math.abs(reading.value-expected)<1e-8)
      checked=true
      break
    }
    assert.ok(checked,skill+' '+pattern+' '+form)
  }
})
