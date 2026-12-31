import {skills,skillFor,titleFor} from '../course/catalog'
import {attempted,unaided} from './study'
import type {Attempt,Book,Journey,Mode,Submission} from './study'

export const mismatch=(a:Attempt)=>attempted(a)&&(a.confidence==='sure'&&!a.grade.correct||a.confidence==='guess'&&a.grade.correct)
export const missed=(a:Attempt)=>attempted(a)&&!a.grade.correct
const keys=(rows:Attempt[])=>[...new Set(rows.map(a=>a.item.skill))]

/** A direct placement link carries a suggestion, never a saved goal.
 * A blank, guessed or previously disclosed answer cannot set a default. */
export function currentPlacement(book:Book,last?:Journey,paper?:Submission):paper is Submission{
  return paper?.kind==='placement'&&last?.route==='/session/'+paper.id&&
    paper.rows.some(a=>book[a.item.skill]?.firsts.some(r=>r.id===a.id&&r.confidence!=='guess'))
}
export function sessionGoal(book:Book,chosen?:Mode,last?:Journey,paper?:Submission):Mode{
  return chosen??(currentPlacement(book,last,paper)?'refresh':'build')
}

/** Preserve the scope of this submission. A skipped question, an unsure
 * response and a topic never offered say different things about coverage. */
export function reportGuide(rows:Attempt[],book:Book){
  const presented=new Set(keys(rows))
  const unsampled=skills.filter(s=>!presented.has(s.id))
  const tried=rows.filter(attempted),blank=rows.filter(r=>!attempted(r))
  const diagnostic=rows.some(a=>a.activity==='placement')
  const fresh=(a:Attempt)=>!diagnostic||book[a.item.skill]?.firsts.some(q=>q.id===a.id)
  const excluded=tried.filter(a=>!fresh(a))
  const guessed=rows.filter(a=>a.confidence==='guess'&&a.grade.correct)
  const unsure=blank.filter(a=>a.unsure&&a.grade.status==='unanswered')
  const skipped=blank.filter(a=>a.grade.status==='unanswered'&&!a.unsure)
  const invalid=blank.filter(a=>a.grade.status==='invalid')
  const certain=rows.filter(a=>a.confidence==='sure'&&missed(a))
  const repairs=keys([...certain,...rows.filter(missed)].filter(fresh))
  const showed=keys(tried.filter(a=>fresh(a)&&unaided(a)))
  const known=(id:string)=>showed.includes(id)||book[id]?.independent!==undefined
  const ready=skills.filter(s=>!known(s.id)&&s.prerequisites.every(known))
  // If a missed prerequisite explains why an advanced probe is hard, give
  // that prerequisite first. Merely skipping a question is never a miss.
  const foundations=(id:string):string=>{
    const earlier=skillFor(id)?.prerequisites.find(p=>repairs.includes(p))
    return earlier?foundations(earlier):id
  }
  const options=ready.filter(s=>!presented.has(s.id)&&s.prerequisites.some(p=>showed.includes(p)))
  // Strong placement can lead to an application with sampled foundations.
  // Avoid sending a learner straight back to the start of a completed check.
  if(showed.length>=6)options.sort((a,b)=>b.prerequisites.length-a.prerequisites.length||b.id.localeCompare(a.id))
  const next=options[0]
  const first=repairs[0]
  const guess=guessed.find(fresh)
  const recommended=first?foundations(first):guess?.item.skill??next?.id??ready.find(s=>!presented.has(s.id))?.id??ready[0]?.id??showed[0]??'01-01'
  const step=skillFor(recommended)??skills[0]
  const why=first?first!==recommended?
    'You missed a question that uses this idea as well as a check on the idea itself. Start here, then return to '+titleFor(first)+'.':
    certain.some(a=>fresh(a)&&a.item.skill===recommended)?'You marked this answer as certain. Compare your reasoning with the worked solution before you try a new case.':
    'Try the experiment behind a problem you missed. Explain the result before taking another check.':
    guess?'You got this answer right and marked it as a guess. Try another case to see whether the reasoning carries over.':
    next?'You answered correctly on '+next.prerequisites.filter(p=>showed.includes(p)).map(p=>'“'+titleFor(p)+'”').join(' and ')+'. Use that reasoning in “'+next.title+'”.':
    excluded.length>0&&excluded.length===tried.length?'There is no new placement evidence from this attempt. Choose another skill or try the practice set.':
    !tried.length?'There are no scored answers to guide placement. Choose a starting point or try this open lesson.':
    'This lesson connects to your current record. You can choose a different starting point at any time.'
  return {tried,blank,excluded,guessed,unsure,skipped,invalid,certain,repairs,unsampled,showed,step,why}
}
