import {weeks as degreeWeeks} from '../src/degree/editions'
import {courses as subjectsInPlan} from '../src/degree/catalog'
import {article,parseHandbook,type Index} from '../src/course/handbook'
import {textEdition} from './text-edition'
import {checkRailCases} from './rail-cases'
import {checkTools} from './audit-tools'
import {readFile,writeFile,mkdir,access} from 'node:fs/promises'
import {strict as assert} from 'node:assert'
import katex from 'katex'
import {chapters,skills,courseVersion} from '../src/course/catalog'
import {getLesson} from '../src/course/book'
import {guideFor as coachFor,trialReading} from '../src/course/coach'
import {reviewScenarios,reviewSeeds,laterSeeds} from './seeds'
import {buildSequence,experiments} from '../src/course/experiments'
import {setupTopics} from '../src/course/coach/setups'
import {shortStudy} from '../src/course/shortSession'
import {investigation,singleChannel} from '../src/core/fault'
import {checkStep,stepChecks} from '../src/course/stepFeedback'
import {targets} from '../src/course/targets'
import {mathTitles,loadMath} from '../src/refresh/catalog'
import {checkMath} from '../src/refresh/check'
import {inspectChange,cases,tryCondition,contrastFor as contrastCase} from '../src/inspection/inspect'
import {probeFor,seek} from '../src/core/inverse'
import {studies} from '../src/design/adjustment/cases'
import {allowed,scan,startingPoint} from '../src/design/adjustment/scan'
import {evaluate,assess,justified} from '../src/design/evaluate'
import {contrastFor,blueprint} from '../src/bank/blueprint'
import {getItem,grade,slots,parseQuantity,setupId,setupIds} from '../src/bank'
import {chapterPlan,examPlan,assemble} from '../src/core/sheets'
import type {Manuscript,FilmManifest} from '../media/types'

const strict=process.argv.includes('--release')
const read=async<T>(path:string):Promise<T>=>JSON.parse(await readFile(path,'utf8'))
const active=new Set<string>(),complete=new Set<string>()
const graph=new Map(skills.map(s=>[s.id,s]))
function visit(id:string){
  if(complete.has(id))return
  assert(!active.has(id),'Prerequisite cycle through '+id)
  const node=graph.get(id)
  assert(node,'Unknown prerequisite '+id)
  active.add(id)
  node.prerequisites.forEach(visit)
  active.delete(id);complete.add(id)
}
const counts={
  plannedSubjects:subjectsInPlan.length,openSubjects:new Set(degreeWeeks.map(row=>row.course)).size,
  weeklyUnits:degreeWeeks.length,courseProblems:degreeWeeks.reduce((n,row)=>n+row.problems.length,0),
  courseExamples:degreeWeeks.reduce((n,row)=>n+row.examples,0),
  ...await checkTools(),...await checkRailCases(),chapters:chapters.length,lessons:0,models:0,illustrated:0,challenges:0,families:0,instances:0,scenarios:0,
  workedCases:0,faults:0,ambiguous:0,probes:0,coached:0,setups:0,stepChecks:0,targets:0,matches:0,multiple:0,briefs:0,adjustments:0,comparisons:0,refreshers:0,mathFeedback:0,inspections:0,contrasts:0,
  terms:0,shortStudies:0,shortPrompts:0,channelChecks:0,readings:0,scenes:0,checkpoints:0,films:0,chapterForms:0,examForms:0,projects:0}
