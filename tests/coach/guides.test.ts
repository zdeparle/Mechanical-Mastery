import {test} from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,slots,setupId} from '../../src/bank'
import type {Grade,Item,Slot} from '../../src/bank'
import {skills,skillFor} from '../../src/course/catalog'
import {eligible,guideFor,probeFor,trialReading} from '../../src/course/coach'
import type {Probe,Signal} from '../../src/course/coach'
import {setupRule,setupTopics} from '../../src/course/coach/setups'
import {loadRig} from '../../src/rigs'

const miss=(skill:string,pattern?:string,slot?:Slot):Signal=>({
  item:{skill,slot},grade:{status:'incorrect',correct:false,pattern}
})
const record=(id:string,slot:Slot,tag:string)=>id+'/'+slot+'/'+tag
const ids=new Set(skills.map(s=>s.id))

test('Each skill has an independent comparison, explanation and experiment for each topic',async()=>{
  const all:Probe[]=[]
  for(const {id,prerequisites} of skills){
    const guide=await guideFor(id)
    assert(guide,id)
    assert.equal(guide.skill,id)
    assert(guide.probes.length>=4,id)
    assert.deepEqual(Object.keys(guide.topics),[...slots])
    const observed=new Set<string>()
    for(const p of guide.probes){
      all.push(p)
      assert.equal(p.skill,id)
      assert.equal(p.id,id+'-'+p.topic)
      assert.match(p.id,/^\d\d-0[1-4]-[a-z-]+$/)
      assert(p.question.endsWith('?')&&p.question.length<=240,p.id)
      assert.notEqual(p.right,p.other)
      assert(p.next.length>35&&p.explanation.length>60,p.id)
      assert.doesNotMatch([p.question,p.right,p.other,p.next,p.explanation].join(' '),/TODO|NaN|undefined|you forgot|your mistake|you assumed|you misunderstood|you confused|answer key/i,p.id)
      if(prerequisites.length){
        assert(p.prerequisite,p.id)
        assert(prerequisites.includes(p.prerequisite.skill),p.id)
        assert(skillFor(p.prerequisite.skill))
        assert(p.prerequisite.reason.length>=40,p.id)
      }else assert.equal(p.prerequisite,undefined)
      for(const tag of p.patterns){
        assert(!observed.has(tag),p.id+' repeats '+tag)
        observed.add(tag)
        assert.equal(await probeFor(miss(id,tag)),p)
      }
      if(!p.patterns.length)assert(Object.values(guide.topics).includes(p.topic)||Object.entries(setupTopics).some(([k,v])=>k.startsWith(id+'-')&&v.topic===p.topic),p.id+' is unreachable')
    }
    for(const slot of slots){
      const topic:string=guide.topics[slot]
      assert.equal((await probeFor(miss(id,undefined,slot)))?.topic,topic,record(id,slot,'untagged'))
      assert.equal((await probeFor(miss(id,'unknown-label',slot)))?.topic,topic,record(id,slot,'legacy'))
    }
    assert.equal(await probeFor(miss(id)),guide.probes[0])
  }
  assert.equal(new Set(all.map(p=>p.skill)).size,ids.size)
  for(const key of ['id','question','explanation','next'] as const)assert.equal(new Set(all.map(p=>p[key])).size,all.length,key)
})

