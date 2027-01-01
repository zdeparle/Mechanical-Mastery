import type {Vault} from '../../core/vault'
import {href} from '../catalog'
import {workbookKey} from '../mark'
import type {Application} from './check'

export type FormulaRow=Pick<Application,'course'|'week'|'title'|'edition'>&{
  read:()=>Promise<Application>
}
type Location=Pick<FormulaRow,'course'|'week'|'edition'>
type Part='input'|'notes'|'hint'|'solution'|'first'|'last'
type Readable=Pick<Vault,'entry'|'get'>
export type Response={entry:string,correct:boolean,guided:boolean}
export const formulaKey=(q:Location,part:Part)=>workbookKey(q.course,q.week,'formula-'+q.edition+'-'+part)
export const formulaPath=(q:Pick<Location,'course'|'week'>)=>href(q.course,q.week)+'#derive'

export function checkIn(db:Pick<Vault,'get'|'put'>,q:Location,entry:string,correct:boolean){
  const key=(part:Part)=>formulaKey(q,part)
  const first=db.get<Response>(key('first'))
  const guided=!!(db.get(key('hint'))||db.get(key('solution')))
  const answer:Response={entry,correct,guided}
  if(!first&&!db.put(key('first'),answer))return false
  // A fixed first entry can be delivered before or after the mutable copy.
  return db.put(key('last'),answer)
}
export function formulaProgress(db:Readable,q:FormulaRow){
  const key=(p:Part)=>formulaKey(q,p)
  const first=db.entry<Response>(key('first'))
  const checked=db.entry<Response>(key('last'))
  const last=checked?.value&&(!first?.value||checked.at>=first.at)?checked:first
  const input=db.entry<string>(key('input'))
  const notes=db.entry<string>(key('notes'))
  const hint=db.entry<boolean>(key('hint'))
  const solution=db.entry<boolean>(key('solution'))
  const at=Math.max(...[first,checked,input,notes,hint,solution].map(e=>
    e?.value&&(typeof e.value!=='string'||e.value.trim())?e.at:-1))
  const editing=!!input&&input.value!==null&&(last?.value?input.value!==last.value.entry:!!input.value.trim())
  const seenHelp=!!(hint?.value||solution?.value)
  // The saved support and the immutable first answer can synchronize in
  // either order. Opening a solution after checking does not change a mark.
  const guided=!!first?.value&&(first.value.guided||[hint,solution].some(h=>h?.value&&h.at<=first.at))
  const independent=!!first?.value?.correct&&!guided
  const revisit=first?.value?!independent:seenHelp
  const label=first?.value?guided?'First check with help':
    independent?'Correct on first check':'First check missed':
    seenHelp?'Help opened':editing?'Formula draft':notes?.value?.trim()?'Working notes saved':'Untried'
  return {title:q.title,path:formulaPath(q),at,checkedAt:last?.value?last.at:-1,editing,seenHelp,independent,revisit,
    submitted:!!first?.value,correct:!!last?.value?.correct,corrected:!!first?.value&&!first.value.correct&&!!last?.value?.correct,label}
}
