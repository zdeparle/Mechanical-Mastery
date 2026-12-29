/**
 * Optional cross-row prompts. Use after analyze() has accepted all numeric cells.
 * These prompts do not correct a value, change the arithmetic or infer the cause of a discrepancy.
 */
import {protocolNote} from './protocol.js'
import {analyze,type Activity} from './analysis.js'

export function review(a:Activity,rows:number[][]) {
 const calculation=analyze(a,rows)
 const notes:string[]=[]
 const distinct=(i:number)=>new Set(rows.map(r=>r[i])).size
 if(a.origin==='simulation'&&distinct(0)!==a.size)
  notes.push('Two runs use the same setting. They can check transcription, but add no new test condition.')
 if(a.course==='calc3'){
  if(rows.some((r,i)=>r[1]!==i-2))notes.push('Check the column sequence from −2 through +2. Count empty columns too.')
  if(!rows.some(([n,x])=>n>0&&x<0)||!rows.some(([n,x])=>n>0&&x>0))notes.push('Use a pattern with at least one filled cell on each side of the centerline.')
 }
 if(a.course==='chemistry'){
  if(rows.some(([m,u])=>1000*m-u!==100000))notes.push('Check the mass basis. Every blend starts with the same 100 g of pure solvent.')
  if(distinct(1)!==a.size)notes.push('Use a different whole-gram addition in each blend.')
 }
 if(a.course==='materials'&&rows.reduce((s,[q])=>s+q,0)!==12)
  notes.push('Recount the map. The four rows together should contain twelve dark cells.')
 if(a.course==='statistics'&&(distinct(0)!==a.size||distinct(1)!==a.size))
  notes.push('Two requests have the same search count. Check that the four targets differ and the row stayed fixed.')
 if(a.course==='fluids'&&(!rows.some(r=>r[0]===50)||!rows.some(r=>r[0]<50)||!rows.some(r=>r[0]>50)))
  notes.push('Include the equal split and at least one setting on each side.')
 if(a.course==='thermo'&&(!rows.some(r=>r[0]===0)||!rows.some(r=>r[0]===100)))
  notes.push('Include both endpoints so the ledger covers zero and complete heat recovery.')
 if(a.course==='capstone1'&&rows.some(([n,shared])=>shared>n))
  notes.push('Count only the reported checks that were also used for tuning. That overlap cannot exceed the reported checks.')
 if(a.course==='fracture'&&rows.some(([first,last])=>first>last))
  notes.push('Check the numbered run. Its first cell cannot come after its last cell.')
 if(a.course==='robotics'&&rows.some(([first,last])=>first>=last))
  notes.push('Use an increasing angle interval for every sweep.')
 if(a.analysis==='bound'&&rows.some(r=>r[r.length-2]-r[r.length-1]<0))
  notes.push('Review the bracket. These spans and durations cannot be negative.')
 if(a.analysis==='screen'&&(!calculation.stats.positives||!calculation.stats.negatives))
  notes.push('Only one reference class is represented. Include both classes to test misses and false calls.')
 const suggestion=protocolNote(a.course,rows)
 if(suggestion&&!notes.includes(suggestion))notes.push(suggestion)
 return {calculation,notes}
}
