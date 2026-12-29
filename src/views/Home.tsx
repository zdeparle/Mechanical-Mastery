import {ArrowRight,ArrowUpRight,Check} from 'lucide-react'
import {lazy,Suspense,useEffect,useState} from 'react'
import {Link,useRoute,go} from '../core/route'
import {uid,useSaved,useVault,usePrefs} from '../core/vault'
import {lastVisit,useBook,remember} from '../core/shelf'
import {dayLink,dayPlan,makeDay,ongoing,selectedTrial,suggestedRoute,taskName,todayKey,todayRoute,type Today} from '../core/daily'
import {reviewList,schedule,dayAt,attempted,calendarLabel,gaps,type Mode,type Submission} from '../core/study'
import {reviewLabel} from '../core/transfer'
import {experiments} from '../course/experiments'
import {chapters,chapterFor,titleFor} from '../course/catalog'
import {drawCamera} from '../rigs/camera'
import {Action,Canvas,Slider,Tag} from '../ui/base'
import {Select} from '../ui/controls'
import type {Setup} from '../core/take'
import type {Sheet} from '../core/sheets'
import './home.css'
const CourseDesk=lazy(()=>import('../degree/CourseDesk'))
const lessons=[['08-01','Why shift gears?'],['06-03','Why does the rail bend?'],['09-02','What drives a piston?']]
const builds=[['08-01','Gear trains'],['09-02','Piston motion'],['10-04','Inside a pump']]
export function Home(){
  const {section,hash}=useRoute()
  const db=useVault(),book=useBook()
  const last=lastVisit()
  const studying=section!=='welcome'&&(db.hasPrefix('coursework:')||db.hasPrefix('coursepaper:')||db.hasPrefix('coursegrade:'))
  const returning=(!!last||section==='today')&&section!=='welcome'
  const [minutes,duration]=useSaved('minutes',15)
  const [goal]=useSaved<Mode>('goal','build')
  const rail=db.get<Setup>('rail-v2')
  const [prefs]=usePrefs()
  const plan=schedule(book,minutes,goal,last)
  const {start}=plan,reviews=prefs.reminders?plan.reviews:[]
  const plans=returning?db.list<Today>('agenda:').map(r=>r.value!):[]
  const open=plans.filter(a=>!a.finished&&ongoing(a)>=0)
  const active=open.find(a=>last?.route===todayRoute(a.id))??open[0]
  const dueCount=reviewList(book,48).length
  const nextReview=Object.values(book).filter(e=>!e.due&&e.dueDay!==undefined).sort((a,b)=>a.dueDay!-b.dueDay!)[0]
  const latest=last?.route.startsWith('/session/')?db.get<Submission>('submit:'+last.route.slice(9)):undefined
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
  const night=!returning||start.id==='06-03'&&['Night shoot','Bending stress and deflection'].includes(start.name)
  const [position,set]=useState(rail?.position??.5)
  const [adjusting,interact]=useState(false)
  useEffect(()=>{if(!adjusting)set(rail?.position??.5)},[rail?.position,adjusting])
  const visit=returning&&!!last
  const title=returning?visit?night?<>Night <em>shoot</em></>:start.name:'Choose a starting point':<>How machines <em>work.</em></>
  const desc=visit?start.detail:returning?'Start with a short challenge on a camera rail, or choose a path through the lessons.':'Take a machine apart. Predict what happens when you change one thing. Then put it to the test.'
  const target=visit?start.route:returning?'/learn':'/lesson/06-03'
  const sheet=target.startsWith('/session/')?db.get<Sheet>('sheet:'+target.slice(9)):undefined
  const submitted=!!latest
  const checked=submitted||!!sheet?.finished
  const activePlan=target.startsWith('/today/session?')?db.get<Today>(todayKey(new URL(target,location.origin).searchParams.get('plan')??'')):undefined
  const action=!visit?returning?'Choose a path':'Try a lesson':
    activePlan?activePlan.finished?'Read session notes':'Resume session':
    submitted?latest.kind==='placement'?'View placement report':'View test report':
    checked?'Review my answers':
    target.startsWith('/practice/fault?')?start.minutes===1?'Review the diagnosis':'Resume investigation':
    target.startsWith('/lab/')?'Resume experiment':
    target.startsWith('/session/')?sheet?.deadline?'Resume timed test':'Resume practice':
    target.startsWith('/projects/')?'Resume project':
    target.startsWith('/watch/')?'Resume the explanation':'Resume lesson'
  const chapter=chapterFor(start.id)
  const click=()=>{
    if(adjusting&&(!visit||night)){
      const now=db.get<Setup>('rail-v2')
      if(now)db.put('rail-v2',{...now,position})
      else db.put('first-position',position)
    }
  }
  return <div className={returning?'returning':'welcome'}>
    <div className="home-lead">
      <div className="home-copy">
        {returning&&<Tag>{visit?'Continue learning':'Today'}</Tag>}
        <h1>{title}</h1><p>{checked?submitted?'See how you answered and choose a problem to revisit.':'Compare your first answers with the worked solutions.':desc}</p>
        <div className="actions"><Link className="primary" onClick={click} href={target}>{action} <ArrowRight/></Link>
          {returning?<Link className="link" href="/today#plan">Plan a session</Link>:<Link className="link" href="/learn">Browse lessons</Link>}
        </div>
        {returning&&<div className="mono">{visit?start.id.replace('-','.')+'  /  '+chapter.name+(checked?' · Completed':' · '+start.minutes+' min'):'A short session can start with just five minutes.'}</div>}
      </div>
      {night?<div className="lead-rail">
        <Link href={visit?target:'/lesson/06-03'} onClick={click} className="hero-rig surface" aria-label="Open the camera experiment">
          <Canvas label="Cinema camera supported by a carriage on one rail." draw={(c,w,h)=>drawCamera(c,w,h,{position:position,edge:!!rail?.edge,flip:!!rail?.flip,loupe:!visit,dots:false,magnification:1})}/>
        </Link>
        <Slider compact hideValue label="Move the camera" min={0} max={1} step={.01} value={position} set={x=>{interact(true);set(x)}} format={n=>Math.round(n*1000)+' mm from A'}/>
      </div>:<article className="stack sheet">
        <Tag>{chapter.machine}</Tag><h2>{chapter.build}</h2>
        <div className="stack-tight">{chapter.lessons.map(s=><Link key={s.id} className="ruled-row" href={'/lesson/'+s.id}><span>{s.title}</span>{book[s.id].independent!==undefined?<Check/>:<ArrowUpRight/>}</Link>)}</div>
      </article>}
    </div>
    <section className="firsts">
      <div className="between"><h2>{returning?'The workshop':'First lessons'}</h2><Link className="link mono" href={returning?'/lab':'/learn'}>{returning?'All projects':'View all'} <ArrowUpRight size={20}/></Link></div>
      <div className="columns">{(returning?builds:lessons).map(([id,q])=><Link key={id} className="first-link stack-tight" href={(returning?'/lab/':'/lesson/')+id}><span className="mini">{id.replace('-','.')} / {chapterFor(id).name}</span><h3>{q}</h3><span className="underline"/></Link>)}</div>
    </section>
    {returning&&<section className="page split head-rule">
      <div className="stack">
        {active&&<div className="sheet stack-tight">
          <Tag>Session in progress</Tag>
          <h2 className="subhead">{taskName(active.tasks[ongoing(active)])}</h2>
          <p>Step {ongoing(active)+1} of {active.tasks.length} · About {dayLink(active).minutes} min left</p>
          <Link className="link" href={todayRoute(active.id)}>Pick up here <ArrowRight size={17}/></Link>
          {open.length>1&&<Link href="/notebook#sessions">All study sessions ({open.length} open)</Link>}
        </div>}
        <Tag>{active?'Make a separate plan':'Plan this session'}</Tag><h2 id="plan" tabIndex={-1}>How long do you have?</h2>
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
    </section>}
    {studying?<Suspense fallback={<section className="page head-rule"><Link href="/courses">Your coursework</Link></section>}><CourseDesk reminders={prefs.reminders}/></Suspense>:
    <section className="page split head-rule">
      <div className="stack"><Tag>Undergraduate coursework</Tag><h2>Start with calculus and physics</h2><Link href="/courses" className="link">See the eight terms <ArrowRight size={18}/></Link></div>
      <div className="stack"><p>Work through the math and the mechanics together. Each week includes worked examples, a problem set and a take-home engineering assignment.</p>
      <Link href="/courses/calc2">Calculus II</Link><Link href="/courses/physics1">Physics I · Mechanics</Link></div>
    </section>}
    {!returning&&<section className="page split head-rule"><div className="stack"><h2>Start at the conveyor</h2><p>Use distance, time and direction to catch a parcel as a belt reverses. Follow that thread all the way to the forces that stop it.</p><Link className="link" href="/learn/foundations">Review the foundations <ArrowRight size={18}/></Link></div>
      <div className="stack"><h2>Pick up an old skill</h2><p>Think you remember statics? Try a few questions without notes. See which assumptions you still spot and which ones need a second look.</p><Link className="link" href="/placement">Test what I know <ArrowRight size={18}/></Link></div></section>}
  </div>
}
