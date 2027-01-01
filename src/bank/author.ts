import type { Answer, Apparatus, Base, Choice, Control, Field, Figure, Form, Item, Slot } from './types'
import { chapterSeconds, examProfile, isPracticeSlot, practiceProfile } from './blueprint'
import { printedNote } from './assessmentNotes'
import { issueBoundary } from './boundary'

type Body<T> = T extends Base ? Omit<T, keyof Base> : never
type Content = Pick<Base, 'stem'|'hints'|'solution'|'errors'|'key'>
type Settings = Partial<Pick<Base, 'assumptions'|'source'|'tools'|'difficulty'|'purpose'|'application'|'seconds'|'figure'|'version'|'setup'|'revision'>>
type Draft = Content & Body<Item> & Settings
type Distractor<T> = [response: T, clue: string, pattern?: string]
type Numeric = Settings & Partial<Field> & { also?: number[] }
export type Context = {
  b: boolean
  /** First entry on seed 0. Use the same sequence for all coupled data. */
  pick<T>(...entries: T[]): T
}
export type Family = (context: Context) => Draft
export type Book = { source: string; assumptions: string; families: Record<Slot, Family> }
export type Chapter = Record<string, Book>

export function book(source: string, assumptions: string, families: Book['families']): Book {
  return { source, assumptions, families }
}
/** A retake should still ask for a decision after the learner has
 * seen the first application. Both settings share one evidence family. The
 * original branch keeps its own signed/directional data variants. */
export function twoApplications(first: Family, next: Family, alternateVersion=2): Family {
  return context=> context.b
    ? {...next(context),version:alternateVersion,setup:'alternate'}
    : first({...context,b:context.pick(false,true)})
}
/** A second practice setup for an existing calculation. Keep each form's
 * first two seeds and all original three- or four-value sequences. Their
 * periods with this selector are 15 and 20, inside the bank's search bound. */
export function practiceRetake(first:Family,next:Family):Family {
  return context=>context.pick(false,false,true,false,true)
    ? {...next(context),version:2,setup:'alternate'}
    : first(context)
}
/** The cumulative forms draw complementary skills. Keep both original forms
 * on seed zero. On the next delivery keep the purpose, change the decision,
 * then return to the first setup with the other original conditions. */
export function examRetake(first:Family, next:Family):Family {
  return context=>context.pick(false,true)
    ? {...next(context),version:2,setup:'alternate'}
    : first({...context,b:context.pick(context.b,context.b,!context.b,!context.b)})
}
/** Three readings originally repeated every three seeds. A sign or direction
 * branch doubles the cycle. On paired exams the primary setup only appears
 * at even seeds and needs twelve to visit all six original records. Preserve
 * those first cycles, then give each direction a new reading. The sequence
 * still fits the scheduler's twenty consecutive seeds, from any start. */
export function laterRecord(pick:Context['pick'],when:'every'|'paired'):number{
  return when==='paired'
    ? pick(0,1,2,0,1,2,0,1,2,0,1,2,3,3,3,3,4,4,4,4)
    : pick(0,1,2,0,1,2,3,3,4,4)
}
/** Keep the first two seeds on both diagnostic forms. The same apparatus
 * and decision can then be tested with the direction of change reversed. */
export function diagnosticPair(opening:Family,contrast:Family):Family{
  return context=>context.pick(false,false,true,true)?contrast(context):opening(context)
}
export function fmt(n: number, digits=5) {
  if (!Number.isFinite(n)) throw new RangeError('Non-finite answer')
  return String(Number(n.toPrecision(digits)))
}
export function plot(x: string, y: string, points: [number,number][], alt: string): Figure {
  return {kind:'plot',x,y,points,alt}
}
export function table(headers: string[], rows: (string|number)[][], alt: string): Figure {
  return {kind:'table',headers,rows:rows.map(row=>row.map(String)),alt}
}
/** Older readers can display the measurements as a plain data table.
 * The drawing uses only the printed givens, never the expected answer. */
