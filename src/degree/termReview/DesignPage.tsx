import {lazy,Suspense,useMemo,type Dispatch,type SetStateAction} from 'react'
import {Download} from 'lucide-react'
import {Back,Fold,Loader,Tag} from '../../ui/base'
import {Link,useRoute} from '../../core/route'
import {useMedia,useSaved,useVault} from '../../core/vault'
import {Equation} from '../../ui/formula'
import {findCourse,href} from '../catalog'
import {termUrl} from '../term'
import {Diagram} from '../figures/Ink'
import {Measured} from '../Measured'
import {ReviewBooks} from './ReviewBooks'
import {Steps} from '../WeekReader'
import {PaperProblems,PrintBlank} from '../Worksheet'
import {Attempt,Review} from '../cases/Extended'
import {answerText,available,helped,initialReview,type StageWork} from '../cases/record'
import type {DesignReview,Phase,Publication,ReviewRow,Round} from './design'
import {reviewUrl,key,guides,readWork,storeWork,history,report} from './record'
import './design.css'

function useWork(row:ReviewRow,part:Phase,stage:Round){
  const db=useVault()
  const current=()=>readWork(db,row,part,stage)
  const set:Dispatch<SetStateAction<StageWork>>=next=>storeWork(db,row,part,typeof next==='function'?next(current()):next)
  return [current(),set] as const
}

function Givens({p}:{p:DesignReview}){
  return <div className="stack-tight model-terms">
    {p.givens.map(g=><p key={g}><Measured text={g}/></p>)}
    {p.model&&<Equation value={p.model}/>}
  </div>
}
function Brief({s}:{s:Round}){
  return <div className="stack-tight case-brief"><p><Measured text={s.brief}/></p>{s.math&&<Equation value={s.math}/>}</div>
}
function Sheet({p,part,edition}:{p:DesignReview,part:Phase,edition:string}){
  const stage=p[part]
  return <article className="study-print case-paper term-paper">
    <div className="study-print-line"><strong>Mechanical Mastery</strong><span>Term {p.term} / Design review {part==='first'?'A':'B'}</span></div>
    <h1>{p.title}</h1><p>{p.lead}</p>
    <Givens p={p}/>
    <section>
      {part==='revision'&&<><h2>Original conditions</h2><Brief s={p.first}/></>}
      <h2>{part==='first'?'A. First recommendation':'B. Changed conditions'}</h2>
      <Brief s={stage}/>
      <Diagram print item={p.drawings?.[part==='first'?'a':'b']} folio={part==='first'?'Fig. A':'Fig. B'}/>
    </section>
    <PaperProblems tasks={stage.tasks} prefix={part==='first'?'A':'B'}/>
    <section><h2>Defend your recommendation</h2><p>{stage.defend}</p>
      <div className="study-print-lines" aria-hidden="true">{Array.from({length:6},(_,i)=><i key={i}/>)}</div>
      <p className="study-print-return">Term {p.term} · Part {part==='first'?'A':'B'} · {reviewUrl(p.term)}?edition={edition}</p>
    </section>
  </article>
}
function Original({stage,work}:{stage:Round,work:StageWork}){
  const first=work.first
  if(!first)return <p>You opened the solution before submitting a recommendation. There is no first check to compare yet.</p>
  return <>
    <p className="case-entry">{first.argument}</p>
    {stage.tasks.map((q,i)=>q.kind==='choice'&&<p className="case-entry" key={i}>{answerText(q,first.entries[i])}</p>)}
    {first.argument!==work.argument&&<div className="stack-tight">
      <strong>Current draft</strong>
      <p className="case-entry">{work.argument||'No text in this draft.'}</p>
    </div>}
  </>
}

