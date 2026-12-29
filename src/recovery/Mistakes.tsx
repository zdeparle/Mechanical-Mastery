import {useEffect,useId,useLayoutEffect,useMemo,useRef,useState} from 'react'
import {answerText} from '../bank/grade'
import {setupId} from '../bank/scenario'
import {chapters,titleFor} from '../course/catalog'
import {startSheet,unfinished} from '../core/cards'
import {timeEstimate} from '../core/practice'
import {validKey} from '../core/records'
import {current,go,Link,readable,useRoute} from '../core/route'
import {historyRows,useBook} from '../core/shelf'
import {calendarLabel,type Attempt} from '../core/study'
import {useSaved,useVault,vault} from '../core/vault'
import {Back,Fold,Tag} from '../ui/base'
import {useAsync} from '../ui/controls'
import {EvidenceFigure,Solution,statusText} from '../ui/problem'
import {RepairProbe} from '../views/Coach'
import {casebook,relation,type Entry,type Status} from './cases'
import {defaultFilters,filterEntries,filterSummary,filtersFrom,notebookLink,views,type Filters} from './filters'
import {priorityReason,recheckOrigin,recheckPlan,shortlist,type Recheck} from './plan'
import {causes,taskTitle} from './steps'

const label:Record<Status,string>={
  open:'Needs a check',checked:'Checked independently',regressed:'Miss after a success',
  mixed:'Conflicting results',future:'Later than this clock'
}
const source:Record<Attempt['activity'],string>={
  lesson:'Lesson quiz',placement:'Placement',chapter:'Chapter test',cumulative:'Cumulative exam',
  mix:'Mixed practice',transfer:'Application',review:'Recall',repair:'Recheck'
}
const day=(at:number)=>new Date(at).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})
const origin=(a:Attempt)=>source[a.activity]+(['chapter','cumulative'].includes(a.activity)?' · Form '+a.item.form:'')
const countText=(n:number)=>n+' '+(n===1?'entry':'entries')
const size=24

