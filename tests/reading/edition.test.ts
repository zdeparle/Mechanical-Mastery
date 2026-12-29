import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {access} from 'node:fs/promises'
import {skills} from '../../src/course/catalog'
import {getItem,scenarioId,setupIds,setupId,variationWindow,grade} from '../../src/bank'
import {reviewScenarios} from '../../scripts/seeds'
import {buildSequence,experiments} from '../../src/course/experiments'
import {edition} from '../../scripts/edition'

test('every instructor edition joins the guide, lab, signed model conventions, sources, misconceptions, scenes and reserved forms',async()=>{
  const versions=new Set<string>()
  for(const {id,prerequisites} of skills){
    const e=await edition(id)
    assert.equal(e.approval.humanReviewer,null)
    assert.equal(e.id,id)
    assert.equal(e.assessment.length,10)
    assert.equal(e.assessment.filter(row=>row.forms.length===2).length,10)
    assert.equal(new Set(e.errors.map(row=>row.family)).size,10)
    const samples=new Set<string>()
    for(const {slot,forms,variants,conditions,scenarios} of e.assessment){
      const keys=setupIds(id,slot)
      for(const item of [...forms,...variants]){
        const key=setupId(item)
        if(item.seed!==0)assert(!samples.has(key),'Duplicate extra setup '+key)
        assert(keys.includes(key))
        assert(grade(item,item.key).correct)
        assert(e.errors.some(row=>row.setup===key&&row.form===item.form&&row.scenario===item.seed))
        samples.add(key)
      }
      for(const key of keys)assert(samples.has(key),'Missing example for '+key)
      const represented=new Set([...forms,...variants].map(scenarioId))
      for(const item of conditions){
        assert(!represented.has(scenarioId(item)),'Repeated data '+item.id)
        represented.add(scenarioId(item))
        assert(keys.includes(setupId(item))&&grade(item,item.key).correct)
        const errors=e.errors.filter(row=>row.family===item.id&&row.version===item.version&&row.form===item.form&&row.scenario===item.seed)
        assert.equal(errors.length,item.errors.length)
        for(const error of errors)assert(!grade(item,error.response).correct,item.id+' incorrect response accepted')
      }
      assert.equal(represented.size,scenarios)
      const expected=new Set<string>()
      for(let seed=0;seed<variationWindow;seed++)for(const form of ['A','B'] as const){
        expected.add(scenarioId(await getItem(id,slot,seed,form)))
      }
      assert.deepEqual(represented,expected,id+' '+slot+' missing problem data')
    }
    for(const key of Object.keys(e.coach.setups))assert(samples.has(key),'Missing coaching example for '+key)
    assert.deepEqual(e.prerequisites,prerequisites)
    assert(e.model.states.every(s=>s.description))
    assert(e.model.sign&&e.model.limits&&e.model.readings.rows.length>=2)
    const {edition:revision,study,rows,column}=e.shortSession
    assert.equal(revision,2)
    assert.equal(e.shortSession.invitation,experiments[id])
    assert.equal(e.shortSession.workshopOrder,buildSequence.indexOf(id)+1)
    if(id==='07-03'){
      const mass=e.addedMass
      assert(mass&&mass.assumptions.includes('50 g'))
      assert.equal(mass.units.stiffness,'kN/m')
      assert.deepEqual(mass.samples.map(v=>v.bare.cycles),[1,4,8])
      assert(mass.samples[0].mass>.225&&mass.samples[1].mass<.225&&mass.samples[2].mass<.225)
    }else assert.equal(e.addedMass,undefined)
    assert(study.prompt&&study.follow.why)
    assert.deepEqual(rows,study.pair.map(n=>e.model.readings.rows[n]))
    assert(rows.every(row=>row.readings[column].key===study.track))
    assert(e.media.chapters.every(c=>c.description&&c.lines.length))
    assert.equal(e.comparison?.id,id)
    assert.equal(e.coach.skill,id)
    assert(e.coach.probes.every(p=>p.trial.expected!==undefined))
    assert.equal(e.faults.length,3)
    assert(e.faults.every(f=>f.matches.includes(f.issue)&&(f.matches.length===1||f.independentChecks.length>0)))
    assert.equal(e.faults.filter(f=>f.manualStart).length,1)
    for(const f of e.faults){
      if(id==='12-04')assert(f.recorderGuide?.detail.includes('−0.091 mm'))
      assert.deepEqual(f.singleChannelChecks.map(c=>c.keep),[0,1])
      for(const check of f.singleChannelChecks){
        const {text,label}=f.options[f.issue].output[check.keep]
        assert.equal(check.channel,label)
        assert.equal(check.text,text)
        const matches=f.options.filter(p=>p.output[check.keep].text===text).map(p=>p.i)
        assert.deepEqual(check.matches,matches)
        assert(check.choices.every(c=>c.feedback?.detail.includes(text)))
        assert(check.choices.some(c=>c.valid))
        assert.equal(check.choices.find(c=>c.key==='none')?.valid,matches.length===1)
        assert.equal(check.choices.find(c=>c.key==='recover')?.valid,matches.length>1&&f.matches.length===1)
      }
    }
    assert.equal(e.math.id,id)
    assert(e.math.verify&&e.math.reference.url)
    assert.equal(e.inspection.initial.id,id)
    assert.equal(e.inspection.conditions.length,2)
    assert(e.calculator.prompt&&e.calculator.interpret)
    assert(e.practice.length&&e.comparisons.length&&e.stepChecks.length)
    assert.equal(e.design?.briefs.length??0,id.endsWith('-04')?2:0)
    for(const brief of e.design?.briefs??[]){
      assert(brief.example.feasible)
      assert.equal(brief.proposalEdition,2)
      assert(brief.adjustment.prompt && brief.adjustment.lesson)
      assert(brief.adjustment.marks>brief.adjustment.passing.length)
      assert(brief.adjustment.passing.length===0||brief.adjustment.passing.includes(brief.adjustment.inspect))
      assert(brief.example.margins.every(m=>m.remaining>=0))
      assert(brief.proposal.readings.every(r=>Number.isFinite(r.value)))
      assert(brief.test.options[brief.test.correct][1])
      assert(brief.calculation.tolerance>0&&Number.isFinite(brief.calculation.target))
      assert(brief.inspection.label&&brief.inspection.detail)
    }
    const p=e.provenance
    for(const f of [p.guideSource,p.shortSessionSource,p.invitationSource,...p.extraSources,p.comparisonSource,p.questionSource,p.scriptSource,p.coachSource,p.coachSetupSource,p.faultSource,p.calculatorSource,p.practiceSource,p.stepSource,...p.designSources,...p.numericalTests])await access(f)
    assert(!versions.has(e.revision))
    versions.add(e.revision)
  }
  assert.equal(versions.size,48)
})
test('the annotated rail lesson is reproducible and contains both evidence and a counterexample',async()=>{
  const a=await edition('06-03'),b=await edition('06-03')
  assert.deepEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b)))
  assert(a.errors.some(c=>c.possiblePattern==='fixed-width'))
  assert(a.model.counterexample.includes('square tube'))
  assert.equal(a.guide.finish.answer,.125)
  assert.deepEqual(a.reviewDays,[1,3,7,14,30])
  await assert.rejects(edition('../06-03'))
})

test('an option shuffle cannot change the physical answer or hide a previously unseen scenario',async()=>{
  const check=reviewScenarios()
  const item=await getItem('01-01','concept',0,'A')
  assert(item.kind==='single')
  assert(check.check(item))
  const a=item.choices.find(v=>v.id===item.key)!
  const b=item.choices.find(v=>v.id!==item.key)!
  const shuffled={...item,seed:3,choices:item.choices.map(c=>c===a?{...a,id:b.id}:c===b?{...b,id:a.id}:c),key:b.id}
  assert(!check.check(shuffled))
  assert.equal(check.count,1)
  assert.throws(()=>check.check({...shuffled,key:a.id}),/changed its answer/)
  assert.throws(()=>check.check({...shuffled,stem:'Unseen conditions',seed:variationWindow}),/outside the review window/)
  const numeric=await getItem('06-03','apply',0,'A')
  assert(numeric.kind==='number')
  check.check(numeric)
  assert.throws(()=>check.check({...numeric,values:numeric.values.map(n=>n*2)}),/changed its answer/)
})
