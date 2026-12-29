import {strict as assert} from 'node:assert'
import {railCases} from './rail-cases'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {getLesson} from '../src/course/book'
import {targets} from '../src/course/targets'
import {loadMath} from '../src/refresh/catalog'
import {cases,inspectChange,tryCondition} from '../src/inspection/inspect'
import {evaluate,goal} from '../src/design/evaluate'
import {studies} from '../src/design/adjustment/cases'
import {scan,startingPoint} from '../src/design/adjustment/scan'
import {conditions,margins} from '../src/design/conditions'
import type {Rig} from '../src/rigs/types'
import {contrastFor,practiceOptions} from '../src/bank/blueprint'
import {stepChecks} from '../src/course/stepFeedback'
import {readingFor} from '../src/course/reading'
import {shortStudy} from '../src/course/shortSession'
import {guideFor as coachFor} from '../src/course/coach'
import {setupTopics} from '../src/course/coach/setups'
import {investigation,singleChannel} from '../src/core/fault'
import {firstIssue,recorderGuide} from '../src/course/faults'
import {getItem,slots,setupId,setupIds,type Item} from '../src/bank'
import {reviewSeeds,reviewScenarios} from './seeds'
import {buildSequence,experiments} from '../src/course/experiments'
import {candidates,sampledEstimate} from '../src/rigs/retest/model'
import type {Manuscript} from '../media/types'

function reviewFor(r:Rig){
  const task=r.challenge
  if(!task)return
  return {
    title:task.title,review:task.review,tradeoff:task.tradeoff,
    briefs:[false,true].map(revised=>{
      const example=evaluate(r,revised?task.alternate:task.answer,revised)
      const {criterion,other}=example.priority
      const start=startingPoint(r,revised)
      const marks=scan(r,revised,start.values,start.field)
      const trial=(t:typeof example.a)=>({
        values:t.values,feasible:t.feasible,reason:t.reason,margins:margins(r.id,t,revised),
        readings:[criterion,other].map(row=>({name:row.label,unit:row.unit,digits:row.places,value:row.at(t)}))
      })
      return {
        proposalEdition:example.edition,revised,requirement:revised?task.twist:task.brief,fixed:conditions(r,revised),
        example:trial(example.a),proposal:trial(example.b),instruction:goal(example),choice:example.preferred,
        calculation:example.quantity,test:example.probe,inspection:example.moment,
        adjustment:{...studies[r.id][Number(revised)],start:start.values,passing:marks.passes,marks:marks.steps.length}
      }
    })
  }
}

/** Local, reviewable snapshot. Includes worked keys. Never emit this author
 * view to dist or return it through the account API. */
