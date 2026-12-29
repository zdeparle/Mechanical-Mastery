import {chapters,skills,skillFor,titleFor} from '../course/catalog'
import {getItem,grade,scenarioId,setupId,setupIds} from '../bank'
import type {Answer,Item,Slot,Form,Grade} from '../bank/types'
import {attempted,reviewChoices,dayAt} from './study'
import type {Activity,Attempt,Book,Confidence,Submission} from './study'
export type Request={skill:string,slot:Slot,form?:Form,alternatives?:Slot[]}
export type Plan={kind:Activity,title:string,minutes:number,form:Form,items:Request[],timed:boolean,origin?:string,level?:number,mystery?:boolean,returnTo?:string}
export type Response={
  item:Item,answer:Answer,confidence:Confidence,flag:boolean,unsure:boolean,
  hints:number,reveal:boolean,tries:number,graded:Attempt|null,first:Attempt|null,
  reasoning:string,notes:string,revision?:number
}
export type Sheet={
  id:string,version:2,title:string,kind:Activity,form:Form,
  started:number,deadline:number,origin:string,returnTo:string,
  index:number,review:boolean,finished:number,questions:Response[]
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
  // Separate coverage on each form. Neither pool is exposed to the practice scheduler.
  const ids=form==='A'?[0,2]:[1,3]
  return {kind:'cumulative',title:'Cumulative exam',minutes,form,timed,
    items:ids.flatMap(n=>chapters.map(c=>({skill:c.lessons[n].id,slot:'exam' as const})))}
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
export function mixPlan(book:Book,minutes:number,ids:string[]=[],level=0,mystery=false,now=Date.now()):Plan{
  const explicit=ids.filter(id=>skillFor(id))
  const practiced=Object.values(book).filter(e=>mystery?e.independent!==undefined:e.last)
    .sort((a,b)=>Number(b.due)-Number(a.due)||Number(!!b.repair)-Number(!!a.repair)||(a.last??0)-(b.last??0))
  const pool=explicit.length?explicit:practiced.length?practiced.map(e=>e.skill):['01-01','01-02','01-03','01-04']
  if(mystery&&!practiced.length)throw RangeError('Complete an independent skill first.')
  const week=Math.floor((dayAt(now)+3)/7)
  const start=mystery?Math.abs(week)%pool.length:0
  const length=mystery?Math.min(3,pool.length):Math.min(Math.max(2,Math.ceil(minutes/2)),5*pool.length)
  const seq:Slot[]=mystery?['debug','mixed','apply']:['mixed','apply','debug','concept','exit']
  const items=Array.from({length},(_,i)=>({skill:pool[(start+i)%pool.length],slot:seq[(Math.floor(i/pool.length)+(i%pool.length)%seq.length)%seq.length]}))
  return {kind:'mix',title:mystery?'This week’s fault':explicit.length===1?titleFor(explicit[0]):'Mixed practice',minutes,form:'A',timed:false,level,mystery,items}
}
// The online diagnostic visits an untested prerequisite after a miss and a new
// application after success. It never promotes an unobserved prerequisite.
export const placementPlan=():Plan=>({kind:'placement',title:'Find a starting point',minutes:12,timed:false,form:'A',items:[{skill:'01-03',slot:'diagnostic'}]})
export function nextProbe(qs:Response[]):string|undefined{
  const seen=qs.map(q=>q.item.skill)
  const last=qs.at(-1)!
  const pass=(q:Response)=>!q.unsure&&q.confidence!=='guess'&&grade(q.item,q.answer).correct
  const wins=qs.filter(pass).length
  if(qs.length>=12||qs.length>=6&&(wins<=1||wins===qs.length&&wins>=9||qs.length>=9&&Math.abs(wins/qs.length-.5)>.18))return
  const passed=pass(last)
  const direct=passed?skills.filter(s=>s.prerequisites.includes(last.item.skill)).map(s=>s.id):last.item.prerequisites
  const path=passed?['04-02','06-03','08-03','07-04','10-03','09-03','11-04','12-04','02-02','05-03']:
    ['01-01','01-02','03-01','02-01','03-02','04-01','05-01','09-01','10-01','12-01']
  const prior=(id:string)=>seen.some(v=>v.slice(0,2)===id.slice(0,2))
  const probe=passed&&qs.length%2===0?path.filter(id=>!prior(id)):[]
  return [...probe,...direct,...path,...skills.map(s=>s.id)].find(id=>!seen.includes(id))
}
export const initialAnswer=(item:Item):Answer=>item.kind==='number'||item.kind==='single'?'':[]
export const response=(item:Item):Response=>({item,answer:initialAnswer(item),confidence:'',flag:false,unsure:false,hints:0,reveal:false,tries:0,graded:null,first:null,reasoning:'',notes:''})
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
export async function freshItem(spec:Request,history:Attempt[],start=0,strictForm=false){
  const rows=history.filter(a=>a.item.skill===spec.skill&&a.item.slot===spec.slot)
  const used=new Map<string,number>(),setups=new Set<string>()
  for(const a of rows){
    if(!attempted(a)&&!a.hints&&!a.reveal)continue
    const key=scenarioId(a.item)
    setups.add(setupId(a.item))
    used.set(key,Math.max(used.get(key)??0,a.at))
  }
  const form=spec.form??'A'
  // The authoring audit bounds each complete seed cycle at twenty. Keep a
  // fixed test form, and search both forms for ordinary learning activities.
  const forms:Form[]=strictForm?[form]:[form,form==='A'?'B':'A']
  const preferSetup=!strictForm&&setupIds(spec.skill,spec.slot).some(k=>!setups.has(k))
  let unused:Item|undefined,oldest:Item|undefined,stamp=Infinity
  for(const f of forms)for(let j=0;j<20;j++){
    const item=await getItem(spec.skill,spec.slot,start+j,f)
    const seen=used.get(scenarioId(item))
    if(seen===undefined){
      if(!preferSetup||!setups.has(setupId(item)))return item
      unused??=item
      continue
    }
    if(seen<stamp){oldest=item;stamp=seen}
  }
  // Exhausted pools return the least recently seen case. The evidence
  // calculation will continue to treat it as practice.
  if(unused)return unused
  if(!oldest)throw RangeError('No cases available for this question.')
  return oldest
}
export async function assemble(plan:Plan,history:Attempt[],id:string,now=Date.now()){
  const sealedTest=testMode(plan.kind)
  const base=plan.mystery?Math.abs(Math.floor((dayAt(now)+3)/7)):0
  const pool:Item[]=[]
  const make=async(spec:Request)=>{
    const prior=history.filter(h=>h.item.skill===spec.skill)
    const seed=base||prior.filter(h=>h.item.slot===spec.slot&&h.item.form===plan.form).length
    const item=await freshItem({...spec,form:plan.form},prior,seed,sealedTest)
    const used=pool.filter(q=>q.skill===spec.skill).map(q=>q.slot)
    // A depleted family cannot advance a recall. Search the other scheduled
    // practice families before falling back to a clearly labelled repeat.
    if(spec.alternatives&&['review','repair','transfer'].includes(plan.kind)&&(used.includes(item.slot)||duplicates(item,prior))){
      for(const slot of spec.alternatives){
        if(slot===item.slot||used.includes(slot)||!['concept','apply','debug','mixed','exit','transfer'].includes(slot))continue
        const other=await freshItem({skill:spec.skill,slot},prior)
        if(!duplicates(other,prior))return other
      }
    }
    if(plan.kind!=='mix'||((!plan.level||item.difficulty===plan.level)&&!used.includes(item.slot)))return item
    const candidates=await Promise.all((['mixed','concept','debug','apply','exit'] as Slot[]).filter(s=>s!==spec.slot).map(slot=>freshItem({skill:spec.skill,slot},prior,seed)))
    const options=[item,...candidates].filter(candidate=>!used.includes(candidate.slot))
    const distance=(x:Item)=>plan.level?Math.abs(x.difficulty-plan.level):0
    return options.sort((a,b)=>distance(a)-distance(b))[0]??item
  }
  for(const spec of plan.items){
    let item=await make(spec)
    if(pool.some(i=>i.id===item.id)){
      const other=(['mixed','concept','debug','apply','exit'] as Slot[]).find(s=>!pool.some(i=>i.skill===spec.skill&&i.slot===s))
      if(other)item=await freshItem({skill:spec.skill,slot:other},history,base)
    }
    pool.push(item)
  }
  // Only JSON values cross tabs, offline caches or the account boundary.
  const sheet:Sheet={id,version:2,title:plan.title,kind:plan.kind,form:plan.form,started:now,deadline:plan.timed?now+plan.minutes*60000:0,origin:plan.origin??'',returnTo:plan.returnTo??'',index:0,review:false,finished:0,questions:pool.map(response)}
  return JSON.parse(JSON.stringify(sheet)) as Sheet
}
export const expired=(sheet:Sheet,now:number)=>!!sheet.deadline&&now>=sheet.deadline
export const secondsLeft=(sheet:Sheet,now:number)=>Math.max(0,Math.ceil((sheet.deadline-now)/1000))
export function score(rows:Attempt[]){
  return {points:rows.reduce((n,r)=>n+r.grade.score,0),total:rows.length,
    correct:rows.filter(r=>r.grade.correct).length,partial:rows.filter(r=>r.grade.status==='partial').length,
    missed:rows.filter(r=>r.grade.status==='incorrect').length,empty:rows.filter(r=>['invalid','unanswered'].includes(r.grade.status)).length,
    supported:rows.filter(r=>!!r.hints||r.reveal||r.try>1).length,certainMiss:rows.filter(r=>r.confidence==='sure'&&attempted(r)&&!r.grade.correct).length}
}
export function finish(sheet:Sheet,session:string,now:number):Submission{
  const late=expired(sheet,now)
  const at=late?sheet.deadline:now
  const rows=sheet.questions.map((q,i):Attempt=>{
    const x=sheet.id+'-'+i
    return {id:x,question:x,session,at,day:dayAt(at),activity:sheet.kind,item:q.item,
      answer:q.unsure?initialAnswer(q.item):q.answer,confidence:q.unsure?'guess':q.confidence,unsure:q.unsure,grade:validate(q),hints:0,reveal:false,try:1}
  })
  return JSON.parse(JSON.stringify({id:sheet.id,at,rows,title:sheet.title,kind:sheet.kind,form:sheet.form,
    timed:!!sheet.deadline,reason:late?'expired':'submitted',seconds:Math.max(0,Math.round((at-sheet.started)/1000))})) as Submission
}
