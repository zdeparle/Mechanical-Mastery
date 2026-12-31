import {lazy,Suspense,useEffect,useId,useLayoutEffect,useMemo,useRef,useState} from 'react'
import {ArrowRight,Flag,Check} from 'lucide-react'
import {Link,go,shortDate,useRoute} from '../core/route'
import {Measured} from './Measured'
import {paragraphs} from './paragraphs'
import {displayed} from './choices'
import {printedResult,answerGuide} from './mark'
import {useVault} from '../core/vault'
import {testClock} from '../core/testTime'
import {Action,Back,Fold,Loader,Modal,Tag} from '../ui/base'
import {ConfidenceSelect} from '../ui/controls'
import {Equation} from './Equation'
import {Steps} from './WeekReader'
import {examPlates,PaperDiagram,type Plates} from './figures/PaperDiagram'
import {FurtherStudy,useReadingList} from './books/FurtherStudy'
import {NumberEntryHelp} from './NumberEntryHelp'
import {Conversion} from './Conversion'
import {weeks} from './editions'
import {findCourse,href} from './catalog'
import {reviews} from './reviews'
import {sheetPath} from './review/plan'
import {papers} from './papers'
import type {Exercise,Assessment} from './types'
import {elapsedTime,editionNote,resolvePaper,solutionFor,type Script,type ScriptRow,type Publication,syntax,answerLabel,paperKey,handInKey,examLink,resume,resultFor,due} from './paper'
import {startPaper,handIn,revise,history} from './desk'
import '../ui/problem.css'

const nameOf=(form:string)=>(form.startsWith('mid')?'Midterm ':'Final ')+form.slice(-1).toUpperCase()
const answered=(r:ScriptRow)=>!!r.entry.trim()
const savedLabel=(p:Script)=>nameOf(p.form)+' · '+shortDate(p.started)+' · '+(p.deadline?'Timed':'Untimed')
const weekTitle=(course:string,week:string)=>weeks.find(r=>r.course===course&&r.id===week)?.title??'Week '+week

function MissingPaper({course}:{course:string}){
  return <div className="page narrow stack">
    <h1>Paper unavailable</h1>
    <p>Check that you’re using the profile where you started this paper. If it came from a newer course edition, reconnect and refresh the build log.</p>
    <Action href={href(course)}>Return to the course</Action>
    <Link href="/status">Check for updates</Link>
  </div>
}

function Start({pub,exam,plates}:{pub:Publication,exam:Assessment,plates:Plates}){
  const [timed,time]=useState(false)
  const [error,warn]=useState(false)
  const starting=useRef(false)
  const {active,finished}=history(pub.course)
  const earlier=finished.filter(p=>p.form===pub.id)
  const pending=active.find(p=>p.form===pub.id)
  const unavailable=pending&&!resolvePaper(papers,pub.course,pub.id,pending.id,pending)
  const alternative=papers.find(p=>p.course===pub.course&&p.current&&p.id===pub.id.slice(0,-1)+(pub.id.endsWith('a')?'b':'a'))
  function begin(){
    if(starting.current)return
    starting.current=true
    const p=startPaper(pub,timed)
    if(p)go(resume(p))
    else {warn(true);starting.current=false}
  }
  return <article className="page narrow flow degree">
    <Back href={href(pub.course)}>{findCourse(pub.course)?.title}</Back>
    <Tag>Course assessment / {pub.id.startsWith('mid')?'Weeks 1–7':'Weeks 1–14'}</Tag>
    <h1>{pub.title}</h1>
    <p className="lead">{pub.length} questions · {pub.minutes} minutes suggested</p>
    <p>{exam.description}</p>
    {pub.drawings&&(Object.values(plates).includes(null)
      ?<p className="caption" role="status">Loading diagrams. You can start from the written questions.</p>
      :Object.values(plates).includes(false)
      ?<p className="inkline" role="status">The diagrams could not load. You can work from the text or reconnect and reload before starting.</p>
      :<p className="caption">Choose <b>Enlarge diagram</b> to inspect a drawing. Use the stated dimensions for your calculations.</p>)}
    <section className="stack head-rule">
      <h2>Test conditions</h2>
      <p>Use scratch paper and a scientific calculator. Close your notes, the course and any formula sheet. Equations supplied with the question are available throughout.</p>
      <p>Each answer is worth one point. Flag a question to come back to it. You’ll see the solutions, a breakdown by week and a suggested review after you submit.</p>
      {pending?<div className="inkline stack">
        <p>{pending.rows.filter(answered).length} answered · Started {shortDate(pending.started)}</p>
        {unavailable?<p>This edition is unavailable on this device. Reconnect to check for an update. Your saved answers are intact.</p>:
          pending.edition!==pub.edition&&<p>This sitting keeps the earlier questions and marking rules you started with.</p>}
        <div>{unavailable?<Action href="/status">Check for updates</Action>:<Action href={resume(pending)}>Resume {nameOf(pub.id)}</Action>}</div>
      </div>:<>
        <fieldset className="choices">
          <legend>Choose a pace</legend>
          <label><input type="radio" name="pace" checked={!timed} onChange={()=>time(false)}/>Untimed · Save and return</label>
          <label><input type="radio" name="pace" checked={timed} onChange={()=>time(true)}/>Timed · {pub.minutes} minutes</label>
        </fieldset>
        {timed&&<p className="inkline">The clock continues if you leave. The paper closes at the deadline, including while this browser is closed.</p>}
        {earlier.length>0&&<p>{earlier.some(p=>p.edition===pub.edition)?'You’ve completed this edition. A repeat uses the same questions.':'You took an earlier edition. You may recognize some of these questions.'} Choose the other form for a different set.</p>}
        <div className="actions"><button className="primary" onClick={begin}>Start {nameOf(pub.id)} <ArrowRight size={18}/></button></div>
      </>}
      {error&&<p role="alert">The paper could not be saved. Check local storage before starting.</p>}
      {alternative&&<Link href={examLink(pub.course,alternative.id)}>Use {nameOf(alternative.id)}</Link>}
    </section>
    {earlier.length>0&&<section className="stack"><h2>Submitted papers</h2>{earlier.map(p=><Link className="ruled-row" key={p.id} href={resume(p)}>{savedLabel(p)}{editionNote(papers,p)} <ArrowRight size={18}/></Link>)}</section>}
  </article>
}