function Reader({p,live,row}:{p:DesignReview,live:Publication,row:ReviewRow}){
  const db=useVault()
  const {others,oldHelp}=history(db,live,row.edition)
  const [plan,setPlan]=useSaved(key(row,'plan'),'')
  const [a,saveA]=useWork(row,'first',p.first)
  const [b,saveB]=useWork(row,'revision',p.revision)
  const [review,saveReview]=useSaved(key(row,'rubric'),initialReview)
  const [notes,edit]=useSaved(key(row,'extension'),'')
  const showB=available(a),both=showB&&available(b)
  const helpedA=guides(db,key(row,'first')),helpedB=guides(db,key(row,'revision'))
  const count=Number(!!a.first)+Number(showB&&!!b.first)
  const narrow=useMedia('(max-width:840px)')
  const nav=<>
    <nav aria-label="Review contents" className="stack-tight">
      <span className="mini">Design review</span>
      <Link href="#conditions">Operating conditions</Link>
      <Link href="#main">A · First recommendation</Link>
      {showB&&<Link href="#transfer">B · Changed conditions</Link>}
      {both&&<><Link href="#comparison">Compare recommendations</Link>
        <Link href="#rubric">Writing checklist</Link>
        <Link href="#extension">One more change</Link>
        <Link href="#review-books">Textbook sections</Link></>}
    </nav>
    <nav aria-label="Methods in this review" className="stack head-rule">
      <span className="mini">Methods to draw on</span>
      {p.subjects.map(s=><div key={s.course} className="stack-tight">
        <Link href={href(s.course,s.week)}>{findCourse(s.course)!.title} · {s.week}</Link>
        <small>{s.method}</small>
      </div>)}
    </nav>
    <div className="head-rule stack-tight">
      <strong>{count} of 2 parts checked</strong>
      <small>Each first check keeps the answers and recommendation you submitted. You can edit either afterward. These results stay separate from course exams.</small>
    </div>
  </>
  function download(){
    const text=report(row,p,plan,a,b,review,notes)
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
    const link=document.createElement('a')
    link.download='term-'+p.term+'-design-review.txt'
    link.href=url
    link.click()
    window.setTimeout(()=>URL.revokeObjectURL(url),60000)
  }
  return <article className="page flow degree reader extended-reader term-design">
    <header className="stack">
      <Back href={termUrl(p.term,14)}>Term {p.term} timetable</Back>
      <Tag>Term {p.term} / Design review</Tag>
      <h1>{p.title}</h1><p className="lead">{p.lead}</p>
      {!!others.length&&<div className="inkline stack-tight">
        <b>{row===live?'Current edition':'Your earlier edition'}</b>
        <p>Each edition keeps its own conditions, choices and answers.</p>
        {others.map((o,i)=><Link href={reviewUrl(p.term)+'?edition='+o.row.edition} key={o.path}>{o.row===live?'Open current edition':'Open earlier copy '+(i+1)}</Link>)}
      </div>}
      <div className="actions">
        <Link href={both?'#comparison':showB?'#transfer':'#A1'}>{both?'Compare decisions':showB?'Go to part B':'Go to questions'}</Link>
        <PrintBlank label="Print blank part A"><Sheet p={p} edition={row.edition} part="first"/></PrintBlank>
        {showB&&<PrintBlank label="Print blank part B"><Sheet p={p} edition={row.edition} part="revision"/></PrintBlank>}
        <button className="link" type="button" onClick={download}><Download size={16} aria-hidden/>Download my work</button>
      </div>
    </header>
    <div className="degree-spread">
      <aside className="head-rule stack">{narrow?<Fold title={'Methods and contents · '+count+' of 2 checked'}>{nav}</Fold>:nav}</aside>
      <div className="flow">
        <section id="conditions" className="head-rule stack">
          <h2>Operating conditions</h2>
          <Givens p={p}/>
        </section>
        <section className="stack head-rule" id="main">
          <h2><em>A.</em> First recommendation</h2>
          <Brief s={p.first}/>
          <Diagram item={p.drawings?.a} folio="Fig. A"/>
          <div className="case-plan stack-tight" id="plan">
            <h3>Before calculating</h3>
            <label className="field">Which limit do you expect to decide the outcome? (optional)
              <textarea value={plan} rows={3} maxLength={2400} onChange={e=>setPlan(e.target.value)}/>
            </label>
            <small>Check your first recommendation or open the worked solution to read the change in part B.</small>
          </div>
        </section>
        <Attempt argumentRequired part="main" stage={p.first} work={a} save={saveA} priorHelp={helpedA} familiar={oldHelp}/>
        {showB&&<section id="transfer" className="head-rule flow">
          <h2><em>B.</em> Changed conditions</h2><Brief s={p.revision}/>
          <Diagram item={p.drawings?.b} folio="Fig. B"/>
          <Fold title="Read the original conditions"><Givens p={p}/><Brief s={p.first}/></Fold>
          <Fold title="Your first recommendation"><Original stage={p.first} work={a}/></Fold>
          <Attempt argumentRequired part="transfer" stage={p.revision} work={b} save={saveB}
            priorHelp={helped(a)||helpedA||helpedB} familiar={oldHelp}/>
        </section>}
        {both&&<>
          <section className="head-rule stack" id="comparison">
            <h2>Compare recommendations</h2>
            {plan&&<div className="stack-tight"><b>Your plan</b><p className="case-entry">{plan}</p></div>}
            {(['first','revision'] as const).map(phase=><div key={phase} className="case-plan stack-tight">
              <h3>{phase==='first'?'A. Original conditions':'B. Changed conditions'}</h3>
              <Original stage={p[phase]} work={phase==='first'?a:b}/>
            </div>)}
            <p>Which limit decided the outcome each time? Name the piece of evidence that changed your recommendation or let you keep it.</p>
          </section>
          <Review problem={p} work={review} save={saveReview}/>
          <section className="head-rule stack" id="extension">
            <Tag>Further study / Ungraded</Tag>
            <h2>One more change</h2><p id="extension-question"><Measured text={p.extension}/></p>
            <label className="field">Your reasoning
              <textarea rows={4} value={notes} maxLength={2400} aria-describedby="extension-question" onChange={e=>edit(e.target.value)}/>
            </label>
            <Fold title="Check your reasoning"><Steps rows={p.extensionNotes}/></Fold>
          </section>
          <ReviewBooks subjects={p.subjects}/>
        </>}
        <nav className="actions head-rule" aria-label="After this review">
          <Link href={termUrl(p.term,14)}>Term {p.term} exams</Link>
          {p.term<8?<Link href={termUrl(p.term+1,1)}>Begin term {p.term+1}</Link>:<Link href="/courses/senior-design">Senior design notebook</Link>}
        </nav>
      </div>
    </div>
  </article>
}
export default function DesignPage({live}:{live:Publication}){
  const requested=useRoute().query.get('edition')
  const {active:{row}}=history(useVault(),live,requested)
  const Article=useMemo(()=>lazy(async()=>{
    const p=await row.read()
    return {default:()=> <Reader p={p} live={live} row={row}/>}
  }),[row,live])
  if(requested!==null&&row.edition!==requested)return <article className="page stack">
    <h1>Edition unavailable</h1>
    <p>This link names a version of the design review that isn’t in this copy of the course. Your saved answers are unchanged.</p>
    <Link href={reviewUrl(live.term)+'?edition='+live.edition}>Open the current review</Link>
  </article>
  return <Suspense fallback={<Loader label="Opening the design review…"/>}><Article/></Suspense>
}
