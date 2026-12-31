import {experiments,buildSequence} from '../course/experiments'
import {familiarOnly} from './transfer'
import {dayComparison} from './practice'
import type {PracticeSlot} from '../bank/blueprint'
import {skills,skillFor,titleFor,chapterFor} from '../course/catalog'
import {encounteredAt,gaps,ready,reviewList} from './study'
import type {Book,Journey,Mode,Submission} from './study'
import {currentPlacement,reportGuide} from './report'

export type DailyTask={
  kind:'recall'|'trial'|'quiz'|'mix'
  skills:string[]
  slots?:PracticeSlot[]
  why:string
  minutes:number
  status:''|'done'|'skipped'
  sheet:string
}
export type ShortChoice=''|'a'|'b'|'?'
export type Today={
  id:string
  created:number
  finished:number
  minutes:5|15|30
  goal:Mode
  tasks:DailyTask[]
  trial:{
    prediction:ShortChoice,opened:boolean,selected:number,seen:number[],interpret:boolean,note:string
    /** Absence preserves the original session, including its original row order. */
    edition?:2, follow?:{choice:ShortChoice,checked:boolean}, runs?:[string,string]
  }
}
export const todayKey=(id:string)=>'agenda:'+id
export const todayRoute=(id:string)=>'/today/session?plan='+id
export const ongoing=(agenda:Today)=>agenda.tasks.findIndex(step=>!step.status)
export function taskName(step:DailyTask){
  const content=titleFor(step.skills[0])
  switch(step.kind){
    case 'recall':return 'Recall · '+content
    case 'trial':return 'Investigate · '+chapterFor(step.skills[0]).machine
    case 'quiz':return 'Quiz · '+content
    case 'mix':return step.skills.length>1?'Mix two ideas':'Apply the idea'
  }
}
/** Only a finished comparison rotates the suggested experiment. Neither
 * this register nor a learner's choice of topic contributes to the grade. */
