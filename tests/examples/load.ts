import assert from 'node:assert/strict'
import katex from 'katex'
import {weekId,weeksInTerm} from '../../src/degree/catalog'
import {weeks} from '../../src/degree/editions'

/** Read the actual worked example a student receives, independent of the numerical references. */
export async function examples(courses:string[],ordinal:number){
  const subjects=courses.flatMap(course=>Array.from({length:weeksInTerm},(_,i)=>({course,week:weekId(i)})))
  const prompts=new Set<string>(),titles=new Set<string>()
  return Promise.all(subjects.map(async({course,week})=>{
    const source=weeks.find(row=>row.course===course&&row.id===week)
    const slot=course+'/'+week
    assert(source,slot)
    const unit=await source.read()
    assert.equal(source.examples,unit.worked.length,slot)
    const example=unit.worked[ordinal-1]
    assert(example,slot)
    const {title,prompt,steps,check}=example
    assert(title.length>=5&&prompt.length>60&&check.length>35&&steps.length>=3,slot)
    assert(!prompts.has(prompt)&&!titles.has(title),slot)
    prompts.add(prompt)
    titles.add(title)
    const other=unit.worked.filter(ex=>ex!==example)
    assert(other.every(row=>row.title!==title&&row.prompt!==prompt),slot)
    assert(unit.practice.every(row=>row.prompt!==prompt)&&unit.onPaper?.ask!==prompt,slot)
    assert(![title,prompt,check,...steps.map(s=>s.text)].some(t=>!t.trim()||t.includes('$')),slot)
    for(const s of steps)if(s.math)katex.renderToString(s.math,{displayMode:true,throwOnError:true,strict:'error',trust:false})
    return {course,week,example}
  }))
}