function Timer({p}:{p:Script}){
  const [now,set]=useState(()=>testClock(p))
  useEffect(()=>{
    if(!p.deadline)return
    const tick=()=>{
      const at=testClock(p)
      if(due(p,at))handIn(p.id,at)
      else set(at)
    }
    tick()
    const t=window.setInterval(tick,450)
    document.addEventListener('visibilitychange',tick)
    return ()=>{clearInterval(t);document.removeEventListener('visibilitychange',tick)}
  },[p.id,p.deadline,p.observed])
  const seconds=Math.max(0,Math.ceil((p.deadline-now)/1000))
  return p.deadline?<span role="timer" className="mono">{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,'0')} left</span>:<span>Untimed</span>
}
function Entry({task,row,update,warning}:{task:Exercise,row:ScriptRow,update:(r:Partial<ScriptRow>)=>void,warning:string}){
  const name=useId()
  if(task.kind==='choice')return <fieldset className="choices"><legend>Choose one answer.</legend>
    {displayed(task).map(({option:o,index:i})=><label key={i}>
      <input type="radio" name={name} value={i} checked={row.entry===String(i)} onChange={()=>update({entry:String(i)})}/>
      <span>{o.text}</span>
    </label>)}
  </fieldset>
  return <div className="field">
    <label htmlFor={name}>{task.label}{task.unit?' ('+task.unit+')':''}</label>
    <input id={name} maxLength={100} type="text" autoCapitalize="off" spellCheck={false} value={row.entry} onChange={e=>update({entry:e.target.value})}
      aria-invalid={warning?true:undefined} aria-describedby={name+'-guide'+(warning?' '+name+'-issue':'')}/>
    <small id={name+'-guide'}>{answerGuide(task)}</small>
    {warning&&<small id={name+'-issue'} className="oxide">{warning}</small>}
    {warning&&<NumberEntryHelp field={task} text={row.entry} inputId={name} choose={entry=>update({entry})}/>}
  </div>
}

function QuestionText({id,edition,slot,prompt}:{id?:string,edition:string,slot:number,prompt:string}){
  return <div id={id} className="exam-stem">{paragraphs(edition,slot,prompt).map((text,j)=><p key={j}><Measured text={text}/></p>)}</div>
}