export function apparatus(name:Apparatus,rows:[string,number|string][],alt:string):Figure{
  return {kind:'table',headers:['Observation','Value'],rows:rows.map(row=>row.map(String)),alt,apparatus:name}
}
function field(label: string, unit: string, limits: Partial<Field>={}): Field {
  return {label,unit,abs:1e-8,rel:0.005,...limits}
}
function choices(labels: string[]) {
  return labels.map((label,i) => ({id:String(i),label}))
}
export function one(stem: string, right: string, wrong: Distractor<string>[], h1: string, h2: string, solution: string, options: Settings={}): Draft {
  return {kind:'single',stem,key:'0',choices:choices([right,...wrong.map(w=>w[0])]),
    errors:wrong.map(([,clue,pattern],i)=>({answer:String(i+1),clue,pattern})),
    hints:[h1,h2],solution,...options}
}
export function many(stem: string, right: string[], wrong: Distractor<string>[], h1: string, h2: string, solution: string, options: Settings={}): Draft {
  return {kind:'multi',stem,key:right.map((_,i)=>String(i)),choices:choices([...right,...wrong.map(w=>w[0])]),
    errors:wrong.map(([,clue,pattern],i)=>({answer:[String(right.length+i)],clue,pattern})),
    hints:[h1,h2],solution,...options}
}
type Arrow = [label:string, dx:number, dy:number]
type RequiredArrow = [...Arrow, omission:string]
function describeDirection(dx:number,dy:number) {
  const horizontal=dx>0?'right':'left'
  if(!dy)return horizontal
  if(!dx)return dy>0?'up':'down'
  const angle=Math.atan2(Math.abs(dy),Math.abs(dx))*180/Math.PI
  return fmt(angle)+'° '+(dy>0?'above':'below')+' the '+horizontal+'ward horizontal'
}
export function fbd(stem: string, body: string, right: RequiredArrow[], wrong: Distractor<Arrow>[], h1: string, h2: string, solution: string, options: Settings={}): Draft {
  const vectors = [...right,...wrong.map(w=>w[0])]
  return {kind:'fbd',body,stem,key:right.map((_,i)=>String(i)),
    omissions:Object.fromEntries(right.map((arrow,i)=>[String(i),arrow[3]])),
    choices:vectors.map(([name,dx,dy],i)=>({label:name+' ('+describeDirection(dx,dy)+')',dx,dy,id:String(i)})),
    errors:wrong.map(([,clue,pattern],i)=>({answer:[String(right.length+i)],clue,pattern})),
    hints:[h1,h2],solution,purpose:'model',...options}
}
export function calc(stem: string, unit: string, value: number, wrong: Distractor<number>[], h1: string, h2: string, solution: string, options: Numeric={}): Draft {
  const {label='Answer',abs=1e-8,rel=.005,min,max,also=[],...rest} = options
  // Six significant figures keep the displayed result legible. Grade against
  // the original calculation and test that every displayed key passes.
  return {kind:'number',stem,field:field(label,unit,{abs,rel,min,max}),key:fmt(value,6),values:[value,...also],
    errors:wrong.map(([n,clue,pattern])=>({answer:fmt(n,12),clue,pattern})),
    hints:[h1,h2],solution,purpose:'calculation',...rest}
}
export function vector(stem: string, fields: [label:string,unit:string,value:number,bounds?:Partial<Field>][], wrong: Distractor<number[]>[], h1: string, h2: string, solution: string, options: Settings={}): Draft {
  const values = fields.map(f=>f[2])
  return {kind:'vector',stem,fields:fields.map(([label,unit,,bounds])=>field(label,unit,bounds)),values,key:values.map(n=>fmt(n,6)),
    errors:wrong.map(([ns,clue,pattern])=>({answer:ns.map(n=>fmt(n,12)),clue,pattern})),
    hints:[h1,h2],solution,purpose:'calculation',...options}
}
export function sketch(stem: string, xLabel: string, xs: number[], yLabel: string, unit: string, values: number[], wrong: Distractor<number[]>[], h1: string, h2: string, solution: string, options: Settings & Pick<Field,'min'|'max'>={}): Draft {
  const {min,max,...rest}=options
  return {kind:'sketch',stem,xLabel,xs,field:field(yLabel,unit,{min,max}),values,key:values.map(n=>fmt(n,6)),
    errors:wrong.map(([ns,clue,pattern])=>({answer:ns.map(n=>fmt(n,12)),clue,pattern})),
    hints:[h1,h2],solution,purpose:'interpretation',...rest}
}
export function order(stem: string, steps: string[], mistake: string, h1: string, h2: string, solution: string, options: Settings={}): Draft {
  const key = steps.map((_,i)=>String(i))
  return {kind:'order',stem,choices:choices(steps),key,errors:[{answer:key.slice().reverse(),clue:mistake}],
    hints:[h1,h2],solution,purpose:'model',...options}
}
/** Two specific rows exchanged, with all other assignments intact. Record
 * the complete permutation so a different error on one row alone cannot
 * trigger a targeted clue. Row numbers refer to the authored order. */
