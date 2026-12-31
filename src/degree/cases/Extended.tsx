import {lazy,Suspense,useLayoutEffect,useMemo,useState,useRef,type Dispatch,type SetStateAction} from 'react'
import {ArrowRight,Download} from 'lucide-react'
import {Back,Fold,Loader,Tag} from '../../ui/base'
import {useMedia,useSaved,useVault} from '../../core/vault'
import {Link,useRoute} from '../../core/route'
import {Equation} from '../Equation'
import {findCourse,href,openingWeeks} from '../catalog'
import {termUrl} from '../term'
import {evaluate,printedResult,answerGuide} from '../mark'
import {Conversion} from '../Conversion'
import {Diagram} from '../figures/Ink'
import {Measured} from '../Measured'
import {useStudyHelp} from '../useStudyHelp'
import type {Exercise} from '../types'
import {displayed} from '../choices'
import {Steps} from '../WeekReader'
import {PrintBlank,PaperProblems} from '../Worksheet'
import type {CaseEntry,CaseStage,Part,StudyCase} from './types'
import {answerText,available,blankStage,caseFor,caseKey,caseUrl,caseHistory,copyUrl,workingCopy,changed,checkStage,helped,initialReview,marks,myWork,type StageWork,type WritingReview} from './record'
import {BriefText} from './BriefText'
import {Sources,caseReading} from './Sources'
import './extended.css'

type Props={row:CaseEntry,problem:StudyCase}
type Update<T>=Dispatch<SetStateAction<T>>
const labels={main:'A',transfer:'B'}
const titles={main:'Original problem',transfer:'Changed conditions'}
const replace=<T,>(values:T[],i:number,v:T)=>values.map((x,index)=>index===i?v:x)
const code=(part:Part,i:number)=>labels[part]+(i+1)

function CasePaper({row,problem:p}:Props){
  const course=findCourse(row.course)!
  return <article className="study-print case-paper">
    <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Extended problem / Term {course.term} / Week {row.week}</span></div>
    <p className="study-print-course">{course.title}</p>
    <h1>{row.title}</h1>
    <p>Show your assumptions and units. Check the first result before turning to the changed conditions.</p>
    {(['main','transfer'] as const).map(part=><div className={'case-page case-'+part+(part==='transfer'&&p.drawings?.transfer&&p.transfer.tasks.length>2?' case-compact':'')} key={part}>
      <section><h2>{labels[part]}. {titles[part]}</h2>
        <BriefText edition={row.edition} part={part} text={p[part].brief}/>
        <Diagram print item={p.drawings?.[part]} folio={'Fig. '+labels[part]}/>
        {p[part].math&&<Equation value={p[part].math!}/>}
        {part==='main'&&<><p><Measured text={p.setup}/></p><div className="study-print-lines"><i/><i/></div></>}
      </section>
      <PaperProblems prefix={labels[part]} tasks={p[part].tasks}/>
      <section className="case-defense"><h2>Defend your reasoning</h2><p><Measured text={p[part].defend}/></p>
        <div className="study-print-lines" aria-hidden="true">{Array.from({length:part==='main'?12:6},(_,i)=><i key={i}/>)}</div>
        <p className="study-print-return">Review part {labels[part]} in Mechanical Mastery · {caseUrl(row)}</p>
      </section>
    </div>)}
  </article>
}

function Answer({task:q,entry,edit,warning,id}:{task:Exercise,entry:string,edit:(s:string)=>void,warning:string,id:string}){
  const error=warning?id+'-error':undefined
  return <>
    <p id={id+'-prompt'}><Measured text={q.prompt}/></p>
    {q.math&&<Equation value={q.math} wrap/>}
    {q.kind==='number'?<div className="stack-tight">
      <label htmlFor={id+'-entry'}>{q.label}{q.unit?' ('+q.unit+')':''}</label>
      <input id={id+'-entry'} type="text" value={entry} spellCheck={false} autoCapitalize="off" maxLength={100}
        aria-describedby={[id+'-prompt',id+'-range',error].filter(Boolean).join(' ')}
        aria-invalid={!!warning||undefined} onChange={e=>edit(e.target.value)}/>
      <small id={id+'-range'}>{answerGuide(q)}</small>
    </div>:<fieldset className="choices" aria-labelledby={id+'-prompt'} aria-describedby={error}>
      {displayed(q).map(({option:o,index:j})=><label key={j}>
        <input type="radio" name={id} value={j} checked={entry===String(j)} onChange={()=>edit(String(j))}
          aria-invalid={!!warning||undefined} aria-describedby={error}/><span><Measured text={o.text}/></span>
      </label>)}
    </fieldset>}
    {warning&&<p className="oxide" id={error}>{warning}</p>}
  </>
}

