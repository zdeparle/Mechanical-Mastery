import {floorTime} from './testTime'
import {selectPractice,type PracticeBrief} from './practice'
import {isPracticeSlot} from '../bank/blueprint'
import {chapters,skills,skillFor,titleFor} from '../course/catalog'
import {getItem,grade,scenarioId,setupId,setupIds} from '../bank'
import {responseKey,sameResponse} from './exposure'
import {variationWindow as cycle} from '../bank/types'
import type {Answer,Item,Slot,Form,Grade} from '../bank/types'
import {attempted,exposed,reviewChoices,dayAt} from './study'
import type {Activity,Attempt,Book,Confidence,Encounter,Submission} from './study'
/** A transient preference for an existing case. The sheet saves the actual
 * generated Item, never the preference or a caller-supplied question. */
export type RecheckHint={seed:number,form:Form}
export type Request={skill:string,slot:Slot,form?:Form,alternatives?:Slot[],recheck?:RecheckHint}
export type Plan={kind:Activity,title:string,minutes:number,form:Form,items:Request[],timed:boolean,origin?:string,brief?:PracticeBrief,mystery?:boolean,returnTo?:string}
export type Response={
  item:Item,answer:Answer,confidence:Confidence,flag:boolean,unsure:boolean,
  hints:number,reveal:boolean,tries:number,graded:Attempt|null,first:Attempt|null,
  reasoning:string,notes:string,revision?:number
  /** Null means unseen on a new sheet. An absent field indicates an older draft. */
  presented?:Encounter|null
}
export type Sheet={
  id:string,version:2,title:string,kind:Activity,form:Form,
  started:number,deadline:number,observed?:number,origin:string,returnTo:string,
  index:number,review:boolean,finished:number,questions:Response[],brief?:PracticeBrief
}
export const testMode=(kind:Activity)=>kind==='chapter'||kind==='cumulative'
export const sealed=(kind:Activity)=>testMode(kind)||kind==='placement'
export const chapterPlan=(c:string,form:Form='A',timed=false,minutes=20):Plan=>{
  const ch=chapters.find(k=>k.id===c)
  if(!ch)throw RangeError('Unknown chapter')
  const pairs=ch.lessons.map(({id})=>(['test1','test2'] as Slot[]).map(slot=>({skill:id,slot})))
  return {kind:'chapter',title:'Chapter '+ch.id+' · '+ch.name,minutes,timed,form,
    items:[pairs[0][0],pairs[1][1],pairs[2][0],pairs[3][1],pairs[1][0],pairs[0][1],pairs[3][0],pairs[2][1]]}
}
export function examPlan(form:Form='A',timed=false,minutes=60):Plan{
  // Each pass visits every chapter once. Both forms split the four
  // reasoning categories evenly in each half. Estimated effort is 18:45
  // then 19:15 before review, with three then four stretch problems.
  const first=form==='A'?'111131313311':'224242422222'
  const order=[...first].map(n=>Number(n)-1)
  const items=[order,order.map(n=>(n+2)%4)].flatMap(round=>
    chapters.map((c,i)=>({skill:c.lessons[round[i]].id,slot:'exam' as const})))
  return {kind:'cumulative',title:'Cumulative exam',minutes,form,timed,items}
}
export function quizPlan(id:string):Plan{
  return {kind:'lesson',title:titleFor(id),minutes:8,form:'A',timed:false,
    items:(['concept','apply','debug','exit'] as Slot[]).map(slot=>({skill:id,slot}))}
}
export function recallPlan(id:string,book:Book,kind:'review'|'repair'='review',returnTo?:string):Plan{
  const e=book[id]
  const alternatives=reviewChoices(e)
  const slot=alternatives[0]
  const follow=slot==='apply'?'mixed':'apply'
  return {kind:kind==='repair'?kind:slot==='transfer'?'transfer':'review',title:kind==='repair'?'Check the repair':'From memory',minutes:kind==='repair'?4:2,form:'A',timed:false,
    items:kind==='repair'?[{skill:id,slot,alternatives},{skill:id,slot:follow,alternatives}]:[{skill:id,slot,alternatives}],returnTo}
}
export function mixPlan(book:Book,minutes:number,ids:string[]=[],level=0,mystery=false,now=Date.now(),only=false):Plan&{seconds:number,matched:number,brief:PracticeBrief}{
  let pool=[...new Set(ids.filter(id=>skillFor(id)))]
  if(mystery){
    const eligible=Object.values(book).filter(e=>e.independent!==undefined&&(!pool.length||pool.includes(e.skill))).map(e=>e.skill)
    if(!eligible.length)throw RangeError('Complete an independent skill first.')
    const start=Math.abs(Math.floor((dayAt(now)+3)/7))%eligible.length
    pool=[...eligible.slice(start),...eligible.slice(0,start)].slice(0,3)
  }
  const {requests,brief,seconds,matched}=selectPractice(book,minutes,pool,level,only)
  return {kind:'mix',title:mystery?'This week’s fault':pool.length===1?titleFor(pool[0]):'Mixed practice',
    minutes,form:'A',timed:false,mystery,brief,seconds,matched,items:mystery?requests.slice(0,3):requests}
}
// Each strand starts with a specific use of the skill. A clean response
// opens another subject. A miss checks an actual dependency if possible.
// Historical coverage breaks ties so a retake can reach other machinery.
const broad=['01-03','03-01','04-02','06-03','08-03','07-04','09-03','10-03','11-04','12-04','02-02','05-03']
const foundation=['01-01','01-02','03-01','02-01','03-02','04-01','05-01','09-01','10-01','12-01']
export const placementPlan=():Plan=>({kind:'placement',title:'Find a starting point',minutes:12,timed:false,form:'A',items:[{skill:broad[0],slot:'diagnostic'}]})
function diagnosticOrder(qs:Response[],history:Attempt[]){
  if(qs.length>=12)return []
  const diagnostics=history.filter(a=>a.item.slot==='diagnostic')
  const fresh=(q:Response)=>!duplicates(q.item,diagnostics)&&!familiarAnswer(q.item,diagnostics)
  const pass=(q:Response)=>!q.unsure&&q.confidence!=='guess'&&fresh(q)&&grade(q.item,q.answer).correct
  const wins=qs.filter(pass).length
  if(qs.length>=6&&(wins<=1||qs.length>=9&&wins<qs.length&&Math.abs(wins/qs.length-.5)>.18))return []
  const seen=new Set(qs.map(q=>q.item.skill))
  const chapters=new Set(qs.map(q=>q.item.skill.slice(0,2)))
  const visits=new Map<string,Set<string>>()
  for(const row of diagnostics){
    for(const category of [row.item.skill,row.item.skill.slice(0,2)]){
      const entries=visits.get(category)??new Set<string>()
      entries.add(row.question);visits.set(category,entries)
    }
  }
  const times=(s:string)=>visits.get(s)?.size??0
  const latest=qs.at(-1)
  const status=latest&&fresh(latest)?validate(latest).status:undefined
  const missed=status==='incorrect'||status==='partial'
  const dependencies=missed?latest!.item.prerequisites.filter(id=>!seen.has(id)):[]
  const breadth=!latest||pass(latest)||!status||status==='invalid'
  const path=breadth?broad:foundation
  const candidates=[...new Set([...path,...skills.map(s=>s.id)])].filter(id=>!seen.has(id)&&!dependencies.includes(id))
  candidates.sort((a,b)=>{
    const x=a.slice(0,2),y=b.slice(0,2)
    return (breadth?Number(chapters.has(x))-Number(chapters.has(y)):0)
      ||times(a)-times(b)||(breadth?times(x)-times(y):0)
  })
  return [...dependencies.sort((a,b)=>times(a)-times(b)),...candidates]
}
export const nextProbe=(qs:Response[],history:Attempt[]=[])=>diagnosticOrder(qs,history)[0] as string|undefined