function Search({filters,change,include}:{filters:Filters,change:(f:Filters)=>void,include:React.RefObject<HTMLInputElement|null>}){
  const update=(patch:Partial<Filters>)=>change({...filters,...patch})
  return <fieldset className="stack-tight">
    <legend className="mini">Filter entries</legend>
    <div className="columns">
      <label className="field">Chapter
        <select value={filters.chapter} onChange={e=>update({chapter:e.target.value})}>
          <option value="">All chapters</option>
          {chapters.map(c=><option key={c.id} value={c.id}>{c.id} · {c.name}</option>)}
        </select>
      </label>
      <label className="field">Possible cause
        <select value={filters.cause} onChange={e=>update({cause:e.target.value as Filters['cause']})}>
          <option value="">All steps</option>
          {causes.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </label>
      <label className="field">Evidence
        <select value={filters.view} onChange={e=>update({view:e.target.value as Filters['view']})}>
          {views.map(([id,text])=><option key={id} value={id}>{text}</option>)}
        </select>
      </label>
    </div>
    <div className="between">
      <label className="row"><input ref={include} type="checkbox" checked={filters.includeResolved}
        onChange={e=>update({includeResolved:e.target.checked})}/>Include resolved entries</label>
      <button type="button" className="link" onClick={()=>change(defaultFilters)}>Reset filters</button>
    </div>
  </fieldset>
}

/** An example keeps its own item, answer labels and units even when a new
 * edition changes the wording. Opening it records no additional attempts. */
function Example({a,title}:{a:Attempt,title:string}){
  return <Fold title={title+' · '+day(a.at)}>
    <div className="stack-tight">
      <small>{origin(a)} · {taskTitle(a.item)} · {statusText(a)}</small>
      <p>{a.item.stem}</p><small>{a.item.assumptions}</small>
      <EvidenceFigure figure={a.item.figure} after/>
      <p><strong>Your answer</strong> · {answerText(a.item,a.answer)}</p>
      {!a.grade.correct&&<p>{a.grade.feedback}</p>}
    </div>
  </Fold>
}

function PracticeNote({a}:{a:Attempt}){
  const why=a.confidence==='guess'?'you marked it as a guess':a.hints?'you had a hint':
    a.reveal?'the solution was open':a.try>1?'you revised an earlier answer':'this question or its answer had appeared on the same setup before'
  return <p>A further answer was correct on {day(a.at)}. It counts as practice because {why}.</p>
}

function Evidence({row:e}:{row:Entry}){
  const {a,success,setback,related,repeated}=e
  if(e.status==='future')return <p className="inkline">This response has a later date than this device’s clock. It stays out of the queue and evidence until that date. Check the device date and time.</p>
  const recorded=new Set([a.id,success?.id,setback?.id])
  const sameSetup=success&&setupId(a.item)===setupId(success.item)
  return <section className="stack-tight sub-rule">
    <h3 className="minor">{label[e.status]}</h3>
    {e.cause==='unknown'?<p>This response leaves several possible explanations. A fresh version of the task can check it again.</p>:
      <p>One step to check · <strong>{e.step}</strong>. Your answer alone can’t tell us why you chose it.</p>}
    {repeated&&<p>A fresh first attempt on another task points to the same step. Compare what you did in both cases.</p>}
    {e.status==='checked'&&success&&<p>On {day(success.at)} you answered {relation(a,success.item)==='task'?'another version of this task':'a different problem testing the same step'} correctly on the first try, with no recorded hint, solution view or marked guess.{sameSetup?' The setup was familiar.':''}</p>}
    {e.status==='regressed'&&success&&setback&&<p>You answered a fresh question on this step correctly on {day(success.at)}. A later miss on {day(setback.at)} makes it worth another check. Both answers stay on record.</p>}
    {e.status==='mixed'&&<p>Two fresh answers from the same sitting point in different directions. Try this step again on its own.</p>}
    {e.status==='open'&&<p>{related?'You solved a later problem in this skill. It asked for a different decision or response.':'There’s no later independent answer to confirm this step yet.'}</p>}
    {e.practice&&<PracticeNote a={e.practice}/>}
    {e.dueDay!==undefined&&<p className="small">{e.due?'Skill review due':'Next skill review'} · {calendarLabel(e.dueDay)}. The review can ask about another step in this skill.</p>}
    {success&&<Example title="Compare the correct answer" a={success}/>}
    {setback&&setback.id!==a.id&&<Example title="Inspect the other miss" a={setback}/>}
    {repeated&&!recorded.has(repeated.id)&&<Example title="Compare the other response" a={repeated}/>}
    {related&&e.status==='open'&&<Example title="See what the later problem tested" a={related}/>}
  </section>
}

function Prepared({entries,back,individual}:{entries:Entry[],back:string,individual:boolean}){
  const [busy,wait]=useState(false),[warning,warn]=useState('')
  const live=useRef(false),started=useRef(false),button=useRef<HTMLButtonElement>(null)
  const heading=useId(),summary=useId(),choices=useId()
  const version=vault.evidenceSnapshot(),scope=vault.scope
  const key=JSON.stringify([scope,version,entries.map(e=>[e.a.id,e.status,e.needsApplication])])
  const {value,error,retry}=useAsync(key,()=>recheckPlan(entries,historyRows()))
  useEffect(()=>{live.current=true;return()=>{live.current=false}},[])
  useEffect(()=>{if(warning&&!busy)button.current?.focus()},[warning,busy])
  async function begin(check:Recheck){
    if(started.current)return
    if(scope!==vault.scope||version!==vault.evidenceSnapshot()){
      warn('Your record changed. Review the updated choice before starting.');retry();return
    }
    const before=current()
    started.current=true;wait(true);warn('')
    try{
      const saved=unfinished().find(s=>s.kind==='repair'&&s.origin===check.plan.origin)
      const sheet=saved??await startSheet({...check.plan,returnTo:back})
      // Saving the sheet synchronously swaps this preview for a Resume
      // control. The original button can unmount before startSheet returns.
      // Respect actual navigation and account changes across that boundary.
      if(before===current()&&scope===vault.scope)go('/session/'+sheet.id)
    }catch{
      if(live.current)warn('The check could not open. Your saved answers are still available. Try again.')
    }finally{
      started.current=false
      if(live.current)wait(false)
    }
  }
  if(error)return <div className="stack-tight"><p role="alert">The practice choices could not load. Your entries are still here.</p>
    <button type="button" className="link" onClick={retry}>Reload practice choices</button></div>
  if(!value)return <small role="status">Looking for a fresh question…</small>
  const {picks,seconds}=value
  return <section className="stack-tight head-rule" aria-labelledby={heading}>
    {individual?<h3 className="subhead" id={heading}>Try this step again</h3>:<h2 className="subhead" id={heading}>Your next recheck</h2>}
    <p className="caption" id={summary}>{picks.length} {picks.length===1?'problem':'problems'} · About {timeEstimate(seconds)} · Untimed</p>
    <div className="stack">
      {picks.map((pick,index)=><div key={pick.skill} className="stack-tight">
        <p id={choices+index}><strong>{picks.length>1?index+1+'. ':''}{pick.label}</strong>{individual?'':' · '+titleFor(pick.skill)}</p>
        {!individual&&<small>{day(entries[index].a.at)} · {entries[index].step}{entries[index].resolved?' · Marked resolved':''}</small>}
        <p>{individual?'':priorityReason(entries[index])+' '}{pick.why}</p>
      </div>)}
    </div>
    <button type="button" className="primary" ref={button} disabled={busy} aria-describedby={[summary,...picks.map((_,i)=>choices+i)].join(' ')}
      onClick={()=>void begin(value)}>{busy?'Opening…':individual?'Try again':picks.length===1?'Start one problem':'Start '+picks.length+' problems'}</button>
    {warning&&<p role="alert">{warning}</p>}
  </section>
}

function RecheckPanel({entries,back,individual=false}:{entries:Entry[],back:string,individual?:boolean}){
  const queue=shortlist(entries)
  if(!queue.length)return null
  const id=recheckOrigin(queue)
  const active=unfinished().find(s=>s.kind==='repair'&&s.origin===id)
  if(active)return <div className="stack-tight sub-rule">
    <p>You have an untimed check open for {individual?'this entry':'these entries'}. Your answers and any hints are saved.</p>
    <Link className="secondary" href={'/session/'+active.id}>Resume recheck</Link>
  </div>
  return <Prepared key={id} entries={queue} back={back} individual={individual}/>
}

function Note({id,context}:{id:string,context:string}){
  const key='mistake-note:'+id
  const [value,save]=useSaved(key,'')
  if(!validKey(key))return null
  return <label className="field">What would you check next time?
    <textarea value={value} rows={3} maxLength={2000} aria-describedby={context} onChange={event=>save(event.target.value)}/></label>
}

export function RecordDetail({entry:e,back,toggle}:{entry:Entry,back:string,toggle:()=>void}){
  const {a}=e,m=a.item,context=useId()
  return <div className="stack" style={{overflowWrap:'anywhere'}}>
    <small id={context}>{titleFor(m.skill)} · {origin(a)} · Attempt {a.try} · Question version {m.version} · {day(a.at)}</small>
    <p className="lead">{m.stem}</p><p className="caption">{m.assumptions}</p>
    <EvidenceFigure figure={m.figure} after/>
    {a.try>1&&<p><strong>First answer</strong> · {e.original?answerText(e.original.item,e.original.answer):'Unavailable in this saved record'}</p>}
    <p><strong>Your answer</strong> · {answerText(m,a.answer)}</p>
    <div className="inkline stack-tight">
      <p>{statusText(a)} · {readable(a.grade.score,2)}/1
        {a.hints?' · Used a hint':a.reveal?' · Solution open':a.try>1?' · Revised answer':e.status==='future'?'':e.fresh?' · Fresh first try':' · Previously seen'}
        {e.certain?' · Marked certain':a.confidence==='guess'?' · Marked as a guess':''}</p>
      <p>{a.grade.feedback}</p>
    </div>
    {e.revision&&<p>Last revision · {answerText(e.revision.item,e.revision.answer)} · {statusText(e.revision)}</p>}
    <Fold title="Worked correction"><Solution item={m}/></Fold>
    <div className="actions"><Link href={'/lesson/'+m.skill+'?step=explain'}>Show the governing idea</Link>
      <Link href={'/lab/'+m.skill}>Try the lab</Link>
      <Link href={'/progress/'+m.skill}>See skill evidence</Link></div>
    <Evidence row={e}/>
    {e.status!=='future'&&<RecheckPanel entries={[e]} back={back} individual/>}
    <Note id={a.id} context={context}/>
    <div className="actions">
      <button type="button" className="secondary" aria-describedby={context} onClick={toggle}>{e.resolved?'Reopen':'I’ve resolved this'}</button>
      <small>This mark changes your notebook only.</small>
    </div>
    {e.status!=='future'&&<RepairProbe attempt={a}/>}
  </div>
}

function RecordRow({entry:e,number,back,toggle}:{entry:Entry,number:number,back:string,toggle:()=>void}){
  const [opened,show]=useState(false)
  const {a}=e
  const status=[origin(a),day(a.at),label[e.status],e.certain?'Marked certain':'',e.repeated?'Repeated clue':'',e.resolved?'Marked resolved':'']
  const title=<span className="stack-tight">
    <span>{number}. {titleFor(a.item.skill)} · {e.step}</span>
    <small>{status.filter(Boolean).join(' · ')}</small>
  </span>
  return <Fold title={title} whenOpened={()=>show(true)}>
    {opened&&<RecordDetail entry={e} back={back} toggle={toggle}/>}
  </Fold>
}

/** Public page component accepts no props. It consumes the existing immutable
 * history plus the notebook's original per-attempt note and resolution keys. */
export function Mistakes(){
  const db=useVault(),book=useBook(),{query}=useRoute()
  const [filters,choose]=useState(()=>filtersFrom(query))
  const [limit,more]=useState(size),[notice,announce]=useState('')
  const list=useRef<HTMLDivElement>(null),include=useRef<HTMLInputElement>(null)
  const focus=useRef<number|null>(null)
  const base=useMemo(()=>casebook(book),[book])
  const entries=base.map(e=>({...e,resolved:db.get<boolean>('resolved:'+e.a.id)===true}))
  const rows=filterEntries(entries,filters),back=notebookLink(filters)
  const applied=filterSummary(filters)
  const shown=rows.slice(0,limit)
  const future=entries.filter(e=>e.status==='future').length
  const queue=rows.filter(e=>e.status!=='future')
  function change(f:Filters){choose(f);more(size);announce('')}
  function toggle(e:Entry,index:number){
    const key='resolved:'+e.a.id
    if((db.get<boolean>(key)===true)!==e.resolved)return
    if(!filters.includeResolved&&!e.resolved)focus.current=index
    if(!db.put(key,!e.resolved)){
      focus.current=null;announce('The mark could not be saved. Try again.');return
    }
    announce(e.resolved?'Entry reopened.':'Marked resolved. Your skill evidence is unchanged.')
  }
  // Hiding the row also removes the action that held keyboard focus.
  // Move to its successor, the previous row or the archive control.
  useLayoutEffect(()=>{
    if(focus.current===null)return
    const summaries=list.current?.querySelectorAll<HTMLElement>(':scope > details > summary')
    const target=summaries?.[Math.min(focus.current,summaries.length-1)]??include.current
    focus.current=null
    target?.focus()
  })
  return <div className="page narrow flow problem">
    <Back href="/practice">Practice</Back>
    <div className="stack"><Tag>Field notes</Tag><h1>Mistake notebook</h1>
      <p>Compare an answer with the worked correction, then try the decision on a fresh problem. Marking an entry resolved hides it without changing your skill evidence.</p>
    </div>
    {!entries.length?<p>No mistakes recorded yet. Incorrect and partially correct answers will appear here. <Link href="/practice">Try a problem</Link></p>:<>
      <div className="stack">
        <Search filters={filters} change={change} include={include}/>
        <p role="status" aria-atomic="true">{notice?notice+' ':''}{countText(rows.length)} found out of {entries.length}. {rows.length>limit?'The first '+limit+' are listed below. ':''}{applied&&<small>{applied}</small>}</p>
        {future>0&&<p className="inkline">{countText(future)} dated later than this device’s clock. These answers stay out of the queue and evidence until their recorded date.</p>}
      </div>
      {queue.length>1&&<RecheckPanel entries={queue} back={back}/>}
      {rows.length>0?<section className="stack">
        <h2 className="subhead">Saved answers</h2>
        <p className="small">A direct check takes a correct first answer on a fresh problem testing the same step, without hints or a marked guess. A later miss can put the step back in the queue.</p>
        <div ref={list}>{shown.map((e,i)=><RecordRow key={e.a.id} number={i+1} entry={e} back={back} toggle={()=>toggle(e,i)}/>)}</div>
        {rows.length>limit&&<button type="button" className="secondary" onClick={()=>{focus.current=limit;more(n=>n+size)}}>Show {Math.min(size,rows.length-limit)} more</button>}
      </section>:!filters.includeResolved&&entries.every(e=>e.resolved)?
        <p>All your mistakes are marked resolved. Select “Include resolved entries” to see them again. <Link href="/practice">Try a problem</Link></p>:
        <p>No entries match these filters. Choose another chapter or reset the filters.</p>}
    </>}
  </div>
}
