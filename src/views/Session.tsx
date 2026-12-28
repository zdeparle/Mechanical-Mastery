import {useState,useRef,useEffect,useLayoutEffect} from 'react'
import {ArrowRight,Flag,Check} from 'lucide-react'
import {vault,useVault,usePrefs,useReduced} from '../core/vault'
import {Link,go,readable,safeRoute} from '../core/route'
import {amend,edit,submit,getReport,openSheet,probe,assist,gradePractice,markExplanation,variant,repairTarget} from '../core/cards'
import {duplicates,expired,hasResponse,initialAnswer,score,sealed,secondsLeft,testMode,validate,questionId} from '../core/sheets'
import type {Sheet,Response} from '../core/sheets'
import {useBook,useJourney,historyRows} from '../core/shelf'
import {attempted,calendarLabel,first} from '../core/study'
import type {Attempt,Submission} from '../core/study'
import {answerText} from '../bank'
import {skills,titleFor,chapterFor,skillFor} from '../course/catalog'
import {Action,Back,Fold,Modal,Tag} from '../ui/base'
import {ConfidenceSelect,stamp} from '../ui/controls'
import {EvidenceFigure,Fields,ReviewItem,Solution,statusText} from '../ui/problem'

const address=(s:Sheet)=>'/session/'+s.id
const backToLab=(path:string)=>safeRoute(path)&&/^\/(lab|challenge)\//.test(path)
const labels={lesson:'Lesson quiz',review:'Recall',transfer:'Application',placement:'Starting point',chapter:'Chapter test',cumulative:'Cumulative exam',repair:'Check the repair',mix:'Practice'}
export function Session({id}:{id:string}){
  useVault()
  const s=openSheet(id)
  const report=getReport(id)
  if(report)return <Report report={report} sheet={s}/>
  if(!s)return <div className="page narrow stack"><Tag>Personal work</Tag><h1>This sheet isn’t on this device.</h1>
    <p>Check the profile that opened it. A sheet link only works with the matching saved progress.</p>
    <Action href="/practice">Open practice</Action><Link href="/settings">Check account & data</Link></div>
  if(s.finished)return <PracticeSummary s={s}/>
  return <Desk s={s}/>
}
function Desk({s}:{s:Sheet}){
  const i=s.index,q=s.questions[i],it=q.item,n=s.questions.length
  const quiet=sealed(s.kind),placement=s.kind==='placement'
  const [time,now]=useState(Date.now),[confirm,ask]=useState(false),[error,warn]=useState(''),[busy,wait]=useState(false)
  const heading=useRef<HTMLHeadingElement>(null)
  const initial=useRef(true)
  const remaining=secondsLeft(s,time)
  useJourney({id:it.skill,route:address(s),name:s.title,detail:labels[s.kind]+' · Question '+(i+1)+(placement?'':' of '+n),minutes:s.deadline?Math.ceil(remaining/60):Math.max(2,(n-i)*2)})
  useLayoutEffect(()=>{
    warn('')
    if(initial.current){initial.current=false;return}
    heading.current?.focus({preventScroll:true})
    window.scrollTo(0,0)
  },[i,s.review])
  useEffect(()=>{
    if(!s.deadline)return
    const tick=()=>{const at=Date.now();if(expired(s,at))submit(s.id,at);else now(at)}
    tick()
    const t=setInterval(tick,400)
    document.addEventListener('visibilitychange',tick)
    return ()=>{clearInterval(t);document.removeEventListener('visibilitychange',tick)}
  },[s.id,s.deadline])
  const patch=(d:Partial<Response>)=>{warn('');edit(s,d)}
  const jump=(index:number)=>amend(s.id,{index,review:false})
  const next=async()=>{
    if(placement&&i===n-1){
      wait(true)
      try{await probe(s)}catch{warn('The next question didn’t load. Try again or finish here.')}
      finally{wait(false)}
    }else if(i<n-1)jump(i+1)
    else if(quiet)amend(s.id,{review:true})
    else amend(s.id,{finished:Date.now()})
  }
  const check=()=>{
    const message=gradePractice(s)
    if(message)warn(message)
  }
  const nextText=i<n-1?i===2&&s.kind==='lesson'?'Try the exit task':'Next question':quiet?placement?'Continue':'Review answers':'See what changed'
  const graded=!!q.graded||q.reveal
  return <div className="page flow problem">
    <div className="between marks">
      <Back href={s.returnTo.startsWith('/today/session?')&&safeRoute(s.returnTo)?s.returnTo:'/practice'}>Save & leave</Back>
      <div className="row">
        <span className="mini">{labels[s.kind]}{testMode(s.kind)?' / Form '+s.form:''}</span>
        {s.deadline!==0&&<span className={'mono '+(remaining<60?'oxide':'')} role="timer">{stamp(remaining)} left</span>}
      </div>
    </div>
    {s.review?<div className="page narrow stack">
      <h1 ref={heading} tabIndex={-1}>Review your answers</h1>
      <p>{s.questions.filter(hasResponse).length} of {n} answered · {s.questions.filter(k=>k.flag).length} flagged. Choose a question to change it.</p>
      {s.questions.map((k,j)=><button className="ruled-row" key={j} onClick={()=>jump(j)}>
        <span className="stack-tight"><span>{j+1}. {k.item.stem}</span>
          <small>{k.unsure?'Unsure':answerText(k.item,k.answer)}{k.flag?' · Flagged':''}</small>
        </span><ArrowRight size={18}/>
      </button>)}
      <div className="actions"><button className="primary" onClick={()=>ask(true)}>{placement?'Finish placement':'Submit test'}</button><button className="link" onClick={()=>jump(i)}>Keep working</button></div>
    </div>:<div className="spread" key={i}>
      <section className="flow answer-body">
        <div className="stack-tight">
          <Tag>{s.kind==='lesson'&&i===3?'Exit task':placement?'Probe '+(i+1):'Question '+(i+1)+' / '+n}</Tag>
          <h1 ref={heading} tabIndex={-1} className="prompt-title">{it.stem}</h1>
          <p className="caption">{it.assumptions}</p>
        </div>
        <EvidenceFigure figure={it.figure} after={!quiet&&q.tries>0}/>
        <div className="stack">
          {!graded?<><Fields item={it} value={q.answer} set={answer=>patch({answer,unsure:false})}/>
            {placement&&<label className="row"><input type="checkbox" checked={q.unsure} onChange={e=>patch({unsure:e.target.checked,answer:initialAnswer(it),confidence:''})}/>I’m unsure</label>}
            {!q.unsure&&<ConfidenceSelect value={q.confidence} set={confidence=>patch({confidence})}/>}</>:<p><b>Your answer</b> · {answerText(it,q.answer)}</p>}
          {error&&<p role="alert">{error}</p>}
          {!quiet&&<Coaching s={s} q={q} patch={patch} retry={check}/>}
          <div className="actions">
            {!quiet&&!graded&&<button className="primary" onClick={check}>Check answer</button>}
            {(graded||quiet)&&<button className="primary" disabled={busy} onClick={next}>{placement&&!hasResponse(q)?'Skip this question':nextText}<ArrowRight size={18}/></button>}
            {quiet&&i>0&&<button className="link" onClick={()=>jump(i-1)}>Previous</button>}
            {quiet&&hasResponse(q)&&<button className="link" onClick={()=>patch({answer:initialAnswer(it),unsure:false,confidence:''})}>Clear answer</button>}
          </div>
          {quiet&&!placement&&<button className={'subtle '+(q.flag?'flagged':'')} aria-pressed={q.flag} onClick={()=>patch({flag:!q.flag})}><Flag size={17} fill={q.flag?'currentColor':'none'}/>{q.flag?'Remove flag':'Flag for review'}</button>}
        </div>
      </section>
      <aside className="notes stack">
        <h2 className="subhead">{s.title}</h2>
        {quiet?<><div className="marker-grid">
          {s.questions.map((k,j)=><button className="marker" key={j} aria-current={j===i?'step':undefined}
            aria-label={'Question '+(j+1)+(hasResponse(k)?', answered':', unanswered')+(k.flag?', flagged':'')} onClick={()=>jump(j)}>
            {j+1}{k.flag?<Flag size={14} className="flag" fill="currentColor"/>:hasResponse(k)&&<Check size={14}/>}
          </button>)}</div>
          <p className="caption">{placement?'The next problem depends on earlier responses. You can end the check now.':'Your work saves automatically. '+(s.deadline?'The clock keeps running if you leave.':'Return any time.')}</p>
          <p>Use scratch paper and a scientific calculator. Keep the formula sheet closed.</p>
          <button className="secondary" onClick={()=>amend(s.id,{review:true})}>{placement?'Finish here':'Review answers'}</button>
        </>:<>
          <p>{s.kind==='lesson'?'Three checks, then an exit problem.':'Try the problem from memory first.'} Using a hint marks this attempt as supported.</p>
          <small>{it.tools.join(' · ')} · About {Math.ceil(it.seconds/60)} min</small>
          <Link href={'/lesson/'+it.skill+'?step=explain'} onClick={()=>{if(!graded)assist(s,false)}}>Review the lesson with help</Link>
        </>}
        {!quiet&&backToLab(s.returnTo)&&<Link href={s.returnTo}>Return to my setup</Link>}
        <Fold title="Scratch paper"><label className="field">Working notes<textarea maxLength={1800} rows={5} value={q.notes} onChange={e=>patch({notes:e.target.value})}/></label><small>Only the answer fields are scored.</small></Fold>
      </aside>
    </div>}
    {confirm&&<Modal title={placement?'Finish this check?':'Hand in this test?'} close={()=>ask(false)}>
      <div className="stack">
        <p>{s.questions.filter(k=>!hasResponse(k)).length} unanswered · {s.questions.filter(k=>k.flag).length} flagged. {s.questions.some(k=>hasResponse(k)&&validate(k).status==='invalid')?'Some entries are incomplete. ':''}After submission you can read solutions and try a new form.</p>
        <div className="actions"><button className="primary" onClick={()=>submit(s.id)}>{placement?'Get my starting point':'Submit now'}</button><button className="link" onClick={()=>ask(false)}>Keep reviewing</button></div>
      </div>
    </Modal>}
  </div>
}
function Coaching({s,q,patch}:{s:Sheet,q:Response,patch:(d:Partial<Response>)=>void,retry:()=>void}){
  const e=useBook()[q.item.skill]
  const [prefs]=usePrefs(),reduced=useReduced()
  const a=q.graded
  const known=a&&e.firsts.some(r=>r.id===a.id)
  const signal=a?.grade.pattern
  const repeated=signal&&e.patterns.includes(signal)
  const revealedElsewhere=duplicates(q.item,historyRows().filter(r=>r.question!==questionId(s)))
  return <div className="stack">
    {revealedElsewhere&&<small>This problem has appeared before. It can refresh your memory, but it can’t add fresh evidence.</small>}
    {a&&<div className="stack-tight inkline" role="status">
      <h2 className="subhead">{a.grade.correct&&prefs.celebrate&&!reduced&&<Check className="success-check" aria-hidden/>}{statusText(a)}</h2><p>{a.grade.feedback}</p>
      <small>{known&&a.confidence!=='guess'?'First independent attempt':a.confidence==='guess'?'Marked as a guess':'Practice with support or a repeated case'}</small>
      {a.grade.correct&&a.confidence==='guess'&&<label className="field">What decides which model fits here?<textarea rows={2} value={q.reasoning} onChange={e=>patch({reasoning:e.target.value})} maxLength={1200}/></label>}
    </div>}
    {a&&!a.grade.correct&&!q.reveal&&<div className="actions">
      <button className="secondary" onClick={()=>patch({graded:null,confidence:''})}>Revise my answer</button>
      <Link href={'/repair/'+a.item.skill+'?back='+encodeURIComponent(repairTarget(s))}>{repeated?'Check the prerequisite':'Try a short repair'}</Link>
    </div>}
    {repeated&&!a?.grade.correct&&<p>This response and one on a different problem fit the same possible error. Try a prerequisite check or continue here.</p>}
    {!a?.grade.correct&&!q.reveal&&<div className="stack-tight coach">
      {q.item.hints.slice(0,q.hints).map((h,i)=><p className="sheet" key={i}>{h}</p>)}
      <div className="actions">
        {q.hints<2&&<button className="link" onClick={()=>assist(s,false)}>{q.hints?'Next hint':'Ask the coach'}</button>}
        <button className="link" onClick={()=>assist(s,true)}>Show solution</button>
      </div>
    </div>}
    {q.reveal&&<Solution item={q.item}/>}
  </div>
}
function PracticeSummary({s}:{s:Sheet}){
  const book=useBook(),id=s.questions[0].item.skill
  const [error,say]=useState('')
  const rows=s.questions.flatMap(q=>q.first?[q.first]:[])
  const clean=rows.filter(r=>book[r.item.skill].eligible.some(x=>x.id===r.id))
  const result=score(rows)
  const back=s.returnTo&&safeRoute(s.returnTo)?s.returnTo:''
  const resume=async()=>{
    try{
      const target=new URL(back,location.origin)
      const id=target.pathname.split('/')[2],prior=openSheet(id)
      if(prior)await variant(id,Number(target.searchParams.get('question')??prior.index),Number(target.searchParams.get('case')??0))
      go(target.pathname)
    }catch{say('The fresh problem didn’t load. Your original question is still saved.')}
  }
  return <div className="page narrow flow problem">
    <Tag>{s.title}</Tag><h1>What changed?</h1>
    <p className="lead">{clean.length} of {s.questions.length} correct on a fresh, unaided first attempt. {result.partial?result.partial+' with partial credit. ':''}{s.questions.some(q=>q.hints||q.reveal)?'You also used the coach. Keep those cases for another try.':''}</p>
    <div>{s.questions.map((q,i)=><Fold key={i} title={(i+1)+' · '+titleFor(q.item.skill)+' / '+(q.first?statusText(q.first):'Solution shown')}>
      {q.first?<ReviewItem a={q.first}/>:<><p>{q.item.stem}</p><Solution item={q.item}/></>}
      {q.graded&&q.tries>1&&<p>Last try · {answerText(q.item,q.graded.answer)} · {statusText(q.graded)}</p>}
      {q.reasoning&&<p>{q.reasoning}</p>}
      <p>{book[q.item.skill].state}{book[q.item.skill].dueDay!==undefined?' · Next check '+calendarLabel(book[q.item.skill].dueDay!):''}</p>
    </Fold>)}</div>
    <div className="actions">{back&&back.startsWith('/session/')?<button className="primary" onClick={resume}>Try another version</button>:back?<Action href={back}>{back.startsWith('/today/session?')?'Continue the session':backToLab(back)?'Return to my setup':'Return to the repair'}</Action>:s.kind==='lesson'?<Action href={'/lesson/'+id+'?step=reflect'}>Compare with my prediction</Action>:<Action href="/today">Return to my desk</Action>}
      {book[id].repair&&<Link href={'/repair/'+id}>Check the step I missed</Link>}
      <Link href="/practice">Choose more practice</Link>
    </div>
    {error&&<p role="alert">{error} <Link href={back}>Open original</Link></p>}
  </div>
}
export function Report({report:t,sheet}:{report:Submission,sheet?:Sheet}){
  const book=useBook(),placement=t.kind==='placement'
  const rows=t.rows,r=score(rows)
  const missed=[...new Set(rows.filter(a=>!a.grade.correct&&attempted(a)).map(a=>a.item.skill))]
  const tried=rows.filter(attempted)
  const sample=new Set(tried.map(a=>a.item.skill))
  const good=tried.filter(a=>a.grade.correct&&a.confidence!=='guess')
  const later=skills.filter(s=>!sample.has(s.id))
  const best=missed[0]??later.find(s=>!book[s.id].independent&&s.prerequisites.every(p=>book[p].independent!==undefined||good.some(a=>a.item.skill===p)))?.id??later[0]?.id??'12-04'
  const chapter=t.kind==='chapter'?chapterFor(rows[0].item.skill).id:''
  const again=chapter?'/test/'+chapter:'/exam'
  return <div className="page narrow flow problem">
    <Back href="/practice">Practice</Back><Tag>{placement?'Placement report':'Test report / Form '+t.form}</Tag>
    <h1>{placement?'Where to begin':t.title}</h1>
    {t.reason==='expired'&&<p className="inkline">Time ran out. We scored the last answers saved before the deadline.</p>}
    {placement?<section className="stack">
      <p className="lead">{tried.length?'You tried '+tried.length+' different skills. '+good.length+' answers were correct without guessing.':'You skipped the questions. There’s no placement evidence yet.'}</p>
      <p>{missed.length?'Start with the first problem that gave you trouble.':good.length?'Try an idea that builds on the skills you showed, or choose a different starting point.':'Begin with measurement and estimates, or choose a different starting point.'} One check is too little evidence to establish independence.</p>
      <Action href={'/lesson/'+best}>{titleFor(best)}</Action>
      <Fold title={'Skills without an answer · '+later.length}><p>{later.map(v=>v.title).join(' · ')}</p></Fold>
    </section>:<><div className="between"><span className="score">{readable(r.points)} / {r.total}</span><small>{t.timed?'Timed':'Untimed'} · {stamp(t.seconds)}</small></div>
      <p>{r.correct} correct · {r.partial} partial · {r.missed} incorrect · {r.empty} blank or incomplete. {r.certainMiss>0?r.certainMiss+' missed despite high confidence. Review those first.':'Each problem is worth one point.'}</p></>}
    <section className="stack head-rule">
      <h2>{placement?'Skills sampled':'Your answers'}</h2>
      <p>Open a problem to compare your response with a worked solution.</p>
      <div>{rows.map((a,i)=><Fold key={a.id} title={(i+1)+' · '+titleFor(a.item.skill)+' / '+statusText(a)} whenOpened={()=>markExplanation(a)}>
        <ReviewItem a={a}/>
        {sheet?.questions[i]?.notes&&<p>Your notes · {sheet.questions[i].notes}</p>}
        <p>Skill evidence · {book[a.item.skill].state}</p><Link href={'/progress/'+a.item.skill}>Inspect the evidence</Link>
      </Fold>)}</div>
    </section>
    {missed.length>0&&<section className="stack head-rule"><h2>Repair plan</h2>
      <p>Take one short check at a time. Then return to a different problem.</p>
      {missed.slice(0,3).map(id=><Link href={'/repair/'+id} key={id}>{titleFor(id)}</Link>)}
    </section>}
    <div className="actions">{!placement&&<Action href={again+'?form='+(t.form==='A'?'B':'A')}>Try form {t.form==='A'?'B':'A'}</Action>}<Link href="/learn">Browse lessons</Link><Link href="/progress">Progress</Link></div>
  </div>
}