/** When an entire diagnostic family is exhausted, try another skill. If all
 * are exhausted, the report explicitly separates the repeated responses. */
export async function diagnosticQuestion(qs:Response[],history:Attempt[]){
  let fallback:Item|undefined
  for(const skill of diagnosticOrder(qs,history)){
    const rows=history.filter(r=>r.item.skill===skill&&r.item.slot==='diagnostic')
    const item=await freshItem({skill,slot:'diagnostic'},rows,new Set(rows.map(r=>r.question)).size)
    if(!duplicates(item,rows)&&!familiarAnswer(item,rows))return item
    fallback??=item
  }
  return fallback
}
export const initialAnswer=(item:Item):Answer=>item.kind==='number'||item.kind==='single'?'':[]
export const response=(item:Item):Response=>({item,answer:initialAnswer(item),confidence:'',flag:false,unsure:false,hints:0,reveal:false,tries:0,graded:null,first:null,reasoning:'',notes:'',presented:null})
const encounter=(at:number):Encounter=>({at,day:dayAt(at)})
// An older draft may already have shown every question. Its start time is
// the safe lower bound. A newly generated variant has its own encounter.
export const firstEncounter=(s:Sheet,q:Response)=>q.presented??encounter(s.started)
export function present(sheet:Sheet,now:number):Sheet{
  // The review page includes every prompt, even the skipped ones.
  const visible=(q:Response,i:number)=>q.presented===null&&(sheet.review||sheet.index===i)
  if(!sheet.questions.some(visible))return sheet
  const presented=encounter(now)
  return {...sheet,questions:sheet.questions.map((q,i)=>visible(q,i)?{...q,presented}:q)}
}
// An issued problem retains its identity through edits, hints and retries.
export const questionId=(s:Sheet,i=s.index)=>{
  const revision=s.questions[i].revision??0
  return s.id+'-'+i+(revision?'-v'+revision:'')
}
export const hasResponse=(q:Response)=>q.unsure||!!(Array.isArray(q.answer)?q.answer.some(v=>v.trim()):q.answer.trim())
export const validate=(q:Response):Grade=>grade(q.item,q.unsure?initialAnswer(q.item):q.answer)
export function duplicates(item:Item,history:Attempt[]){
  return history.some(a=>a.item.id===item.id&&(attempted(a)||a.hints||a.reveal)&&scenarioId(a.item)===scenarioId(item))
}
const learningSlot=(slot:Slot)=>isPracticeSlot(slot)||slot==='transfer'

