
import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import {
  blueprint, comparable, contrastFor, examProfile, getItem, grade,
  isPracticeSlot, practiceOptions, purposeLabel, scenarioId, slots,
} from '../../src/bank'
import { practiceProfile } from '../../src/bank/blueprint'
import type { Form, Item, PracticeSlot, Purpose } from '../../src/bank'
import { skills } from '../../src/course/catalog'

const forms=['A','B'] as const
const ordinary=['concept','apply','debug','exit','mixed'] as const
const protectedSlots=['diagnostic','transfer','test1','test2','exam'] as const
const purposes:Purpose[]=['concept','model','interpretation','calculation']
const expectedForm=(skill:string):Form=>Number(skill.slice(-1))%2?'A':'B'
const select=(item:Item)=>({slot:item.slot,purpose:item.purpose,difficulty:item.difficulty,seconds:item.seconds})
const sum=(v:number[])=>v.reduce((a,b)=>a+b,0)

test('the planner sees five ordinary families per skill and no reserved prompts or answer metadata',async t=>{
  assert.deepEqual(purposes.map(purposeLabel),['Concept','Model selection','Interpretation','Calculation'])
  assert.deepEqual(slots.filter(isPracticeSlot),ordinary)
  assert.deepEqual(slots.filter(s=>!isPracticeSlot(s)),protectedSlots)
  const checked=new Set<string>()
  let deliveries=0
  for(const {id} of skills) {
    const options=practiceOptions(id)
    assert.deepEqual(options.map(o=>o.slot),ordinary)
    assert.deepEqual(options.map(o=>o.difficulty).sort(),[1,2,2,2,3])
    for(const option of options) {
      assert.deepEqual(Object.keys(option).sort(),['difficulty','purpose','seconds','slot'])
      assert.deepEqual(practiceProfile(id,option.slot),option)
      assert.ok(option.seconds>=45 && option.seconds<=150 && option.seconds%15===0)
      checked.add(id+'-'+option.slot)
      for(const form of forms)for(let seed=0;seed<20;seed++) {
        const item=await getItem(id,option.slot,seed,form)
        assert.deepEqual(select(item),option,item.id+' '+form+' '+seed)
        deliveries++
      }
    }
    for(const reserved of protectedSlots) {
      assert.throws(()=>practiceProfile(id,reserved as PracticeSlot),RangeError)
    }
    // A caller sorting or annotating a plan must not mutate the next plan.
    options[0].seconds=0
    options.reverse()
    assert.equal(practiceOptions(id)[0].slot,'concept')
    assert.ok(practiceOptions(id)[0].seconds>0)
  }
  for(const bad of ['00-00','01-05','constructor','__proto__']) {
    assert.throws(()=>practiceOptions(bad),RangeError)
    assert.throws(()=>examProfile(bad),RangeError)
  }
  assert.equal(checked.size,240)
  assert.equal(deliveries,9600)
  t.diagnostic(deliveries+' practice deliveries checked against 240 profiles')
})

test('five minutes can accommodate three standard tasks or one task per level on every single topic',t=>{
  const standard:number[]=[], varied:number[]=[], whole:number[]=[]
  for(const {id} of skills) {
    const options=practiceOptions(id)
    const middle=options.filter(o=>o.difficulty===2).map(o=>o.seconds)
    const ends=options.filter(o=>o.difficulty!==2).map(o=>o.seconds)
    standard.push(sum(middle))
    varied.push(sum(ends)+Math.min(...middle))
    whole.push(sum(options.map(o=>o.seconds)))
  }
  // These are costs under the authoring rubric. Actual learner time is unknown.
  const range=(v:number[])=>[Math.min(...v),Math.max(...v)]
  assert.deepEqual(range(standard),[195,270])
  assert.deepEqual(range(varied),[195,270])
  assert.deepEqual(range(whole),[330,465])
  t.diagnostic('Estimated first responses for all five distinct tasks on one topic span 330–465 seconds')
})

test('a short response can require comparing models and a calculation can require just one balance',async()=>{
  const supports=await getItem('04-02','concept')
  const pin=await getItem('04-02','exit')
  assert.match(supports.stem,/three vertical spring supports/)
  assert.match(pin.stem,/horizontal reaction/)
  assert.equal(supports.difficulty,3)
  assert.equal(pin.difficulty,1)
  assert.ok(supports.seconds>pin.seconds)
  assert.equal(grade(pin,'−60 N').correct,true)
  const projection=await getItem('01-02','apply',2)
  const change=await getItem('01-02','exit',6)
  assert.equal(projection.kind,'vector')
  assert.equal(change.kind,'vector')
  const sling=await getItem('01-02','exit',2)
  assert.equal(sling.kind,'number')
  assert.equal(comparable(change,sling),false)
  assert.ok(projection.difficulty>change.difficulty && projection.seconds>change.seconds)
  const response=await getItem('07-04','exit')
  const frequency=await getItem('07-04','apply')
  assert.equal(grade(response,'0.002 m').correct,true)
  assert.equal(grade(frequency,'40 Hz').correct,true)
  assert.ok(response.difficulty>frequency.difficulty && response.seconds>frequency.seconds)
  assert.equal(practiceProfile('08-03','mixed').seconds,150)
  assert.equal(practiceProfile('05-04','exit').seconds,150)
})

