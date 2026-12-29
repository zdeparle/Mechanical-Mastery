import {courses,href,terms,weekId,weeksInTerm} from './catalog'
import {caseFor} from './cases/record'
import {investigationFor} from './labs/record'
import {weeks} from './editions'
import {papers} from './papers'
import type {Work} from './mark'

export const termUrl=(term:number,week:number)=>'/courses?term='+term+'&week='+week
function bounded(value:string|null,max:number){
  if(value===null||!/^\d{1,2}$/.test(value))return 1
  const n=Number(value)
  return n>=1&&n<=max?n:1
}
export function readTerm(params:URLSearchParams){
  return {term:bounded(params.get('term'),terms.length),week:bounded(params.get('week'),weeksInTerm)}
}
export function blocks(term:number,week:number){
  const code=weekId(week-1)
  const exam=week===7?'mid':week===weeksInTerm?'final':undefined
  return courses.filter(c=>c.term===term).map(course=>{
    const unit=weeks.find(w=>w.course===course.id&&w.id===code)
    const path=unit?href(course.id,unit.id):undefined
    const exams=unit&&exam?papers.filter(p=>p.current&&p.course===course.id&&p.id.startsWith(exam+'-')):[]
    return {course,unit,path,exams,study:investigationFor(course.id,code),extended:caseFor(course.id,code)}
  })
}

// No correctness inference from visiting a URL, viewing a solution or writing an answer.
export function progress(entries:(Work|undefined)[]){
  const next=entries.findIndex(w=>!w?.tries)
  const revise=entries.findIndex(w=>w?.tries&&w.first!=='met')
  return {next,revise,attempted:entries.filter(w=>w?.tries).length,first:entries.filter(w=>w?.first==='met').length}
}
