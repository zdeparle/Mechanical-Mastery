import {ArrowRight,ArrowUpRight} from 'lucide-react'
import {Link,useRoute,go} from '../core/route'
import {uid,useSaved,useVault,usePrefs} from '../core/vault'
import {remember} from '../core/shelf'
import {dayLink,dayPlan,makeDay,ongoing,selectedTrial,suggestedRoute,taskName,todayKey,todayRoute,type Today} from '../core/daily'
import {sessionGoal} from '../core/report'
import {reviewList,schedule,dayAt,attempted,calendarLabel,gaps,type Mode,type Submission,type Book,type Journey} from '../core/study'
import {reviewLabel} from '../core/transfer'
import {experiments} from '../course/experiments'
import {chapters,chapterFor,titleFor} from '../course/catalog'
import {Tag} from '../ui/base'
import {Select} from '../ui/controls'

/** Practice scheduling is only needed on a returning desk. */
export default function SessionPlan({book,studying,last,latest}:{book:Book,studying:boolean,last?:Journey,latest?:Submission}){
  const db=useVault(),{hash}=useRoute()
  const [minutes,duration]=useSaved('minutes',15)
  const chosen=db.get<Mode>('goal')
  const goal=sessionGoal(book,chosen,last,latest)
  const [prefs]=usePrefs()
  const plan=schedule(book,minutes,goal,last)
  const reviews=prefs.reminders?plan.reviews:[]
  const plans=db.list<Today>('agenda:').map(r=>r.value!)
  const open=plans.filter(a=>!a.finished&&ongoing(a)>=0)
  const active=open.find(a=>last?.route===todayRoute(a.id))??open[0]
  const dueCount=reviewList(book,48).length
  const nextReview=Object.values(book).filter(e=>!e.due&&e.dueDay!==undefined).sort((a,b)=>a.dueDay!-b.dueDay!)[0]
  const experiment=selectedTrial(hash)
  const automatic=dayPlan(book,minutes,goal,last,prefs.reminders,latest,{plans})
  const proposal=experiment?dayPlan(book,minutes,goal,last,prefs.reminders,latest,{plans,experiment}):automatic
  const suggested=automatic.find(t=>t.kind==='trial')!.skills[0]
  const trial=proposal.find(t=>t.kind==='trial')!
  const subject=trial.skills[0]
  const groundwork=gaps(book,subject)[0]
  const begin=()=>{
    const a=makeDay(uid(),proposal,goal)
    db.put(todayKey(a.id),a)
    remember(dayLink(a))
    go(todayRoute(a.id))
  }
  const days=new Set(Object.values(book).flatMap(e=>e.rows.filter(attempted).map(a=>a.day)))
  const today=dayAt(Date.now())
  let streak=0
  while(days.has(today-streak))streak++
  return <section className="page split head-rule">
    <div className="stack">
      {active&&<div className="sheet stack-tight">
        <Tag>Session in progress</Tag>
        <h2 className="subhead">{taskName(active.tasks[ongoing(active)])}</h2>
        <p>Step {ongoing(active)+1} of {active.tasks.length} · About {dayLink(active).minutes} min left</p>
        <Link className="link" href={todayRoute(active.id)}>Pick up here <ArrowRight size={17}/></Link>
        {open.length>1&&<Link href="/notebook#sessions">All study sessions ({open.length} open)</Link>}
      </div>}
      <Tag>{active?'Make a separate plan':'Plan this session'}</Tag><h2 id="plan" tabIndex={-1}>How long do you have?</h2>
      {!experiment&&!chosen&&goal==='refresh'&&<p className="caption">Your placement check guides this session. <Link href="/learn">Choose a different goal</Link></p>}
      <Select label="Choose a session length" options={[[5,'5 minutes'],[15,'15 minutes'],[30,'30 minutes']]} value={minutes} set={duration}/>
      <label className="field">Choose an experiment
        <select id={'experiment-'+(experiment??'auto')} value={experiment??''}
          onChange={e=>go(suggestedRoute(e.target.value),true)}>
          <option value="">Suggested · {titleFor(suggested)}</option>
          {chapters.map(c=><optgroup key={c.id} label={c.id+' · '+c.machine}>
            {c.lessons.map(s=><option key={s.id} value={s.id}>{s.id.replace('-','.')} · {s.title}</option>)}
          </optgroup>)}
        </select>
      </label>
      <div aria-live="polite" aria-atomic="true">{proposal.map((t,i)=><div key={i} className="ruled-row"><span>
        {t.kind==='trial'?titleFor(subject):taskName(t)}
        {t.kind==='trial'&&<small>{chapterFor(subject).machine} · {experiments[subject]}</small>}
        {(t.kind!=='trial'||t.why!==experiments[subject])&&<small>{t.why}</small>}
      </span><small className="mono counter">{t.minutes} min</small></div>)}</div>
      <button className="primary" onClick={begin}>Start this session <ArrowRight size={18}/></button>
      <small>Use the times as a guide. Pause or skip any step. Predictions and comparisons carry no score.</small>
      {groundwork&&<small>For a refresher, try <Link href={'/lesson/'+groundwork}>{titleFor(groundwork).toLowerCase()}</Link>.</small>}
    </div><div className="stack">
      {prefs.streaks&&<p className="mini">Consecutive practice days · {streak}</p>}
      {prefs.reminders&&<><Tag>{studying?'Workshop review':'Review queue'}</Tag>
      <h2>{dueCount||'Nothing'} due today</h2>
      {dueCount?<p>{reviews.length===dueCount?'Start the session to review these first, or pick a single question below.':'Your session includes the first '+(reviews.length===1?'review':reviews.length+' reviews')+'. The rest stay in the queue.'}</p>
        :nextReview?<p>Next up on {calendarLabel(nextReview.dueDay!)} · <Link href={'/progress/'+nextReview.skill}>{titleFor(nextReview.skill)}</Link></p>
        :<p>Answer two different kinds of question on your own, including an application, to start regular review. If you miss a practice question, we’ll offer another check the next day.</p>}
      {reviews.map(r=><Link key={r.skill} className="ruled-row" href={'/review/'+r.skill}><span>{titleFor(r.skill)}<small>{reviewLabel(r)} · {calendarLabel(r.dueDay!)}</small></span><ArrowUpRight/></Link>)}
      </>}<div className="actions"><Link href="/practice">Choose practice</Link><Link href="/progress">See my evidence</Link></div>
    </div>
  </section>
}