function CaseHint({item,recorded,record,text}:{item:string,recorded:boolean,record:()=>void,text:string}){
  const hint=useStudyHelp(recorded,record)
  return <>
    <button className="link" {...hint.trigger}>{hint.open?'Hide hint for ':'Hint for '}{item}</button>
    {hint.open&&<p className="inkline" id={hint.id} aria-live="polite"><b>Hint. </b><Measured text={text}/></p>}
  </>
}

function WorkedSolution({part,stage}:{part:Part,stage:CaseStage}){
  return <section className="sheet stack case-solution" id={part+'-solution'}>
    <h3>Part {labels[part]} worked solution</h3>
    {stage.tasks.map((q,i)=><div key={i} className="head-rule stack-tight">
      <h4>{code(part,i)} · {q.kind==='number'?q.label:'Decision'}</h4>
      <p><strong>{printedResult(q)}</strong></p>
      <Steps rows={q.solution}/><p className="inkline">{q.check}</p>
    </div>)}
    <h4>Compare your reasoning</h4><Steps rows={stage.review}/>
  </section>
}

function FirstCheck({stage,part,first}:{stage:CaseStage,part:Part,first:NonNullable<StageWork['first']>}){
  return <Fold title={'First check · '+first.correct+' of '+stage.tasks.length+' correct'+(first.guided?' with help':' without help')}>
    <div className="stack-tight">
      {stage.tasks.map((q,i)=><div key={i} className="case-entry">
        <b>{code(part,i)}</b> · {answerText(q,first.entries[i])} · {evaluate(q,first.entries[i]).state==='correct'?'Correct':'Revisit'}
      </div>)}
      <h4>Your argument at the first check</h4>
      <p className="case-entry">{first.argument.trim()||'No written response at this check.'}</p>
    </div>
  </Fold>
}