function Sitting({p,exam,current,plates}:{p:Script,exam:Assessment,current:boolean,plates:Plates}){
  const [ask,confirm]=useState(false)
  const [returnTo,focusRow]=useState<number>()
  const heading=useRef<HTMLHeadingElement>(null)
  const [error,warn]=useState('')
  const i=p.index,n=p.rows.length,here=p.rows[i],task=exam.questions[i].task
  const issues=useMemo(()=>p.review?p.rows.map((r,j)=>syntax(exam.questions[j].task,r.entry)):[],[p.rows,p.review,exam])
  const check=issues.findIndex(Boolean)
  const warning=i===returnTo?syntax(task,here.entry):''
  useLayoutEffect(()=>{
    const target=heading.current
    if(!target)return
    const field=target.closest('.answer-body')?.querySelector<HTMLElement>('[aria-invalid=true]')
    if(!p.review&&returnTo===i&&field){
      field.focus({preventScroll:true});field.scrollIntoView({block:'center'})
    }else{
      target.focus({preventScroll:true})
      window.scrollTo(0,0)
      // At high zoom the masthead can push even the question number out
      // of view. Keep room for the prompt without hiding a running timer.
      if(target.getBoundingClientRect().bottom>window.innerHeight*.75){
        const timer=target.closest('.degree.problem')?.querySelector('[role=timer]')
        const start=timer??target
        start.scrollIntoView({block:'start'})
      }
    }
  },[i,p.review])
  const change=(delta:Parameters<typeof revise>[1])=>{
    if(!revise(p.id,delta))warn('This answer could not be saved. Check your storage and the current paper.')
    else warn('')
  }
  const edit=(patch:Partial<ScriptRow>)=>change({atRow:i,patch})
  const jump=(j:number)=>{
    confirm(false);focusRow(issues[j]?j:undefined);change({index:j,review:false})
  }
  const submitted=p.rows.filter(answered).length,flags=p.rows.filter(r=>r.flag).length
  const overview=<p>{submitted} of {n} answered · {flags} flagged</p>
  const correction=check>=0&&<div className="stack-tight inkline">
    <p>Check the format of question {check+1}. You can still submit with an incomplete entry.</p>
    <button type="button" className="link" onClick={()=>jump(check)}>Check question {check+1} <ArrowRight size={16}/></button>
  </div>
  return <div className="page degree problem stack">
    <div className="between">
      <Back href={href(p.course)}>Save and return to course</Back>
      <Timer p={p}/>
    </div>
    {error&&<p role="alert">{error}</p>}
    {!current&&<small>Earlier edition · Your questions and marking rules are unchanged.</small>}
    {p.review?<div className="stack">
      <Tag>{exam.title}</Tag><h1 ref={heading} tabIndex={-1}>Review your paper</h1>
      {overview}{correction}
      {p.rows.map((r,j)=><button type="button" key={j} className="ruled-row" onClick={()=>jump(j)}>
        <span className="stack-tight"><b>{j+1}. {exam.questions[j].task.prompt}</b>
          <span>{answerLabel(exam.questions[j].task,r.entry)}{r.flag?' · Flagged':''}</span>
          {issues[j]&&<small className="oxide">Check format · {issues[j]}</small>}
        </span><ArrowRight size={18}/>
      </button>)}
      <div className="actions"><button className="primary" onClick={()=>confirm(true)}>Submit paper</button>
        <button className="link" onClick={()=>jump(i)}>Keep working</button></div>
    </div>:<div className="spread" key={i}>
      <section className="flow answer-body">
        <h1 className="exam-heading" tabIndex={-1} ref={heading} aria-describedby="question-stem">
          <span>{exam.title}</span>
          <span className="exam-index"><span className="index-word">Question </span><b>{i+1}</b> of {n}</span>
        </h1>
        <QuestionText id="question-stem" edition={p.edition} slot={i+1} prompt={task.prompt}/>
        {task.math&&<Equation value={task.math} wrap/>}
        <PaperDiagram plates={plates} slot={i+1}/>
        <Entry task={task} row={here} update={edit} warning={warning}/>
        <ConfidenceSelect value={here.confidence} set={confidence=>edit({confidence})}/>
        <Fold title={here.notes?'Working notes · Saved':'Working notes'}>
          <label htmlFor="exam-notes" className="field">Working notes</label>
          <textarea id="exam-notes" rows={5} maxLength={2600} value={here.notes} onChange={e=>edit({notes:e.target.value})}/>
        </Fold>
        <div className="actions">
          {i>0&&<button className="link" onClick={()=>jump(i-1)}>Previous</button>}
          <button className="primary" onClick={()=>i<n-1?jump(i+1):change({review:true})}>{i<n-1?'Next question':'Review paper'} <ArrowRight size={16}/></button>
          <button className="subtle" aria-pressed={here.flag} onClick={()=>edit({flag:!here.flag})}><Flag size={16}/> Flag for review</button>
        </div>
      </section>
      <aside className="stack paper-index">
        {overview}
        <nav className="marker-grid" data-length={n} aria-label="Paper questions">{p.rows.map((r,j)=><button key={j} className="marker"
          aria-label={'Question '+(j+1)+(answered(r)?', answered':', unanswered')+(r.flag?', flagged':'')}
          aria-current={j===i?'step':undefined} onClick={()=>jump(j)}>
          {j+1}{r.flag?<Flag size={13} className="flag"/>:answered(r)&&<Check size={13}/>}
        </button>)}</nav>
        {i!==n-1&&<button className="secondary" onClick={()=>change({review:true})}>Review paper</button>}
        <p className="caption">Your answers are saved as you work. Changes in another tab can replace an earlier draft.</p>
        <Fold title="Test conditions"><p>{exam.description}</p><p>Scratch paper and calculator only. Use the equations printed on the paper.</p></Fold>
      </aside>
    </div>}
    {ask&&<Modal title="Hand in this paper?" close={()=>confirm(false)}>
      <div className="stack">{overview}
        <p>{n-submitted} unanswered. You can review the solutions after you submit. This copy will be closed to changes.</p>
        {correction}
        <div className="actions">
          <button className="primary" onClick={()=>{confirm(false);if(!handIn(p.id))warn('The submission could not be saved. Your paper is still available.')}}>Submit now</button>
          <button className="link" onClick={()=>confirm(false)}>Keep reviewing</button>
        </div>
      </div>
    </Modal>}
  </div>
}