test('each contrast points to two practice tasks, works in both directions and fits a short session',async t=>{
  const pairs=new Set<string>(),reasons=new Set<string>()
  let longest=0,crossChapter=0,equalLevel=0
  for(const {id,prerequisites} of skills) {
    const related=contrastFor(id)
    assert.ok(new Set(related.map(c=>c.skill)).size>=2,id+' needs two possible partners')
    assert.equal(new Set(related.map(c=>[c.slot,c.skill,c.otherSlot].join('/'))).size,related.length)
    // After a quiz the newest task must come from the one unused family.
    assert.ok(related.some(c=>c.slot==='mixed' && (!prerequisites.length||prerequisites.includes(c.skill))),
      id+' needs a comparison that can follow its four quiz tasks')
    assert.ok(related.some(c=>practiceProfile(id,c.slot).difficulty===practiceProfile(c.skill,c.otherSlot).difficulty))
    for(const c of related) {
      assert.deepEqual(Object.keys(c).sort(),['otherSlot','reason','skill','slot'])
      assert.notEqual(id,c.skill)
      assert.ok(ordinary.includes(c.slot) && ordinary.includes(c.otherSlot))
      const reversed=contrastFor(c.skill).find(r=>r.skill===id && r.slot===c.otherSlot && r.otherSlot===c.slot)
      assert.deepEqual(reversed,{skill:id,slot:c.otherSlot,otherSlot:c.slot,reason:c.reason})
      assert.match(c.reason,/\?$/)
      assert.ok(c.reason.length<=170)
      assert.doesNotMatch(c.reason,/\d|[=<>]|correct answer|answer is|choose option/i)
      const key=[id+'-'+c.slot,c.skill+'-'+c.otherSlot].sort().join('/')
      if(pairs.has(key))continue
      pairs.add(key)
      assert.ok(!reasons.has(c.reason),key+' reuses a pair explanation')
      reasons.add(c.reason)
      if(id.slice(0,2)!==c.skill.slice(0,2))crossChapter++
      for(const first of [0,1])for(const second of [0,1]) {
        const a=await getItem(id,c.slot,first)
        const b=await getItem(c.skill,c.otherSlot,second)
        assert.ok(a.seconds+b.seconds<=300,key)
        longest=Math.max(longest,a.seconds+b.seconds)
        assert.notEqual(a.id,b.id)
        assert.equal(comparable(a,b),false)
        if(!first && !second && a.difficulty===b.difficulty)equalLevel++
      }
    }
  }
  assert.deepEqual([pairs.size,crossChapter,equalLevel,longest],[122,54,92,270])
  t.diagnostic(pairs.size+' two-way contrasts, '+crossChapter+' across chapters and '+equalLevel+' at matched demand')
})

test('the same angled pull invites a genuine choice of projection, even at the same level',async()=>{
  const pair=contrastFor('03-03').find(c=>c.skill==='04-01')
  assert.ok(pair)
  const work=await getItem('03-03',pair.slot)
  const turn=await getItem('04-01',pair.otherSlot)
  assert.equal(work.difficulty,turn.difficulty)
  assert.equal(work.purpose,turn.purpose)
  assert.equal(comparable(work,turn),false)
  assert.ok(grade(work,'150 J').correct)   // 3 m times the forward 50 N
  assert.ok(grade(turn,'15 N·m').correct) // 0.30 m times the upward 50 N
  assert.equal(grade(work,String(150*Math.sqrt(3))).pattern,'angle')
  assert.equal(grade(turn,String(15*Math.sqrt(3))).pattern,'angle')
  assert.doesNotMatch(pair.reason,/sine|cosine|vertical|horizontal|perpendicular|parallel/i)
})


