import {readFile,writeFile,mkdir,access} from 'node:fs/promises'
import {strict as assert} from 'node:assert'
import katex from 'katex'
import {chapters,skills,courseVersion} from '../src/course/catalog'
import {getLesson} from '../src/course/book'
import {getItem,grade,slots,parseQuantity} from '../src/bank'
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
const counts={chapters:chapters.length,lessons:0,models:0,illustrated:0,challenges:0,families:0,instances:0,
  terms:0,readings:0,scenes:0,checkpoints:0,films:0,chapterForms:0,examForms:0,projects:0}
assert.equal(chapters.length,12)
assert.equal(graph.size,48)
assert.equal(skills.length,48)
skills.forEach(s=>visit(s.id))
const ids=new Set<string>()
const stems=new Map<string,string>()
const similar=new Set<string>()
const inventory=await read<FilmManifest>('public/films/manifest.json')
const forms=['A','B'] as const
for(const s of skills){
  const l=await getLesson(s.id)
  const {rig:r,guide:g}=l
  assert(g,'No guide for '+s.id)
  assert.equal(g.id,s.id)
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
  counts.models++
  if(r.presentation!=='readings')counts.illustrated++
  if(r.challenge){
    assert(r.challenge.check(r.challenge.answer).pass&&r.challenge.check(r.challenge.alternate,true).pass,s.id+' unsolved brief')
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
    for(const form of forms)for(const seed of [0,1,2,31,104729]){
      const item=await getItem(s.id,slot,seed,form)
      assert.equal(item.skill,s.id)
      assert(l.families.includes(item.id))
      ids.add(item.id)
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
      counts.instances++
    }
  }
}
counts.families=ids.size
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
const report={courseVersion,counts,duplicateStems:[...similar],verified:'Checked data and sample answer keys. No claim of human review.'}
await mkdir('.cache',{recursive:true});await writeFile('.cache/inventory.json',JSON.stringify(report,null,2))
console.log(JSON.stringify(report,null,2))
if(strict)assert.equal(counts.films,48,'A release needs 48 verified film editions. Continue using the preview branch.')
