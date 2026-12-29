import {test} from 'node:test'
import assert from 'node:assert/strict'
import {getItem,slots,setupId} from '../../src/bank'
import type {Slot,Item} from '../../src/bank/types'
import {skills} from '../../src/course/catalog'
import {guideFor,probeFor,trialReading} from '../../src/course/coach'
import {setupTopics} from '../../src/course/coach/setups'
import {loadRig} from '../../src/rigs'

const pick=async(item:Pick<Item,'skill'|'slot'|'setup'>,pattern?:string)=>
  (await probeFor({item,grade:{status:'incorrect',correct:false,pattern}}))?.topic

test('each alternate question has an appropriate comparison when feedback does not identify the error',async()=>{
  const cases:[string,Slot,string,string][]=[
    ['04-01','transfer','inversion','opposite-arms'],
    ['05-03','apply','area','load-slope'],
    ['12-04','exit','extremes','combined'],
    ['12-02','exit','extremes','standard'],
    ['06-03','exit','axis','seat'],
    ['09-01','debug','sign','intensive'],
    ['09-02','debug','absolute','process'],
    ['09-03','exit','process','cycle'],
    ['10-02','mixed','density','time'],
    ['10-04','apply','elevation','intersection'],
    ['11-02','exit','energy','optimization'],
  ]
  for(const [skill,slot,plain,other] of cases){
    const a={skill,slot,setup:'primary' as const},b={skill,slot,setup:'alternate' as const}
    assert.equal(await pick(a),plain,skill)
    assert.equal(await pick(b),other,skill)
    assert.equal(await pick(b,'unknown'),other,skill)
    assert.equal(await pick({skill,slot}),(await guideFor(skill))!.topics[slot])
  }
  // An explicit signal still carries more detail than a general fallback.
  assert.equal(await pick({skill:'06-03',slot:'exit',setup:'alternate'},'stress-sag'),'stress-sag')
  assert.equal(await pick({skill:'06-03',slot:'exit',setup:'alternate'},'constraint'),'seat')
  assert.equal(await pick({skill:'04-01',slot:'transfer',setup:'alternate'},'distance'),'distance')
})

test('the same signal can denote different physical operations',async()=>{
  for(const setup of ['prose','data'] as const){
    assert.equal(await pick({skill:'05-03',slot:'test1',setup},'origin'),'load-slope')
    assert.equal(await pick({skill:'12-04',slot:'test1',setup},'uncertainty'),'combined')
  }
  assert.equal(await pick({skill:'05-03',slot:'debug',setup:'primary'},'origin'),'gap')
  assert.equal(await pick({skill:'12-04',slot:'debug',setup:'primary'},'uncertainty'),'validation')
  const absent={skill:'09-01',slot:'debug' as const}
  const strict=new Proxy({...absent,setup:'alternate' as const},{get(target,key){
    assert(['skill','slot','setup'].includes(String(key)),'Unexpected access to '+String(key))
    return Reflect.get(target,key)
  }})
  assert.equal(await pick(strict),'intensive')
})

test('each authored change to a coach question has a reachable setup and signal',async t=>{
  const left=new Set(Object.keys(setupTopics))
  for(const {id} of skills){
    const guide=(await guideFor(id))!
    for(const slot of slots)for(const form of ['A','B'] as const)for(let seed=0;seed<20;seed++){
      const item=await getItem(id,slot,seed,form)
      const key=setupId(item)
      if(!left.has(key))continue
      const rule=setupTopics[key]
      // A scoped signal may repair a misleading generic tag even when
      // the default comparison for an untagged response already fits.
      const different=(rule.signals??[]).some(signal=>guide.probes.some(p=>p.patterns.includes(signal)&&p.topic!==rule.topic))
      assert(rule.topic!==guide.topics[slot]||different,key+' has a redundant rule')
      assert(guide.probes.some(p=>p.topic===rule.topic),key)
      assert.equal(await pick(item),rule.topic,key)
      for(const signal of rule.signals??[]){
        assert(item.errors.some(e=>e.pattern===signal),key+' does not use '+signal)
        assert.equal(await pick(item,signal),rule.topic)
      }
      left.delete(key)
    }
  }
  assert.deepEqual([...left],[])
  t.diagnostic(Object.keys(setupTopics).length+' setups use a more specific comparison')
})

test('worked comparisons use consistent units and separate a standard uncertainty from a hard bound',async()=>{
  const slope=(await guideFor('05-03'))!.probes.find(p=>p.topic==='load-slope')!
  assert(slope.explanation.includes(((5-3)/(.24-.16)).toFixed(0)+' kN/mm'))
  const tie=await loadRig('05-03')
  const reading=(load:number)=>trialReading(tie,{...slope,trial:{...slope.trial,inputs:{slack:.1,load}}}).reading.value
  assert.ok(Math.abs((2.4-.8)/(reading(2.4)-reading(.8))-32)<1e-10)
  const standard=(await guideFor('12-02'))!.probes.find(p=>p.topic==='standard')!
  assert.match(standard.explanation,new RegExp(Math.hypot(10,10).toFixed(1)+' µm'))
  const uncertainty=(await guideFor('12-04'))!.probes.find(p=>p.topic==='combined')!
  assert.equal(uncertainty.right,Math.hypot(6,8)+' µm')
  assert.equal(uncertainty.other,(6+8)+' µm')
  const studs=(await guideFor('08-02'))!.probes.find(p=>p.topic==='gauge')!
  for(const L of [30,60])assert(studs.explanation.includes(String(L*400/1000)))
})

test('a shared topic can require different engineering checks in the same skill',async()=>{
  const topic=async(skill:string,slot:Slot,setup:Item['setup'],pattern:string)=>pick({skill,slot,setup},pattern)
  assert.equal(await topic('08-01','apply','alternate','constraint'),'gear-window')
  assert.equal(await topic('08-01','debug','alternate','event'),'tooth-rate')
  assert.equal(await topic('09-01','exit','alternate','boundary'),'electric-work')
  assert.equal(await topic('09-01','mixed','workshop','boundary'),'thermometers')
  assert.equal(await topic('10-03','concept','workshop','elevation'),'pressure-rise')
  assert.equal(await topic('10-03','debug','alternate','work'),'shaft-head')
  assert.equal(await topic('12-04','debug','workshop','validation'),'mesh')
  // An explicitly tagged answer still takes its ordinary route in an earlier form.
  assert.equal(await topic('12-04','debug','primary','validation'),'validation')
  const wheel=(await guideFor('08-01'))!.probes.find(p=>p.topic==='tooth-rate')!
  const {settings,reading}=trialReading(await loadRig('08-01'),wheel)
  const contactRate=settings.speed*settings.driver/60
  assert(Math.abs(Math.abs(reading.value)*settings.driven/60-contactRate)<1e-10)
  assert.equal(wheel.right,String(contactRate))
})