export function comparedTrials(plans:readonly Today[]){
  const latest=new Map<string,number>()
  for(const p of plans){
    const t=p.trial
    if(t.edition!==2||!t.prediction||!t.opened||!t.interpret||!t.seen.includes(0)||!t.seen.includes(1))continue
    const id=p.tasks.find(s=>s.kind==='trial'&&s.status==='done')?.skills[0]
    if(id&&skillFor(id))latest.set(id,Math.max(latest.get(id)??0,p.finished||p.created))
  }
  return latest
}
export type DayOptions={plans?:readonly Today[],experiment?:string}
export const suggestedRoute=(id:string)=>'/today#experiment-'+(skillFor(id)?.id??'auto')
export function selectedTrial(hash:string){
  return hash.startsWith('#experiment-')?skillFor(hash.slice('#experiment-'.length))?.id:undefined
}
export function planForReturn(back:string|null,id:string,get:(key:string)=>Today|undefined){
  if(!back||!/^\/today\/session\?plan=[a-zA-Z0-9_-]{8,90}$/.test(back))return ''
  const plan=get(todayKey(back.split('=')[1]))
  if(!plan?.finished||todayRoute(plan.id)!==back||ongoing(plan)>=0)return ''
  return plan.tasks.some(s=>s.kind==='trial'&&s.status==='done'&&s.skills[0]===id)?back:''
}
function focus(book:Book,goal:Mode,last:Journey|undefined,placement:Submission|undefined,options:DayOptions){
  const picked=skillFor(options.experiment??'')
  if(picked)return {id:picked.id,reason:experiments[picked.id]}
  // A saved exam has its own timer and rules. Never open an active test
  // automatically or expose its next item in an untimed session.
  const prior=last&&skillFor(last.id)
  const work=prior&&/^\/(lesson|lab|challenge|harder|watch)\//.test(last.route)
  if(work&&!ready(book,prior.id)){
    const prereq=gaps(book,prior.id).find(p=>book[p].repair)
    if(prereq&&goal!=='build')return {id:prereq,reason:'A recent miss here may explain where '+prior.title.toLowerCase()+' got difficult.'}
    return {id:prior.id,reason:'Test the idea you left open. Your original setup stays in place.'}
  }
  const compared=comparedTrials(options.plans??[])
  const misses=Object.values(book).filter(e=>e.repair&&(!compared.has(e.skill)||e.repair.at>compared.get(e.skill)!))
    .sort((a,b)=>b.repair!.at-a.repair!.at)
  if(goal==='refresh'&&currentPlacement(book,last,placement)){
    // Work arriving from another device can supersede the report. Keep
    // its recorded answers intact while planning from current evidence.
    const newer=misses.find(e=>e.repair!.confidence!=='guess'&&encounteredAt(e.repair!)>placement.at)
    if(newer)return {id:newer.skill,reason:'A more recent check turned up a difficulty here. Compare two runs before trying another problem.'}
    const live=placement.rows.filter(a=>{
      const e=book[a.item.skill]
      return !e||!ready(book,a.item.skill)||!!e.repair||!e.eligible.some(r=>encounteredAt(r)>placement.at)
    })
    const guide=reportGuide(live,book)
    if(guide.tried.length>guide.excluded.length&&(!ready(book,guide.step.id)||book[guide.step.id].repair)&&
      (compared.get(guide.step.id)??-Infinity)<placement.at)return {id:guide.step.id,reason:guide.why}
  }
  if(goal==='refresh'&&misses.length)return {id:misses[0].skill,reason:'Try the idea behind a recent miss on a machine before checking it again.'}
  const order=goal==='build'?buildSequence:skills.map(s=>s.id)
  const learning=order.filter(id=>!ready(book,id))
  const choices=learning.length?learning:order
  const fresh=choices.filter(id=>!compared.has(id))
  if(!fresh.length){
    const id=choices.toSorted((a,b)=>compared.get(a)!-compared.get(b)!)[0]
    return {id,reason:'This is the comparison you haven’t tried in the longest time. Predict the result before you look back.'}
  }
  if(goal==='build')return {id:fresh[0],reason:experiments[fresh[0]]}
  const linked=prior&&fresh.find(id=>skillFor(id)!.prerequisites.includes(prior.id)&&!gaps(book,id).length)
  if(linked)return {id:linked,reason:'Put '+prior.title.toLowerCase()+' to work in the next decision.'}
  const next=fresh.find(id=>!gaps(book,id).length)
  if(!next)return {id:fresh[0],reason:experiments[fresh[0]]}
  return {id:next,reason:ready(book,next)?'Try a different setup for a skill you’ve used on your own.':
    skillFor(next)!.prerequisites.length?'You’ve shown the skills this experiment builds on.':'Start with a measurement you can check by hand.'}
}
export function dayPlan(book:Book,duration:number,goal:Mode,last?:Journey,reminders=true,placement?:Submission,options:DayOptions={}){
  const minutes=duration===5?5:duration===30?30:15
  const main=focus(book,goal,last,placement,options)
  const due=reminders?reviewList(book,minutes===5?1:minutes===15?2:3):[]
  const entries:DailyTask[]=[]
  const add=(kind:DailyTask['kind'],skills:string[],minutes:number,why:string)=>{
    entries.push({kind,skills,minutes,why,sheet:'',status:''})
  }
  for(const e of due){
    add('recall',[e.skill],2,e.repair?'Check a recent miss without reopening the solution.':familiarOnly(e)?'Practice recall on a familiar setup. See Progress for further ways to test transfer.':e.needsApplication?
      'Try a different application of an idea you used at least a week ago.':'Choose the model from memory before seeing any hints.')
  }
  const older=Object.values(book).filter(e=>e.skill!==main.id&&e.last&&!due.includes(e))
    .sort((a,b)=>Number(!!b.repair)-Number(!!a.repair)||Number(b.skill.slice(0,2)===main.id.slice(0,2))-Number(a.skill.slice(0,2)===main.id.slice(0,2))||(a.last??0)-(b.last??0))
  const mix=minutes===5?undefined:dayComparison(main.id,older.map(e=>e.skill),minutes===30)
  const left=minutes-due.length*2-(minutes===30?8:0)-(mix?.minutes??0)
  add('trial',[main.id],left,main.reason)
  if(minutes===30)add('quiz',[main.id],8,'Try three short checks and a separate exit task. Answers save after each question.')
  if(mix)entries.push({kind:'mix',skills:mix.items.map(v=>v.skill),slots:mix.items.map(v=>v.slot),minutes:mix.minutes,why:mix.why,sheet:'',status:''})
  return entries
}
export function makeDay(id:string,tasks:DailyTask[],goal:Mode,created=Date.now()):Today{
  const total=tasks.reduce((v,t)=>v+t.minutes,0)
  if(total!==5&&total!==15&&total!==30)throw Error('Unknown duration')
  return {id,created,goal,minutes:total,finished:0,tasks,trial:{edition:2,prediction:'',opened:false,selected:0,seen:[],interpret:false,note:''}}
}
export function updateTask(plan:Today,i:number,patch:Partial<DailyTask>,now=Date.now()):Today{
  if(i!==ongoing(plan)||i<0)return plan
  const tasks=plan.tasks.map((t,j)=>j===i?{...t,...patch}:t)
  return {...plan,tasks,finished:tasks.every(t=>t.status)?now:0}
}
export function dayLink(plan:Today):Journey{
  const index=ongoing(plan)
  const step=plan.tasks[index]??plan.tasks.find(t=>t.kind==='trial')!
  return {id:step.skills[0],route:todayRoute(plan.id),name:plan.finished?'Session notes':taskName(step),
    detail:plan.finished?'See the decisions you made today.':step.why,
    minutes:index===-1?1:plan.tasks.slice(index).reduce((n,s)=>n+s.minutes,0)}
}

// A prior render can still dispatch a field change when another tab has
// already recorded the other run. Keep the latest fields and the original
// choices once disclosed, without writing stale values back from the form.
export function reviseTrial(base:Today,latest:Today,patch:Partial<Today['trial']>):Today{
  const current=latest.trial
  const i=ongoing(base)
  if(base.id!==latest.id||base.created!==latest.created||latest.finished||ongoing(latest)!==i
    ||latest.tasks[i]?.kind!=='trial'||current.edition!==base.trial.edition)return latest
  if(patch.prediction!==undefined&&current.opened)return latest
  if(patch.follow&&current.follow?.checked)return latest
  const trial={...current,...patch}
  if(patch.seen)trial.seen=[...new Set([...current.seen,...patch.seen])]
  if(patch.runs){
    const saved:[string,string]=[current.runs?.[0]??'',current.runs?.[1]??'']
    for(const j of [0,1] as const){
      const previous=base.trial.runs?.[j]??''
      if(saved[j]===previous&&patch.runs[j]!==previous)saved[j]=patch.runs[j]
    }
    trial.runs=saved
  }
  return {...latest,trial}
}