assert.equal(chapters.length,12)
assert.equal(graph.size,48)
assert.equal(skills.length,48)
skills.forEach(s=>visit(s.id))
const distinct=reviewScenarios()
assert.deepEqual(buildSequence.toSorted(),skills.map(s=>s.id))
assert.equal(new Set(Object.values(experiments)).size,skills.length)
const ids=new Set<string>(),settings=new Set<string>(),probes=new Set<string>()
const stems=new Map<string,string>()
const similar=new Set<string>(),pairs=new Set<string>()
const inventory=await read<FilmManifest>('public/films/manifest.json')
const handbook:Index=[],readingPaths:string[]=[]
const forms=['A','B'] as const
for(const s of skills){
  const l=await getLesson(s.id)
  handbook.push(article(l))
  readingPaths.push(l.media.companion)
  const {rig:r,guide:g}=l
  assert(g,'No guide for '+s.id)
  assert.equal(g.id,s.id)
  const c=l.comparison
  assert(c&&c.id===s.id&&c.title&&c.scene&&c.estimate&&c.steps.length>=2&&c.check,'No worked contrast for '+s.id)
  assert(c.pivot.prompt&&c.pivot.clue&&c.pivot.right!==c.pivot.other&&c.pivot.why)
  assert(c.source.label&&new URL(c.source.url).protocol==='https:',s.id+' source')
  if(c.connection)assert(graph.has(c.connection)&&c.connection<c.id,s.id+' earlier lesson')
  counts.workedCases++
  assert(experiments[s.id]?.trim(),s.id+' needs a reason to try the comparison')
  const short=shortStudy(r)
  const [left,right]=short.rows
  assert(left.label!==right.label&&short.study.setup,s.id+' missing a second short trial')
  const inputs=r.controls.filter(c=>left.inputs[c.key]!==right.inputs[c.key])
  assert.equal(inputs.length+Number(left.fraction!==right.fraction),1,s.id+' needs one controlled change')
  assert.equal(left.readings[short.column].unit,right.readings[short.column].unit,s.id+' changed units')
  for(const prompt of [short.study,short.study.follow]){
    assert(prompt.prompt.endsWith('?')&&prompt.right&&prompt.other&&prompt.right!==prompt.other&&prompt.why,s.id+' short session')
    counts.shortPrompts++
  }
  counts.shortStudies++
  assert(stepChecks(s.id).length,s.id+' needs calculation feedback')
  for(const [candidate,question] of stepChecks(s.id)){
    const check=checkStep(g,candidate.toString())
    assert(check.status==='check'&&check.message===question,s.id+' ambiguous calculation feedback')
    counts.stepChecks++
  }
  const math=await loadMath(s.id)
  assert.equal(math.title,mathTitles[s.id])
  assert.equal(checkMath(math,'answer',String(math.answer)).kind,'fits',s.id+' math refresher')
  for(const [value] of math.mistakes){
    assert.notEqual(checkMath(math,'answer',String(value)).kind,'fits',s.id+' math feedback')
    counts.mathFeedback++
  }
  counts.refreshers++
  const inspection=inspectChange(r)
  assert(inspection.from!==inspection.to&&inspection.basis&&inspection.limit&&inspection.explanation,s.id+' inspection')
  assert.notEqual(contrastCase(r,inspection).next.outcome,inspection.outcome,s.id+' needs a contrasting case')
  for(const condition of cases[s.id].conditions){
    const alternative=tryCondition(r,inspection,condition)
    assert(alternative.explanation&&alternative.limit&&condition.title)
    counts.contrasts++
  }
  counts.inspections++
  const target=targets[s.id]
  assert(target?.prompt&&target.interpret,s.id+' needs an inverse problem')
  const {control,point}=probeFor(r,r.defaults,1,target.input,target.metric)
  const solutions=await seek(control,point,target.target)
  assert(solutions.matches.length&&!solutions.limited,s.id+' target not reached')
  counts.targets++
  counts.matches+=solutions.matches.length
  if(solutions.matches.length>1)counts.multiple++
  const contrasts=contrastFor(s.id)
  assert(contrasts.length,s.id+' needs a comparison')
  for(const comparison of contrasts){
    const reverse=contrastFor(comparison.skill)
    assert(reverse.some(other=>other.skill===s.id&&other.slot===comparison.otherSlot&&other.otherSlot===comparison.slot&&other.reason===comparison.reason))
    pairs.add([s.id+'-'+comparison.slot,comparison.skill+'-'+comparison.otherSlot].sort().join('/'))
  }
  assert(g.objective&&g.explain.length&&g.encounter&&g.example.steps.length&&g.setup.why&&g.takeaway&&g.glossary.length)
  assert(r.sources.length&&r.sources.every(c=>/^https:\/\//.test(c.url)),s.id+' needs a source URL')
  assert(r.controls.length&&r.symbols&&r.limit&&r.derive&&r.counterexample&&r.assumptions)
  try{katex.renderToString(r.formula,{trust:false,throwOnError:true,strict:'error'})}
  catch(e){throw Error('Invalid typesetting in '+s.id+' · '+String(e))}
  const parsed=parseQuantity(String(g.finish.answer)+' '+g.finish.unit,g.finish.unit)
  assert('value' in parsed&&Math.abs(g.finish.answer-parsed.value)<=g.finish.tolerance+1e-10,s.id+' has an invalid worked entry')
  counts.lessons++;counts.terms+=g.glossary.length
  for(const state of l.labStates)for(const fraction of [0,.5,1]){
    const output=r.solve(state,fraction)
    assert(output.description&&output.feedback&&output.metrics.length&&output.metrics.every(m=>Number.isFinite(m.value)),s.id+' has invalid readings')
    for(const plot of output.plots)for(const row of plot.series)assert(row.points.length&&row.points.flat().every(Number.isFinite),s.id+' has invalid samples')
  }
  const coach=await coachFor(s.id)
  assert(coach&&coach.skill===s.id&&coach.probes.length>=4)
  for(const p of coach.probes){
    assert(!probes.has(p.id)&&p.question&&p.explanation&&p.next)
    probes.add(p.id)
    if(p.prerequisite)assert(s.prerequisites.includes(p.prerequisite.skill))
    const {reading}=trialReading(r,p)
    assert(Math.abs(reading.value-p.trial.expected)<1e-9*Math.max(1,Math.abs(p.trial.expected)),p.id+' coach trial failed')
  }
  assert(slots.every(slot=>coach.probes.some(p=>p.topic===coach.topics[slot])))
  for(const [key,rule] of Object.entries(setupTopics).filter(([k])=>k.startsWith(s.id+'-'))){
    assert(coach.probes.some(p=>p.topic===rule.topic),'No coach comparison for '+key)
    for(const signal of rule.signals??[])assert(coach.probes.some(p=>p.patterns.includes(signal)),'Unknown coach signal '+key+'/'+signal)
  }
  counts.coached++
  let ambiguous=false
  for(const j of [0,1,2]){
    const log=investigation(r,j)
    assert(log.title&&log.brief&&log.why)
    for(const keep of [0,1] as const){
      const single=singleChannel(log,keep)
      assert(single.matches.some(row=>row.i===j)&&single.choices.some(c=>c.valid),s.id+' missing a defensible instrument check')
      assert(single.choices.every(c=>single.explain(c.key)),s.id+' instrument feedback')
      counts.channelChecks++
    }
    assert.notDeepEqual(log.reference.map(x=>x.text),log.target.output.map(x=>x.text))
    assert.equal(log.checked(log.possible.map(p=>p.i)),'')
    if(log.possible.length>1){
      assert(r.controls.some(c=>log.separates(c.key)),s.id+' missing a discriminating test')
      ambiguous=true
    }
  }
  counts.faults++
  if(ambiguous)counts.ambiguous++
  counts.models++
  if(r.presentation!=='readings')counts.illustrated++
  if(r.challenge){
    assert(r.challenge.check(r.challenge.answer).pass&&r.challenge.check(r.challenge.alternate,true).pass,s.id+' unsolved brief')
    for(const twist of [false,true]){
      const ev=evaluate(r,twist?r.challenge.alternate:r.challenge.answer,twist)
      const response={choice:ev.preferred,probe:ev.probe.correct,numeric:String(ev.quantity.target)}
      assert(justified(assess(ev,response)),s.id+' infeasible design decision')
      const study=studies[s.id][Number(twist)]
      const start=startingPoint(r,twist)
      assert(study.prompt&&study.title&&study.lesson,s.id+' incomplete single-control exercise')
      assert(allowed(r,twist).every(c=>Object.hasOwn(study.setup,c.key)),s.id+' missing design input')
      assert(!r.challenge.check(start.values,twist).pass,s.id+' exercise requires a failing initial design')
      const range=scan(r,twist,start.values,start.field)
      assert(range.steps.includes(study.inspect),s.id+' missing inspection point')
      assert(!range.count||range.passes.includes(study.inspect),s.id+' inspect a feasible edit when available')
      counts.adjustments++
      counts.briefs++
    }
    counts.challenges++
  }
  const script=await read<Manuscript>('public'+l.media.companion)
  assert(script.id===s.id&&script.chapters.length>0&&script.credit)
  counts.readings++
  for(const chapter of script.chapters){
    assert(chapter.lines.length&&chapter.description&&chapter.title)
    counts.scenes++
    if(chapter.decision){
      counts.checkpoints++
      assert(chapter.decision.prompt)
      r.solve(chapter.decision.preset,chapter.decision.fraction)
    }
  }
  for(const slot of slots){
    for(const seed of [...reviewSeeds,...laterSeeds])for(const form of forms){
      const item=await getItem(s.id,slot,seed,form)
      assert.equal(item.skill,s.id)
      assert(l.families.includes(item.id))
      ids.add(item.id)
      settings.add(setupId(item))
      assert(item.solution&&item.hints.length===2&&item.source&&item.assumptions&&item.errors.length&&item.tools.length,item.id+' missing feedback or provenance')
      for(const p of item.prerequisites)assert(graph.has(p))
      assert(grade(item,item.key).correct,item.id+' key failed')
      if('choices' in item){
        assert.equal(new Set(item.choices.map(c=>c.label)).size,item.choices.length,item.id+' duplicate option')
      }
      const text=item.stem.trim().toLowerCase()
      const owner=stems.get(text)
      if(owner&&owner!==item.id)similar.add([owner,item.id].sort().join(' vs '))
      stems.set(text,item.id)
      distinct.check(item)
      counts.instances++
    }
  }
}
counts.comparisons=pairs.size
assert.equal(counts.targets,48)
assert.equal(counts.refreshers,48)
assert.equal(counts.inspections,48)
assert.equal(counts.contrasts,96)
assert.equal(counts.briefs,24)
assert.equal(counts.adjustments,24)
counts.families=ids.size
counts.probes=probes.size
counts.setups=settings.size
counts.scenarios=distinct.count
assert.equal(counts.faults,skills.length)
assert.equal(counts.shortStudies,skills.length)
assert.equal(counts.shortPrompts,skills.length*2)
assert.equal(counts.channelChecks,skills.length*6)
assert.equal(counts.workedCases,skills.length)
assert.equal(counts.coached,skills.length)
for(const key of Object.keys(setupTopics))assert(settings.has(key),'Missing coach setup '+key)
for(const s of skills)for(const slot of slots)for(const key of setupIds(s.id,slot))assert(settings.has(key),'Missing setup '+key)
assert.equal(counts.families,480);assert.equal(counts.challenges,12)
assert(!similar.size,'Repeated stems between families · '+[...similar].join(', '))
for(const form of forms){
  for(const c of chapters){
    const plan=chapterPlan(c.id,form)
    const {questions:q}=await assemble(plan,[],'audit')
    assert(q.length===8&&c.lessons.every(s=>q.filter(a=>a.item.skill===s.id).length===2))
    assert(q.every(a=>['test1','test2'].includes(a.item.slot)))
    counts.chapterForms++
  }
  const exam=await assemble(examPlan(form),[],'audit')
  const q=exam.questions.map(q=>q.item)
  assert(q.length===24&&new Set(q.map(i=>i.skill)).size===24)
  assert(q.every(a=>a.slot==='exam'))
  assert(chapters.every(c=>q.filter(i=>i.skill.startsWith(c.id+'-')).length===2))
  for(const half of [q.slice(0,12),q.slice(12)]){
    const profile=blueprint(half)
    assert(Object.keys(profile.chapters).length===12)
    assert(Object.values(profile.purpose).every(n=>n===3),'Uneven half-paper reasoning mix')
  }
  counts.examForms++
}
for(const f of inventory.films){
  assert(graph.has(f.id))
  const {checkMetadata}=await import('../media/checks')
  await checkMetadata(f)
  counts.films++
}
assert.equal(new Set(inventory.films.map(f=>f.id)).size,counts.films)
for(const project of ['rover','ghost','cooling']){
  try{await access('src/projects/'+project+'.ts');await access('src/projects/index.tsx');counts.projects++}
  catch{if(strict)throw Error('Missing project '+project)}
}
const report={courseVersion,counts,duplicateStems:[...similar],verified:'Checked course data, inverse calculations, design checks, assessment coverage and answer keys across the review window. Human review is recorded separately.'}
await mkdir('.cache',{recursive:true});await writeFile('.cache/inventory.json',JSON.stringify(report,null,2))
const {id:readingId}=await textEdition(JSON.stringify(parseHandbook(handbook)),readingPaths)
await writeFile('.cache/reading-id',readingId)
console.log(JSON.stringify(report,null,2))
if(strict)assert.equal(counts.films,48,'A release needs 48 verified film editions. Continue using the preview branch.')