type AttemptProps={
  stage:CaseStage
  part:Part
  work:StageWork
  save:Update<StageWork>
  priorHelp?:boolean
  familiar?:boolean
  argumentRequired?:boolean
}
export function Attempt({stage,part,work:w,save,priorHelp=false,familiar=false,argumentRequired=false}:AttemptProps){
  const [missing,requireText]=useState(false)
  const writing=useRef<HTMLTextAreaElement>(null)
  const [warnings,warn]=useState<string[]>([])
  const [show,display]=useState(false)
  const summary=useRef<HTMLDivElement>(null)
  // Focus as soon as React commits the feedback. A delayed frame can
  // otherwise steal a later keystroke from the writing checklist.
  const toFocus=useRef<number|null>(null)
  useLayoutEffect(()=>{
    const i=toFocus.current
    if(i===null)return
    toFocus.current=null
    if(i===stage.tasks.length)writing.current?.focus()
    else if(i<0)summary.current?.focus()
    else document.querySelector<HTMLInputElement>('#'+code(part,i)+' input')?.focus()
  })
  const id=labels[part]
  const dirty=changed(w)
  const results=w.first?marks(stage,w.last):[]
  const count=results.filter(r=>r.state==='correct').length
  const issues=warnings.filter(Boolean).length
  function edit(i:number,s:string){
    if(warnings[i])warn(list=>replace(list,i,''))
    save(current=>({...current,entries:replace(current.entries,i,s)}))
  }
  function check(){
    const errors=marks(stage,w.entries).map(m=>m.state==='invalid'?m.note:'')
    const first=errors.findIndex(Boolean)
    const noArgument=argumentRequired&&!w.argument.trim()
    requireText(noArgument)
    toFocus.current=first===-1&&noArgument?stage.tasks.length:first
    warn(errors)
    if(first===-1&&!noArgument)save(current=>checkStage(stage,current,priorHelp||familiar))
  }
  const guided=helped(w)||priorHelp
  return <form className="flow" aria-label={'Part '+id+' answers'} onSubmit={event=>{event.preventDefault();check()}}>
    <p className="caption">{stage.tasks.length} answers checked together. {w.first?'Editing keeps the first check on record.':
      familiar?'You’ve seen this part in another edition. Your next check will count as guided practice.':
      guided?'Your first check will be marked as guided because you opened help.':'Opening a hint or worked solution counts as help on this and any later unchecked part.'}</p>
    {stage.tasks.map((q,i)=>{
      const item=code(part,i)
      const result=results[i]
      return <section key={i} className="stack case-item" id={item}>
        <h3>{item} <span>{q.kind==='number'?q.label:'Decision'}</span></h3>
        <Answer task={q} id={item} entry={w.entries[i]} edit={s=>edit(i,s)} warning={warnings[i]??''}/>
        {(w.hints[i]||!show&&result?.state!=='correct')&&<CaseHint item={item} text={q.hint}
          recorded={w.hints[i]} record={()=>save(current=>({...current,hints:replace(current.hints,i,true)}))}/>}
        {result&&<div className="inkline stack-tight case-entry">
          <strong>{w.last[i]!==w.entries[i]?'Last check · ':''}{result.state==='correct'?'Correct':'Revisit '+item}</strong>
          {w.last[i]!==w.entries[i]&&<span>{answerText(q,w.last[i])}</span>}
          <Conversion task={q} entry={w.last[i]}/>
          <p>{result.note}</p>
        </div>}
      </section>
    })}
    <section className="stack head-rule" id={part+'-argument'}>
      <Tag>In writing / Self-assessed</Tag><h3>Defend your reasoning</h3>
      <p id={part+'-defend'}><Measured text={stage.defend}/></p>
      <label className="field">Part {id} argument
        <textarea ref={writing} rows={5} maxLength={5000} aria-describedby={part+'-defend'+(missing?' '+part+'-error':'')}
          aria-invalid={missing||undefined} aria-required={argumentRequired||undefined} value={w.argument}
          onChange={e=>{const value=e.target.value;if(value.trim())requireText(false);save(current=>({...current,argument:value}))}}/>
      </label>
      {argumentRequired?<small>Write a recommendation before you check. You can open the solution instead to study this part with help. Only the questions above are scored.</small>
        :<small>Writing is optional. You can revise it at any point. Only the questions above count toward your score.</small>}
      {missing&&<p role="alert" className="oxide" id={part+'-error'}>Give your recommendation and a reason for it. No attempt recorded.</p>}
      {issues>0&&<p role="alert" className="oxide">Complete {issues===1?'one answer':issues+' answers'} before checking part {id}. No attempt recorded.</p>}
      <div className="actions">
        <button type="submit" className="primary" disabled={!!w.first&&!dirty}>{w.first?'Recheck':'Check'} part {id}</button>
        <button type="button" className="link" aria-expanded={show} aria-controls={show?part+'-solution':undefined}
          onClick={()=>{
            if(!show&&!w.viewed)save(current=>({...current,viewed:true}))
            display(!show)
          }}>{show?'Hide':'Show'} part {id} solution</button>
      </div>
      {w.first&&<div ref={summary} className="stack-tight case-result" tabIndex={-1} role="status">
        <b>Part {id} · {count} of {results.length} correct on your latest check</b>
        {dirty&&<p>Some entries have changed. Recheck to update this result.</p>}
        {count<results.length&&<div className="actions">{results.map((m,i)=>m.state==='miss'&&<Link key={i} href={'#'+code(part,i)}>Revisit {code(part,i)}</Link>)}</div>}
        <FirstCheck stage={stage} part={part} first={w.first}/>
      </div>}
      {available(w)&&<Link className="link" href={part==='main'?'#transfer':argumentRequired?'#comparison':'#rubric'}>
        {part==='main'?'Continue to part B':argumentRequired?'Compare your recommendations':'Review your writing'} <ArrowRight size={16} aria-hidden/>
      </Link>}
    </section>
    {show&&<WorkedSolution part={part} stage={stage}/>}
  </form>
}