type Swap=[first:number,second:number,clue:string,pattern?:string]
export function match(stem: string, pairs: [string,string][], mistake: string|Swap[], h1: string, h2: string, solution: string, options: Settings={}): Draft {
  const key = pairs.map((_,i)=>String(i))
  const swaps:Swap[]=typeof mistake==='string'?[[0,1,mistake]]:mistake
  const errors=swaps.map(([first,second,clue,pattern])=>{
    if(first===second||!key[first]||!key[second])throw RangeError('Choose two different rows in the matching task.')
    const answer=key.map((id,i)=>i===first?key[second]:i===second?key[first]:id)
    return pattern?{answer,clue,pattern}:{answer,clue}
  })
  return {kind:'match',stem,left:pairs.map(p=>p[0]),choices:choices(pairs.map(p=>p[1])),key,
    errors,
    hints:[h1,h2],solution,purpose:'interpretation',...options}
}
export function design(stem: string, simulator: string, params: number[], controls: Control[], key: number[], wrong: Distractor<number[]>[], h1: string, h2: string, solution: string, options: Settings={}): Draft {
  return {kind:'design',stem,simulator,params,controls,key:key.map(String),
    errors:wrong.map(([ns,clue,pattern])=>({answer:ns.map(String),clue,pattern})),
    hints:[h1,h2],solution,purpose:'model',...options}
}
export function slider(label: string, unit: string, min: number, max: number, step: number, initial: number): Control {
  return {label,unit,min,max,step,initial}
}

/** Deterministic display shuffling. The IDs shown in the document are independent
 * of authors' key order. This is formative assessment, not exam security. */
function arrange(draft: Draft, seed: number, id: string, form: Form) {
  if (!('choices' in draft)) return
  let x = seed >>> 0
  for (const c of id+form) x = (Math.imul(x,31)+c.charCodeAt(0))>>>0
  const list: Choice[] = draft.choices
  for (let i=list.length-1;i>0;i--) {
    x ^= x << 13
    x ^= x >>> 17
    x ^= x << 5
    const j = (x>>>0)%(i+1)
    const tmp = list[i]
    list[i] = list[j]
    list[j] = tmp
  }
  if ((draft.kind==='order' || draft.kind==='match') && list.every(({id},i)=>id===String(i))) {
    list.push(list.shift()!)
  }
  const map = new Map<string,string>()
  list.forEach((o,i)=>{
    const next = 'opt-'+(i+1)
    map.set(o.id,next)
    o.id = next
  })
  const remap = (answer: Answer) => Array.isArray(answer) ? answer.map(s=>map.get(s)!) : map.get(answer)!
  draft.key = remap(draft.key)
  if(draft.kind==='fbd'&&draft.omissions) {
    draft.omissions=Object.fromEntries(Object.entries(draft.omissions).map(([id,clue])=>[map.get(id)!,clue]))
  }
  for (const err of draft.errors) err.answer=remap(err.answer)
}

export function buildItem(chapter: Chapter, skill: string, slot: Slot, seed=0, form: Form='A', prerequisites: string[]=[]): Item {
  if (!Number.isSafeInteger(seed) || seed<0) throw new RangeError('Use a nonnegative integer seed.')
  if (form!=='A' && form!=='B') throw new RangeError('Unknown test form.')
  const book = chapter[skill]
  if (!book || !Object.hasOwn(chapter,skill) || !Object.hasOwn(book.families,slot)) throw new RangeError('Unknown item family.')
  const id = skill+'-'+slot
  const chapterTest = slot==='test1' || slot==='test2'
  const draft = book.families[slot]({
    b: chapterTest ? form==='B' : (seed%2===1)!==(form==='B'),
    pick: <T>(...entries:T[])=> entries[seed%entries.length],
  })
  arrange(draft,seed,id,form)
  const profile = slot==='exam' ? examProfile(skill) : isPracticeSlot(slot) ? practiceProfile(skill,slot) : undefined
  const difficulty = profile?.difficulty ?? (slot==='diagnostic' ? 1 : slot==='transfer' || slot==='test2' ? 3 : 2)
  const application = !['concept','diagnostic'].includes(slot)
  const seconds = profile?.seconds ?? (chapterTest ? chapterSeconds(skill,slot)
    : draft.kind==='design' || draft.kind==='sketch' ? 150 : draft.kind==='number' || draft.kind==='vector' ? 90 : 45)
  const item:Item = {
    id,skill,slot,version:1,seed,form,source:book.source,assumptions:book.assumptions,tools:['Scratch paper','Scientific calculator'],
    setup:chapterTest?(draft.figure?'data':'prose'):'primary',
    prerequisites,difficulty,purpose:'concept',application,seconds,...draft,
  }
  item.assumptions=printedNote(id,item.assumptions)
  issueBoundary(item)
  return item
}