test('All family slots, forms and programmed misses lead to a suitable comparison without reusing the test',async t=>{
  const families=new Set<string>(),routes=new Set<string>(),unlabeled=new Set<string>()
  let cases=0,misses=0,partial=0
  for(const {id} of skills){
    const guide=await guideFor(id)
    assert(guide,id)
    const lookup=new Map(guide.probes.flatMap(p=>p.patterns.map(tag=>[tag,p] as const)))
    const checked=new Set<string>()
    const route=async(item:Item,g:Grade)=>{
      if(!eligible({item,grade:g}))return
      misses++
      if(g.status==='partial')partial++
      if(!g.pattern)unlabeled.add(item.id)
      const token=setupId(item)+'/'+(g.pattern??'unknown')
      if(checked.has(token))return
      checked.add(token)
      const p=await probeFor({item,grade:g})
      assert(p,token)
      assert.equal(p.skill,id)
      const rule=setupRule(item)
      if(g.pattern){
        assert(lookup.has(g.pattern),'Unmapped grade signal '+token)
        if(rule?.signals?.includes(g.pattern))assert.equal(p.topic,rule.topic,token)
        else assert.equal(p,lookup.get(g.pattern),token)
        routes.add(id+'/'+g.pattern)
      }else assert.equal(p.topic,rule?.topic??guide.topics[item.slot])
    }
    for(const slot of slots){
      for(const form of ['A','B'] as const)for(let seed=0;seed<12;seed++){
        const item=await getItem(id,slot,seed,form)
        cases++
        families.add(item.id)
        for(const error of item.errors){
          if(error.pattern)assert(lookup.has(error.pattern),record(id,slot,error.pattern))
          await route(item,grade(item,error.answer))
        }
        if(item.kind==='number'){
          // The grader also detects sign and powers of ten beyond authored distractors.
          for(const k of [-1,.001,1e3,1e-6,1e6,.01,100])await route(item,grade(item,String(item.values[0]*k)))
        }
        for(const p of guide.probes){
          assert.notEqual(p.question,item.stem)
          assert.notEqual(p.explanation,item.solution)
          assert(!p.question.includes(item.solution))
        }
      }
    }
  }
  assert.equal(families.size,skills.length*slots.length)
  assert(partial>0)
  assert(unlabeled.size>0)
  t.diagnostic([families.size+' families',cases+' items',misses+' scored misses',partial+' partial responses',routes.size+' distinct skill and signal pairs',unlabeled.size+' families with untagged misses'].join(', '))
})

test('Selection cannot use the given answer, key, stem, hints, score or solution',async()=>{
  const strict=<T extends object>(o:T)=>new Proxy(o,{get(target,key){
    assert(Object.hasOwn(target,key),'Attempted access to '+String(key))
    return Reflect.get(target,key)
  }})
  const item=strict({skill:'04-01',slot:'apply' as const})
  const signal=strict({item,grade:strict({status:'partial' as const,correct:false,pattern:'distance'})})
  assert.equal((await probeFor(signal))?.topic,'distance')
  for(const status of ['invalid','unanswered','correct'] as const){
    assert.equal(await probeFor({item,grade:{status,correct:status==='correct',pattern:'distance'}}),null)
  }
  assert.equal(await probeFor({item,grade:{status:'incorrect',correct:true}}),null)
  for(const skill of ['99-01','01','../03-01','toString','__proto__',''])assert.equal(await probeFor(miss(skill)),null)
})

test('All proposed settings lie on the controls and the simulated quantities match independent calculations',async()=>{
  for(const {id} of skills){
    const guide=await guideFor(id),rig=await loadRig(id)
    assert(guide,id)
    for(const probe of guide.probes){
      const p=probe.id,{trial}=probe,original=structuredClone(trial),baseline=structuredClone(rig.defaults)
      assert(trial.at>=0&&trial.at<=1,p)
      const {settings,reading}=trialReading(rig,probe)
      for(const k of Object.keys(trial.inputs))assert(rig.controls.some(c=>c.key===k),p+'/'+k)
      for(const c of rig.controls){
        const x=settings[c.key],ticks=(x-c.min)/c.step
        assert(x>=c.min-1e-9&&x<=c.max+1e-9&&Math.abs(ticks-Math.round(ticks))<=1e-6,p+'/'+c.key)
        assert(Math.abs(x-(trial.inputs[c.key]??rig.defaults[c.key]))<1e-8,p+' unexpectedly snapped '+c.key)
        if(c.options)assert(c.options[x],p+' absent label '+c.key)
      }
      assert.equal(reading.key,trial.metric,p)
      assert.equal(reading.unit,trial.unit,p)
      assert(Number.isFinite(reading.value)&&Number.isFinite(trial.expected),p)
      assert(Math.abs(reading.value-trial.expected)<1e-9*Math.max(1,Math.abs(trial.expected)),p+' got '+reading.value+' expected '+trial.expected)
      assert.deepEqual(probe.trial,original,p+' changed trial settings')
      assert.deepEqual(rig.defaults,baseline,p+' changed lab settings')
    }
    const p=guide.probes[0]
    assert.throws(()=>trialReading(rig,{...p,skill:'wrong'}))
    assert.throws(()=>trialReading(rig,{...p,trial:{...p.trial,unit:'wrong'}}))
  }
})