export function Review({problem:p,work,save}:{problem:Pick<StudyCase,'rubric'>,work:WritingReview,save:Update<WritingReview>}){
  const [show,toggle]=useState(work.opened)
  return <section className="stack head-rule" id="rubric">
    <Tag>Self-assessment</Tag>
    <h2>Review your writing</h2>
    <p>Read both arguments. Mark a point only if you can underline where you addressed it. Your choices here never change a score.</p>
    <button className="link" type="button" aria-expanded={show} onClick={()=>{
      if(!work.opened)save(current=>({...current,opened:true}))
      toggle(!show)
    }}>{show?'Hide':'Show'} writing checklist</button>
    {show&&<div className="stack">
      <fieldset className="choices" aria-label="Review both arguments">
        {p.rubric.map((item,i)=><label key={item}>
          <input type="checkbox" checked={work.checked[i]} onChange={e=>{
            const checked=e.target.checked
            save(current=>({...current,opened:true,checked:replace(current.checked,i,checked)}))
          }}/><span>{item}</span>
        </label>)}
      </fieldset>
      <label className="field">What would you change in your argument?
        <textarea rows={4} maxLength={4000} value={work.reflection} onChange={e=>{
          const reflection=e.target.value
          save(current=>({...current,opened:true,reflection}))
        }}/>
      </label>
      <small role="status">{work.checked.filter(Boolean).length} of 3 writing checks marked by you</small>
    </div>}
  </section>
}

function Brief({problem,part,edition}:{problem:StudyCase,part:Part,edition:string}){
  const stage=problem[part]
  return <div className="stack case-brief">
    <BriefText edition={edition} part={part} text={stage.brief}/>
    <Diagram item={problem.drawings?.[part]} folio={'Fig. '+labels[part]}/>
    {stage.math&&<Equation value={stage.math} wrap/>}
  </div>
}

