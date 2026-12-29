import {readdirSync,readFileSync,existsSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import katex from 'katex'
import {courses,weeksInTerm,weekId,terms} from '../src/degree/catalog'
import type {Step,Exercise,Week} from '../src/degree/types'
import {evaluate} from '../src/degree/mark'

const target='src/degree/editions.ts'
const text=JSON.stringify
let exercises=0,equations=0,examples=0,readings=0
const records:string[]=[]
const seen=new Set<string>(),prompts=new Set<string>()
function math(tex?:string){
  if(tex===undefined)return
  assert(tex.trim()&&!tex.includes('$'))
  katex.renderToString(tex,{displayMode:true,strict:'error',trust:false,throwOnError:true})
  equations++
}
function steps(rows:Step[]){
  assert(rows.length>0)
  for(const step of rows){assert(step.text.trim());math(step.math)}
}
function exercise(q:Exercise){
  assert(q.prompt&&q.hint&&q.check&&!prompts.has(q.prompt),q.prompt)
  prompts.add(q.prompt)
  math(q.math)
  steps(q.solution)
  assert.equal(evaluate(q,'').state,'invalid')
  if(q.kind==='number'){
    assert(q.label&&Number.isFinite(q.value)&&q.abs>=0&&(q.rel??0)>=0)
    assert.equal(evaluate(q,String(q.value)).state,'correct',q.prompt)
    for(const slip of q.slips??[])assert.equal(evaluate(q,String(slip.value)).state,'miss',q.prompt)
  }else{
    assert(q.options.length>=2&&q.options[q.correct])
    assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length)
    q.options.forEach((o,i)=>{
      assert(o.text&&o.feedback)
      assert.equal(evaluate(q,String(i)).state,q.correct===i?'correct':'miss')
    })
  }
  exercises++
  // Retire a response when the givens, options or scoring contract change.
  const key=q.kind==='choice'?[q.options.map(o=>o.text),q.correct]:[q.label,q.unit,q.value,q.abs,q.rel]
  return createHash('sha256').update(text([q.prompt,q.math,key])).digest('hex').slice(0,12)
}

for(const course of courses){
  const {id,prerequisites,term}=course
  assert(/^[a-z][a-z0-9-]+$/.test(id)&&terms[term-1]&&!seen.has(id))
  for(const req of prerequisites)assert(courses.some(c=>c.id===req&&c.term<term),id+' requires '+req)
  seen.add(id)
  const dir='src/degree/'+id
  if(!existsSync(dir))continue
  const files=readdirSync(dir).filter(f=>f.endsWith('.ts')).sort()
  assert(files.length<=weeksInTerm)
  for(const [index,file] of files.entries()){
    assert.equal(file,weekId(index)+'.ts',dir+'/'+file)
    const row:Week=(await import('../'+dir+'/'+file)).default
    assert.equal(row.id,weekId(index))
    assert(row.title&&row.question&&row.goals.length>=2&&row.needs.length&&row.sections.length>=2&&row.worked.length>=2&&row.practice.length>=3&&row.readings.length,dir+'/'+file)
    for(const part of row.sections){assert(part.title&&part.steps.length>=2);steps(part.steps)}
    for(const ex of row.worked){assert(ex.title&&ex.prompt&&ex.check);steps(ex.steps);examples++}
    const a=row.assignment
    assert(a.title&&a.brief&&a.deliverables.length>=2)
    steps(a.review)
    for(const r of row.readings){assert(r.title&&r.lookFor&&new URL(r.url).protocol==='https:');readings++}
    const problems=row.practice.map(exercise)
    const fields={course:id,id:row.id,title:row.title,question:row.question,examples:row.worked.length,problems}
    records.push('  {'+text(fields).slice(1,-1)+',read:()=>import(\'./'+id+'/'+row.id+'\').then(m=>m.default)},')
  }
}
const code="// Built by scripts/course-index.ts from validated weekly lessons.\nimport type {WeekEntry} from './mark'\nexport const weeks:WeekEntry[]=[\n"+records.join('\n')+'\n]\n'
if(process.argv.includes('--write'))writeFileSync(target,code)
else assert(readFileSync(target,'utf8')===code,'Course index is stale. Run npm run courses:index.')
console.log({courses:courses.length,weeks:records.length,examples,exercises,readings,equations})
