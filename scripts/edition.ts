import {strict as assert} from 'node:assert'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {getLesson} from '../src/course/book'
import {readingFor} from '../src/course/reading'
import {getItem,slots} from '../src/bank'
import type {Manuscript} from '../media/types'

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
  const assessment=await Promise.all(slots.map(async slot=>{
    const forms=await Promise.all((['A','B'] as const).map(form=>getItem(id,slot,0,form)))
    assert(forms.every(item=>item.id===id+'-'+slot&&item.skill===id))
    return {id:forms[0].id,slot,forms}
  }))
  const errors=assessment.flatMap(family=>family.forms.flatMap(item=>item.errors.map(error=>({
    family:family.id,form:item.form,scenario:item.seed,possiblePattern:error.pattern??null,
    response:error.answer,clue:error.clue
  }))))
  const evidence='tests/guides/'+(['01','04','06'].includes(chapter)?'lead':chapter)+'.test.ts'
  const data={
    schema:1,id,course:lesson.version,title:lesson.title,
    objective:lesson.objective,prerequisites:lesson.prerequisites,
    instruction:lesson.instructions,decision:lesson.decision,guide,
    model:{assumptions:rig.assumptions,sign:rig.sign,formula:rig.formula,symbols:rig.symbols,
      derivation:rig.derive,limits:rig.limit,counterexample:rig.counterexample,controls:rig.controls,
      states:[{label:'Initial',values:rig.defaults},...rig.presets.map(p=>({label:p.name,values:rig.normalize(p.values)}))]
        .map(s=>({...s,description:rig.solve(s.values).description})),readings},
    reviewDays:lesson.reviewDays,assessment,errors,
    media:{...media,revision:scenes.version,chapters:scenes.chapters},
    provenance:{authors:'Mechanical Mastery, AI-assisted draft',credit:scenes.credit,
      rights:'Original lesson text and exercises. External references retain their own terms.',
      model:rig.sources,scenes:scenes.sources,guideSource:'src/course/guides/'+chapter+'.ts',
      questionSource:'src/bank/ch'+chapter+'.ts',scriptSource:'media/episodes/'+id+'.ts',
      numericalTests:[evidence,'tests/reading/trials.test.ts']},
    approval:{status:lesson.approval,humanReviewer:null,externalEngineeringApproval:false}
  }
  return {...data,revision:createHash('sha256').update(JSON.stringify(data)).digest('hex').slice(0,16)}
}