function Reader({row,problem:p}:Props){
  const course=findCourse(row.course)!
  const history=caseHistory(useVault(),row)
  const next=row.week==='07'?caseFor(row.course,'14'):undefined
  const [plan,savePlan]=useSaved(caseKey(row,'plan'),'')
  const [a,saveA]=useSaved(caseKey(row,'main'),useMemo(()=>blankStage(row.main),[row]))
  const [b,saveB]=useSaved(caseKey(row,'transfer'),useMemo(()=>blankStage(row.transfer),[row]))
  const [review,saveReview]=useSaved(caseKey(row,'rubric'),initialReview)
  const narrow=useMedia('(max-width:840px)')
  const showB=available(a),showReview=showB&&available(b)
  const checked=Number(!!a.first)+Number(!!b.first)
  function download(){
    const body=myWork(row,p,plan,a,b,review,showReview?caseReading(row.course,p.weeks):[])
    const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}))
    const anchor=document.createElement('a')
    anchor.href=url
    anchor.download='my-work-'+row.course+'-case-'+row.week+'.txt'
    anchor.click()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  const contents=<>
    <nav className="stack-tight" aria-label="Problem contents">
      <span className="mini">Extended problem</span>
      <Link href="#main">A · Original problem</Link>
      <Link href="#plan">Your plan</Link>
      <Link href="#main-argument">First argument</Link>
      {showB&&<Link href="#transfer">B · Changed conditions</Link>}
      {showReview&&<><Link href="#rubric">Writing checklist</Link><Link href="#case-reading">Textbook sections</Link></>}
    </nav>
    <nav className="head-rule stack-tight" aria-label="Related lessons">
      <span className="mini">Review the lessons</span>
      {p.weeks.map(w=><Link key={w} href={href(row.course,w)}>Week {w} · {openingWeeks[row.course][Number(w)-1]}</Link>)}
    </nav>
    <div className="head-rule stack-tight">
      <b>{checked} of 2 parts checked</b>
      <small>Edits save as you type. Each part keeps your first check, including any help you used. These results stay separate from exams.</small>
    </div>
  </>
  return <article className="page flow degree reader extended-reader">
    <header className="stack">
      <Back href={href(row.course)+'#extended'}>{course.title}</Back>
      <Tag>{narrow?'Problem':'Extended problem'} / Term {course.term} / Week {row.week}</Tag>
      <h1>{p.title}</h1>
      {history.saved.length>0&&<div className="inkline stack-tight">
        <strong>{history.live===row?'Current edition':'Your earlier edition'}</strong>
        <p>{history.live===row?'Your earlier work is still available with its original choices.':'The wording changed after you started. Your answers and drafts are shown with the choices you saw.'}</p>
        <div className="actions">{history.other.map((copy,i)=><Link key={copy.edition} href={copyUrl(copy)}>
          {copy===history.live?'Open revised problem':history.saved.length===1?'Return to earlier work':'Earlier copy '+(i+1)}
        </Link>)}</div>
      </div>}
      <div className="actions">
        <Link href={showB?'#transfer':'#A1'}>{showB?'Go to part B':'Go to questions'}</Link>
        <PrintBlank><CasePaper row={row} problem={p}/></PrintBlank>
        <button type="button" className="link" onClick={download}><Download size={16} aria-hidden/>Download my work</button>
      </div>
    </header>
    <div className="degree-spread">
      <aside className="head-rule stack">{narrow?<Fold title={'Contents · '+checked+' of 2 parts checked'}>{contents}</Fold>:contents}</aside>
      <div className="flow">
        <section className="stack head-rule" id="main">
          <h2><em>A.</em> Original problem</h2>
          <Brief edition={row.edition} problem={p} part="main"/>
          <div className="stack-tight case-plan" id="plan">
            <h3>Before calculating</h3>
            <p id="setup-question"><Measured text={p.setup}/></p>
            <label className="field">Your plan (optional)
              <textarea rows={3} maxLength={2400} value={plan} aria-describedby="setup-question" onChange={e=>savePlan(e.target.value)}/>
            </label>
          </div>
        </section>
        <Attempt part="main" stage={p.main} work={a} save={saveA} familiar={history.main}/>
        {showB?<section className="head-rule flow" id="transfer">
          <h2><em>B.</em> Changed conditions</h2>
          <Brief edition={row.edition} problem={p} part="transfer"/>
          <Fold title="Read the original givens"><Brief edition={row.edition} problem={p} part="main"/></Fold>
          <Attempt part="transfer" stage={p.transfer} work={b} save={saveB} priorHelp={helped(a)} familiar={history.transfer}/>
        </section>:<section className="head-rule stack-tight">
          <h2><em>B.</em> Changed conditions</h2>
          <p>Check part A or open its worked solution to see what changes.</p>
        </section>}
        {showReview&&<><Review problem={p} work={review} save={saveReview}/><Sources course={row.course} weeks={p.weeks}/></>}
        <nav className="head-rule stack-tight" aria-label="Continue studying">
          <Link href={href(row.course,row.week)}>Week {row.week} · {openingWeeks[row.course][Number(row.week)-1]}</Link>
          {next&&<Link href={caseUrl(next)}>Week 14 extended problem · {next.title}</Link>}
          <Link href={termUrl(course.term,Number(row.week))}>Week {row.week} timetable</Link>
          <Link href={href(row.course)+'#exams'}>{course.title} exams</Link>
        </nav>
      </div>
    </div>
  </article>
}

export default function ExtendedView({row:live}:{row:CaseEntry}){
  const row=workingCopy(useVault(),live,useRoute().query.get('edition'))
  const Article=useMemo(()=>lazy(async()=>{
    const problem=await row.read()
    return {default:()=> <Reader row={row} problem={problem}/>}
  }),[row])
  return <Suspense fallback={<Loader label="Opening both parts…"/>}><Article/></Suspense>
}