export function familiarAnswer(item:Item,history:readonly Attempt[]){
  return history.some(row=>exposed(row)&&sameResponse(row.item,item))
}

/** The forward wrench problem labels the angle. The inverse problem
 * accepts that angle or its supplement. Never use a labeled given as
 * the next independent answer, in either order on a mixed sheet. */
function repeatsWrenchAngle(candidate:Item,pool:readonly Item[]){
  if(candidate.id!=='04-01-apply'&&candidate.id!=='04-01-debug')return false
  return pool.some(earlier=>{
    if(earlier.id===candidate.id||earlier.skill!=='04-01')return false
    const [forward,inverse]=candidate.slot==='apply'?[candidate,earlier]:[earlier,candidate]
    return forward.id==='04-01-apply'&&forward.figure?.kind==='wrench'&&
      inverse.id==='04-01-debug'&&grade(inverse,String(forward.figure.angle)).correct
  })
}

/** Used for both preview and delivery, with the current history at issue
 * time. An older saved answer, hint or solution may have just arrived. */
export function canPreferRecheck(item:Item,history:readonly Attempt[],pool:readonly Item[]=[]){
  if(!learningSlot(item.slot)||pool.some(p=>p.id===item.id)||repeatsWrenchAngle(item,pool))return false
  const setup=setupId(item),scenario=scenarioId(item)
  for(const row of history){
    if(row.item.id!==item.id||!exposed(row))continue
    if(scenarioId(row.item)===scenario)return false
    if(setupId(row.item)!==setup)continue
    if(row.hints||row.reveal||sameResponse(row.item,item))return false
    // A targeted seed has a stricter condition than earned credit. Avoid
    // steering toward even a nearby calculation that accepts the old key
    // within tolerance or a design that allows the previous settings.
    if(row.item.kind===item.kind&&!('choices' in item)&&grade(item,row.item.key).correct)return false
  }
  return true
}
export async function freshItem(spec:Request,history:Attempt[],start=0,strictForm=false,pool:readonly Item[]=[]){
  const rows=history.filter(a=>a.item.skill===spec.skill&&a.item.slot===spec.slot)
  const used=new Map<string,number>(),setups=new Set<string>(),responses=new Set<string>()
  for(const a of rows){
    if(!attempted(a)&&!a.hints&&!a.reveal)continue
    const key=scenarioId(a.item)
    const response=responseKey(a.item)
    if(response)responses.add(response)
    setups.add(setupId(a.item))
    used.set(key,Math.max(used.get(key)??0,a.at))
  }
  const form=spec.form??'A'
  // The authoring audit bounds each complete seed cycle at twenty. Keep a
  // fixed test form, and search both forms for ordinary learning activities.
  const forms:Form[]=strictForm?[form]:[form,form==='A'?'B':'A']
  const preferSetup=!strictForm&&setupIds(spec.skill,spec.slot).some(k=>!setups.has(k))
  let unused:Item|undefined,familiar:Item|undefined,oldest:Item|undefined,stamp=Infinity
  for(const f of forms)for(let j=0;j<cycle;j++){
    const item=await getItem(spec.skill,spec.slot,start+j,f)
    if(repeatsWrenchAngle(item,pool))continue
    const seen=used.get(scenarioId(item))
    if(seen===undefined){
      const response=responses.size?responseKey(item):undefined
      if(response&&responses.has(response)){
        familiar??=item
        continue
      }
      if(!preferSetup||!setups.has(setupId(item)))return item
      unused??=item
      continue
    }
    if(seen<stamp){oldest=item;stamp=seen}
  }
  // Exhausted pools return the least recently seen case. The evidence
  // calculation will continue to treat it as practice.
  if(unused)return unused
  if(familiar)return familiar
  if(!oldest)throw RangeError('No cases available for this question.')
  return oldest
}
export async function assemble(plan:Plan,history:Attempt[],id:string,now=Date.now()){
  const sealedTest=testMode(plan.kind)
  const base=plan.mystery?Math.abs(Math.floor((dayAt(now)+3)/7)):0
  const pool:Item[]=[]
  const make=async(spec:Request)=>{
    const prior=history.filter(h=>h.item.skill===spec.skill)
    if(plan.kind==='repair'){
      if(!learningSlot(spec.slot))throw RangeError('Use practice or application questions for a repair.')
      const preferred=spec.recheck
      if(preferred&&Number.isSafeInteger(preferred.seed)&&preferred.seed>=0&&preferred.seed<cycle&&
        (preferred.form==='A'||preferred.form==='B')){
        const candidate=await getItem(spec.skill,spec.slot,preferred.seed,preferred.form)
        if(canPreferRecheck(candidate,prior,pool))return candidate
      }
    }
    if(plan.kind==='placement'&&pool.length===0){
      const opening=await diagnosticQuestion([],history)
      if(opening)return opening
    }
    // A revealed skip, its explanation and any retries are one issuance.
    const seed=base||new Set(prior.filter(h=>h.item.slot===spec.slot&&h.item.form===plan.form).map(h=>h.question)).size
    const item=await freshItem({...spec,form:plan.form},prior,seed,sealedTest,pool)
    const used=pool.filter(q=>q.skill===spec.skill).map(q=>q.slot)
    // A depleted family cannot advance a recall. Search the other scheduled
    // practice families before falling back to a clearly labelled repeat.
    if(spec.alternatives&&['review','repair','transfer'].includes(plan.kind)&&(used.includes(item.slot)||duplicates(item,prior)||familiarAnswer(item,prior))){
      let repeat:Item|undefined
      for(const slot of spec.alternatives){
        if(slot===item.slot||used.includes(slot)||!learningSlot(slot))continue
        const other=await freshItem({skill:spec.skill,slot},prior,0,false,pool)
        if(!duplicates(other,prior)&&!familiarAnswer(other,prior))return other
        repeat??=other
      }
      if(used.includes(item.slot)&&repeat)return repeat
    }
    return item
  }
  for(const spec of plan.items){
    const item=await make(spec)
    if(pool.some(i=>i.id===item.id))throw RangeError('A problem family appears twice in this set.')
    pool.push(item)
  }
  if(plan.kind==='mix'){
    if(!pool.length||pool.length>24||pool.some(i=>!isPracticeSlot(i.slot)))throw RangeError('Invalid practice set.')
    if(plan.brief&&pool.reduce((n,item)=>n+item.seconds,0)>plan.minutes*60)throw RangeError('Practice set exceeds budget.')
  }
  // Only JSON values cross tabs, offline caches or the account boundary.
  const sheet:Sheet={id,version:2,title:plan.title,kind:plan.kind,form:plan.form,started:now,deadline:plan.timed?now+plan.minutes*60000:0,origin:plan.origin??'',brief:plan.brief,returnTo:plan.returnTo??'',index:0,review:false,finished:0,questions:pool.map(response)}
  return JSON.parse(JSON.stringify(present(sheet,now))) as Sheet
}
export const expired=(sheet:Sheet,now:number)=>!!sheet.deadline&&floorTime(sheet,now)>=sheet.deadline
export const secondsLeft=(sheet:Sheet,now:number)=>Math.max(0,Math.ceil((sheet.deadline-floorTime(sheet,now))/1000))
export function score(rows:Attempt[]){
  return {points:rows.reduce((n,r)=>n+r.grade.score,0),total:rows.length,
    correct:rows.filter(r=>r.grade.correct).length,partial:rows.filter(r=>r.grade.status==='partial').length,
    missed:rows.filter(r=>r.grade.status==='incorrect').length,empty:rows.filter(r=>['invalid','unanswered'].includes(r.grade.status)).length,
    supported:rows.filter(r=>!!r.hints||r.reveal||r.try>1).length,certainMiss:rows.filter(r=>r.confidence==='sure'&&attempted(r)&&!r.grade.correct).length}
}
export function finish(sheet:Sheet,session:string,now:number):Submission{
  const late=expired(sheet,now)
  const at=late?sheet.deadline:floorTime(sheet,now)
  const rows=sheet.questions.map((q,i):Attempt=>{
    const x=sheet.id+'-'+i
    // Expiry may hand in a paper that never reached its last questions.
    const presented=q.presented||hasResponse(q)?firstEncounter(sheet,q):undefined
    return {id:x,question:x,session,at,day:dayAt(at),presented,activity:sheet.kind,item:q.item,
      answer:q.unsure?initialAnswer(q.item):q.answer,confidence:q.unsure?'guess':q.confidence,unsure:q.unsure,grade:validate(q),hints:0,reveal:false,try:1}
  })
  return JSON.parse(JSON.stringify({id:sheet.id,at,rows,title:sheet.title,kind:sheet.kind,form:sheet.form,
    timed:!!sheet.deadline,limitSeconds:sheet.deadline?Math.round((sheet.deadline-sheet.started)/1000):undefined,reason:late?'expired':'submitted',seconds:Math.max(0,Math.round((at-sheet.started)/1000))})) as Submission
}