export async function edition(id:string){
  const lesson=await getLesson(id)
  const {rig,guide,media,chapter}=lesson
  assert(guide&&guide.id===id,'A complete guide must match '+id)
  const scenes:Manuscript=JSON.parse(await readFile('public'+media.companion,'utf8'))
  assert.equal(scenes.id,id)
  assert(scenes.version&&scenes.sources.length&&scenes.chapters.length)
  const readings=readingFor(rig)
  const coach=await coachFor(id)
  assert(coach)
  const faults=[0,1,2].map(issue=>{
    const model=investigation(rig,issue)
    const {title,brief,why,reference,options,possible,separates}=model
    const singleChannelChecks=([0,1] as const).map(keep=>{
      const {reading,matches,choices,explain}=singleChannel(model,keep)
      return {keep,channel:reading.label,text:reading.text,matches:matches.map(p=>p.i),
        choices:choices.map(c=>({...c,feedback:explain(c.key)}))}
    })
    return {issue,title,brief,why,reference,options,matches:possible.map(p=>p.i),
      manualStart:firstIssue[id]===issue,recorderGuide:recorderGuide[id]??null,singleChannelChecks,
      independentChecks:possible.length>1?rig.controls.filter(c=>separates(c.key)).map(c=>c.key):[]}
  })
  const assessment=await Promise.all(slots.map(async slot=>{
    const forms=await Promise.all((['A','B'] as const).map(form=>getItem(id,slot,0,form)))
    assert(forms.every(item=>item.id===id+'-'+slot&&item.skill===id))
    const missing=new Set(setupIds(id,slot))
    const seen=reviewScenarios()
    for(const item of forms){
      seen.check(item)
      missing.delete(setupId(item))
    }
    // Keep the first example of each setup at its earlier address. A new
    // value in that setup belongs in the conditions list, with its own key.
    const variants:Item[]=[],conditions:Item[]=[]
    for(const seed of reviewSeeds.slice(1))for(const form of ['A','B'] as const){
      const item=await getItem(id,slot,seed,form)
      if(!seen.check(item))continue
      if(missing.delete(setupId(item)))variants.push(item)
      else conditions.push(item)
    }
    assert.equal(missing.size,0,'No example for '+[...missing].join(', '))
    return {id:forms[0].id,slot,forms,variants,conditions,scenarios:seen.count}
  }))
  const errors=assessment.flatMap(family=>[...family.forms,...family.variants,...family.conditions].flatMap(item=>item.errors.map(error=>({
    family:family.id,setup:setupId(item),form:item.form,version:item.version,scenario:item.seed,possiblePattern:error.pattern??null,
    response:error.answer,clue:error.clue
  }))))
  const evidence='tests/guides/'+(['01','04','06'].includes(chapter)?'lead':chapter)+'.test.ts'
  const initial=inspectChange(rig)
  const inspection={initial,conditions:cases[id].conditions.map(condition=>({condition,trial:tryCondition(rig,initial,condition)}))}
  const data={
    math:await loadMath(id),inspection,shortSession:{edition:2,invitation:experiments[id],workshopOrder:buildSequence.indexOf(id)+1,...shortStudy(rig)},
    ...(id==='07-03'?{addedMass:{
      assumptions:'One lateral mode released from rest. Attach 50 g rigidly and keep the spring and viscous coefficient unchanged.',
      units:{time:'ms',mass:'kg',stiffness:'kN/m',dampingCoefficient:'N·s/m',displacement:'mm',frequency:'Hz'},
      candidates,samples:[1,4,8].map(n=>sampledEstimate(n))
    }}:{}),
    ...(id==='06-03'?{extensions:railCases}:{}),
    schema:1,id,course:lesson.version,title:lesson.title,
    objective:lesson.objective,prerequisites:lesson.prerequisites,
    instruction:lesson.instructions,decision:lesson.decision,guide,comparison:lesson.comparison,stepChecks:stepChecks(id),
    calculator:targets[id],practice:practiceOptions(id),comparisons:contrastFor(id),design:reviewFor(rig),
    model:{assumptions:rig.assumptions,sign:rig.sign,formula:rig.formula,symbols:rig.symbols,
      derivation:rig.derive,limits:rig.limit,counterexample:rig.counterexample,controls:rig.controls,
      states:[{label:'Initial',values:rig.defaults},...rig.presets.map(p=>({label:p.name,values:rig.normalize(p.values)}))]
        .map(s=>({...s,description:rig.solve(s.values).description})),readings},
    reviewDays:lesson.reviewDays,assessment,errors,coach:{...coach,setups:Object.fromEntries(Object.entries(setupTopics).filter(([key])=>key.startsWith(id+'-')))},faults,
    media:{...media,revision:scenes.version,chapters:scenes.chapters},
    provenance:{authors:'Mechanical Mastery, AI-assisted draft',credit:scenes.credit,
      rights:'Original lesson text and exercises. External references retain their own terms.',
      model:rig.sources,scenes:scenes.sources,guideSource:'src/course/guides/'+chapter+'.ts',comparisonSource:'src/course/bridges/'+chapter+'.ts',
      questionSource:'src/bank/ch'+chapter+'.ts',scriptSource:'media/episodes/'+id+'.ts',
      calculatorSource:'src/course/targets.ts',practiceSource:'src/bank/blueprint.ts',stepSource:'src/course/stepFeedback.ts',coachSource:'src/course/coach/chapters/'+chapter+'.ts',coachSetupSource:'src/course/coach/setups.ts',faultSource:'src/course/faults.ts',shortSessionSource:'src/course/shortSession.ts',invitationSource:'src/course/experiments.ts',
      extraSources:id==='07-03'?['src/rigs/retest/model.ts','src/rigs/retest/index.tsx']:[],
      designSources:rig.challenge?['src/design/adjustment/cases.ts','src/design/adjustment/scan.ts','src/design/trial.ts','src/design/proposals/shift.ts','src/design/proposals/'+(chapter<='06'?'early':'late')+'.ts','src/design/conditions.ts','src/design/priorities.ts','src/design/calculations.ts','src/design/probes.ts','src/design/moment.ts']:[],
      numericalTests:[evidence,...(id==='07-03'?['tests/rigs/retest.test.ts']:[]),'tests/core/shortSession.test.ts','tests/core/fault-arithmetic.test.ts','tests/core/fault-channel.test.ts',chapter<='06'?'tests/bridges/01-06.test.ts':'tests/bridges/07-12.test.ts','tests/refresh/numerical.test.ts','tests/inspection/equations.test.ts',...(rig.challenge?['tests/design/engineering.test.ts','tests/design/limits.test.ts','tests/design/adjustment.test.ts',chapter<='06'?'tests/design/early.test.ts':'tests/design/late.test.ts']:[]),'tests/reading/trials.test.ts','tests/coach/guides.test.ts','tests/core/fault.test.ts','tests/core/fault-opening.test.ts','tests/core/stepFeedback.test.ts','tests/guides/targets.test.ts','tests/core/calculator.test.ts','tests/core/practice.test.ts']},
    approval:{status:lesson.approval,humanReviewer:null,externalEngineeringApproval:false}
  }
  return {...data,revision:createHash('sha256').update(JSON.stringify(data)).digest('hex').slice(0,16)}
}
