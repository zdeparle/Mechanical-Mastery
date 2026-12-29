import {skills,skillFor,titleFor} from '../course/catalog'
import {attempted,unaided} from './study'
import type {Attempt,Book} from './study'

export const mismatch=(a:Attempt)=>attempted(a)&&(a.confidence==='sure'&&!a.grade.correct||a.confidence==='guess'&&a.grade.correct)
export const missed=(a:Attempt)=>attempted(a)&&!a.grade.correct
const keys=(rows:Attempt[])=>[...new Set(rows.map(a=>a.item.skill))]

/** Preserve the scope of this submission. A skipped question, an unsure
 * response and a topic never offered say different things about coverage. */
export function reportGuide(rows:Attempt[],book:Book){
  const presented=new Set(keys(rows))
  const unsampled=skills.filter(s=>!presented.has(s.id))
  const tried=rows.filter(attempted),blank=rows.filter(r=>!attempted(r))
  const guessed=rows.filter(a=>a.confidence==='guess'&&a.grade.correct)
  const unsure=blank.filter(a=>a.unsure&&a.grade.status==='unanswered')
  const skipped=blank.filter(a=>a.grade.status==='unanswered'&&!a.unsure)
  const invalid=blank.filter(a=>a.grade.status==='invalid')
  const certain=rows.filter(a=>a.confidence==='sure'&&missed(a))
  const repairs=keys([...certain,...rows.filter(missed)])
  const showed=keys(tried.filter(unaided))
  const known=(id:string)=>showed.includes(id)||book[id]?.independent!==undefined
  const ready=skills.filter(s=>!known(s.id)&&s.prerequisites.every(known))
  // If a missed prerequisite explains why an advanced probe is hard, give
  // that prerequisite first. Merely skipping a question is never a miss.
  const foundations=(id:string):string=>{
    const earlier=skillFor(id)?.prerequisites.find(p=>repairs.includes(p))
    return earlier?foundations(earlier):id
  }
  const next=ready.find(s=>!presented.has(s.id)&&s.prerequisites.some(p=>showed.includes(p)))
  const first=repairs[0]
  const recommended=first?foundations(first):guessed[0]?.item.skill??next?.id??ready[0]?.id??showed[0]??'01-01'
  const step=skillFor(recommended)??skills[0]
  const why=first?first!==recommended?
    'You missed a question that uses this idea as well as a check on the idea itself. Start here, then return to '+titleFor(first)+'.':
    certain.length?'You marked this answer as certain. Compare your reasoning with the worked solution before you try a new case.':
    'Try the experiment behind a problem you missed. Explain the result before taking another check.':
    guessed.length?'You got this answer right and marked it as a guess. Try another case to see whether the reasoning carries over.':
    next?'The check gives you a starting point in '+next.prerequisites.filter(p=>showed.includes(p)).map(titleFor).join(' and ')+'. Apply it here.':
    !tried.length?'There are no scored answers to guide placement. Choose a starting point or try this open lesson.':
    'This lesson connects to your current record. You can choose a different starting point at any time.'
  return {tried,blank,guessed,unsure,skipped,invalid,certain,repairs,unsampled,showed,step,why}
}