test('both cumulative forms preserve the same workload by purpose and sample complementary skills over all deliveries',async t=>{
  const totals: Record<Purpose,[number,number,number,number]>={
    concept:[2,3,1,450],
    model:[1,3,2,540],
    interpretation:[1,3,2,570],
    calculation:[0,4,2,720],
  }
  const evidence=new Set<string>()
  const representation={A:new Set<number>(),B:new Set<number>()}
  const prior=new Map<string,Item>()
  for(let seed=0;seed<20;seed++) {
    const used=new Set<string>()
    for(const form of forms) {
      const tasks:Item[]=[]
      for(const {id} of skills) {
        const profile=examProfile(id)
        assert.equal(profile.form,expectedForm(id))
        if(profile.form!==form)continue
        const item=await getItem(id,'exam',seed,form)
        assert.deepEqual(profile,{form,difficulty:item.difficulty,purpose:item.purpose,seconds:item.seconds})
        assert.ok(!used.has(item.skill))
        used.add(item.skill)
        evidence.add(scenarioId(item))
        if(prior.has(id)) {
          const before=prior.get(id)!
          assert.notEqual(scenarioId(before),scenarioId(item))
          assert.equal(comparable(before,item),true,id+' retake')
        }
        prior.set(id,item)
        tasks.push(item)
      }
      const b=blueprint(tasks)
      assert.equal(b.count,24)
      assert.deepEqual(b.chapters,Object.fromEntries(Array.from({length:12},(_,i)=>[String(i+1).padStart(2,'0'),2])))
      assert.deepEqual(b.purpose,{concept:6,model:6,calculation:6,interpretation:6})
      assert.deepEqual(b.difficulty,{1:4,2:13,3:7})
      assert.equal(b.seconds,2280)
      for(const p of purposes) {
        const byPurpose=blueprint(tasks.filter(item=>item.purpose===p))
        const d=byPurpose.difficulty
        assert.deepEqual([d[1],d[2],d[3],byPurpose.seconds],totals[p])
      }
      // A asks for a two-result stress/sag decision. B has a sixth typed
      // number. Do not classify a task's purpose by its answer widget.
      assert.equal(tasks.filter(i=>i.kind==='single').length,form==='A'?19:18)
      assert.equal(tasks.filter(i=>i.kind==='single'&&i.choices.length===4).length,17)
      assert.equal(b.numeric,form==='A'?5:6)
      const calculations=tasks.filter(i=>i.kind==='single' && i.purpose==='calculation')
      assert.deepEqual(calculations.map(i=>i.skill),form==='A'?['06-03']:[])
      assert.equal(tasks.filter(i=>i.figure?.kind==='plot').length,form==='A'?3:1)
      // The datum change now carries a two-dimensional location on every A paper.
      assert.equal(b.data,form==='B'?5:seed%2?7:8)
      representation[form].add(b.data)
    }
    assert.equal(used.size,48)
  }
  assert.equal(evidence.size,234)
  assert.deepEqual(representation,{A:new Set([7,8]),B:new Set([5])})
  t.diagnostic('Two 24-task blueprints, 960 deliveries and 234 scenarios. Each form has 38 estimated minutes before review.')
})

test('matched tasks retain the same response demand across chapter representations',async()=>{
  let comparisons=0
  for(const {id} of skills)for(const slot of ['test1','test2'] as const) {
    for(let seed=0;seed<20;seed++) {
      const a=await getItem(id,slot,seed,'A')
      const b=await getItem(id,slot,seed,'B')
      assert.notEqual(Boolean(a.figure),Boolean(b.figure))
      assert.equal(comparable(a,b),true,a.id+' '+seed)
      assert.equal(comparable(b,a),true)
      comparisons++
    }
  }
  assert.equal(comparisons,1920)
})

test('like tasks require matching family, demand, purpose, response type and number of visible inputs',async t=>{
  const a=await getItem('06-03','exit')
  const b=await getItem('06-03','exit',1)
  assert.equal(comparable(a,b),true)
  assert.notEqual(scenarioId(a),scenarioId(b))
  // Exposure is a separate question. Replaying the identical instance does
  // not by itself make a second independent observation.
  assert.equal(comparable(a,a),true)
  assert.equal(comparable(a,{...b,difficulty:1}),false)
  assert.equal(comparable(a,{...b,purpose:'interpretation'}),false)
  assert.equal(comparable(a,await getItem('06-03','apply')),false)
  assert.equal(comparable(a,await getItem('06-03','exam')),false)
  const legacy={...a,difficulty:undefined,purpose:undefined,seconds:undefined} as unknown as Item
  assert.equal(comparable(legacy,a),false)
  assert.equal(comparable(legacy,legacy),false)
  assert.deepEqual(blueprint([legacy]),{
    count:1,seconds:0,difficulty:{1:0,2:0,3:0},
    purpose:{concept:0,model:0,calculation:0,interpretation:0},
    chapters:{'06':1},data:0,numeric:1,
  })
  const exclusions:string[]=[]
  for(const {id} of skills)for(const slot of slots) {
    const first=await getItem(id,slot)
    const second=await getItem(id,slot,1)
    if(!comparable(first,second))exclusions.push(first.id)
  }
  assert.equal(exclusions.length,23)
  assert.ok(exclusions.includes('07-04-transfer'),'the print-path timing and command split require two entries')
  assert.ok(exclusions.includes('01-01-debug'),'selected response changes to a numerical entry')
  assert.ok(exclusions.includes('06-03-mixed'),'a fifth candidate changes the visible decision set')
  assert.ok(exclusions.includes('04-03-transfer'),'one unknown changes to two components')
  assert.ok(exclusions.includes('09-04-transfer'),'a single work calculation changes to a two-field meter balance')
  const design=await getItem('06-03','test2')
  assert.ok(design.kind==='design')
  assert.equal(comparable(design,{...design,simulator:'different'}),false)
  assert.equal(comparable(design,{...design,controls:[...design.controls,...design.controls]}),false)
  t.diagnostic(exclusions.length+' families excluded from a matched comparison on the first alternate response format or size')
})
