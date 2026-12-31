import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {ArrowRight,Check} from 'lucide-react'
import {Link,digits,go,useRoute,shortDate} from '../core/route'
import {useVault,vault} from '../core/vault'
import {useBook,useJourney,see} from '../core/shelf'
import {dayLink,ongoing,taskName,todayKey,todayRoute,updateTask,reviseTrial} from '../core/daily'
import type {Today,DailyTask} from '../core/daily'
import {recallPlan,quizPlan,type Plan} from '../core/sheets'
import {openDaySheet,taskSheet} from '../core/daySheet'
import {readingFor,type ReadingRow} from '../course/reading'
import type {LessonRecord} from '../course/book'
import {titleFor,chapterFor} from '../course/catalog'
import {Action,Back,Fold,Tag,saveRun} from '../ui/base'
import {WithLesson} from '../ui/load'
import {ModelNote} from '../ui/rig'
import {blank,Pick,label,Example} from './Lesson'
import {ShortSession,ShortRecap} from './ShortSession'
import './learn.css'

function amend(plan:Today,edit:(current:Today)=>Today){
  const key=todayKey(plan.id)
  const latest=vault.get<Today>(key)
  if(!latest||latest.finished||ongoing(plan)!==ongoing(latest)||latest.created!==plan.created)return
  const next=edit(latest)
  if(next!==latest)vault.put(key,next)
}
function complete(plan:Today,status:DailyTask['status']){
  amend(plan,latest=>updateTask(latest,ongoing(plan),{status}))
}
const line=({value,digits:places,unit}:ReadingRow['readings'][number])=>digits(value,places)+(unit?' '+unit:'')
function Decision({plan,lesson}:{plan:Today,lesson:LessonRecord}){
  const trial=plan.trial,g=lesson.guide!,r=lesson.rig
  const cases=readingFor(r)
  const selected=cases.rows[trial.selected]??cases.rows[0]
  const shown=cases.rows.filter((_,i)=>trial.seen.includes(i))
  const [saved,report]=useState('')
  const set=(v:Partial<Today['trial']>)=>amend(plan,latest=>reviseTrial(plan,latest,v))
  if(trial.edition===2)return <ShortSession plan={plan} lesson={lesson} set={set} complete={()=>complete(plan,'done')} last={ongoing(plan)===plan.tasks.length-1}/>
  const expose=(i:number)=>{
    see(lesson.id,'investigated')
    set({opened:true,selected:i,seen:[...new Set([...trial.seen,i])]})
    report('')
  }
  const keep=()=>{
    const id=saveRun(r.id,r.title+' · '+selected.label,selected.inputs,{time:selected.fraction,note:trial.note,route:todayRoute(plan.id)})
    report(id)
  }
  return <section className="split guide">
    <div className="stack">
      <h2>{lesson.title}</h2>
      <p className="lead">{g.encounter}</p>
      {!trial.opened?<><Pick data={g.prediction} value={{...blank,answer:trial.prediction}} predict
        set={answer=>set({prediction:answer.answer as Today['trial']['prediction']})}/>
        <button disabled={!trial.prediction} className="primary" onClick={()=>expose(0)}>Run the first case <ArrowRight size={18}/></button></>:<>
        <div className="inkline stack-tight"><b>{g.prediction.prompt}</b><p>You chose “{label(g.prediction,trial.prediction)}”.</p></div>
        {trial.interpret&&<div className="stack-tight"><p>{g.prediction.why}</p>
          <Fold title="Check the assumptions"><ModelNote r={r} links={false}/></Fold>
          {plan.minutes>5&&<Fold title="Work an example"><Example guide={g} plate={lesson.plates?.example}/></Fold>}</div>}
      </>}
    </div>
    {trial.opened?<div className="stack head-rule">
      <Tag>Simulated readings</Tag>
      <h2 className="subhead">{cases.caption}</h2>
      <p>Run at least two cases. Watch which readings change and which stay fixed.</p>
      <div role="group" aria-label="Choose a case" className="segmented">{cases.rows.map((row,i)=><button key={i}
        type="button" aria-pressed={row===selected} onClick={()=>expose(i)}>{trial.seen.includes(i)&&<Check size={14} aria-label="Read"/>}{row.label}</button>)}</div>
      <div role="status" className="sr">{selected.label}. {selected.readings.map(m=>m.label+' '+line(m)).join('. ')}</div>
      <div className="scroll" role="region" aria-label="Compare recorded trials" tabIndex={0}>
        <table><thead><tr><th scope="col">Case</th>{selected.readings.map(m=><th key={m.key} scope="col">{m.label}</th>)}</tr></thead>
          <tbody>{shown.map(row=><tr key={row.label}><th scope="row">{row.label}</th>{row.readings.map(m=><td key={m.key}>{line(m)}</td>)}</tr>)}</tbody></table>
      </div>
      {!trial.interpret?<button className="primary" disabled={shown.length<2} onClick={()=>{set({interpret:true});see(lesson.id,'explained')}}>Compare with my prediction</button>:<>
        <p className="inkline">{cases.interpretation}</p>
        <p>{g.takeaway}</p>
        <label className="field">{g.reflect}<textarea rows={3} placeholder="Optional field note" maxLength={2000} value={trial.note} onChange={e=>set({note:e.target.value})}/></label>
        <div className="actions">
          <button className="primary" onClick={()=>complete(plan,'done')}>{ongoing(plan)===plan.tasks.length-1?'Finish session':'Continue'}<ArrowRight size={18}/></button>
          {saved?<Link href={'/lab/'+r.id+'?run='+saved+'&at=reading'}>Open saved run</Link>:<button className="link" onClick={keep}>Keep this run</button>}
        </div>
      </>}
    </div>:<aside className="sheet stack"><Tag>Before the run</Tag><p>{r.assumptions}</p>
      <p>Give it your best estimate, or choose “I don’t know yet”. You’ll see the readings side by side.</p></aside>}
  </section>
}
function Task({plan,step}:{plan:Today,step:DailyTask}){
  const book=useBook()
  const [busy,wait]=useState(false),[error,warn]=useState('')
  const i=ongoing(plan)
  const linked=taskSheet(plan,i)
  useEffect(()=>{
    if(linked?.finished)complete(plan,'done')
  },[linked?.finished,i])
  const launch=async()=>{
    if(busy)return
    wait(true);warn('')
    const id=step.skills[0]
    const to=todayRoute(plan.id)
    const topic:Plan=step.kind==='quiz'?quizPlan(id):step.kind==='recall'?recallPlan(id,book):{
      kind:'mix',title:'Choose the method',minutes:step.minutes,form:'A',timed:false,
      brief:{budget:step.minutes,level:0,reason:step.why},
      items:step.skills.map((skill,i)=>({skill,slot:step.slots?.[i]??'mixed'}))}
    try{
      const sheet=await openDaySheet(plan,topic)
      if(sheet&&!sheet.finished&&location.pathname+location.search===to)go('/session/'+sheet.id)
    }catch{warn('The problems couldn’t load. Reconnect to try again, or skip this step.')}
    finally{wait(false)}
  }
  if(step.kind==='trial')return <WithLesson id={step.skills[0]} withPlates={plan.minutes>5}>{lesson=><Decision lesson={lesson} plan={plan}/>}</WithLesson>
  return <section className="stack head-rule">
    <h2>{step.kind==='quiz'?'Check the idea on your own':step.kind==='recall'?'One question from memory':'Which model fits?'}</h2>
    <p>{step.kind==='quiz'?'Three questions and an exit task.':step.kind==='recall'?'Decide what matters before reaching for an equation.':'Use the clues in each problem to choose a method.'} Hints and worked solutions are available. We record when you use them.</p>
    {linked?<Action href={'/session/'+linked.id}>Continue question {linked.index+1}</Action>:step.sheet?<p role="status">This question sheet hasn’t reached this browser. <Link href="/account">Check sync</Link></p>:<button disabled={busy} className="primary" onClick={launch}>{busy?'Opening…':'Open questions'} <ArrowRight size={17}/></button>}
    {error&&<p role="alert">{error}</p>}
  </section>
}
function Recap({plan}:{plan:Today}){
  const trial=plan.tasks.find(s=>s.kind==='trial')!
  const id=trial.skills[0]
  const n=plan.tasks.filter(t=>t.status==='done').length
  return <div className="page narrow flow">
    <Tag>{shortDate(plan.created)} / Session notes</Tag>
    <h1>{n?'A stopping point.':'Session set aside.'}</h1>
    <p>{n} of {plan.tasks.length} {plan.tasks.length===1?'step':'steps'} completed. You can come back to any question sheet. Skipped work stays out of your score.</p>
    {trial.status==='done'&&plan.trial.edition===2&&<WithLesson id={id}>{lesson=><ShortRecap lesson={lesson} plan={plan}/>}</WithLesson>}
    {trial.status==='done'&&plan.trial.edition===undefined&&<WithLesson id={id}>{({rig,guide})=><section className="stack head-rule">
      <h2>{titleFor(id)}</h2>
      <p>You predicted “{label(guide!.prediction,plan.trial.prediction)}”.</p>
      <p className="inkline">{guide!.takeaway}</p>
      <Fold title="Your simulated readings">{readingFor(rig).rows.map((row,i)=>plan.trial.seen.includes(i)&&<p key={i}><b>{row.label}</b> · {row.readings.map(m=>m.label+' '+line(m)).join(' · ')}</p>)}</Fold>
      {plan.trial.note&&<p><b>Your note</b><br/>{plan.trial.note}</p>}
    </section>}</WithLesson>}
    <div>{plan.tasks.map((s,i)=>s.sheet&&<Link key={i} className="ruled-row" href={'/session/'+s.sheet}>{taskName(s)} <ArrowRight size={17}/></Link>)}</div>
    {trial.status==='done'&&!plan.tasks.some(s=>s.kind==='quiz'&&s.sheet)&&<section className="stack-tight head-rule">
      <h2 className="subhead">Could you do it on your own?</h2>
      <p>Your prediction and readings stay in these notes. Try four questions to see which decisions you can make without help.</p>
      <Link className="link" href={'/quiz/'+id+'?back='+encodeURIComponent(todayRoute(plan.id))}>Try an independent check · 8 min <ArrowRight size={17}/></Link>
    </section>}
    <div className="actions"><Action href="/today#plan">Back to Today</Action><Link href={'/lesson/'+id}>Open the full lesson</Link><Link href={'/progress/'+id}>See evidence</Link></div>
  </div>
}
function Active({plan}:{plan:Today}){
  const i=ongoing(plan)
  const h=useRef<HTMLHeadingElement>(null)
  useJourney(dayLink(plan))
  useLayoutEffect(()=>{
    if(i>=0&&taskSheet(plan,i)?.finished)return
    window.scrollTo(0,0);h.current?.focus({preventScroll:true})
  },[i])
  if(i<0)return <Recap plan={plan}/>
  const step=plan.tasks[i]
  return <div className="page flow">
    <div className="between">
      <Back href="/today">Save & leave</Back>
      <span className="mono">Step {i+1} of {plan.tasks.length} · About {step.minutes} min</span>
    </div>
    <header className="stack-tight">
      <Tag>{plan.minutes}-minute session</Tag>
      <h1 ref={h} tabIndex={-1}>{step.kind==='trial'&&plan.trial.edition===2?chapterFor(step.skills[0]).machine:taskName(step)}</h1>
      <p>{step.why}</p>
    </header>
    <Task plan={plan} step={step} key={i}/>
    <div className="between head-rule"><small>Opening a hint or skipping a step never erases earlier work.</small><button className="link" onClick={()=>complete(plan,'skipped')}>Skip this step</button></div>
  </div>
}
export function Daily(){
  const {query}=useRoute()
  const db=useVault()
  const key=query.get('plan')??''
  const plan=db.get<Today>(todayKey(key))
  return plan?<Active plan={plan} key={plan.id}/>:<section className="page narrow stack"><Tag>Today</Tag><h1>This plan isn’t on this desk.</h1><p>Check that you’re using the profile where you started it, or build a new session.</p><Action href="/today">Return to Today</Action></section>
}
