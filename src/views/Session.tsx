import {useState,useRef,useEffect,useLayoutEffect,useMemo,useId} from 'react'
import type {KeyboardEvent} from 'react'
import {ArrowRight,Flag,Check} from 'lucide-react'
import {vault,useVault,usePrefs,useReduced} from '../core/vault'
import {Link,go,readable,safeRoute} from '../core/route'
import {amend,edit,submit,getReport,openSheet,probe,assist,gradePractice,markExplanation,variant,repairTarget} from '../core/cards'
import {duplicates,expired,familiarAnswer,hasResponse,initialAnswer,score,sealed,secondsLeft,testMode,questionId} from '../core/sheets'
import type {Sheet,Response} from '../core/sheets'
import {useBook,useJourney,historyRows} from '../core/shelf'
import {attempted,calendarLabel} from '../core/study'
import {testClock} from '../core/testTime'
import {timeEstimate,levelName} from '../core/practice'
import {mismatch,missed,reportGuide} from '../core/report'
import {followUps} from '../core/practiceSummary'
import type {Attempt,Submission} from '../core/study'
import {answerText} from '../bank'
import {reviewEntry,issueText} from '../core/entryReview'
import {titleFor,chapterFor} from '../course/catalog'
import {Action,Back,Fold,Modal,Tag} from '../ui/base'
import {ConfidenceSelect,stamp} from '../ui/controls'
import {EvidenceFigure,Fields,ReviewItem,Solution,statusText} from '../ui/problem'
import {focusWorkshop} from '../ui/workshopFocus'
import {AnswerFigure} from '../ui/answerFigures'
import {RepairProbe} from './Coach'
import {TransferOption} from './Transfer'
import {PaperAnalysis,purposes} from './PaperAnalysis'
import {purposeLabel} from '../bank/blueprint'
import {casebook,direct,relation,repeatedClue} from '../recovery/cases'