function Review({p,exam,current,plates}:{p:Script,exam:Assessment,current:boolean,plates:Plates}){
  const reading=useReadingList(p.course,current)
  const {marks,weeks:breakdown,right,empty,targets,mistakes,guesses}=resultFor(p,exam)
  const other=papers.find(r=>r.course===p.course&&r.current&&r.id===p.form.slice(0,-1)+(p.form.endsWith('a')?'b':'a'))
  const previous=other&&history(p.course).finished.some(row=>row.form===other.id)
  const [filter,choose]=useState<'all'|'miss'|'flag'|'calibration'>('all')
  const rowWord=(n:number)=>n===1?'question':'questions'
  return <article className="page degree reader flow">
    <Back href={href(p.course)}>Back to the course</Back>
    <header className="stack">
      <Tag>{p.deadline&&p.finished>=p.deadline?'Time expired':'Submitted'} / {shortDate(p.finished)}</Tag>
      <h1>{exam.title}</h1>
      <p className="lead">{right} of {marks.length} correct · {empty} unanswered</p>
      {!current&&<p className="inkline">Earlier edition · This score uses the questions and marking rules from your original paper.</p>}
      <p>{p.deadline?'Timed':'Untimed'} · {elapsedTime(p.started,p.finished)} elapsed. Each correct answer earns one point. Use the breakdown to choose a problem to revisit.</p>
    </header>
    <div className="degree-spread">
      <aside className="stack head-rule">
        <h2>By week</h2>
        <p className="caption">This paper samples each topic. A single answer gives limited evidence.</p>
        <div>{breakdown.map(({week,right,total})=><Link className="ruled-row" key={week} href={href(p.course,week)}>
          <span>{weekTitle(p.course,week)}</span><b className="mono">{right}/{total}</b>
        </Link>)}</div>
      </aside>
      <div className="flow">
        <section className="head-rule stack">
          <h2>What to revisit</h2>
          <p>{mistakes} {rowWord(mistakes)} missed with high confidence · {guesses} correct by guessing.</p>
          {targets.length?<>
            <p>Start with answers you felt certain about. Identify the assumption that failed, then try a problem without looking at its solution.</p>
            {targets.slice(0,3).map(week=><Link className="link" key={week} href={href(p.course,week)+'#problems'}>
              {weekTitle(p.course,week)} <ArrowRight size={16}/>
            </Link>)}
          </>:<p>Explain the result you found hardest. Change a boundary condition and predict whether your reasoning would still hold.</p>}
          {reviews.some(r=>r.course===p.course)&&<Link href={sheetPath(p.course,targets[0]??'',p.form.startsWith('mid-')?'midterm':'all')}>Review with the study sheet</Link>}
          {other&&<Link href={examLink(p.course,other.id)}>{previous?'Return to':'Try'} {nameOf(other.id)}{previous?' · taken before':' · different problems'}</Link>}
        </section>
        <section className="head-rule flow" id="answers">
          <h2>Your answers</h2>
          <label className="field">Show answers
            <select value={filter} onChange={e=>choose(e.target.value as typeof filter)}>
              <option value="all">All questions</option>
              <option value="miss">Missed or unanswered</option>
              <option value="flag">Flagged for review</option>
              <option value="calibration">Surprises and correct guesses</option>
            </select>
          </label>
          {marks.every(m=>filter==='miss'?m.correct:filter==='flag'?!m.row.flag:filter==='calibration'?!m.surprise&&!m.uncertain:false)&&<p>No questions match this selection.</p>}
          {marks.map(({task,week,row,mark,correct,uncertain,surprise},i)=>{
            if(filter==='flag'&&!row.flag||filter==='miss'&&correct||filter==='calibration'&&!uncertain&&!surprise)return null
            return <section className="head-rule stack" key={i}>
              <Tag>Question {i+1} / {correct?'1 of 1':'0 of 1'}{row.flag?' / Flagged':''}</Tag>
              <h3>{correct?uncertain?'Correct guess':'Correct':mark.state==='empty'?'Unanswered':mark.state==='invalid'?'Entry problem':surprise?'Missed with high confidence':'Incorrect'}</h3>
              <QuestionText edition={p.edition} slot={i+1} prompt={task.prompt}/>{task.math&&<Equation value={task.math} wrap/>}
              <PaperDiagram plates={plates} slot={i+1}/>
              <p><b>Your answer</b> · {answerLabel(task,row.entry)}{task.kind==='number'&&task.unit&&row.entry.trim()?' (field in '+task.unit+')':''}</p>
              <Conversion task={task} entry={row.entry}/>
              {!correct&&<p className="inkline">{mark.note}</p>}
              {row.notes&&<Fold title="Working notes"><p style={{whiteSpace:'pre-wrap'}}>{row.notes}</p></Fold>}
              <Fold title="Worked solution">
                <div className="stack">
                  <p><strong>{printedResult(task,8)}</strong></p>
                  <Steps rows={solutionFor(p,i,task)}/><p className="inkline">{task.check}</p>
                  <FurtherStudy course={p.course} item={reading.find(r=>r.week===week)}/>
                </div>
              </Fold>
              <Link href={href(p.course,week)}>Review week {week} · {weekTitle(p.course,week)}</Link>
            </section>
          })}
        </section>
      </div>
    </div>
  </article>
}

