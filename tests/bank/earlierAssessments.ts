import {createHash} from 'node:crypto'
import {buildItem,type Form,type Item} from '../../src/bank'
import {previousNote} from '../../src/bank/assessmentNotes'
import type {Chapter,Family} from '../../src/bank/author'
import one from '../../src/bank/ch01'
import three from '../../src/bank/ch03'
import five from '../../src/bank/ch05'
import six from '../../src/bank/ch06'
import seven from '../../src/bank/ch07'
import nine from '../../src/bank/ch09'
import ten from '../../src/bank/ch10'
import eleven from '../../src/bank/ch11'
import twelve,{clearanceV1} from '../../src/bank/ch12'
import {prerequisites} from '../../src/course/catalog'

const books:Chapter={...one,...three,...five,...six,...seven,...nine,...ten,...eleven,...twelve}
type Task={skill:string,slot:'diagnostic'|'exam',cycle:number,original:number,total:number}
function diagnostic(skill:string,cycle=2):Task{
  return {skill,slot:'diagnostic',cycle,original:cycle,total:cycle+2}
}
function exam(skill:string,cycle=6):Task{
  return {skill,slot:'exam',cycle,original:cycle===12?9:cycle,total:cycle===12?15:cycle===6?10:5}
}
export const changedTasks=[
  diagnostic('01-02'),exam('01-02',12),exam('03-03',12),
  diagnostic('05-01'),exam('05-02'),diagnostic('05-03'),exam('06-01'),
  diagnostic('07-02'),exam('07-02'),exam('07-03'),diagnostic('09-02',3),
  diagnostic('09-03'),exam('09-04'),exam('10-01',3),diagnostic('10-02'),exam('11-03',12),
  diagnostic('11-04'),diagnostic('12-01',3),
]
export const forms=['A','B'] as const
export const savedSeeds=[...Array.from({length:21},(_,i)=>i),259,12762,811631,2147483647]

// The first cycle remains available. Reuse its original data selection but
// shuffle at the issued seed, including the shuffled IDs on error records.
// This fixture is test-only. The app reads stored questions verbatim.
export function earlierQuestion({skill,slot,cycle}:Task,seed:number,form:Form){
  const book=books[skill]
  const author=skill==='12-01'?clearanceV1:book.families[slot]
  const original:Family=context=>author({...context,pick:<T>(...values:T[])=>values[seed%cycle%values.length]})
  const old={[skill]:{...book,families:{...book.families,[slot]:original}}}
  const q=buildItem(old,skill,slot,seed,form,prerequisites(skill))
  q.assumptions=previousNote(q.id,q.assumptions)
  if(q.id==='07-03-exam')q.stem=q.stem.replace('A replacement tool','A heavier tool')
  if(q.id==='09-04-exam'&&q.setup==='alternate')q.solution=q.solution.replace(
    'Their positive sum agrees with an irreversible cycle. The measured 40% efficiency is below the reversible upper limit of 50%. These two law checks cannot establish the performance of a particular machine.',
    'Their positive sum permits an irreversible engine.')
  return q
}

// The reference digests came from the prior source, independently of the
// reconstruction above. Citation and prerequisite edits cannot change them.
export function fingerprint(items:Item[]){
  const records=items.map(({source,tools,prerequisites,...shown})=>shown)
  return createHash('sha256').update(JSON.stringify(records)).digest('hex')
}