const address=(s:Sheet)=>'/session/'+s.id
const backToLab=(path:string)=>safeRoute(path)&&/^\/(lab|challenge)\//.test(path)
const backToNotebook=(path:string)=>safeRoute(path)&&(path==='/mistakes'||path.startsWith('/mistakes?'))
const labels={lesson:'Lesson quiz',review:'Recall',transfer:'Application',placement:'Starting point',chapter:'Chapter test',cumulative:'Cumulative exam',repair:'Check the repair',mix:'Practice'}
export function Session({id}:{id:string}){
  useVault()
  const s=openSheet(id)
  const report=getReport(id)
  const done=!!(report||s?.finished),previous=useRef(done)
  useLayoutEffect(()=>{
    if(done&&!previous.current&&document.activeElement===document.body){
      window.scrollTo(0,0)
      focusWorkshop(document.querySelector('main .problem h1'))
    }
    previous.current=done
  },[done])
  if(report)return <Report key={report.id} report={report} sheet={s}/>
  if(!s)return <div className="page narrow stack"><Tag>Personal work</Tag><h1>This sheet isn’t on this device.</h1>
    <p>Check the profile that opened it. A sheet link only works with the matching saved progress.</p>
    <Action href="/practice">Open practice</Action><Link href="/settings">Check account & data</Link></div>
  if(s.finished)return <PracticeSummary s={s}/>
  return <Desk s={s}/>
}
function promptEntry(item:Response['item']){
  switch(item.kind){
    case 'number':return 'Enter a number'+(item.field.unit?' in '+item.field.unit:'')+' before checking.'
    case 'vector':case 'sketch':return 'Fill in each quantity before checking.'
    case 'order':case 'match':return 'Choose a different entry for each row.'
    case 'fbd':return 'Select the forces acting on the '+item.body+'.'
    case 'design':return 'Change a setting or accept the starting values before checking.'
    case 'single':return 'Choose one answer before checking.'
    case 'multi':return 'Select the answers that apply before checking.'
  }
}
type Move='retry'|'feedback'|'solution'|'invalid'|'accepted'
function Desk({s}:{s:Sheet}){
  const i=s.index,q=s.questions[i],it=q.item,n=s.questions.length
  const quiet=sealed(s.kind),placement=s.kind==='placement'
  const [time,now]=useState(()=>testClock(s)),[confirm,ask]=useState(false),[error,warn]=useState(''),[busy,wait]=useState(false)
  const heading=useRef<HTMLHeadingElement>(null),entry=useRef<HTMLDivElement>(null)
  const initial=useRef(true),move=useRef<Move|null>(null)
  const remaining=secondsLeft(s,time)
  const [reviewed,markReviewed]=useState<number>()
  const issues=useMemo(()=>s.review?s.questions.map(reviewEntry):[],[s.questions,s.review])
  const formatChecks=issues.flatMap((list,j)=>list.length?[j]:[])
  const fieldIssues=!quiet&&error?[{index:reviewEntry(q)[0]?.index??0,label:'',message:error}]:
    reviewed===i&&!s.review?reviewEntry(q):[]
  useJourney({id:it.skill,route:address(s),name:s.title,detail:labels[s.kind]+' · Question '+(i+1)+(placement?'':' of '+n),minutes:s.deadline?Math.ceil(remaining/60):Math.max(2,(n-i)*2)})
  useLayoutEffect(()=>{
    warn('')
    if(initial.current){initial.current=false;return}
    if(!s.review&&reviewed===i){
      const invalid=heading.current?.closest('.answer-body')?.querySelector<HTMLElement>('[aria-invalid="true"]')
      if(invalid){focusWorkshop(invalid);return}
    }
    window.scrollTo(0,0)
    focusWorkshop(heading.current)
  },[i,s.review])
  // The check and revise buttons unmount. Hand the keyboard to the result
  // or the same answer, without moving it on a sync or clock tick.
  useLayoutEffect(()=>{
    const request=move.current
    move.current=null
    if(!request)return
    const body=heading.current?.closest('.answer-body')
    const field=(selector:string)=>entry.current?.querySelector<HTMLElement>(selector)
    const target=request==='invalid'?field('[aria-invalid=true],button'):
      request==='retry'?field('input:checked')??field('input:not([type=range]),select'):
      request==='accepted'?body?.querySelector<HTMLElement>('[role=group] button,button.primary'):
      body?.querySelector<HTMLElement>('[data-step="'+request+'"]')
    focusWorkshop(target)
    if(target instanceof HTMLInputElement&&target.type==='text')target.select()
  })
  useEffect(()=>{
    if(!s.deadline)return
    const tick=()=>{const at=testClock(s);if(expired(s,at))submit(s.id,at);else now(at)}
    tick()
    const t=setInterval(tick,400)
    document.addEventListener('visibilitychange',tick)
    return ()=>{clearInterval(t);document.removeEventListener('visibilitychange',tick)}
  },[s.id,s.deadline,s.observed])
  const patch=(d:Partial<Response>)=>{warn('');edit(s,d)}
  const jump=(index:number)=>{
    ask(false)
    markReviewed(issues[index]?.length?index:undefined)
    amend(s.id,{index,review:false})
  }
  const next=async()=>{
    if(placement&&i===n-1){
      wait(true)
      try{if(!await probe(s))warn('Your work changed while the next question loaded. Check your answer and continue when ready.')}catch{warn('The next question didn’t load. Try again or finish here.')}
      finally{wait(false)}
    }else if(i<n-1)jump(i+1)
    else if(quiet)amend(s.id,{review:true})
    else amend(s.id,{finished:Date.now()})
  }
  const check=()=>{
    move.current='feedback'
    const message=gradePractice(s)
    if(message){
      const issue=hasResponse(q)?message:promptEntry(it)
      if(error===issue){
        move.current=null
        focusWorkshop(entry.current?.querySelector('[aria-invalid=true],button'))
      }else{
        move.current='invalid'
        warn(issue)
      }
    }
  }
  const enterValue=(e:KeyboardEvent<HTMLDivElement>)=>{
    if(quiet||e.key!=='Enter'||e.nativeEvent.isComposing||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    if(!(e.target instanceof HTMLInputElement)||e.target.type!=='text')return
    e.preventDefault()
    const fields=[...e.currentTarget.querySelectorAll<HTMLInputElement>('input[type=text]')]
    const following=fields[fields.indexOf(e.target)+1]
    // Accept a mobile keyboard's Next action without grading the attempt.
    focusWorkshop(following??e.currentTarget.nextElementSibling?.querySelector('button'))
  }
  const nextText=i<n-1?i===2&&s.kind==='lesson'?'Try the exit task':'Next question':quiet?placement?'Continue':'Review answers':'See what changed'
  const graded=!!q.graded||q.reveal
  return <div className="page flow problem">
    <div className="between marks">
      <Back href={(s.returnTo.startsWith('/today/session?')&&safeRoute(s.returnTo))||backToNotebook(s.returnTo)?s.returnTo:'/practice'}>Save & leave</Back>
      <div className="row">
        <span className="mini">{labels[s.kind]}{testMode(s.kind)?' / Form '+s.form:''}</span>
        {s.deadline!==0&&<span className={'mono '+(remaining<60?'oxide':'')} role="timer">{stamp(remaining)} left</span>}
      </div>
    </div>
    {s.review?<div className="page narrow stack">
      <h1 ref={heading} tabIndex={-1}>Review your answers</h1>
      <p>{s.questions.filter(hasResponse).length} of {n} answered · {s.questions.filter(k=>k.flag).length} flagged. Choose a question to change it.</p>
      {formatChecks.length>0&&<div className="inkline stack-tight">
        <b>{formatChecks.length===1?'One question needs a format check.':formatChecks.length+' questions need a format check.'}</b>
        <p>Check the marked fields before submitting. The notes cover format and units only.</p>
        <button className="link" onClick={()=>jump(formatChecks[0])}>Check question {formatChecks[0]+1} <ArrowRight size={16}/></button>
      </div>}
      {s.questions.map((k,j)=><button className="ruled-row" key={j} onClick={()=>jump(j)}>
        <span className="stack-tight"><span>{j+1}. {k.item.stem}</span>
          <small>{k.unsure?'Unsure':answerText(k.item,k.answer)}{k.flag?' · Flagged':''}</small>
          {!!issues[j].length&&<small className="oxide">Check format · {issueText(issues[j])}</small>}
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
          {!graded?<><div ref={entry} onKeyDown={enterValue}>
            <Fields item={it} issues={fieldIssues} value={q.answer} set={answer=>{
              if(it.kind==='design'&&document.activeElement?.matches('button')&&entry.current?.contains(document.activeElement))move.current='accepted'
              patch({answer,unsure:false})
            }}/>
          </div>
            {placement&&<label className="row"><input type="checkbox" checked={q.unsure} onChange={e=>patch({unsure:e.target.checked,answer:initialAnswer(it),confidence:''})}/>I’m unsure</label>}
            {!q.unsure&&<ConfidenceSelect value={q.confidence} set={confidence=>patch({confidence})}/>}</>:<>
            <p><b>Your answer</b> · {answerText(it,q.answer)}</p>
            <AnswerFigure item={it} value={q.answer}/>
          </>}
          {quiet&&error&&<p role="alert">{error}</p>}
          {!quiet&&<Coaching s={s} q={q} patch={patch} focus={step=>{move.current=step}}/>}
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
          {s.deadline>0&&time-Date.now()>60000&&<p className="inkline">This device’s clock moved back. The timer continues from the last recorded point. Check your device time.</p>}
          <p>Use scratch paper and a scientific calculator. Keep the formula sheet closed.</p>
          <button className="secondary" onClick={()=>amend(s.id,{review:true})}>{placement?'Finish here':'Review answers'}</button>
        </>:<>
          <p>{s.kind==='lesson'?'Three checks, then an exit problem.':'Try the problem from memory first.'} Using a hint marks this attempt as supported.</p>
          <small>{it.tools.join(' · ')} · About {timeEstimate(it.seconds)}</small>
          {s.brief&&<Fold title="Why these problems?">
            <p>{s.brief.reason}</p>
            {s.brief.question&&<p>{s.brief.question}</p>}
            <p>About {timeEstimate(s.questions.reduce((n,q)=>n+q.item.seconds,0))} for a first pass. No timer.</p>
            <p>This problem · {levelName(it.difficulty)}</p>
          </Fold>}
          <Link href={'/lesson/'+it.skill+'?step=explain'} onClick={()=>{if(!graded)assist(s,false)}}>Review the lesson with help</Link>
        </>}
        {!quiet&&backToLab(s.returnTo)&&<Link href={s.returnTo}>Return to my setup</Link>}
        <Fold title="Scratch paper"><label className="field">Working notes<textarea maxLength={1800} rows={5} value={q.notes} onChange={e=>patch({notes:e.target.value})}/></label><small>Only the answer fields are scored.</small></Fold>
      </aside>
    </div>}
    {confirm&&<Modal title={placement?'Finish this check?':'Hand in this test?'} close={()=>ask(false)}>
      <div className="stack">
        <p>{s.questions.filter(k=>!hasResponse(k)).length} unanswered · {s.questions.filter(k=>k.flag).length} flagged. After submission you can read solutions and try a new form.</p>
        {formatChecks.length>0&&<div className="stack-tight inkline">
          <p>{formatChecks.length===1?'Question '+(formatChecks[0]+1)+' has an incomplete entry.':'Questions '+formatChecks.map(j=>j+1).join(', ')+' have incomplete entries.'} You can still submit. These entries won’t count as correct.</p>
          <button type="button" className="link" onClick={()=>jump(formatChecks[0])}>Check question {formatChecks[0]+1} <ArrowRight size={16}/></button>
        </div>}
        <div className="actions"><button className="primary" onClick={()=>submit(s.id)}>{placement?'Get my starting point':'Submit now'}</button><button className="link" onClick={()=>ask(false)}>Keep reviewing</button></div>
      </div>
    </Modal>}
  </div>
}
function Coaching({s,q,patch,focus}:{s:Sheet,q:Response,patch:(d:Partial<Response>)=>void,focus:(step:Move)=>void}){
  const e=useBook()[q.item.skill]
  const [hidden,hide]=useState(false),help=useId(),status=useId()
  const [prefs]=usePrefs(),reduced=useReduced()
  const a=q.graded
  // An unclassified miss may already include the first hint. Preserve it
  // for revision on request without printing the same clue twice.
  const firstShown=a&&!a.grade.correct&&a.grade.feedback.endsWith(q.item.hints[0])
  const known=a&&e.firsts.some(r=>r.id===a.id)
  const repeated=known&&repeatedClue(a,e.firsts,true)
  const foundation=repeated&&q.item.prerequisites.length>0
  // A later reveal on another sheet cannot turn an earned first answer
  // into a retry. An exposure recorded at hand-in survives clock changes.
  const original=q.first??a
  const elsewhere=historyRows().filter(r=>r.question!==questionId(s)&&
    (!original||original.prior==='question'||r.at<=original.at))
  const seen=!known&&duplicates(q.item,elsewhere)
  const familiar=!known&&!seen&&familiarAnswer(q.item,elsewhere)
  return <div className="stack">
    {seen&&<small>This problem has appeared before. It can refresh your memory, but it can’t add fresh evidence.</small>}
    {familiar&&<small>You’ve worked on this decision in the same setup. Use this version for practice. It can’t add fresh evidence.</small>}
    {a&&<div className="stack-tight inkline" role="status" data-step="feedback" data-correct={a.grade.correct} tabIndex={-1} aria-labelledby={status} aria-describedby={status+'-note'}>
      <h2 className="subhead" id={status}>{a.grade.correct&&prefs.celebrate&&!reduced&&<Check className="success-check" aria-hidden/>}{statusText(a)}</h2><p id={status+'-note'}>{a.grade.feedback}</p>
      <small>{known&&a.confidence!=='guess'?'First try without help':a.confidence==='guess'?'Marked as a guess':'Practice with support or a repeated case'}</small>
      {a.grade.correct&&a.confidence==='guess'&&<label className="field">What decides which model fits here?<textarea rows={2} value={q.reasoning} onChange={e=>patch({reasoning:e.target.value})} maxLength={1200}/></label>}
    </div>}
    {a&&!a.grade.correct&&!q.reveal&&<div className="actions">
      <button className="secondary" onClick={()=>{focus('retry');patch({graded:null,confidence:''})}}>Revise my answer</button>
      <Link href={'/repair/'+a.item.skill+'?back='+encodeURIComponent(repairTarget(s))}>{foundation?'Check the prerequisite':'Try a short repair'}</Link>
    </div>}
    {repeated&&!q.reveal&&<p>This response and one on a different problem fit the same possible error. {foundation?'Try a prerequisite check or continue here.':'Compare the two responses in your mistake notebook or try a short repair.'}</p>}
    {!a?.grade.correct&&!q.reveal&&<div className="stack-tight coach">
      <div className="actions">
        <button className="link" aria-controls={help} aria-expanded={q.hints>0&&!hidden}
          onClick={()=>q.hints<2?assist(s,false):hide(!hidden)}>
          {!q.hints?(firstShown?'Keep hint for revision':'Ask the coach'):q.hints===1?'Next hint':hidden?'Show hints':'Hide hints'}
        </button>
        <button className="link" onClick={()=>{focus('solution');assist(s,true)}}>Show solution</button>
      </div>
      <div className="stack-tight" id={help} aria-live="polite" aria-relevant="additions">
        {!hidden&&firstShown&&q.hints===1&&<small>The hint above will stay with your answer when you revise.</small>}
        {!hidden&&q.item.hints.slice(0,q.hints).map((h,i)=>i===0&&firstShown?null:<p className="sheet" key={i}>{h}</p>)}
      </div>
    </div>}
    {q.reveal&&<div data-step="solution" role="group" aria-label="Solution" tabIndex={-1}><Solution item={q.item}/></div>}
    {a&&!a.grade.correct&&!sealed(s.kind)&&<RepairProbe attempt={a}/>}
  </div>
}
function PracticeSummary({s}:{s:Sheet}){
  const book=useBook(),id=s.questions[0].item.skill
  const [error,say]=useState('')
  const rows=s.questions.flatMap(q=>q.first?[q.first]:[])
  const clean=rows.filter(r=>book[r.item.skill].eligible.some(x=>x.id===r.id))
  const result=score(rows)
  const {repairs,postponed,multiple}=followUps(s,book)
  const back=s.returnTo&&safeRoute(s.returnTo)?s.returnTo:''
  const notebook=s.kind==='repair'&&backToNotebook(back)
  const ids=notebook?new Set(new URLSearchParams(s.origin.split('?')[1]).get('recheck')?.split('~')):undefined
  const entries=ids?casebook(book).filter(e=>ids.has(e.a.id)):[]
  const resume=async()=>{
    try{
      const target=new URL(back,location.origin)
      const id=target.pathname.split('/')[2],prior=openSheet(id)
      if(prior)await variant(id,Number(target.searchParams.get('question')??prior.index),Number(target.searchParams.get('case')??0))
      go(target.pathname)
    }catch{say('The fresh problem didn’t load. Your original question is still saved.')}
  }
  return <div className="page narrow flow problem">
    <Tag>{s.title}</Tag><h1 tabIndex={-1}>What changed?</h1>
    <p className="lead">{clean.length} of {s.questions.length} correct on a fresh, unaided first attempt. {result.partial?result.partial+' with partial credit. ':''}{s.questions.some(q=>q.hints||q.reveal)?'You also used the coach. Keep those cases for another try.':''}</p>
    {postponed.map(({skill,day,due})=><p key={skill} className="inkline">
      {multiple&&<><strong>{titleFor(skill)}</strong> · </>}Your review stays at the same interval. {due?
        <Link href={'/review/'+skill}>Try the next problem from memory</Link>:
        <>Try a different problem from memory on {calendarLabel(day)}.</>}
    </p>)}
    {notebook&&entries.length>0&&<section className="stack-tight head-rule">
      <h2 className="subhead">What this checked</h2>
      {s.questions.map((q,i)=>{
        const e=entries.find(r=>r.a.item.skill===q.item.skill)
        if(!e)return null
        const fresh=clean.some(a=>a.id===q.first?.id)
        const related=!direct(relation(e.a,q.item))
        const note=!fresh?'This response adds no independent success.':
          related?'You solved a related problem. It checks a different decision.':
          e.status==='checked'&&e.success?.id===q.first?.id?'This answer independently checked the earlier step.':
          'The notebook compares this answer with the other checks on this step.'
        return <p key={i}><strong>{titleFor(q.item.skill)}</strong> · {note}</p>
      })}
    </section>}
    {['review','repair','transfer'].includes(s.kind)&&!multiple&&<TransferOption skill={book[id]}/>}
    {s.brief?.question&&<section className="head-rule stack-tight"><h2 className="subhead">Compare the first two decisions</h2>
      <p>{s.brief.question}</p>
      <p>Read the two solutions below. What would you look for first if you met either machine again?</p></section>}
    <div>{s.questions.map((q,i)=><Fold key={i} title={(i+1)+' · '+titleFor(q.item.skill)+' / '+(q.first?statusText(q.first):'Solution shown')}>
      {q.first?<ReviewItem a={q.first}/>:<><p>{q.item.stem}</p><Solution item={q.item}/></>}
      {q.graded&&q.tries>1&&<p>Last try · {answerText(q.item,q.graded.answer)} · {statusText(q.graded)}</p>}
      {q.reasoning&&<p>{q.reasoning}</p>}
      <p>{book[q.item.skill].state}{book[q.item.skill].dueDay!==undefined?' · Next check '+calendarLabel(book[q.item.skill].dueDay!):''}</p>
    </Fold>)}</div>
    <div className="actions">{back&&back.startsWith('/session/')?<button className="primary" onClick={resume}>Try another version</button>:back?<Action href={back}>{back.startsWith('/today/session?')?s.origin.startsWith('/quiz/')?'Return to session notes':'Continue the session':backToLab(back)?'Return to my setup':backToNotebook(back)?'Return to the notebook':'Return to the repair'}</Action>:s.kind==='lesson'?<Action href={'/lesson/'+id+'?step=reflect'}>Compare with my prediction</Action>:<Action href="/today">Return to my desk</Action>}
      {repairs.map(skill=><Link key={skill} href={'/repair/'+skill}>{multiple?'Revisit '+titleFor(skill):'Check the step I missed'}</Link>)}
      <Link href="/practice">Choose more practice</Link>
    </div>
    {error&&<p role="alert">{error} <Link href={back}>Open original</Link></p>}
  </div>
}
/** Load feedback only after a learner opens a submitted question. Opening
 * an omitted solution counts as exposure but never adds a scored answer. */
function SubmittedAnswer({a,index,note,flag}:{a:Attempt,index:number,note?:string,flag?:boolean}){
  const [read,show]=useState(false)
  const e=useBook()[a.item.skill]
  const label=[index+' · '+titleFor(a.item.skill),statusText(a),flag?'Flagged':'',missed(a)&&a.confidence==='sure'?'Marked certain':''].filter(Boolean).join(' / ')
  return <Fold title={label} whenOpened={()=>{if(!read){markExplanation(a);show(true)}}}>
    {read&&<div className="stack">
      <ReviewItem a={a}/>
      {note&&<p>Your notes · {note}</p>}
      {a.grade.correct&&a.prior==='question'&&<p>You earned the point. This question or its answer has come up in the same setup before, so it adds no new evidence of independence.</p>}
      {attempted(a)&&a.presented&&a.presented.day<a.day&&<p>First shown {calendarLabel(a.presented.day)}. We use that day to check recall, even when you hand in the paper later.</p>}
      {a.confidence==='guess'&&a.grade.correct&&<p>You marked this as a guess. Your test earns the point. A new case can show whether you can choose the same method independently.</p>}
      {missed(a)&&<RepairProbe attempt={a}/>}
      <div className="stack-tight"><p>Skill evidence · {e.state}</p><Link href={'/progress/'+a.item.skill}>Inspect the evidence</Link></div>
    </div>}
  </Fold>
}
export function Report({report:t,sheet}:{report:Submission,sheet?:Sheet}){
  const book=useBook(),placement=t.kind==='placement'
  const [filter,choose]=useState('all')
  const answerHeading=useRef<HTMLHeadingElement>(null)
  // Older reports can recover the difference between skipped and unsure
  // from the matching local question. Never infer it from the grade alone.
  const rows=t.rows.map((a,i)=>a.unsure===undefined&&sheet?.questions[i]?.unsure?{...a,unsure:true}:a)
  const r=score(rows)
  const {tried,showed,guessed,certain,repairs,unsampled,step,why,skipped,unsure,invalid,excluded}=reportGuide(rows,book)
  const chapter=t.kind==='chapter'?chapterFor(rows[0].item.skill).id:''
  const again=chapter?'/test/'+chapter:'/exam'
  const withQuestion=rows.map((a,i)=>({a,i,q:sheet?.questions[i]}))
  const flagged=withQuestion.filter(x=>x.q?.flag)
  const choices:[string,string][]=[['all','All questions']]
  if(repairs.length)choices.push(['errors','Missed or partial'])
  if(certain.length+guessed.length)choices.push(['confidence','Confidence mismatches'])
  if(r.empty)choices.push(['empty','Blank or incomplete'])
  if(flagged.length)choices.push(['flagged','Flagged'])
  if(!placement)for(const purpose of purposes){
    if(rows.some(r=>r.item.purpose===purpose))choices.push(['type-'+purpose,purposeLabel(purpose)])
  }
  const active=choices.some(([value])=>value===filter)?filter:'all'
  const show=withQuestion.filter(({a,q})=>active==='all'||active==='type-'+a.item.purpose||(active==='errors'?missed(a):active==='confidence'?mismatch(a):active==='empty'?!attempted(a):q?.flag))
  const summary=(items:Attempt[])=>items.map(a=>titleFor(a.item.skill)).join(' · ')
  return <div className="page narrow flow problem">
    <Back href="/practice">Practice</Back><Tag>{placement?'Placement report':'Test report / Form '+t.form}</Tag>
    <h1 tabIndex={-1}>{placement?'Where to begin':t.title}</h1>
    {t.reason==='expired'&&<p className="inkline">Time ran out. We scored the last answers saved before the deadline.</p>}
    {placement?<section className="stack">
      <p className="lead">{tried.length?'You answered '+tried.length+' of '+rows.length+' questions. '+showed.length+' correct on fresh questions without guessing.':'There’s no placement evidence from this check yet.'}</p>
      <p>{why}</p>
      <Action href={'/lesson/'+step.id}>{step.title}</Action>
      <p className="caption">This is a suggested starting point. One diagnostic problem alone cannot establish independence.</p>
      <div className="stack-tight">
        {!!showed.length&&<p><strong>Answered correctly without guessing</strong> · {showed.map(titleFor).join(' · ')}</p>}
        {!!excluded.length&&<p><strong>Already seen or ineligible for new evidence</strong> · {summary(excluded)}. You can review your answers below.</p>}
        {!!skipped.length&&<p><strong>Skipped</strong> · {summary(skipped)}</p>}
        {!!unsure.length&&<p><strong>Marked unsure</strong> · {summary(unsure)}</p>}
        {!!invalid.length&&<p><strong>Incomplete entries</strong> · {summary(invalid)}</p>}
        <Fold title={'Skills not sampled · '+unsampled.length}>
          <p>The check never asked about these skills. You can try any of them directly.</p>
          <div>{unsampled.map(s=><Link key={s.id} className="ruled-row" href={'/lesson/'+s.id}>{s.id.replace('-','.')} · {s.title}</Link>)}</div>
        </Fold>
      </div>
    </section>:<><div className="between"><span className="score">{readable(r.points)} / {r.total}</span><small>{t.timed?'Timed':'Untimed'} · {stamp(t.seconds)}</small></div>
      <p>{r.correct} correct · {r.partial} partial · {r.missed} incorrect · {r.empty} blank or incomplete. Each problem is worth one point.</p>
      <PaperAnalysis report={t} book={book} select={purpose=>{
        choose('type-'+purpose)
        requestAnimationFrame(()=>answerHeading.current?.focus())
      }}/></>}
    <section className="stack head-rule">
      <h2 tabIndex={-1} ref={answerHeading}>{placement?'Skills sampled':'Your answers'}</h2>
      {!!certain.length&&<p><strong>{certain.length} missed despite high confidence.</strong> Check which assumption or calculation led to that choice.</p>}
      {!!guessed.length&&<p><strong>{guessed.length} correct while guessing.</strong> These answers count toward the score. They don’t establish independence.</p>}
      <p>Open a problem to compare your response with a worked solution.</p>
      {choices.length>1&&<label className="field">Show answers
        <select value={active} onChange={e=>choose(e.target.value)}>{choices.map(([key,name])=><option key={key} value={key}>{name}</option>)}</select>
      </label>}
      <div><small role="status">Showing {show.length} of {rows.length} questions</small>
        {show.map(({a,q,i})=><SubmittedAnswer key={a.id} index={i+1} a={a} note={q?.notes} flag={q?.flag}/>)}
      </div>
    </section>
    {repairs.length>0&&<section className="stack head-rule"><h2>Repair plan</h2>
      <p>Take one short check at a time. {certain.length?'Start with a question you felt sure about.':'Try a different problem after you review the explanation.'}</p>
      {repairs.slice(0,3).map(id=><Link href={'/repair/'+id} key={id}>{titleFor(id)}</Link>)}
    </section>}
    <div className="actions">{!placement&&<Action href={again+'?form='+(t.form==='A'?'B':'A')}>Try form {t.form==='A'?'B':'A'}</Action>}<Link href="/learn">Browse lessons</Link><Link href="/progress">Progress</Link></div>
  </div>
}