function Open({pub,paper}:{pub:Publication,paper?:Script}){
  // A slow drawing must not hide a running timer or the answer fields.
  // Keep the learner's focus and any draft input when the figures arrive.
  const [plates,setPlates]=useState<Plates>(()=>Object.fromEntries((pub.drawings?.slots??[]).map(n=>[n,null])))
  useEffect(()=>{
    if(!pub.drawings)return
    let active=true
    void examPlates(pub).then(result=>{if(active)setPlates(result)})
    return ()=>{active=false}
  },[pub])
  const Screen=useMemo(()=>lazy(async()=>{
    const exam=await pub.read()
    return {default:({attempt,plates}:{attempt?:Script,plates:Plates})=>!attempt?<Start pub={pub} exam={exam} plates={plates}/>:
      attempt.finished?<Review p={attempt} exam={exam} current={pub.current} plates={plates}/>:<Sitting p={attempt} exam={exam} current={pub.current} plates={plates}/>}
  }),[pub])
  return <Suspense fallback={<Loader label="Opening paper…"/>}><Screen attempt={paper} plates={plates} key={paper?.id}/></Suspense>
}
export default function Exam({course,form}:{course:string,form:string}){
  const {query,hash}=useRoute(),id=query.get('paper')
  const db=useVault()
  const p=id?db.get<Script>(handInKey(id))??db.get<Script>(paperKey(id)):undefined
  const pub=resolvePaper(papers,course,form,id,p)
  useEffect(()=>{document.title=[pub?.title??'Course paper','Mechanical Mastery'].join(' · ')},[pub,id,hash])
  if(!pub)return <MissingPaper course={course}/>
  return <Open key={pub.edition} pub={pub} paper={p}/>
}
